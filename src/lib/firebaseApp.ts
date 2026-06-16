import { initializeApp } from "firebase/app"
import { getAuth, GoogleAuthProvider } from "firebase/auth"
import { getFirestore } from "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyDXWcCZxCo7DT-g6PF8D3aeafFAzcmuf84",
  authDomain: "pinoyjam-64ef3.firebaseapp.com",
  projectId: "pinoyjam-64ef3",
  storageBucket: "pinoyjam-64ef3.firebasestorage.app",
  messagingSenderId: "406003529647",
  appId: "1:406003529647:web:a835ebf501388d8d26615a",
  measurementId: "G-4WLS8WQ56T"
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const googleProvider = new GoogleAuthProvider()
export const db = getFirestore(app)