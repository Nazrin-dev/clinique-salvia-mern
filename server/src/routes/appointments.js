import express from "express";
import auth from "../middleware/auth.js";
import Appointment from "../models/Appointment.js";

const router = express.Router();

router.post("/", auth, async (req, res) => {
  try {
    const { doctorId, date, time, note } = req.body;
    if (!req.userId)                 return res.status(401).json({ error: "no_user" });
    if (!doctorId || !date || !time) return res.status(400).json({ error: "bad_input" });

    const d = new Date(date); 
    if (Number.isNaN(d.getTime())) return res.status(400).json({ error: "bad_date" });

    await Appointment.create({
      patientId: req.userId,
      doctorId,
      date: d,
      time,
      note: note || "",
      status: "pending",
    });

    res.status(201).json({ ok: true });
  } catch (e) {
    console.error("APPOINTMENT_ERR:", e);
    res.status(500).json({ error: "server", detail: e.message });
  }
});

router.delete("/:id", auth, async (req, res) => {
  try {
    const appt = await Appointment.findOneAndDelete({
      _id: req.params.id,
      patientId: req.userId,
    });
    if (!appt) return res.status(404).json({ error: "not_found" });
    res.json({ ok: true });
  } catch (e) {
    console.error("APPOINTMENTS_DELETE_ERR:", e);
    res.status(500).json({ error: "server" });
  }
});

export default router;
