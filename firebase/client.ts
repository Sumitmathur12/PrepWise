// Import the functions you need from the SDKs you need
import { getApp, getApps, initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAZkOPtCsgiNuzxHzWqTh6mSdrBSSrSs-4",
  authDomain: "prepwise-68e5a.firebaseapp.com",
  projectId: "prepwise-68e5a",
  storageBucket: "prepwise-68e5a.firebasestorage.app",
  messagingSenderId: "705234545788",
  appId: "1:705234545788:web:9e1aa2f85ca70c0617edf9",
  measurementId: "G-FWW28G22ZK",
};
// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
// const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const db = getFirestore(app);
