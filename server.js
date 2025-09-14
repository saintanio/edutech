
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCXgko2jDmWxpbiwkUvW5hMxoUoTKLiHdA",
  authDomain: "edutech-0001.firebaseapp.com",
  projectId: "edutech-0001",
  storageBucket: "edutech-0001.firebasestorage.app",
  messagingSenderId: "857294676907",
  appId: "1:857294676907:web:fc4ea40681dc9e667728ee"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { app, db };