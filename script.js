import { initializeApp } from
"https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import {
    getFirestore,
    doc,
    getDoc
} from
"https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDQXqpHPx5bb8YRUBkbYuTITFyUpCTAGDM",
  authDomain: "equip-tech-status.firebaseapp.com",
  projectId: "equip-tech-status",
  storageBucket: "equip-tech-status.firebasestorage.app",
  messagingSenderId: "60085525643",
  appId: "1:60085525643:web:ebd1e2bffecdf5ca1fc88e"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

async function loadMack() {

    const docRef =
        doc(db, "technicians", "mack");

    const docSnap =
        await getDoc(docRef);

    if (docSnap.exists()) {

        const data =
            docSnap.data();

        document.getElementById(
            "mack-location"
        ).innerText =
            data.location;

        document.getElementById(
            "mack-time"
        ).innerText =
            data.updatedAt;
    }
}

async function loadKayley() {

    const docRef =
        doc(db, "technicians", "kayley");

    const docSnap =
        await getDoc(docRef);

    if (docSnap.exists()) {

        const data =
            docSnap.data();

        document.getElementById(
            "kayley-location"
        ).innerText =
            data.location;

        document.getElementById(
            "kayley-time"
        ).innerText =
            data.updatedAt;
    }
}

loadMack();

loadKayley();