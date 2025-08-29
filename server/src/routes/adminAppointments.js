import express from "express";
import requireAdmin from "../middleware/requireAdmin.js";
import Appointment from "../models/Appointment.js";
import Doctor from "../models/Doctor.js";
import Patient from "../models/Patient.js";
import mongoose from "mongoose";

const router = express.Router();
router.use(requireAdmin);


const isOid = (v) => mongoose.Types.ObjectId.isValid(v);

const take = (...vals) => {
  for (const v of vals) {
    if (typeof v === "string" && v.trim()) return v.trim();
  }
  return "";
};

function parseTime(str) {
  if (!str) return { h: 9, m: 0, s: 0 };

  let s = String(str).trim().toUpperCase(); 
  let ap = "";

  if (s.length >= 2) {
    const last2 = s.slice(-2);
    if (last2 === "AM" || last2 === "PM") {
      ap = last2;
      s = s.slice(0, -2).trim();
    } else {
      const parts = s.split(" ");
      const tail = parts[parts.length - 1];
      if (tail === "AM" || tail === "PM") {
        ap = tail;
        parts.pop();
        s = parts.join(" ").trim();
      }
    }
  }

  let normalized = "";
  let lastWasSep = false;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    const isDigit = ch >= "0" && ch <= "9";
    if (isDigit) {
      normalized += ch;
      lastWasSep = false;
    } else {
      if (!lastWasSep) {
        normalized += ":";
        lastWasSep = true;
      }
    }
  }
  normalized = normalized.trim();

  let parts = normalized.split(":").filter(Boolean);

  let h = 9, m = 0, sec = 0;

  if (parts.length === 1) {
    const token = parts[0];
    if (token.length === 3) {
      h = parseInt(token[0], 10);
      m = parseInt(token.slice(1), 10);
    } else if (token.length === 4) {
      h = parseInt(token.slice(0, 2), 10);
      m = parseInt(token.slice(2), 10);
    } else if (token.length === 6) {
      h = parseInt(token.slice(0, 2), 10);
      m = parseInt(token.slice(2, 4), 10);
      sec = parseInt(token.slice(4, 6), 10);
    } else {
      h = parseInt(token, 10);
    }
  } else {
    h = parts[0] ? parseInt(parts[0], 10) : 9;
    m = parts[1] ? parseInt(parts[1], 10) : 0;
    sec = parts[2] ? parseInt(parts[2], 10) : 0;
  }

  if (Number.isNaN(h) || Number.isNaN(m) || Number.isNaN(sec)) {
    return { h: 9, m: 0, s: 0 };
  }

  if (ap === "PM" && h < 12) h += 12;
  if (ap === "AM" && h === 12) h = 0;

  if (h < 0 || h > 23 || m < 0 || m > 59 || sec < 0 || sec > 59) {
    return { h: 9, m: 0, s: 0 };
  }

  return { h, m, s: sec };
}

function toDateTime(date, timeStr) {
  if (!date) return null;
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return null;
  const { h, m, s } = parseTime(timeStr);
  d.setHours(h, m, s, 0);
  return d;
}

function fullNameLike(doc) {
  if (!doc) return "";
  return (
    take(
      doc.fullName,
      doc.name && doc.surname ? `${doc.name} ${doc.surname}` : "",
      doc.firstName && doc.lastName ? `${doc.firstName} ${doc.lastName}` : "",
      doc.name,
      doc.firstName
    ) || ""
  );
}

router.get("/", async (req, res) => {
  try {
    const qRaw = (req.query.q || "").trim();
    const q = qRaw.toLowerCase();

    const page  = Math.max(1, parseInt(req.query.page  || "1", 10));
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit || "50", 10)));
    const order = String(req.query.order || "asc").toLowerCase(); 

    let rows = await Appointment.find({})
      .populate({ path: "doctorId",  select: "name surname" })
      .populate({ path: "patientId", select: "name surname firstName lastName fullName" })
      .lean();

    rows = rows.map((r) => {
      const doctorFromPopulate = r.doctorId ? fullNameLike(r.doctorId) : "";
      const doctorPieces =
        r.doctorFirstName || r.doctorLastName
          ? `${r.doctorFirstName || ""} ${r.doctorLastName || ""}`.trim()
          : "";
      const doctorName =
        take(
          doctorFromPopulate,
          r.doctorName, r.doctor, r.doctor_fullname, r.doctor_full_name,
          doctorPieces
        ) || "-";

      const patientFromPid = r.patientId ? fullNameLike(r.patientId) : "";
      const patientPieces =
        r.firstName || r.lastName
          ? `${r.firstName || ""} ${r.lastName || ""}`.trim()
          : "";
      const patientName =
        take(
          patientFromPid,
          r.patientName, r.userName, r.patient,
          r.patient_fullname, r.patient_full_name,
          r.fullName, r.name, r.adSoyad, r.ad,
          patientPieces
        ) || "-";

      const timeStr = r.time || r.slot || r.startTime || "09:00";
      const dt = toDateTime(r.date, timeStr);

      return {
        ...r,
        doctorName,
        doctor: doctorName,    
        patientName,
        patient: patientName, 
        datetime: dt && !Number.isNaN(dt.getTime()) ? dt.toISOString() : null,
      };
    });

    if (q) {
      rows = rows.filter((a) => {
        const timeStr = String(a.slot || a.time || "").toLowerCase();
        const dateStr = a.date ? new Date(a.date).toLocaleDateString().toLowerCase() : "";
        const doctor = String(a.doctorName || "").toLowerCase();
        const patient = String(a.patientName || "").toLowerCase();
        return (
          doctor.includes(q) ||
          patient.includes(q) ||
          timeStr.includes(q) ||
          (dateStr ? dateStr.includes(q) : false)
        );
      });
    }

    rows.sort((a, b) => {
      const ta = a.datetime ? Date.parse(a.datetime) : Number.MAX_SAFE_INTEGER;
      const tb = b.datetime ? Date.parse(b.datetime) : Number.MAX_SAFE_INTEGER;
      return order === "desc" ? tb - ta : ta - tb;
    });
    const total = rows.length;
    const start = (page - 1) * limit;
    const items = rows.slice(start, start + limit);

    res.json({
      ok: true,
      items,
      total,
      page,
      pages: Math.ceil(total / limit),
      limit,
    });
  } catch (e) {
    console.error("adminAppointments GET error:", e);
    res.status(500).json({ ok: false, message: "Server error" });
  }
});

export default router;
