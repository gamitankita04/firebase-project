import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAY5CoL97prmrWZmd9uNfxw96wyJdetZiY",
  authDomain: "products-management-523f4.firebaseapp.com",
  projectId: "products-management-523f4",
  storageBucket: "products-management-523f4.firebasestorage.app",
  messagingSenderId: "487973332410",
  appId: "1:487973332410:web:2b7cf7097b7d598df9a983",
  measurementId: "G-B8Q5RJ32LZ"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);