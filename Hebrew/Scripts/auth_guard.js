
import { auth } from "./firebase.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";


onAuthStateChanged(auth, user => {

    if (!user) {

        window.location.replace("auth.html");

    } else {

        document.documentElement.style.visibility = "visible";

    }

});
