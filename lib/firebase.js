import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBm8NJ5fwfYNEsnAC5o3W8BLFFh3mMxYXY",
  authDomain: "fitness-tracker-4bc59.firebaseapp.com",
  projectId: "fitness-tracker-4bc59",
  storageBucket: "fitness-tracker-4bc59.firebasestorage.app",
  messagingSenderId: "95351231485",
  appId: "1:95351231485:web:aad9c8f18e242245823f94"
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);
export const db = getFirestore(app);