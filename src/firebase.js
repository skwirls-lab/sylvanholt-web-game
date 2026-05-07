import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

// Note: These configuration values will be provided by the user 
// during the actual deployment/setup phase.
const firebaseConfig = {
  apiKey: "AIzaSyDTV1Yx_aLjQTZ6UOxN4WvFboUKdQTspRU",
  authDomain: "sylvanholt-web-game.firebaseapp.com",
  projectId: "sylvanholt-web-game",
  storageBucket: "sylvanholt-web-game.firebasestorage.app",
  messagingSenderId: "478254512953",
  appId: "1:478254512953:web:12c037eb24cf82fe6546e8",
  databaseURL: "https://sylvanholt-web-game-default-rtdb.firebaseio.com",
  measurementId: "G-VWJNST2KGR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Services
export const db = getFirestore(app);
export const auth = getAuth(app);
export const rtdb = getDatabase(app);

export default app;
