import { initializeApp } from 'firebase/app';
import { getAuth, initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Optionally import the services that you want to use
// import {...} from 'firebase/auth';
// import {...} from 'firebase/database';
// import {...} from 'firebase/firestore';
// import {...} from 'firebase/functions';
// import {...} from 'firebase/storage';

// Initialize Firebase
const firebaseConfig = {
  apiKey: "AIzaSyABodPB2xNTInWu5caxH0Acjz-10IKiwSQ",
  authDomain: "smart-e-commerce-5981b.firebaseapp.com",
  projectId: "smart-e-commerce-5981b",
  storageBucket: "smart-e-commerce-5981b.firebasestorage.app",
  messagingSenderId: "479408955655",
  appId: "1:479408955655:web:9384fe3dc8fbc1bfb665a2"
};
const app = initializeApp(firebaseConfig);

initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
})

const auth = getAuth(app)
const db = getFirestore(app)
export { auth, db }
// For more information on how to access Firebase in your project,
// see the Firebase documentation: https://firebase.google.com/docs/web/setup#access-firebase
