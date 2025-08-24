import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC9OY-Dwnf0VCk7LLEs23bqTOVDWWQpSi8",
  authDomain: "medimate-7c8e0.firebaseapp.com",
  projectId: "medimate-7c8e0",
  storageBucket: "medimate-7c8e0.appspot.com", 
  messagingSenderId: "248392610320",
  appId: "1:248392610320:web:55c2f1d4e0f7d95c55d095",
  measurementId: "G-NZL6BL8FR9"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
