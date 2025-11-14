// src/firebase/config.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDym7lHSPMv658oQLcyAiH3Cc98If49Mzk",
  authDomain: "instagram-app-f7ab0.firebaseapp.com",
  projectId: "instagram-app-f7ab0",
  storageBucket: "instagram-app-f7ab0.appspot.com",
  messagingSenderId: "712599978058",
  appId: "1:712599978058:web:2ecc0d87e255fc60ebe6b3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
