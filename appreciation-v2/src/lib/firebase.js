// src/lib/firebase.js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey:            "AIzaSyBs0EAaj_Yzg9ZK2SmmLmU-hUoEg0O5Ux4",
  authDomain:        "pcu-appreciation-letters.firebaseapp.com",
  projectId:         "pcu-appreciation-letters",
  storageBucket:     "pcu-appreciation-letters.firebasestorage.app",
  messagingSenderId: "304322360456",
  appId:             "1:304322360456:web:cfd96efe8c0659dffd1b3d",
  measurementId:     "G-1Y1VXE9BQS",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db   = getFirestore(app);
export default app;
