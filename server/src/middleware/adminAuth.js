import jwt from "jsonwebtoken";

export default function adminAuth(req, res, next) {
  try {
    const h = req.headers.authorization || "";
    const token = h.startsWith("Bearer ") ? h.slice(7) : "";
    const payload = jwt.verify(token, process.env.ADMIN_JWT_SECRET);
    if (!payload || payload.role !== "admin") return res.status(401).json({ error: "unauthorized" });
    req.adminId = payload.aid;
    next();
  } catch {
    return res.status(401).json({ error: "unauthorized" });
  }
}
