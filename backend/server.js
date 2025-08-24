const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");
const admin = require("firebase-admin");
const chatbotRoutes = require("./routes/chatbot");
const doctorRoutes = require("./routes/doctorRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");

require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ MIDDLEWARE
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static("uploads"));

// ✅ FIREBASE INIT (only once)
const serviceAccount = require("./serviceAccountKey.json");

// admin.initializeApp({
//   credential: admin.credential.cert(serviceAccount),
// });

const db = admin.firestore();

// ✅ ROUTES
app.use("/api", doctorRoutes);
app.use("/api", appointmentRoutes);
app.use("/api/chat", chatbotRoutes);

// ✅ Emergency Contacts Saving
app.post("/save-contacts", async (req, res) => {
  const { userId, contacts, name } = req.body;

  if (!userId || !Array.isArray(contacts) || contacts.length === 0) {
    return res.status(400).json({ success: false, message: "Invalid input" });
  }

  try {
    await db.collection("users").doc(userId).set({
      name: name || "Anonymous",
      contacts,
    });

    res.status(200).json({ success: true, message: "Contacts saved successfully" });
  } catch (error) {
    console.error("Error saving contacts:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ✅ SOS Email Sender
app.post("/send-sos-email", async (req, res) => {
  const { userId, location, healthData, timestamp } = req.body;

  try {
    const userRef = db.collection("users").doc(userId);
    const userDoc = await userRef.get();

    if (!userDoc.exists) {
      return res.status(404).send({ success: false, message: "User not found" });
    }

    const userData = userDoc.data();
    const userName = userData.name || "A user";
    const contacts = userData.contacts || [];

    if (!contacts.length) {
      return res.status(400).send({ success: false, message: "No emergency contacts found" });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "sparkplug80145@gmail.com",
        pass: "dpuuipyoiunyriup", // App password
      },
    });

    for (const contact of contacts) {
      await transporter.sendMail({
        from: '"Emergency Alert" <sparkplug80145@gmail.com>',
        to: contact.email,
        subject: "🚨 Emergency Alert from Your Contact",
        html: `
          <h2>🚨 SOS Alert</h2>
          <p><strong>To:</strong> ${contact.name}</p>
          <p><strong>${userName}</strong> may require urgent help.</p>
          <p><strong>Time:</strong> ${timestamp}</p>
          <p><strong>Location:</strong> 
            <a href="https://maps.google.com/?q=${location.latitude},${location.longitude}" target="_blank">
              View on Map
            </a>
          </p>
        `,
      });

      console.log(`✅ Email sent to ${contact.email}`);
    }

    res.status(200).send({ success: true, message: "Emergency emails sent successfully" });
  } catch (err) {
    console.error("❌ Error sending emails:", err);
    res.status(500).send({ success: false, error: err.message });
  }
});

// ✅ Start Server (ONLY ONCE)
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});