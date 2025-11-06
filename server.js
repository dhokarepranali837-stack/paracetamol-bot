// server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import nodemailer from "nodemailer";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

/* -------------------------------
   ✉️ Feedback Endpoint (Send Email)
-------------------------------- */
app.post("/api/feedback", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Configure transporter for Gmail
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    // Email structure
    const mailOptions = {
      from: `"Website Feedback" <${process.env.EMAIL_USER}>`,
      to: process.env.RECEIVER_EMAIL,
      subject: `Feedback from ${name || "Anonymous"}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    };

    // Send the email
    await transporter.sendMail(mailOptions);
    res.json({ status: "ok", message: "Feedback sent successfully!" });
  } catch (err) {
    console.error("Feedback error:", err);
    res.status(500).json({ error: "Failed to send feedback." });
  }
});

/* -------------------------------
   🌐 Default Route
-------------------------------- */
app.get("/", (req, res) => {
  res.send("✅ Feedback Server is running...");
});

/* -------------------------------
   🚀 Start the Server
-------------------------------- */
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server listening on port ${PORT}`));
