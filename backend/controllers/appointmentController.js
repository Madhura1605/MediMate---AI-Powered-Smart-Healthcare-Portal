const path = require("path");
const sendMail = require("../utils/mailer");
const db = require("../firebaseConfig");

exports.bookAppointment = async (req, res) => {
  try {
    const {
      name,
      age,
      gender,
      contact,
      doctor,
      date,
      time,
      symptoms,
    } = req.body;

    const doctorSnapshot = await db.collection("doctors").where("name", "==", doctor).get();
    if (doctorSnapshot.empty) return res.status(404).send("Doctor not found");

    const docData = doctorSnapshot.docs[0].data();
    const email = docData.email;

    const details = `
      Patient Name: ${name}
      Age: ${age}
      Gender: ${gender}
      Contact: ${contact}
      Doctor: ${doctor}
      Date: ${date}
      Time: ${time}
      Symptoms: ${symptoms}
    `;

    const reportPath = req.file ? req.file.path : null;
    await sendMail(email, "New Appointment Booking", details, reportPath);

    return res.status(200).json({ message: "Appointment booked and email sent!" });
  } catch (err) {
    console.error("Booking failed", err);
    res.status(500).send("Internal Server Error");
  }
};