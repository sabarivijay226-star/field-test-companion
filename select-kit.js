"use strict";

const kitForm = document.querySelector("#kit-form");

kitForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const selectedKit = document.querySelector(
    'input[name="kitCategory"]:checked'
  );

  const message = document.querySelector("#selection-message");

  if (!selectedKit) {
    message.textContent = "Please select a test kit category.";
    return;
  }

  sessionStorage.setItem("selectedKitCategory", selectedKit.value);
  window.location.href = "kit-instructions.html";
});