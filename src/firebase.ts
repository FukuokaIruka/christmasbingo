// src/firebase.ts
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "christmasbingokut.firebaseapp.com",
  projectId: "christmasbingokut",
  storageBucket: "christmasbingokut.appspot.com",
  messagingSenderId: "your-sender-id",
  appId: "your-app-id"
};

// Find this in Firebase Console → Project Settings → Your apps

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);