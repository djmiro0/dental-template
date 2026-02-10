import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "TVOJ_API_KEY",
    authDomain: "dental-template.firebaseapp.com",
    projectId: "dental-template",
    storageBucket: "dental-template.appspot.com",
    messagingSenderId: "...",
    appId: "..."
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);