"use strict";

const categoryHeadings = {
  "Infectious disease": "1. Infectious Disease Kits",
  "Reproductive and hormonal": "2. Reproductive & Hormonal Kits",
  "Chronic and wellness": "3. Chronic & Wellness Monitoring Kits",
  "Screening and specialized": "4. Screening & Specialized Kits"
};

async function showUploadedInstructions() {
  const title = document.querySelector("#kit-title");
  const textArea = document.querySelector("#kit-instructions-text");
  const error = document.querySelector("#load-error");

  const selectedCategory = sessionStorage.getItem("selectedKitCategory");
  const selectedHeading = categoryHeadings[selectedCategory];

  if (!selectedHeading) {
    window.location.replace("select-kit.html");
    return;
  }

  title.textContent = selectedCategory;

  try {
    const response = await fetch("kit-instructions.txt");

    if (!response.ok) {
      throw new Error("Instructions file was not found.");
    }

    const instructions = (await response.text()).replace(/\r\n/g, "\n");
    const start = instructions.toLowerCase().indexOf(
      selectedHeading.toLowerCase()
    );

    if (start === -1) {
      throw new Error("Selected category heading was not found.");
    }

    const otherHeadings = Object.values(categoryHeadings)
      .map((heading) => instructions.toLowerCase().indexOf(
        heading.toLowerCase(),
        start + selectedHeading.length
      ))
      .filter((position) => position !== -1);

    const end = otherHeadings.length > 0
      ? Math.min(...otherHeadings)
      : instructions.length;

    textArea.textContent = instructions.slice(start, end).trim();
  } catch (errorDetails) {
    textArea.hidden = true;
    error.hidden = false;
  }
}

showUploadedInstructions();