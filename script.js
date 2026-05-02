const body = document.body;
const themeToggle = document.getElementById("themeToggle");
const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

const storedTheme = localStorage.getItem("portfolio-theme");
if (storedTheme === "light") {
  body.classList.add("light");
  if (themeToggle) themeToggle.textContent = "☀️";
}

themeToggle?.addEventListener("click", () => {
  body.classList.toggle("light");
  const isLight = body.classList.contains("light");
  if (themeToggle) themeToggle.textContent = isLight ? "☀️" : "🌙";
  localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
});

const revealElements = document.querySelectorAll(".reveal");

function revealNow(element) {
  element.classList.add("show");
}

function isRevealInView(element) {
  const rect = element.getBoundingClientRect();
  const vh = window.innerHeight || document.documentElement.clientHeight;
  return rect.top < vh && rect.bottom > 0;
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        revealNow(entry.target);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.05, rootMargin: "0px 0px 80px 0px" }
);

revealElements.forEach((element) => {
  if (isRevealInView(element)) {
    revealNow(element);
  } else {
    revealObserver.observe(element);
  }
});

const tabLearnings = document.getElementById("tab-learnings");
const tabCertifications = document.getElementById("tab-certifications");
const panelLearnings = document.getElementById("panel-learnings");
const panelCertifications = document.getElementById("panel-certifications");

function setAcademicTab(active) {
  if (!tabLearnings || !tabCertifications || !panelLearnings || !panelCertifications) return;
  const isLearnings = active === "learnings";
  tabLearnings.classList.toggle("is-active", isLearnings);
  tabCertifications.classList.toggle("is-active", !isLearnings);
  tabLearnings.setAttribute("aria-selected", String(isLearnings));
  tabCertifications.setAttribute("aria-selected", String(!isLearnings));
  panelLearnings.hidden = !isLearnings;
  panelCertifications.hidden = isLearnings;
  if (!isLearnings) {
    closeLearningModal();
  }
}

if (tabLearnings && tabCertifications && panelLearnings && panelCertifications) {
  tabLearnings.addEventListener("click", () => setAcademicTab("learnings"));
  tabCertifications.addEventListener("click", () => setAcademicTab("certifications"));
}

const learningModal = document.getElementById("learning-modal");
const learningModalBody = document.getElementById("learning-modal-body");
const learningModalDay = document.getElementById("learning-modal-day");
const learningModalTitle = document.getElementById("learning-modal-title");
const learningTriggers = document.querySelectorAll(".learning-card-trigger");

function openLearningModal(button) {
  const templateId = button.dataset.learningTemplate;
  const template = templateId ? document.getElementById(templateId) : null;
  if (!template || !learningModal || !learningModalBody || !learningModalDay || !learningModalTitle) {
    return;
  }

  learningModalDay.textContent =
    button.querySelector(".learning-day")?.textContent?.trim() ?? "";
  learningModalTitle.textContent =
    button.querySelector(".learning-card-title")?.textContent?.trim() ?? "";

  learningModalBody.replaceChildren();
  learningModalBody.appendChild(template.content.cloneNode(true));

  learningModal.removeAttribute("hidden");
  document.body.style.overflow = "hidden";

  learningModal.querySelector(".learning-modal-close")?.focus();
}

function closeLearningModal() {
  if (!learningModal || !learningModalBody) return;
  learningModal.setAttribute("hidden", "");
  learningModalBody.replaceChildren();
  document.body.style.overflow = "";
}

learningTriggers.forEach((btn) => {
  btn.addEventListener("click", () => openLearningModal(btn));
});

learningModal?.querySelector(".learning-modal-close")?.addEventListener("click", closeLearningModal);
learningModal?.querySelector("[data-close-learning-modal]")?.addEventListener("click", closeLearningModal);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && learningModal && !learningModal.hasAttribute("hidden")) {
    closeLearningModal();
  }
});
