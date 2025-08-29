import express from "express";
import requireAdmin from "../middleware/requireAdmin.js";
import Doctor from "../models/Doctor.js";

let Appointment = null;
let Patient = null;
try { Appointment = (await import("../models/Appointment.js")).default; } catch {}
try { Patient = (await import("../models/Patient.js")).default; } catch {}

const router = express.Router();
router.use(requireAdmin);

router.get("/", async (_req, res) => {
  try {
    const now = new Date();
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const startOfWeek = new Date(startOfDay);
    startOfWeek.setDate(startOfWeek.getDate() - ((startOfWeek.getDay() + 6) % 7));

    const totalDoctors = await Doctor.countDocuments({});
    const totalPatients = Patient ? await Patient.countDocuments({}) : 0;

    let apptToday = 0;
    let apptThisWeek = 0;

    if (Appointment) {
      const dateField = "date";
      apptToday = await Appointment.countDocuments({ [dateField]: { $gte: startOfDay } });
      apptThisWeek = await Appointment.countDocuments({ [dateField]: { $gte: startOfWeek } });
    }

    const capacityToday = totalDoctors * 8;
    const occupancyPercent = capacityToday ? Math.round((apptToday / capacityToday) * 100) : 0;

    res.json({
      ok: true,
      data: { totalDoctors, totalPatients, apptToday, apptThisWeek, occupancyPercent },
    });
  } catch (e) {
    res.status(500).json({ ok: false, message: e.message });
  }
});

export default router;
