// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCQABf_YVQOrdKg10QfW5NLjuwnu8I2kXw",
  authDomain: "flight-store-f2a9a.firebaseapp.com",
  projectId: "flight-store-f2a9a",
  storageBucket: "flight-store-f2a9a.firebasestorage.app",
  messagingSenderId: "378201745950",
  appId: "1:378201745950:web:78cedc650a49c18c92dc0f",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

//para el login
const auth = getAuth(app);

export { db, auth };
