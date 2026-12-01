const el = (id) => document.getElementById(id);

const nameInput = el("nameInput");
const titleInput = el("titleInput");
const emailInput = el("emailInput");
const phoneInput = el("phoneInput");
const locationInput = el("locationInput");
const websiteInput = el("websiteInput");
const summaryInput = el("summaryInput");
const skillsInput = el("skillsInput");
const expInput = el("expInput");
const eduInput = el("eduInput");

const accentInput = el("accentInput");
const bgInput = el("bgInput");
const textInput = el("textInput");

const resetBtn = el("resetBtn");

function renderSkills(){
  const list = el("cvSkills");
  list.innerHTML = "";

  const skills = skillsInput.value
    .split(",")
    .map(s => s.trim())
    .filter(Boolean);

  skills.forEach(skill => {
    const li = document.createElement("li");
    li.textContent = skill;
    list.appendChild(li);
  });
}

function updateCV(){
  el("cvName").textContent = nameInput.value;
  el("cvTitle").textContent = titleInput.value;
  el("cvEmail").textContent = emailInput.value;
  el("cvPhone").textContent = phoneInput.value;
  el("cvLocation").textContent = locationInput.value;
  el("cvWebsite").textContent = websiteInput.value;
  el("cvSummary").textContent = summaryInput.value;

  el("cvExp").textContent = expInput.value;
  el("cvEdu").textContent = eduInput.value;

  renderSkills();
}

function updateTheme(){
  document.documentElement.style.setProperty("--accent", accentInput.value);
  document.documentElement.style.setProperty("--bg", bgInput.value);
  document.documentElement.style.setProperty("--text", textInput.value);
}

[nameInput, titleInput, emailInput, phoneInput, locationInput, websiteInput, summaryInput, skillsInput, expInput, eduInput]
  .forEach(input => input.addEventListener("input", updateCV));

[accentInput, bgInput, textInput].forEach(input => input.addEventListener("input", updateTheme));

resetBtn.addEventListener("click", () => {
  accentInput.value = accentInput.defaultValue;
  bgInput.value = bgInput.defaultValue;
  textInput.value = textInput.defaultValue;
  updateTheme();
});

document.getElementById("downloadBtn").addEventListener("click", () => {
  const cv = document.getElementById("cv");

  const opt = {
    margin:       0.25,
    filename:     "My-CV.pdf",
    image:        { type: "jpeg", quality: 0.98 },
    html2canvas:  { scale: 2, useCORS: true },
    jsPDF:        { unit: "in", format: "a4", orientation: "portrait" }
  };

  html2pdf().set(opt).from(cv).save();
});

updateCV();
updateTheme();
