// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
import {getFirestore, setDoc, doc} from 'firebase/firestore'
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBfUMZZyYlA7WcpwlLeM3KbtxhBsmJ_3N8",
  authDomain: "thinksong-b4086.firebaseapp.com",
  databaseURL: "https://thinksong-b4086-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "thinksong-b4086",
  storageBucket: "thinksong-b4086.firebasestorage.app",
  messagingSenderId: "68241922299",
  appId: "1:68241922299:web:a0d329ee7c3e741f18b85e",
  measurementId: "G-1QJ8HTK9N9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize auth with React Native persistence
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});

// Initialize Firestore
const db = getFirestore(app);  
const database = getDatabase(app);
export {auth, db, database}