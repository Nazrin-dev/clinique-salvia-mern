import jwt from "jsonwebtoken";

export default function auth(req, res, next) {
  const h = req.headers.authorization || "";
  const token = h.startsWith("Bearer ") ? h.slice(7) : null;
  if (!token) return res.status(401).json({ error: "no_token" });

  try {
    const dec = jwt.verify(token, process.env.JWT_SECRET); 
    req.userId = dec.pid;
    next();
  } catch {
    return res.status(401).json({ error: "bad_token" });
  }
}
