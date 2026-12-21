// Google App Password Generate Karna
// App Password ek special 16-character password hota hai, jisse Nodemailer Gmail ke through email bhej sakta hai.

import nodemailer from "nodemailer";

export const sendEmail = async (to, subject, text) => {

    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });

    await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to,
        subject,
        text
    });
};

// console.log("Email:", process.env.EMAIL_USER);
// console.log("Password loaded:", Boolean(process.env.EMAIL_PASS));