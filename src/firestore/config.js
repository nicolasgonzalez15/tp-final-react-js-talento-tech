import { initializeApp } from "firebase/app";
import {getFirestore} from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBRUpSdXXwC7O8aQWEcYDREvhHh04ZnNKE",
  authDomain: "react-talento-tech-v1.firebaseapp.com",
  projectId: "react-talento-tech-v1",
  storageBucket: "react-talento-tech-v1.firebasestorage.app",
  messagingSenderId: "410083830877",
  appId: "1:410083830877:web:50bde05a3fcaeac55431b4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);