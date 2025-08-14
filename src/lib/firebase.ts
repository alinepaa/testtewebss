// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDr66wG7IuYvP4u-lRAP3QCZ57K1Iad3Cc",
  authDomain: "so-do-9b650.firebaseapp.com",
  projectId: "so-do-9b650",
  storageBucket: "so-do-9b650.firebasestorage.app",
  messagingSenderId: "675048162399",
  appId: "1:675048162399:web:7c0862d9a8a739c14a47ea"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getDatabase(app);

export { app, auth, db };
