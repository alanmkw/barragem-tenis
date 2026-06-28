import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCLU0J9tXiDY26ZpIWxkQJjsm5M39RosWw",
  authDomain: "barragem-aguas.firebaseapp.com",
  projectId: "barragem-aguas",
  storageBucket: "barragem-aguas.firebasestorage.app",
  messagingSenderId: "394794744646",
  appId: "1:394794744646:web:129f41cdac34ccf9acc347",
  measurementId: "G-ZTNDELZVQ1"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);