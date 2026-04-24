import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBM0dagwvhuT5kjiKVZPzjV1tBVuEWClUU",
  authDomain: "resume-builder-36d31.firebaseapp.com",
  projectId: "resume-builder-36d31",
  storageBucket: "resume-builder-36d31.firebasestorage.app",
  messagingSenderId: "959464001497",
  appId: "1:959464001497:web:965c19cbc466a58481d3c8",
  measurementId: "G-78C6V2Y49D"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();

export default app;
