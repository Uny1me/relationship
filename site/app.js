// Landing gate: the secret key is "Teletubby".
// Wrong key -> flag it. Correct key -> remove the input and show the destinations.

const SECRET_KEY = "teletubby";
const STORE_KEY = "august-unlocked";

const form = document.getElementById("gate-form");
const input = document.getElementById("key-input");
const errorEl = document.getElementById("key-error");
const success = document.getElementById("success");

function isUnlocked() {
  try {
    return sessionStorage.getItem(STORE_KEY) === "1";
  } catch {
    return false;
  }
}

function rememberUnlocked() {
  try {
    sessionStorage.setItem(STORE_KEY, "1");
  } catch {
    /* storage unavailable (e.g. private mode) — fine, just no persistence */
  }
}

function revealSuccess() {
  form.classList.add("is-hidden");
  success.classList.remove("is-hidden");
  success.setAttribute("aria-hidden", "false");
  success.setAttribute("tabindex", "-1");
  success.focus({ preventScroll: true });
}

function flagWrongKey() {
  errorEl.textContent = "that's not the key — try again \u2726";
  errorEl.classList.add("is-visible");
  input.setAttribute("aria-invalid", "true");
  input.select();

  // restart the shake animation on repeated wrong tries
  form.classList.remove("is-wrong");
  void form.offsetWidth; // force reflow so the animation can replay
  form.classList.add("is-wrong");
}

function unlock() {
  errorEl.classList.remove("is-visible");
  errorEl.textContent = "";
  input.removeAttribute("aria-invalid");
  rememberUnlocked();

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) {
    revealSuccess();
    return;
  }

  // fade the form out, then remove it and reveal the destinations
  form.classList.add("fade-out");
  form.addEventListener("animationend", revealSuccess, { once: true });
  // fallback in case animationend doesn't fire
  setTimeout(() => {
    if (!form.classList.contains("is-hidden")) revealSuccess();
  }, 500);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = input.value.trim().toLowerCase();
  if (value === SECRET_KEY) {
    unlock();
  } else {
    flagWrongKey();
  }
});

// clear the flag as soon as she starts editing again
input.addEventListener("input", () => {
  if (form.classList.contains("is-wrong")) {
    form.classList.remove("is-wrong");
    errorEl.classList.remove("is-visible");
    input.removeAttribute("aria-invalid");
  }
});

// if she already unlocked this session, skip the gate and show the destinations
if (isUnlocked()) {
  revealSuccess();
}
