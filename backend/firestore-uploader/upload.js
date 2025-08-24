const admin = require("firebase-admin");
const fs = require("fs");

// Load service account credentials
const serviceAccount = require("./serviceAccountKey.json");

// Initialize Firebase Admin
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();

// Load JSON data
const data = JSON.parse(fs.readFileSync("flattened_doctors.json", "utf8"));

async function uploadDoctors() {
  const batch = db.batch();

  data.forEach((doc) => {
    const docRef = db.collection("doctors").doc(); // auto-generate document ID
    batch.set(docRef, doc);
  });

  await batch.commit();
  console.log("✅ Upload complete: All doctors added to Firestore.");
}

uploadDoctors().catch((error) => {
  console.error("Upload failed:", error);
});