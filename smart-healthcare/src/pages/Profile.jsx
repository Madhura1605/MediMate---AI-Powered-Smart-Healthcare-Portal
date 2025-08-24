import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar1';
import { getAuth } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import toast from 'react-hot-toast';
import FloatingChatbot from "../components/FloatingChatbot";


const Profile = () => {
  const auth = getAuth();
  const user = auth.currentUser;

  const [userData, setUserData] = useState({
    name: '',
    email: '',
    phone: '',
    age: '',
    gender: '',
    bloodGroup: '',
    emergencyContact: ''
  });

  const [editMode, setEditMode] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      if (!user) return;

      const userRef = doc(db, 'users', user.uid);
      const userSnap = await getDoc(userRef);

      if (userSnap.exists()) {
        setUserData({ ...userSnap.data(), email: user.email });
      } else {
        setUserData(prev => ({ ...prev, email: user.email }));
      }
      setLoading(false);
    };

    fetchUserData();
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    if (!user) return;

    try {
      await setDoc(doc(db, 'users', user.uid), userData);
      setEditMode(false);
      toast.success('Profile updated successfully');
    } catch (error) {
      console.error('Error saving data:', error);
      toast.error('Failed to update profile');
    }

  };

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-900">
      <Sidebar />

      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-6 text-blue-700">Profile</h1>

        <div className="bg-white shadow-lg rounded-xl p-6 max-w-2xl">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { field: 'name', label: 'Name' },
              { field: 'email', label: 'Email' },
              { field: 'phone', label: 'Phone' },
              { field: 'age', label: 'Age' },
              { field: 'gender', label: 'Gender' },
              { field: 'bloodGroup', label: 'Blood Group' },
              { field: 'emergencyContact', label: 'Emergency Contact' }
            ].map(({ field, label }) => (
              <div key={field}>
                <label className="block text-sm font-semibold text-gray-700">{label}</label>
                {editMode && field !== 'email' ? (
                  field === 'gender' ? (
                    <select
                      name="gender"
                      value={userData.gender}
                      onChange={handleChange}
                      className="mt-1 p-2 w-full border rounded"
                    >
                      <option value="">Select Gender</option>
                      <option value="Female">Female</option>
                      <option value="Male">Male</option>
                      <option value="Other">Other</option>
                    </select>
                  ) : field === 'bloodGroup' ? (
                    <select
                      name="bloodGroup"
                      value={userData.bloodGroup}
                      onChange={handleChange}
                      className="mt-1 p-2 w-full border rounded"
                    >
                      <option value="">Select Blood Group</option>
                      <option value="A+">A+</option>
                      <option value="A-">A-</option>
                      <option value="B+">B+</option>
                      <option value="B-">B-</option>
                      <option value="O+">O+</option>
                      <option value="O-">O-</option>
                      <option value="AB+">AB+</option>
                      <option value="AB-">AB-</option>
                    </select>
                  ) : (
                    <input
                      name={field}
                      value={userData[field]}
                      onChange={handleChange}
                      className="mt-1 p-2 w-full border rounded"
                    />
                  )
                ) : (
                  <p className="mt-1">{userData[field] || '-'}</p>
                )}
              </div>
            ))}
          </div>

          <div className="mt-6 text-right">
            {editMode ? (
              <>
                <button
                  onClick={handleSave}
                  className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 mr-2"
                >
                  Save
                </button>
                <button
                  onClick={() => setEditMode(false)}
                  className="px-4 py-2 bg-gray-300 text-black rounded hover:bg-gray-400"
                >
                  Cancel
                </button>
              </>
            ) : (
              <button
                onClick={() => setEditMode(true)}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Edit
              </button>
            )}
          </div>
        </div>
      </div>
      <FloatingChatbot />
    </div>
  );
};

export default Profile;
