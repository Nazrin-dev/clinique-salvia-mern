import express from "express";
import Contact from "../models/Contact.js";
import nodemailer from "nodemailer";

const router = express.Router();

router.post("/contact", async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).send("name, email, message lazımdır");
    }

    const doc = await Contact.create({
      name, email, phone, subject, message,
      userAgent: req.headers["user-agent"],
      ip: req.ip
    });

    if (process.env.SMTP_HOST && process.env.CONTACT_TO) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: process.env.SMTP_SECURE === "true",
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      });
      await transporter.sendMail({
        from: process.env.SMTP_FROM || process.env.SMTP_USER,
        to: process.env.CONTACT_TO,
        subject: `Contact: ${subject || "No subject"}`,
        replyTo: email,
        html: `
          <h3>Yeni kontakt ismarıcı</h3>
          <p><b>Ad:</b> ${name}</p>
          <p><b>Email:</b> ${email}</p>
          <p><b>Telefon:</b> ${phone || "-"}</p>
          <p><b>Mövzu:</b> ${subject || "-"}</p>
          <p><b>Mətn:</b></p>
          <pre style="white-space:pre-wrap">${message}</pre>
        `,
      });
    }
    res.json({ ok: true, id: doc._id });
  } catch (e) {
    console.error(e);
    res.status(500).send("Contact save/send failed");
  }
});

router.get("/contact", async (req, res) => {
  const items = await Contact.find().sort({ createdAt: -1 });
  res.json(items);
});

router.patch("/contact/:id/read", async (req, res) => {
  const { isRead = true } = req.body || {};
  const updated = await Contact.findByIdAndUpdate(
    req.params.id,
    { isRead },
    { new: true }
  );
  res.json(updated);
});

router.delete("/contact/:id", async (req, res) => {
  await Contact.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

export default router;