import { auth } from "./firebase.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";


/* =====================================================
   ELEMENTS
   ===================================================== */

const authStatus =
    document.getElementById("authStatus");

const loginButton =
    document.getElementById("loginButton");

const logoutButton =
    document.getElementById("logoutButton");


/* =====================================================
   AUTHENTICATION STATE
   ===================================================== */

onAuthStateChanged(auth, user => {

    if (user) {

        authStatus.textContent =
            `Signed in as ${user.email}. Progress is synchronised.`;

        loginButton.style.display = "none";

        logoutButton.style.display = "inline-block";

    } else {

        authStatus.textContent =
            "Not signed in — progress is stored locally.";

        loginButton.style.display = "inline-block";

        logoutButton.style.display = "none";

    }

});


/* =====================================================
   SIGN OUT
   ===================================================== */

logoutButton.addEventListener("click", async () => {

    try {

        await signOut(auth);

    }
    catch (error) {

        console.error(error);

        authStatus.textContent =
            "Could not sign out. Please try again.";

    }

});