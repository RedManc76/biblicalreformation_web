import { auth } from "./firebase.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";


onAuthStateChanged(auth, user => {

    /*
     * Make the page visible regardless
     * of authentication status.
     */

    document.documentElement.style.visibility =
        "visible";

});