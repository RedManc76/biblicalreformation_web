
import { initializeApp } from
    "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import { getAuth } from
    "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import { getFirestore } from
    "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";


/* =====================================================
   FIREBASE CONFIGURATION
   ===================================================== */

const firebaseConfig = {

    apiKey: "AIzaSyDiQk8Oxal5zxG7Pim7cSJ07DeXuy3pSkY",

    authDomain: "hebrew-ece24.firebaseapp.com",

    projectId: "hebrew-ece24",

    storageBucket: "hebrew-ece24.firebasestorage.app",

    messagingSenderId: "850897373937",

    appId: "1:850897373937:web:873fdef0d22b5871a63750"

};


/* =====================================================
   INITIALISE FIREBASE
   ===================================================== */

const app = initializeApp(firebaseConfig);


/* =====================================================
   FIREBASE SERVICES
   ===================================================== */

const auth = getAuth(app);

const db = getFirestore(app);


/* =====================================================
   EXPORT SERVICES
   ===================================================== */

export {
    app,
    auth,
    db
};
