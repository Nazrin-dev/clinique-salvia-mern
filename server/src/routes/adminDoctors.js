import express from "express";
import Doctor from "../models/Doctor.js";
import requireAdmin from "../middleware/requireAdmin.js";

const router = express.Router();

router.use(requireAdmin);

const toStr = (v) => (v == null ? "" : String(v)).trim();
const ci = (v) => toStr(v).toLowerCase();
const ciIncludes = (field, q) => ci(field).includes(q);

const parsePage = (v) => Math.max(parseInt(v, 10) || 1, 1);
const parseLimit = (v) => Math.min(Math.max(parseInt(v, 10) || 10, 1), 100);

const getCreatedMs = (doc) => {
  if (doc?.createdAt) {
    const t = new Date(doc.createdAt).getTime();
    if (!Number.isNaN(t)) return t;
  }
  const id = doc?._id;
  if (id && typeof id.getTimestamp === "function") {
    const t = id.getTimestamp().getTime();
    if (!Number.isNaN(t)) return t;
  }
  return 0;
};

router.get("/", async (req, res, next) => {
  try {
    const qRaw = toStr(req.query.q);
    const q = ci(qRaw); 
    const page = parsePage(req.query.page);
    const limit = parseLimit(req.query.limit);
    const sortKey = toStr(req.query.sort) || "new";

    let items = await Doctor.find({}).lean();

    if (q) {
      items = items.filter((d) =>
        ciIncludes(d.name, q) ||
        ciIncludes(d.surname, q) ||
        ciIncludes(d.specialty, q) ||
        ciIncludes(d.email, q) ||
        ciIncludes(d.phone, q)
      );
    }

    if (sortKey === "name") {
      items.sort((a, b) => {
        const an = ci(a.name);
        const bn = ci(b.name);
        if (an !== bn) return an.localeCompare(bn);
        return ci(a.surname).localeCompare(ci(b.surname));
      });
    } else if (sortKey === "old") {
      items.sort((a, b) => getCreatedMs(a) - getCreatedMs(b));
    } else {
      items.sort((a, b) => getCreatedMs(b) - getCreatedMs(a));
    }

    const total = items.length;
    const start = (page - 1) * limit;
    const pageItems = items.slice(start, start + limit);

    return res.json({
      ok: true,
      items: pageItems,
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
    });
  } catch (e) {
    next(e);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const { name, surname, specialty } = req.body;
    if (!name || !surname || !specialty) {
      return res.status(400).json({ ok: false, message: "name, surname, specialty vacibdir" });
    }

    const payload = {
      ...req.body,
      active:
        typeof req.body.active === "boolean"
          ? req.body.active
          : ci(req.body.active ?? "true") === "true",
    };

    const item = await Doctor.create(payload);
    return res.status(201).json({ ok: true, item });
  } catch (e) {
    next(e);
  }
});

router.put("/:id", async (req, res, next) => {
  try {
    const payload = { ...req.body };
    if (payload.active !== undefined) {
      payload.active =
        typeof payload.active === "boolean"
          ? payload.active
          : ci(payload.active) === "true";
    }

    const item = await Doctor.findByIdAndUpdate(req.params.id, payload, { new: true });
    if (!item) return res.status(404).json({ ok: false, message: "Tapılmadı" });

    return res.json({ ok: true, item });
  } catch (e) {
    next(e);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const del = await Doctor.findByIdAndDelete(req.params.id);
    if (!del) return res.status(404).json({ ok: false, message: "Tapılmadı" });
    return res.json({ ok: true, id: req.params.id });
  } catch (e) {
    next(e);
  }
});

export default router;
