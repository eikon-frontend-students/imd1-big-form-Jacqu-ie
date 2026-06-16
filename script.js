/* AI help */
/* Initialize EmailJS */
emailjs.init("LwrcD-BRQKRmT5cQk");

/* Handle form submission */
document.getElementById("love-form").addEventListener("submit", function (e) {
  e.preventDefault();

  emailjs.sendForm("service_z7kiv9d", "template_gxr2hsj", this).then(
    () => {
      console.log("Email sent!");

      // show success screen
      document
        .querySelectorAll(".step")
        .forEach((s) => s.classList.remove("active"));
      document.querySelector(".success-message").classList.add("active");
    },
    (error) => {
      console.log("FAILED...", error);
      alert("Something went wrong");
    },
  );
});

emailjs.sendForm(
  "service_z7kiv9d",
  "template_gxr2hsj",
  document.getElementById("love-form"),
);
/* Show the color in mail */
function hueToHex(h) {
  const color = `hsl(${h}, 80%, 55%)`;

  // create temp element to convert
  const el = document.createElement("div");
  el.style.color = color;
  document.body.appendChild(el);

  const rgb = getComputedStyle(el).color;
  document.body.removeChild(el);

  const result = rgb.match(/\d+/g).map(Number);

  return `rgb(${result[0]}, ${result[1]}, ${result[2]})`;
}
const hue = document.getElementById("hue").value;
const color = hueToHex(hue);
emailjs.send("service_xxx", "template_xxx", {
  hue: hue,
  color: color,
});

/* Swithing steps */

const steps = document.querySelectorAll(".step");
let current = 0;

function showStep(index) {
  steps.forEach((step) => step.classList.remove("active"));
  steps[index].classList.add("active");
}
function updateRequiredFields() {
  steps.forEach((step, i) => {
    const inputs = step.querySelectorAll("input");

    inputs.forEach((input) => {
      input.disabled = i !== current;
    });
  });
}
/* Next/Back buttons*/
function nextStep() {
  const currentStep = steps[current];
  const requiredInputs = currentStep.querySelectorAll("input[required]");

  for (const input of requiredInputs) {
    if (!input.checkValidity()) {
      input.reportValidity();
      return;
    }
  }
  const checkboxes = currentStep.querySelectorAll('input[name="affection"]');

  if (checkboxes.length > 0) {
    const oneChecked = [...checkboxes].some((cb) => cb.checked);

    if (!oneChecked) {
      alert("Please select at least one way you show affection.");
      return;
    }
  }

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
//Close success message and reset form//
const closeBtn = document.querySelector(".close-btn");

closeBtn.addEventListener("click", () => {
  // cacher le message de succès
  document.querySelector(".success-message").classList.remove("active");

  // revenir au début
  current = 0;
  showStep(current);

  //  vider le formulaire
  document.getElementById("love-form").reset();
});
uploadState.style.display = "flex";
previewState.style.display = "none";

previewImg.src = "";
previewImg.style.display = "none";

fileStatus.textContent = "No file selected";
