import { Router } from "express";

import authRouter from "./auth.js";        
import appointmentsRouter from "./appointments.js";

const router = Router();

router.use("/", authRouter);

router.use("/appointments", appointmentsRouter);

export default router;
