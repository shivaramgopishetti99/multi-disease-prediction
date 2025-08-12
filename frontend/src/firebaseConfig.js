// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD4mv9mzxf6qn9FsI_JMOuvN4S_EEqQpkw",
  authDomain: "heart-disease-detection-cef1d.firebaseapp.com",
  projectId: "heart-disease-detection-cef1d",
  storageBucket: "heart-disease-detection-cef1d.appspot.com",
  messagingSenderId: "952463541367",
  appId: "1:952463541367:web:35c1a031458c6ef5d83272",
  measurementId: "G-K6M0KK6D16"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db }; 