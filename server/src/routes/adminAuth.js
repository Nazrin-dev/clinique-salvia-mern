import express from "express";
import jwt from "jsonwebtoken";

const router = express.Router();

router.post("/login", (req, res) => {
  const { email = "", password = "" } = req.body || {};
  if (!password) return res.status(400).json({ ok:false, error:"Şifrə tələb olunur" });
  if (password !== process.env.ADMIN_TOKEN) {
    return res.status(401).json({ ok:false, error:"Email və ya şifrə yalnışdır" });
  }
  const token = jwt.sign({ role:"admin", email }, process.env.ADMIN_JWT_SECRET || "change_me_now", { expiresIn:"7d" });
  res.json({ ok:true, token });
});

export default router;
