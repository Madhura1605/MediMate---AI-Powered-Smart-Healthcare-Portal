import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { db, auth } from "../firebase";
import Sidebar from "../components/Sidebar1";
import FloatingChatbot from "../components/FloatingChatbot"; 

const Dashboard = () => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, async (user) => {
    if (user) {
      try {
        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();

          if (data.createdAt?.toDate) {
            const dateObj = data.createdAt.toDate();
            const options = { day: 'numeric', month: 'long', year: 'numeric' };
            data.memberSince = dateObj.toLocaleDateString("en-IN", options);
          }

          setUserData(data);

          // 👇 Fetch appointment data using patientName
          if (data.name) {
            const res = await fetch(`http://localhost:5000/api/appointments/patient/${data.name}`);
            const apptData = await res.json();
            setAppointments(apptData);
          }
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      } finally {
        setLoading(false);
      }
    } else {
      setLoading(false);
    }
  });

  return () => unsubscribe();
}, []);

  if (loading) {
    return <div className="p-10 text-xl">Loading...</div>;
  }

  if (!userData) {
    return <div className="p-10 text-red-600 text-lg">User data not found.</div>;
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <main className="flex-1 p-8 bg-blue-50">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-blue-900">
              Welcome, {userData.name}!
            </h1>
          </div>
          <div className="bg-white rounded-xl shadow px-5 py-3 text-sm text-gray-700">
            <p>👤 Age: {userData.age}</p>
            <p>📅 Member since: {userData.memberSince}</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-6 mb-6">
          <h2 className="text-lg font-semibold text-blue-700 mb-3">💡 Health Tips</h2>
          <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
            <li>Stay hydrated by drinking at least 8 cups of water daily.</li>
            <li>Get 7-8 hours of quality sleep each night.</li>
            <li>Incorporate at least 30 minutes of exercise into your routine.</li>
            <li>Eat a balanced diet with fruits, vegetables, and lean proteins.</li>
            <li>Practice mindfulness or relaxation techniques to reduce stress.</li>
          </ul>
        </div>

       <div className="bg-white rounded-xl shadow p-6">
  <h2 className="text-2xl font-bold mb-4">🗓 Appointment Summary</h2>
  {appointments.length === 0 ? (
    <p>No appointments found.</p>
  ) : (
    <ul className="space-y-2">
      {appointments.map((appt, index) => (
        <li key={index} className="border p-3 rounded shadow">
          <p><strong>Doctor:</strong> {appt.doctorName}</p>
          <p><strong>Date:</strong> {new Date(appt.timestamp._seconds * 1000).toLocaleString()}</p>
        </li>
      ))}
    </ul>
  )}
</div>

      </main>
      <FloatingChatbot />
    </div>
  );
};

export default Dashboard;