const photoInput = document.getElementById("test-photo");
const photoPreview = document.getElementById("photo-preview");
const previewArea = document.getElementById("preview-area");
const photoMessage = document.getElementById("photo-message");
const continueButton = document.getElementById("continue-button");
const removeButton = document.getElementById("remove-photo");

let selectedFile = null;
let previewUrl = null;

continueButton.disabled = true;

photoInput.addEventListener("change", () => {
  const file = photoInput.files[0];

  if (!file) return;

  const allowedTypes = ["image/png", "image/jpeg", "image/webp"];

  if (!allowedTypes.includes(file.type)) {
    showMessage("PNG, JPG, or WebP photo select pannunga.");
    photoInput.value = "";
    return;
  }

  if (file.size > 6 * 1024 * 1024) {
    showMessage("Photo size 6 MB-kulla irukkanum.");
    photoInput.value = "";
    return;
  }

  selectedFile = file;

  if (previewUrl) {
    URL.revokeObjectURL(previewUrl);
  }

  previewUrl = URL.createObjectURL(file);
  photoPreview.src = previewUrl;
  photoPreview.hidden = false;

  if (previewArea) previewArea.hidden = false;

  showMessage("Photo preview ready. Continue click pannunga.");
  continueButton.disabled = false;
});

continueButton.addEventListener("click", async () => {
  if (!selectedFile) {
    showMessage("Mudhal-la test photo select pannunga.");
    return;
  }

  continueButton.disabled = true;
  showMessage("Photo prepare aagudhu...");

  try {
    const savedPhoto = await compressPhoto(selectedFile);

    // Review page indha key-la irundhu photo-va load pannum
    sessionStorage.setItem("testPhoto", savedPhoto);

    window.location.href = "review-result.html";
  } catch (error) {
    showMessage("Photo save panna mudiyala. Inoru photo try pannunga.");
    continueButton.disabled = false;
  }
});

if (removeButton) {
  removeButton.addEventListener("click", () => {
    selectedFile = null;
    photoInput.value = "";
    photoPreview.src = "";
    photoPreview.hidden = true;
    if (previewArea) previewArea.hidden = true;
    continueButton.disabled = true;
    showMessage("Photo remove panniyachu.");
  });
}

function showMessage(message) {
  if (photoMessage) {
    photoMessage.textContent = message;
  }
}

function compressPhoto(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      const image = new Image();

      image.onload = () => {
        const maxSize = 1400;
        const scale = Math.min(
          1,
          maxSize / Math.max(image.width, image.height)
        );

        const canvas = document.createElement("canvas");
        canvas.width = Math.round(image.width * scale);
        canvas.height = Math.round(image.height * scale);

        const context = canvas.getContext("2d");
        context.drawImage(image, 0, 0, canvas.width, canvas.height);

        resolve(canvas.toDataURL("image/jpeg", 0.75));
      };

      image.onerror = reject;
      image.src = reader.result;
    };

    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}