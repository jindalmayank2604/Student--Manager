const firebaseConfig = {
  apiKey: "AIzaSyB2w9YiLiShYJS1jVM96HoyCE2svgefuoE",
  authDomain: "student-manager-b305b.firebaseapp.com",
  projectId: "student-manager-b305b",
  storageBucket: "student-manager-b305b.firebasestorage.app",
  messagingSenderId: "56421397662",
  appId: "1:56421397662:web:ba2441a4a4499014a1f78f",
  measurementId: "G-76YQCRRQX7",
};

const PlannerFirebase = (() => {
  const sessionKey = "ssp.session";
  const localGuestKey = "ssp.localGuestId";

  function init() {
    if (!window.firebase) {
      return false;
    }

    if (!firebase.apps.length) {
      firebase.initializeApp(firebaseConfig);
    }

    return true;
  }

  function auth() {
    return init() ? firebase.auth() : null;
  }

  function db() {
    return init() ? firebase.firestore() : null;
  }

  function serverTimestamp() {
    return firebase.firestore.FieldValue.serverTimestamp();
  }

  function userDoc(uid) {
    return db().collection("User").doc(uid);
  }

  function taskCollection(uid) {
    return userDoc(uid).collection("tasks");
  }

  function getSession() {
    try {
      return JSON.parse(localStorage.getItem(sessionKey));
    } catch {
      return null;
    }
  }

  function saveSession(session) {
    localStorage.setItem(sessionKey, JSON.stringify(session));
  }

  function clearSession() {
    localStorage.removeItem(sessionKey);
  }

  function getLocalGuestId() {
    let guestId = localStorage.getItem(localGuestKey);
    if (!guestId) {
      guestId = `guest-${Date.now()}-${Math.random().toString(16).slice(2)}`;
      localStorage.setItem(localGuestKey, guestId);
    }
    return guestId;
  }

  function makeLocalGuestSession() {
    return {
      uid: getLocalGuestId(),
      email: "",
      name: "Guest Student",
      mode: "guest",
      localOnly: true,
    };
  }

  function tasksKey(uid) {
    return `ssp.tasks.${uid}`;
  }

  function queueKey(uid) {
    return `ssp.pending.${uid}`;
  }

  function readJson(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(key)) || fallback;
    } catch {
      return fallback;
    }
  }

  function writeJson(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  return {
    init,
    auth,
    db,
    serverTimestamp,
    userDoc,
    taskCollection,
    getSession,
    saveSession,
    clearSession,
    makeLocalGuestSession,
    tasksKey,
    queueKey,
    readJson,
    writeJson,
  };
})();
