import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Patient from "../models/Patient.js";

const router = Router();
const sign = (pid, email) =>
  jwt.sign({ pid, email }, process.env.JWT_SECRET, { expiresIn: "7d" });

router.post("/register", async (req, res) => {
  try {
    let { name, email, password } = req.body || {};
    if (!name || !email || !password)
      return res.status(400).json({ error: "invalid input" });

    email = String(email).toLowerCase().trim();
    const exists = await Patient.findOne({ email }).lean();
    if (exists) return res.status(409).json({ error: "email exists" });

    const passwordHash = await bcrypt.hash(String(password), 10);
    const p = await Patient.create({ name: String(name).trim(), email, passwordHash });

    const token = sign(p._id.toString(), email);
    return res.status(201).json({ patientId: p._id.toString(), token });
  } catch (err) {
    if (err?.code === 11000) return res.status(409).json({ error: "email exists" });
    console.error("REGISTER_ERROR ->", err);
    return res.status(500).json({ error: "server error" });
  }
});

router.post("/login", async (req, res) => {
  try {
    let { email, password } = req.body || {};
    email = String(email).toLowerCase().trim();

    const p = await Patient.findOne({ email }).select("+passwordHash");
    if (!p) return res.status(401).json({ error: "bad credentials" });

    const ok = await bcrypt.compare(String(password), p.passwordHash);
    if (!ok) return res.status(401).json({ error: "bad credentials" });

    const token = sign(p._id.toString(), p.email);
    return res.json({ patientId: p._id.toString(), token });
  } catch (err) {
    console.error("LOGIN_ERROR ->", err);
    return res.status(500).json({ error: "server error" });
  }
});

export default router;
