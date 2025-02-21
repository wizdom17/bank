import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCLSH4We6OCnAAn9uud3dzCuNx286TPKn8",
  authDomain: "banking-app-238a8.firebaseapp.com",
  projectId: "banking-app-238a8",
  storageBucket: "banking-app-238a8.firebasestorage.app",
  messagingSenderId: "1039546982762",
  appId: "1:1039546982762:web:6a84289345fbf168670513",
  measurementId: "G-08BD44KMPL"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);
export { app, auth, db, storage };
