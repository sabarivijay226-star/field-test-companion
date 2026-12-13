const kitNames = {
  infectious: "Infectious disease kits",
  reproductive: "Reproductive and hormonal kits",
  chronic: "Chronic and wellness kits",
  screening: "Screening and specialized kits"
};

const selectedKit = sessionStorage.getItem("selectedKitCategory");
const selectedKitElement = document.getElementById("selected-kit");
const photoPreview = document.getElementById("photo-preview");
const photoMessage = document.getElementById("photo-message");
const savedMessage = document.getElementById("saved-message");

selectedKitElement.textContent =
  kitNames[selectedKit] || selectedKit || "Not selected";

const savedPhoto = sessionStorage.getItem("testPhoto");

if (savedPhoto) {
  photoPreview.src = savedPhoto;
  photoPreview.hidden = false;
} else {
  photoMessage.textContent =
    "No photo was found. Return to the photo page and choose an image.";
}

document.getElementById("save-result").addEventListener("click", () => {
  const chosenResult = document.querySelector('input[name="result"]:checked');

  if (!chosenResult) {
    savedMessage.hidden = false;
    savedMessage.textContent = "Select a result before saving.";
    return;
  }

  sessionStorage.setItem("reviewedTestResult", chosenResult.value);
  savedMessage.hidden = false;
  savedMessage.textContent =
    `Preliminary result saved: ${chosenResult.value}.`;
});