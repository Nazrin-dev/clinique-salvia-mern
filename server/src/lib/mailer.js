import nodemailer from "nodemailer";

export const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,         
  port: Number(process.env.SMTP_PORT),  
  secure: process.env.SMTP_SECURE === "true", 
  auth: {
    user: process.env.SMTP_USER,  
    pass: process.env.SMTP_PASS,       
  },
});


transporter.verify()
  .then(() => console.log("SMTP OK — login uğurludur"))
  .catch(e => console.warn("SMTP verify error:", e.message));
