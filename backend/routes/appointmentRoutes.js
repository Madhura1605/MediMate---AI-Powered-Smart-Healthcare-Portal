const express = require('express');
const router = express.Router();
const multer = require('multer');
const nodemailer = require('nodemailer');
require('dotenv').config();

// Multer setup
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Nodemailer transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL,       // should be sparkplug80145@gmail.com
    pass: process.env.PASSWORD     // App password
  },
});

const admin = require("firebase-admin");
const db = admin.firestore();

async function getDoctorByName(name) {
  const db = admin.firestore();

  const snapshot = await db
    .collection("doctors")
    .where("doctor", "==", name) // exact match; case-sensitive
    .get();

  if (snapshot.empty) {
    console.log("❗ Doctor not found for:", name);  // 👈 ADD THIS LINE
    throw new Error("Doctor not found");            // 👈 THIS IS WHERE IT WAS FAILING
  }

  const doctorData = snapshot.docs[0].data();
  return {
    name: doctorData.name,
    email: doctorData.email,
  };
}


router.post('/appointments', upload.single('reportFile'), async (req, res) => {
  try {
    const { disease, doctorName, patientName, patientEmail } = req.body;

    console.log("📥 Appointment Data:", req.body);

    const doctor = await getDoctorByName(doctorName);
    if (!doctor || !doctor.email) {
      return res.status(404).json({ success: false, message: "Doctor not found" });
    }

    const mailOptions = {
      from: `"Clinic Bot" <${process.env.EMAIL}>`,
      to: doctor.email,
      subject: `New Appointment Request from ${patientName}`,
      html: `
        <h3>New Appointment Request</h3>
        <p><strong>Patient:</strong> ${patientName}</p>
        <p><strong>Email:</strong> ${patientEmail}</p>
        <p><strong>Concern:</strong> ${disease}</p>
      `,
      attachments: req.file ? [{
        filename: req.file.originalname,
        content: req.file.buffer,
      }] : [],
    };

    await transporter.sendMail(mailOptions);
   
  const appointmentRef = await db.collection("appointments").add({
  patientName,
  patientEmail,
  doctorName,
  disease,
  timestamp: new Date(),
});
console.log("✅ Appointment saved with ID:", appointmentRef.id);

    return res.status(200).json({ success: true, message: "Appointment sent successfully" });

  } catch (err) {
    console.error("❌ Email send error:", err);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
});

router.get('/appointments/patient/:name', async (req, res) => {
  const patientName = req.params.name;

  try {
    const snapshot = await db
      .collection("appointments")
      .where("patientName", "==", patientName)
      .get();

    if (snapshot.empty) {
      return res.status(200).json([]); // No data
    }

    const data = snapshot.docs.map(doc => ({
      doctorName: doc.data().doctorName,
      timestamp: doc.data().timestamp,
    }));

    res.status(200).json(data);
  } catch (error) {
    console.error("Error fetching filtered appointments:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

module.exports = router;