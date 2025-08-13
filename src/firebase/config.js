import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBOEP7W3p_aKTs8Xld5Gg9pVSrsa55SRLk",
  authDomain: "hotel-management-ebcab.firebaseapp.com",
  projectId: "hotel-management-ebcab",
  storageBucket: "hotel-management-ebcab.appspot.com", // fixed `.app` to `.appspot.com`
  messagingSenderId: "414078279078",
  appId: "1:414078279078:web:258c69177c57fe93d4c367"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
