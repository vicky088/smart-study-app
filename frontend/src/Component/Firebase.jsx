import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBKfuPcq2GODl2_WHilWr-TLwVpfI2DV-o",
  authDomain: "study-ai-c5e5d.firebaseapp.com",
  projectId: "study-ai-c5e5d",
  storageBucket: "study-ai-c5e5d.firebasestorage.app",
  messagingSenderId: "1095045800214",
  appId: "1:1095045800214:web:95856e72d00a0562e87037",
  measurementId: "G-DCN8YR8FQ3"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { app, auth, googleProvider };
