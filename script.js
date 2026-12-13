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
    if (screen) {
      screen.hidden = id !== screenId;
    }
  });
}

const loginForm = document.getElementById("login-form");

if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const officerId = document.getElementById("officer-id").value.trim();
    const password = document.getElementById("password").value;

    const expectedOfficerId =
      sessionStorage.getItem("registeredOfficerId") || "officer01";
    const expectedPassword =
      sessionStorage.getItem("registeredPassword") ||
      sessionStorage.getItem("demoPassword") ||
      "Test@123";

    const message = document.getElementById("login-message");

    if (officerId === expectedOfficerId && password === expectedPassword) {
      sessionStorage.setItem("demoLoggedIn", "true");
      window.location.href = "select-kit.html";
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

    const enteredId =
      document.getElementById("reset-officer-id").value.trim();
    const expectedId =
      sessionStorage.getItem("registeredOfficerId") || "officer01";
    const message = document.getElementById("forgot-message");

    if (enteredId !== expectedId) {
      message.textContent = "That Officer ID was not found.";
      return;
    }

    const otp = String(Math.floor(100000 + Math.random() * 900000));
    sessionStorage.setItem("demoOtp", otp);
    document.getElementById("demo-otp").textContent = `Demo OTP: ${otp}`;
    showScreen("otp-screen");
  });

  document.getElementById("otp-form").addEventListener("submit", (event) => {
    event.preventDefault();

    const enteredOtp = document.getElementById("otp").value.trim();
    const savedOtp = sessionStorage.getItem("demoOtp");
    const message = document.getElementById("otp-message");

    if (enteredOtp !== savedOtp) {
      message.textContent = "The OTP is incorrect. Please try again.";
      return;
    }

    showScreen("new-password-screen");
  });

  document
    .getElementById("new-password-form")
    .addEventListener("submit", (event) => {
      event.preventDefault();

      const newPassword = document.getElementById("new-password").value;
      const confirmPassword =
        document.getElementById("confirm-password").value;
      const message = document.getElementById("password-message");

      if (newPassword !== confirmPassword) {
        message.textContent = "The passwords do not match.";
        return;
      }

      sessionStorage.setItem("demoPassword", newPassword);
      sessionStorage.removeItem("demoOtp");
      message.textContent = "Password updated. Return to sign in.";
    });
}   