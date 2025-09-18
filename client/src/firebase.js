// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "mern-estate-3cc11.firebaseapp.com",
  projectId: "mern-estate-3cc11",
  storageBucket: "mern-estate-3cc11.firebasestorage.app",
  messagingSenderId: "35141651088",
  appId: "1:35141651088:web:efdd631039681d9a216615",
  measurementId: "G-N4D0YX3VXS",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
