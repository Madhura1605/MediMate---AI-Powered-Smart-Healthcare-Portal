import React, { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar1";
import { auth, db } from "../firebase";
import {
  doc,
  getDoc,
  //setDoc,
  updateDoc,
} from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import FloatingChatbot from "../components/FloatingChatbot";

const Emergency = () => {
  const [location, setLocation] = useState(null);
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState("");
  const [contacts, setContacts] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [user, setUser] = useState(null);
  const [userName, setUserName] = useState("");

  // 🔐 Listen for auth state & fetch user info and contacts
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (authUser) => {
      if (authUser) {
        setUser(authUser);
        const userRef = doc(db, "users", authUser.uid);
        const docSnap = await getDoc(userRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          setUserName(data.name || "User");
          if (data.contacts) setContacts(data.contacts);
        }
      }
    });
    return () => unsubscribe();
  }, []);

  const saveContactsToFirebase = async (updated) => {
    if (!user) return;
    const userRef = doc(db, "users", user.uid);
    await updateDoc(userRef, { contacts: updated });
    setContacts(updated);
  };

  const addContact = async () => {
    if (!name || !email) return;
    const updated = [...contacts, { name, email }];
    await saveContactsToFirebase(updated);
    setName("");
    setEmail("");
  };

  const removeContact = async (index) => {
    const updated = contacts.filter((_, i) => i !== index);
    await saveContactsToFirebase(updated);
  };

  const getHealthData = () => ({
    heartRate: 85,
    bloodPressure: "120/80",
    temperature: "98.6°F",
  });

  const getLocation = () =>
    new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          resolve({ latitude, longitude });
        },
        (err) => reject(err),
        { enableHighAccuracy: true }
      );
    });

  const sendSOS = async () => {
    setSending(true);
    setMessage("Sending SOS...");
    try {
      const loc = await getLocation();
      setLocation(loc);
      const healthData = getHealthData();

      const payload = {
        userId: user?.uid,
        location: loc,
        healthData,
        timestamp: new Date().toISOString(),
      };

      await fetch("http://localhost:5000/send-sos-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      setTimeout(() => {
        setMessage("🚨 SOS sent successfully to emergency contacts!");
        setSending(false);
      }, 2000);
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to send SOS.");
      setSending(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-red-700 mb-4">Emergency Help</h1>
        <p className="text-gray-700 mb-6">
          Tap the SOS button below to send your live location and health data to emergency contacts.
        </p>
        <button
          onClick={sendSOS}
          disabled={sending}
          className={`bg-red-600 text-white px-6 py-3 rounded-xl text-lg font-semibold hover:bg-red-700 transition-all ${
            sending && "opacity-50 cursor-not-allowed"
          }`}
        >
          {sending ? "Sending..." : "🚨 Send SOS"}
        </button>

        {message && <p className="mt-6 text-lg font-medium text-blue-700">{message}</p>}

        {location && (
          <div className="mt-4 text-sm text-gray-600">
            <p><strong>Latitude:</strong> {location.latitude}</p>
            <p><strong>Longitude:</strong> {location.longitude}</p>
          </div>
        )}

        <hr className="my-8" />

        <div className="max-w-xl">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">Emergency Contacts</h2>

          <div className="flex gap-4 mb-4">
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="px-3 py-2 rounded-lg border border-gray-300 focus:outline-none w-1/2"
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="px-3 py-2 rounded-lg border border-gray-300 focus:outline-none w-1/2"
            />
            <button
              onClick={addContact}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
            >
              Add
            </button>
          </div>

          <ul className="space-y-3">
            {contacts.map((c, idx) => (
              <li
                key={idx}
                className="flex items-center justify-between bg-white p-3 rounded shadow"
              >
                <div>
                  <p className="text-md font-medium text-gray-800">{c.name}</p>
                  <p className="text-sm text-gray-600">{c.email}</p>
                </div>
                <button
                  onClick={() => removeContact(idx)}
                  className="text-red-600 hover:text-red-800 text-sm"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <FloatingChatbot />
    </div>
  );
};

export default Emergency;