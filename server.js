// server.js
const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
const bodyParser = require("body-parser");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Ruta para enviar el correo
app.post("/send", async (req, res) => {
  const { name, email, message } = req.body;

  try {
    // Configuración del transporte con Brevo SMTP
    let transporter = nodemailer.createTransport({
      host: "smtp-relay.brevo.com",
      port: 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER, // tu usuario SMTP
        pass: process.env.SMTP_PASS, // tu clave SMTP
      },
    });

    // Opciones del correo
    await transporter.sendMail({
      from: `"Portafolio Web" <${process.env.SMTP_USER}>`,
      to: process.env.TO_EMAIL, // correo personal donde recibes los mensajes
      subject: `Nuevo mensaje de ${name}`,
      text: `De: ${name} <${email}>\n\n${message}`,
      html: `<p><b>De:</b> ${name} (${email})</p><p>${message}</p>`,
    });

    res.json({ success: true, message: "Correo enviado correctamente ✅" });
  } catch (error) {
    console.error("Error al enviar:", error);
    res.status(500).json({ success: false, message: "Error al enviar ❌" });
  }
});

// Iniciar servidor
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
