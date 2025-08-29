import { Router } from "express";
import Contact from "../models/Contact.js";
import requireAdmin from '../middleware/requireAdmin.js';

const router = Router();

router.use(requireAdmin);

router.get("/", async (_req, res) => {
  const items = await Contact.find().sort({ createdAt: -1 });
  res.json(items);
});

router.patch("/:id/read", async (req, res) => {
  const { isRead = true } = req.body || {};
  const updated = await Contact.findByIdAndUpdate(
    req.params.id,
    { isRead },
    { new: true }
  );
  res.json(updated);
});

router.delete("/:id", async (req, res) => {
  await Contact.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

export default router;
