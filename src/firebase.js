import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBh85eZyFEXKWQcJj40k7Rz-kFMAScS1s4",
  authDomain: "auth-system-fe245.firebaseapp.com",
  projectId: "auth-system-fe245",
  storageBucket: "auth-system-fe245.appspot.com",
  messagingSenderId: "878588867287",
  appId: "1:878588867287:web:f3e70dd680574032f4f692",
  measurementId: "G-57ZPLXN4KM",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Auth
export const auth = getAuth(app);
