import { auth } from "./firebase.js";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

/* =====================================================
   ELEMENTS
   ===================================================== */

const loginForm = document.getElementById("loginForm");

const registerForm = document.getElementById("registerForm");

const message = document.getElementById("authMessage");

/* =====================================================
   DISPLAY MESSAGE
   ===================================================== */

function showMessage(text, isError = false) {
  message.textContent = text;

  message.style.color = isError ? "#b91c1c" : "#166534";
}

/* =====================================================
   AUTHENTICATION STATE
   ===================================================== */

onAuthStateChanged(auth, (user) => {
  if (user) {
    window.location.replace("index.html");
  }
});

/* =====================================================
   REGISTER
   ===================================================== */

registerForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = document.getElementById("registerEmail").value.trim();

  const password = document.getElementById("registerPassword").value;

  const confirmPassword = document.getElementById("confirmPassword").value;

  if (password !== confirmPassword) {
    showMessage("The passwords do not match.", true);

    return;
  }

  if (password.length < 6) {
    showMessage("Your password must be at least 6 characters.", true);

    return;
  }

  try {
    showMessage("Creating your account...");

    await createUserWithEmailAndPassword(auth, email, password);

    showMessage("Account created successfully.");
  } catch (error) {
    console.error(error);

    showMessage(getAuthError(error.code), true);
  }
});

/* =====================================================
   LOGIN
   ===================================================== */

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = document.getElementById("loginEmail").value.trim();

  const password = document.getElementById("loginPassword").value;

  try {
    showMessage("Signing in...");

    await signInWithEmailAndPassword(auth, email, password);

    showMessage("Signed in successfully.");
  } catch (error) {
    console.error(error);

    showMessage(getAuthError(error.code), true);
  }
});

/* =====================================================
   PASSWORD RESET
   ===================================================== */

document.getElementById("forgotPassword").addEventListener("click", async (event) => {
  event.preventDefault();

  const email = document.getElementById("loginEmail").value.trim();

  if (!email) {
    showMessage("Please enter your email address first.", true);

    return;
  }

  try {
    showMessage("Sending password reset email...");

    await sendPasswordResetEmail(auth, email);

    showMessage("Password reset email sent. Please check your inbox.");
  } catch (error) {
    console.error(error);

    showMessage(getAuthError(error.code), true);
  }
});

/* =====================================================
   FRIENDLY ERROR MESSAGES
   ===================================================== */

function getAuthError(code) {
  switch (code) {
    case "auth/email-already-in-use":
      return "An account already exists with this email address.";

    case "auth/invalid-email":
      return "Please enter a valid email address.";

    case "auth/weak-password":
      return "Please choose a stronger password.";

    case "auth/invalid-credential":
      return "The email address or password is incorrect.";

    case "auth/user-not-found":
      return "No account was found with that email address.";

    case "auth/wrong-password":
      return "The password is incorrect.";

    case "auth/too-many-requests":
      return "Too many attempts. Please try again later.";

    default:
      return "Something went wrong. Please try again.";
  }
}
