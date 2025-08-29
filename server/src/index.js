import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";

import routes from "./routes/index.js";

import adminAuth from "./routes/adminAuth.js";
import adminDoctors from "./routes/adminDoctors.js";
import adminAppointments from "./routes/adminAppointments.js";
import adminKpis from "./routes/adminKpis.js";
import adminRoutes from "./routes/admin.js";

import contactPublic from "./routes/contact.routes.js";
import adminContacts from "./routes/adminContacts.js";

import blogRouter from "./routes/blog.js";

const app = express();
const PORT = process.env.PORT || 5001;

const raw = process.env.CLIENT_URL || "";
const allowedOrigins = [
  ...raw.split(",").map(s => s.trim()).filter(Boolean),
  "http://localhost:5173",
  "http://localhost:5174",
];

app.use(cors({
  origin(origin, cb) {
    if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
    return cb(new Error("CORS blocked: " + origin));
  },
  credentials: true,
}));

app.use(express.json());

app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.use("/api", routes);

app.use("/api", contactPublic);

app.use("/api/admin/auth", adminAuth);
app.use("/api/admin/doctors", adminDoctors);
app.use("/api/admin/appointments", adminAppointments);
app.use("/api/admin/kpis", adminKpis);
app.use("/api/admin", adminRoutes);

app.use("/api/admin/contacts", adminContacts);

app.use("/api/blog", blogRouter);

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Mongo OK");
    app.listen(PORT, () => console.log(`API -> http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error("Mongo error:", err?.message || err);
    process.exit(1);
  });
