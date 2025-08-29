import jwt from "jsonwebtoken";

export default function requireAdmin(req, res, next) {
  const auth = req.headers["authorization"] || "";
  if (auth.startsWith("Bearer ")) {
    const token = auth.slice(7);
    try {
      const payload = jwt.verify(token, process.env.ADMIN_JWT_SECRET || "change_me_now");
      if (payload?.role === "admin") return next();
    } catch (e) {
    }
  }

  const key = req.headers["x-admin-token"];
  if (key && key === process.env.ADMIN_TOKEN) return next();

  return res.status(401).json({ ok: false, message: "Admin access required" });
}
