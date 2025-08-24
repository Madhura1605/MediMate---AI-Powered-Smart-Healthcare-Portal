const db = require("../firebaseConfig");
const diseaseMap = require("../utils/diseaseMap");

exports.getDoctorsByDisease = async (req, res) => {
  const search = req.query.search?.toLowerCase();

  const specialization = diseaseMap[search];
  if (!specialization)
    return res.status(404).json({ message: "No specialization found" });

  const doctorsRef = db.collection("doctors");
  const snapshot = await doctorsRef
    .where("specialization", "==", specialization)
    .get();

  if (snapshot.empty) return res.json([]);

  const doctors = [];
  snapshot.forEach((doc) => {
    doctors.push({ id: doc.id, ...doc.data() });
  });
console.log("Fetched Doctors:", doctors);

  res.json(doctors);
};