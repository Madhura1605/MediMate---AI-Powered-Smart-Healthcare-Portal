import React, { useState } from "react";
import Layout from "../components/Layout";
import axios from "axios";
import FloatingChatbot from "../components/FloatingChatbot";

const Appointment = () => {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    contact: "",
    doctor: "",
    date: "",
    time: "",
    symptoms: "",
  });

  const [reportFile, setReportFile] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [doctorList, setDoctorList] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleReportUpload = (e) => {
    setReportFile(e.target.files[0]);
  };

  const fetchDoctors = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/doctors?search=${searchTerm}`);
      setDoctorList(res.data || []);
    } catch (err) {
      console.error("Error fetching doctors", err);
    }
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  const data = new FormData();
  data.append("doctorName", formData.doctor);     // Was: doctor
  data.append("patientName", formData.name);      // Was: name
  data.append("patientEmail", formData.contact);  // Was: contact
  data.append("disease", formData.symptoms);      // Was: symptoms

  if (reportFile) {
    data.append("reportFile", reportFile);        // ✅ match backend field name
  }

  try {
    const res = await axios.post("http://localhost:5000/api/appointments", data, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    alert("Appointment booked and email sent!");
  } catch (err) {
    console.error("Booking error:", err);
    alert("Something went wrong. Please try again.");
  }
};

  return (
    <Layout>
      <div className="p-6 bg-white rounded-xl shadow max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-blue-900 mb-6 text-center">Book Doctor Appointment</h1>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
          {/* Personal Details */}
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="Full Name"
            className="border px-3 py-2 rounded-lg"
          />

          <div className="flex gap-4">
            <input
              type="number"
              name="age"
              required
              value={formData.age}
              onChange={handleChange}
              placeholder="Age"
              className="w-1/2 border px-3 py-2 rounded-lg"
            />
            <select
              name="gender"
              required
              value={formData.gender}
              onChange={handleChange}
              className="w-1/2 border px-3 py-2 rounded-lg"
            >
              <option value="">Gender</option>
              <option value="Female">Female</option>
              <option value="Male">Male</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <input
            type="text"
            name="contact"
            required
            value={formData.contact}
            onChange={handleChange}
            placeholder="Contact Email"
            className="border px-3 py-2 rounded-lg"
          />
           <div className="mb-4 flex gap-2">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search doctor by name or specialization"
            className="flex-grow border px-3 py-2 rounded-lg"
          />
          <button
            onClick={fetchDoctors}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
          >
            Find
          </button>
        </div>

          {/* Doctor Dropdown */}
          <select
            name="doctor"
            required
            value={formData.doctor}
            onChange={handleChange}
            className="border px-3 py-2 rounded-lg"
          >
            <option value="">Select Doctor</option>
            {doctorList.map((doc) => (
              <option key={doc.id} value={doc.doctor}>{`${doc.doctor} (${doc.specialization})`}</option>
            ))}
          </select>

          {/* Appointment Date & Time */}
          <div className="flex gap-4">
            <input
              type="date"
              name="date"
              required
              value={formData.date}
              onChange={handleChange}
              className="w-1/2 border px-3 py-2 rounded-lg"
            />
            <input
              type="time"
              name="time"
              required
              value={formData.time}
              onChange={handleChange}
              className="w-1/2 border px-3 py-2 rounded-lg"
            />
          </div>

          {/* Symptoms */}
          <textarea
            name="symptoms"
            rows="3"
            value={formData.symptoms}
            onChange={handleChange}
            placeholder="Symptoms / Concern"
            className="border px-3 py-2 rounded-lg"
          />

          {/* Upload Report */}
          <div>
            <label className="block text-sm font-medium mb-1">Upload Report (optional)</label>
            <input type="file" onChange={handleReportUpload} />
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700"
          >
            Book Appointment
          </button>
        </form>
        <FloatingChatbot />
      </div>
    </Layout>
  );
};

export default Appointment;