

require("dotenv").config();
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    secure: false,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
    }
});

async function envoyerEmail() {

    try {

        const info = await transporter.sendMail({
            from: `"Mon Entreprise" <${process.env.SMTP_USER}>`,
            to: "client@gmail.com",
            subject: "Bienvenue",
            html: `
                <h2>Bienvenue chez Mon Entreprise</h2>
                <p>Email envoyé depuis mon application web.</p>
            `
        });

        console.log("Email envoyé :", info.messageId);

    } catch (error) {
        console.log(error);
    }
}

envoyerEmail();