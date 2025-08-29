import Doctor from "../models/doctor.model.js";

export const listDoctors = async (req, res, next) => {
  try {
    const { q = "", page = 1, limit = 10 } = req.query;
    const filter = q
      ? {
          $or: [
            { name:      new RegExp(q, "i") },
            { surname:   new RegExp(q, "i") },
            { specialty: new RegExp(q, "i") },
            { email:     new RegExp(q, "i") },
            { phone:     new RegExp(q, "i") },
          ],
        }
      : {};
    const skip = (Number(page) - 1) * Number(limit);
    const [items, total] = await Promise.all([
      Doctor.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
      Doctor.countDocuments(filter),
    ]);
    res.json({ ok: true, items, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
  } catch (e) {
    next(e);
  }
};

export const createDoctor = async (req, res, next) => {
  try {
    const { name, surname, specialty, email, phone, active = true } = req.body;
    if (!name || !surname || !specialty) throw { status: 400, message: "Ad, Soyad, İxtisas vacibdir" };
    const doc = await Doctor.create({ name, surname, specialty, email, phone, active });
    res.status(201).json({ ok: true, item: doc });
  } catch (e) {
    next(e);
  }
};

export const updateDoctor = async (req, res, next) => {
  try {
    const { id } = req.params;
    const payload = { ...req.body }; 
    const updated = await Doctor.findByIdAndUpdate(id, payload, { new: true });
    if (!updated) throw { status: 404, message: "Tapılmadı" };
    res.json({ ok: true, item: updated });
  } catch (e) {
    next(e);
  }
};

export const deleteDoctor = async (req, res, next) => {
  try {
    const { id } = req.params;
    const del = await Doctor.findByIdAndDelete(id);
    if (!del) throw { status: 404, message: "Tapılmadı" };
    res.json({ ok: true, id });
  } catch (e) {
    next(e);
  }
};
