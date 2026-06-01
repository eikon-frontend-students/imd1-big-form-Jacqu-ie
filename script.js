/* AI help */
/* Swithing steps */
const steps = document.querySelectorAll(".step");
let current = 0;

function showStep(index) {
  steps.forEach((step) => step.classList.remove("active"));
  steps[index].classList.add("active");
}
/* Next/Back buttons*/
function nextStep() {
  if (current < steps.length - 1) {
    current++;
    showStep(current);
  }
}
function prevStep() {
  if (current > 0) {
    current--;
    showStep(current);
  }
}
/* Preventing form submission */
document.getElementById("love-form").addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    e.preventDefault();
  }
});

/* Color picker */
const hueSlider = document.getElementById("hue");
const heartPreview = document.querySelector(".heart-preview");

function updateColor() {
  const hue = hueSlider.value;
  const color = `hsl(${hue}, 80%, 55%)`;

  heartPreview.style.background = color;
}

hueSlider.addEventListener("input", updateColor);
updateColor();

/*Slider progress*/
const moodSlider = document.getElementById("mood");

function updateSlider() {
  const value = moodSlider.value;
  const max = moodSlider.max;

  const percent = (value / max) * 100;

  moodSlider.style.background = `
    linear-gradient(
      to right,
    #7e160d 0%,
    #7e160d ${percent}%,
    transparent ${percent}%,
    transparent 100%

    )
  `;
}

updateSlider();

moodSlider.addEventListener("input", updateSlider);

/*File input preview*/
const fileInput = document.getElementById("photo");
const previewImg = document.getElementById("preview-img");
const fileStatus = document.getElementById("file-status");
const fileBox = document.querySelector(".file-input");

fileInput.addEventListener("change", () => {
  const file = fileInput.files[0];

  if (!file) return;

  // update text
  fileStatus.textContent = file.name;

  // visual state change
  fileBox.classList.add("has-file");

  // preview image
  if (file.type.startsWith("image/")) {
    const reader = new FileReader();

    reader.onload = (e) => {
      previewImg.src = e.target.result;
      previewImg.style.display = "block";
    };

    reader.readAsDataURL(file);
  }
});
// Hide file UI when a file is selected //
const input = document.getElementById("photo");

if (input) {
  input.addEventListener("change", () => {
    const file = input.files[0];
    if (!file) return;

    const previewImg = document.getElementById("preview-img");
    const fileStatus = document.getElementById("file-status");

    const uploadState = document.querySelector(".upload-state");
    const previewState = document.querySelector(".file-preview");

    const reader = new FileReader();

    reader.onload = (e) => {
      previewImg.src = e.target.result;
    };

    reader.readAsDataURL(file);

    fileStatus.textContent = file.name;

    uploadState.style.display = "none";
    previewState.style.display = "flex";
  });
}
//Disable required fields on hidden pages//
function updateRequiredFields() {
  steps.forEach((step, i) => {
    const inputs = step.querySelectorAll("input");

    inputs.forEach((input) => {
      if (i === current) {
        input.disabled = false;
      } else {
        input.disabled = true;
      }
    });
  });
}
//Submit form//
document.getElementById("love-form").addEventListener("submit", function () {
  // allow Web3Forms to handle it naturally
  console.log("form submitted");
});
