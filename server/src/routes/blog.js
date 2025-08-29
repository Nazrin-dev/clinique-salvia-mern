import { Router } from "express";
import Blog from "../models/Blog.js";

const router = Router();

router.get("/", async (_req, res) => {
  const items = await Blog.find().sort({ createdAt: -1 }).select("title summary coverUrl createdAt tags");
  res.json(items);
});

router.get("/:id", async (req, res) => {
  const item = await Blog.findById(req.params.id);
  if (!item) return res.status(404).json({ ok:false, error:"Not found" });
  res.json(item);
});

router.post("/", async (req, res) => {
  const { title, summary, content, coverUrl = "", tags = [] } = req.body || {};
  if (!title || !summary || !content) {
    return res.status(400).json({ ok:false, error:"title, summary, content lazımdır" });
  }
  const created = await Blog.create({ title, summary, content, coverUrl, tags });
  res.status(201).json({ ok:true, item: created });
});

router.delete("/:id", async (req, res) => {
  await Blog.findByIdAndDelete(req.params.id);
  res.json({ ok:true });
});

export default router;
