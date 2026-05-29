import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDyo5vjlIr-vLL6rWvjs9wS-wtbSFdValQ",
  authDomain: "mow-d-708a6.firebaseapp.com",
  projectId: "mow-d-708a6",
  storageBucket: "mow-d-708a6.firebasestorage.app",
  messagingSenderId: "353599521095",
  appId: "1:353599521095:web:e05bb48c7f497dd52e4c62",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const BOOKINGS = "bookings";
