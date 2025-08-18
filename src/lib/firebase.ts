
// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyADrNsp8xHGTYK10FeuoV-9_4J7G2eZSvk",
  authDomain: "test-utm-91821.firebaseapp.com",
  projectId: "test-utm-91821",
  storageBucket: "test-utm-91821.firebasestorage.app",
  messagingSenderId: "772189620191",
  appId: "1:772189620191:web:14bd5b98965e3b65ca266a"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getDatabase(app);

export { app, auth, db };
