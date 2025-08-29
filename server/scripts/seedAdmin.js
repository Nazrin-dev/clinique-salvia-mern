import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import AdminUser from "../src/models/AdminUser.js";

async function main() {
  await mongoose.connect(process.env.MONGODB_URI);
  const email = "admin@example.com";
  const passwordHash = await bcrypt.hash("Admin@123", 10);

  await AdminUser.deleteMany({ email });
  await AdminUser.create({ email, passwordHash });

  console.log("Admin created:", email, " / pass: Admin@123");
  await mongoose.disconnect();
}

main().then(() => process.exit(0)).catch((e) => {
  console.error(e);
  process.exit(1);
});
