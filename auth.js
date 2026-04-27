const tabs = document.querySelectorAll(".auth-tab");
const forms = document.querySelectorAll(".auth-form");
const loginForm = document.querySelector("#loginForm");
const signupForm = document.querySelector("#signupForm");
const guestButton = document.querySelector("#guestButton");
const statusMessage = document.querySelector("#statusMessage");

function setStatus(message, state = "") {
  statusMessage.textContent = message;
  statusMessage.className = `status-message ${state}`.trim();
}

function openTab(mode) {
  tabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.authTab === mode));
  forms.forEach((form) => form.classList.toggle("active", form.dataset.mode === mode));
  setStatus("");
}

function redirectToTracker() {
  window.location.assign("tracker.html");
}

async function saveProfile(session) {
  const db = PlannerFirebase.db();
  if (!db || session.localOnly) {
    return;
  }

  try {
    await PlannerFirebase.userDoc(session.uid).set(
      {
        email: session.email || "",
        name: session.name,
        mode: session.mode,
        updatedAt: PlannerFirebase.serverTimestamp(),
      },
      { merge: true }
    );
  } catch (error) {
    console.warn("Profile sync failed:", error);
  }
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => openTab(tab.dataset.authTab));
});

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const email = document.querySelector("#loginEmail").value.trim();
  const password = document.querySelector("#loginPassword").value.trim();

  if (!email || !password) {
    setStatus("Please enter your email and password.", "error");
    return;
  }

  const auth = PlannerFirebase.auth();
  if (!auth || !navigator.onLine) {
    setStatus("Cloud login is unavailable. Continue as guest for now.", "error");
    return;
  }

  try {
    setStatus("Signing in...");
    const result = await auth.signInWithEmailAndPassword(email, password);
    const session = {
      uid: result.user.uid,
      email: result.user.email || email,
      name: result.user.displayName || "Student",
      mode: "account",
      localOnly: false,
    };
    PlannerFirebase.saveSession(session);
    await saveProfile(session);
    redirectToTracker();
  } catch (error) {
    setStatus(error.message || "Login failed. Please try again.", "error");
  }
});

signupForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const name = document.querySelector("#signupName").value.trim();
  const email = document.querySelector("#signupEmail").value.trim();
  const password = document.querySelector("#signupPassword").value.trim();

  if (!name || !email || password.length < 6) {
    setStatus("Enter a name, valid email, and at least 6 password characters.", "error");
    return;
  }

  const auth = PlannerFirebase.auth();
  if (!auth || !navigator.onLine) {
    setStatus("Cloud sign-up is unavailable. Continue as guest for now.", "error");
    return;
  }

  try {
    setStatus("Creating account...");
    const result = await auth.createUserWithEmailAndPassword(email, password);
    await result.user.updateProfile({ displayName: name });
    const session = {
      uid: result.user.uid,
      email: result.user.email || email,
      name,
      mode: "account",
      localOnly: false,
    };
    PlannerFirebase.saveSession(session);
    await saveProfile(session);
    redirectToTracker();
  } catch (error) {
    setStatus(error.message || "Account creation failed. Please try again.", "error");
  }
});

guestButton.addEventListener("click", async () => {
  const auth = PlannerFirebase.auth();

  try {
    setStatus("Preparing guest workspace...");
    if (auth && navigator.onLine) {
      const result = await auth.signInAnonymously();
      const session = {
        uid: result.user.uid,
        email: "",
        name: "Guest Student",
        mode: "guest",
        localOnly: false,
      };
      PlannerFirebase.saveSession(session);
      await saveProfile(session);
      redirectToTracker();
      return;
    }
  } catch {
    // Fall through to local guest mode when Firebase Auth cannot be reached.
  }

  const session = PlannerFirebase.makeLocalGuestSession();
  PlannerFirebase.saveSession(session);
  redirectToTracker();
});
