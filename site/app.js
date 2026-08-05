// Landing gate: the secret key is "Teletubby".
// Wrong key -> flag it. Correct key -> remove the input and ask where to go.

const SECRET_KEY = "teletubby";

const form = document.getElementById("gate-form");
const input = document.getElementById("key-input");
const errorEl = document.getElementById("key-error");
const success = document.getElementById("success");

function flagWrongKey() {
  errorEl.textContent = "that's not the key — try again \u2726";
  errorEl.classList.add("is-visible");
  form.classList.add("is-wrong");
  input.setAttribute("aria-invalid", "true");
  input.select();

  // restart the shake animation on repeated wrong tries
  form.classList.remove("is-wrong");
  // force reflow so the animation can replay
  void form.offsetWidth;
  form.classList.add("is-wrong");
}

function unlock() {
  errorEl.classList.remove("is-visible");
  errorEl.textContent = "";
  input.removeAttribute("aria-invalid");

  // fade the form out, then remove it and reveal the question
  form.classList.add("fade-out");

  const reveal = () => {
    form.classList.add("is-hidden");
    success.classList.remove("is-hidden");
    success.setAttribute("aria-hidden", "false");
    // trigger the rise-in animation on the revealed block
    success.classList.add("animate-in");
    // move focus so screen readers land on the new content
    success.setAttribute("tabindex", "-1");
    success.focus({ preventScroll: true });
  };

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) {
    reveal();
  } else {
    form.addEventListener("animationend", reveal, { once: true });
    // fallback in case animationend doesn't fire
    setTimeout(() => {
      if (!form.classList.contains("is-hidden")) reveal();
    }, 500);
  }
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
