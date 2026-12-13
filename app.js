"use strict";

const screens = [
  "login-screen",
  "forgot-screen",
  "otp-screen",
  "new-password-screen"
];

function showScreen(screenId) {
  screens.forEach((id) => {
    const screen = document.getElementById(id);
    if (screen) screen.hidden = id !== screenId;
  });
}

const loginForm = document.getElementById("login-form");

if (loginForm) {
  const savedPassword = sessionStorage.getItem("demoPassword") || "Test@123";

  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const officerId = document.getElementById("officer-id").value.trim();
    const password = document.getElementById("password").value;
    const message = document.getElementById("login-message");

    if (officerId === "officer01" && password === savedPassword) {
      sessionStorage.setItem("demoLoggedIn", "true");
      window.location.href = "dashboard.html";
    } else {
      message.textContent = "Officer ID or password is incorrect.";
    }
  });

  document.getElementById("show-forgot").addEventListener("click", (event) => {
    event.preventDefault();
    showScreen("forgot-screen");
  });

  document.querySelectorAll("[data-back-login]").forEach((button) => {
    button.addEventListener("click", () => showScreen("login-screen"));
  });

  document.getElementById("forgot-form").addEventListener("submit", (event) => {
    event.preventDefault();

    const officerId = document.getElementById("reset-officer-id").value.trim();
    const message = document.getElementById("forgot-message");

    if (officerId !== "officer01") {
      message.textContent = "That demo Officer ID was not found.";
      return;
    }

    const otp = String(Math.floor(100000 + Math.random() * 900000));
    sessionStorage.setItem("demoOtp", otp);
    document.getElementById("demo-otp").textContent =
      `Demo OTP: ${otp}`;
    showScreen("otp-screen");
  });

  document.getElementById("otp-form").addEventListener("submit", (event) => {
    event.preventDefault();

    const enteredOtp = document.getElementById("otp").value.trim();
    const savedOtp = sessionStorage.getItem("demoOtp");
    const message = document.getElementById("otp-message");

    if (enteredOtp !== savedOtp) {
      message.textContent = "That OTP is incorrect. Please try again.";
      return;
    }

    showScreen("new-password-screen");
  });

  document.getElementById("new-password-form").addEventListener("submit", (event) => {
    event.preventDefault();

    const newPassword = document.getElementById("new-password").value;
    const confirmPassword = document.getElementById("confirm-password").value;
    const message = document.getElementById("password-message");

    if (newPassword !== confirmPassword) {
      message.textContent = "The passwords do not match.";
      return;
    }

    sessionStorage.setItem("demoPassword", newPassword);
    sessionStorage.removeItem("demoOtp");
    message.textContent = "Password changed for this demo. Return to sign in.";
  });
}

if (document.body.dataset.page === "dashboard") {
  if (sessionStorage.getItem("demoLoggedIn") !== "true") {
    window.location.replace("login.html");
  }

  document.getElementById("sign-out").addEventListener("click", () => {
    sessionStorage.removeItem("demoLoggedIn");
    window.location.href = "login.html";
  });
}