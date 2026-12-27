import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY || "AIzaSyBpwTXBLIV926zzq4xbQyy8vHkbGlViQv8",
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN || "clone-fd2b4.firebaseapp.com",
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID || "clone-fd2b4",
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET || "clone-fd2b4.firebasestorage.app",
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID || "529266823418",
  appId: process.env.REACT_APP_FIREBASE_APP_ID || "1:529266823418:web:139052b8fb3175f6da7943",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const Auth = auth;

export const db = getFirestore(app);

export default app;