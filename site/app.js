// Landing gate: the secret key is "Teletubby".
// Wrong key -> flag it. Correct key -> reveal the destinations.
// Destinations (Menu / Checklist / Provided items) are in-page views, so switching
// between them and going "back" is instant and flash-free (no full page navigation).

const SECRET_KEY = "teletubby";
const STORE_KEY = "august-unlocked";

// One of these greetings is picked at random on each visit.
const WELCOMES = [
  { line1: "Welcome To The", line2: "Best Girlfriend Ever" },
  { line1: "Welcome", line2: "Teletubby" },
  { line1: "Welcome", line2: "August Visitor" },
];

const welcomeLine1 = document.getElementById("welcome-line1");
const welcomeLine2 = document.getElementById("welcome-line2");
const welcomePick = WELCOMES[Math.floor(Math.random() * WELCOMES.length)];
if (welcomeLine1 && welcomeLine2) {
  welcomeLine1.textContent = welcomePick.line1;
  welcomeLine2.textContent = welcomePick.line2;
  document.title = `${welcomePick.line1} ${welcomePick.line2}`;
}

const form = document.getElementById("gate-form");
const input = document.getElementById("key-input");
const errorEl = document.getElementById("key-error");
const views = Array.from(document.querySelectorAll(".view"));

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

const requestForm = document.getElementById("request-form");
const requestInput = document.getElementById("request-input");
const requestResponse = document.getElementById("request-response");
const requestSubmitBtn = requestForm.querySelector('button[type="submit"]');
const FORMSPREE_ENDPOINT = "https://formspree.io/f/xrpzbkqv";

// Spotify embed for "Our playlist". Replace with your track or playlist:
//   track:    https://open.spotify.com/embed/track/<ID>
//   playlist: https://open.spotify.com/embed/playlist/<ID>
const SONG_EMBED =
  "https://open.spotify.com/embed/playlist/3QS3lXiFIgxFjLpU5fPKRs?utm_source=generator";
const player = document.getElementById("spotify-player");

// Load the player only while its view is open; reset on leave so audio
// doesn't keep playing from a hidden iframe.
function syncPlayer(activeViewId) {
  if (!player) return;
  const wantSrc = activeViewId === "view-song" ? SONG_EMBED : "about:blank";
  if (player.getAttribute("src") !== wantSrc) player.setAttribute("src", wantSrc);
}

function resetRequest() {
  requestForm.reset();
  requestResponse.textContent = "";
  requestResponse.className = "request__response";
}

// Show one view, hide the rest, and replay its rise-in animation.
function showView(id, { animate = true } = {}) {
  const target = document.getElementById(id);
  if (!target) return;

  if (id === "view-request") resetRequest();
  syncPlayer(id);

  views.forEach((v) => {
    if (v !== target) v.classList.add("is-hidden");
  });
  target.classList.remove("is-hidden");

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (animate && !reduced) {
    // restart animation on the animated children of this view
    target.querySelectorAll(".animate-in").forEach((el) => {
      el.style.animation = "none";
      void el.offsetWidth; // reflow
      el.style.animation = "";
    });
  }

  // once we've taken control, drop the pre-paint hint so future views animate normally
  document.documentElement.classList.remove("is-returning");

  if (id !== "gate-form") target.focus({ preventScroll: true });
}

function flagWrongKey() {
  errorEl.textContent = "that's not the key — try again \u2726";
  errorEl.classList.add("is-visible");
  input.setAttribute("aria-invalid", "true");
  input.select();

  form.classList.remove("is-wrong");
  void form.offsetWidth; // force reflow so the animation can replay
  form.classList.add("is-wrong");
}

function unlock() {
  errorEl.classList.remove("is-visible");
  errorEl.textContent = "";
  input.removeAttribute("aria-invalid");
  rememberUnlocked();
  showView("view-home");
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

// wire up destination + back buttons (any element with data-view)
document.querySelectorAll("[data-view]").forEach((el) => {
  el.addEventListener("click", () => showView(el.dataset.view));
});

// "Make a request" form: "car" -> you're a thief (local joke);
// anything else -> POST to Formspree so it lands in your inbox.
requestForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const request = requestInput.value.trim();
  if (!request) return;

  if (request.toLowerCase() === "car") {
    requestResponse.textContent = "you're a thief";
    requestResponse.className = "request__response is-visible is-thief";
    return;
  }

  requestSubmitBtn.disabled = true;
  requestResponse.textContent = "sending\u2026";
  requestResponse.className = "request__response is-visible";

  try {
    const res = await fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        request,
        _subject: "New request from the site",
      }),
    });

    if (!res.ok) throw new Error("Formspree rejected the submission");

    requestResponse.textContent = "request received — I'll see what I can do \u2726";
    requestResponse.className = "request__response is-visible is-ok";
    requestForm.reset();
  } catch {
    requestResponse.textContent = "couldn't send — try again in a moment";
    requestResponse.className = "request__response is-visible is-thief";
  } finally {
    requestSubmitBtn.disabled = false;
  }
});

// ---------- packing checklist (persisted in localStorage) ----------

const PACK_STORE_KEY = "august-pack-checklist";
const packBoxes = Array.from(document.querySelectorAll(".pack-item__box[data-pack-id]"));
const packProgress = document.getElementById("pack-progress");

function readPackState() {
  try {
    const raw = localStorage.getItem(PACK_STORE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function writePackState(state) {
  try {
    localStorage.setItem(PACK_STORE_KEY, JSON.stringify(state));
  } catch {
    /* storage unavailable — checklist still works for the session */
  }
}

function updatePackProgress() {
  if (!packProgress) return;
  const total = packBoxes.length;
  const packed = packBoxes.filter((box) => box.checked).length;
  packProgress.textContent =
    packed === total && total > 0
      ? "all packed — you're ready \u2726"
      : `packed ${packed} of ${total}`;
}

function initPackChecklist() {
  if (!packBoxes.length) return;

  const state = readPackState();
  packBoxes.forEach((box) => {
    const id = box.dataset.packId;
    box.checked = Boolean(state[id]);
    box.addEventListener("change", () => {
      const next = readPackState();
      next[id] = box.checked;
      writePackState(next);
      updatePackProgress();
    });
  });
  updatePackProgress();
}

initPackChecklist();

// if already unlocked this session, land on the destinations (no gate, no animation)
if (isUnlocked()) {
  showView("view-home", { animate: false });
}
