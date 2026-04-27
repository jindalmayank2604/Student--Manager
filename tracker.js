const taskForm = document.querySelector("#taskForm");
const formTitle = document.querySelector("#formTitle");
const taskTitle = document.querySelector("#taskTitle");
const taskType = document.querySelector("#taskType");
const taskDeadline = document.querySelector("#taskDeadline");
const taskNotes = document.querySelector("#taskNotes");
const cancelEditButton = document.querySelector("#cancelEditButton");
const taskList = document.querySelector("#taskList");
const emptyState = document.querySelector("#emptyState");
const totalCount = document.querySelector("#totalCount");
const completedCount = document.querySelector("#completedCount");
const syncStatus = document.querySelector("#syncStatus");
const userBadge = document.querySelector("#userBadge");
const signOutButton = document.querySelector("#signOutButton");
const taskMessage = document.querySelector("#taskMessage");
const filterButtons = document.querySelectorAll(".filter-button");
const priorityLabels = {
  high: "High Priority",
  medium: "Medium Priority",
  low: "Low Priority",
};

let session = PlannerFirebase.getSession();
let tasks = [];
let currentFilter = "all";
let editingTaskId = null;
let unsubscribeTasks = null;
let priorityTimer = null;

function setTaskMessage(message, state = "") {
  taskMessage.textContent = message;
  taskMessage.className = `status-message tracker-message ${state}`.trim();
}

function setSyncStatus(message) {
  syncStatus.textContent = message;
}

function localTasksKey() {
  return PlannerFirebase.tasksKey(session.uid);
}

function pendingQueueKey() {
  return PlannerFirebase.queueKey(session.uid);
}

function readLocalTasks() {
  return PlannerFirebase.readJson(localTasksKey(), []);
}

function saveLocalTasks(nextTasks) {
  PlannerFirebase.writeJson(localTasksKey(), nextTasks);
}

function readPendingQueue() {
  return PlannerFirebase.readJson(pendingQueueKey(), []);
}

function savePendingQueue(queue) {
  PlannerFirebase.writeJson(pendingQueueKey(), queue);
}

function createId() {
  return window.crypto && typeof window.crypto.randomUUID === "function"
    ? window.crypto.randomUUID()
    : `task-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function deadlineTime(task) {
  if (!task.deadline) {
    return Number.POSITIVE_INFINITY;
  }

  const value = new Date(task.deadline).getTime();
  return Number.isNaN(value) ? Number.POSITIVE_INFINITY : value;
}

function timeRemainingMs(task) {
  return deadlineTime(task) - Date.now();
}

function getPriority(task) {
  const remaining = timeRemainingMs(task);

  if (!Number.isFinite(remaining) || remaining > 3 * 24 * 60 * 60 * 1000) {
    return "low";
  }

  if (remaining <= 24 * 60 * 60 * 1000) {
    return "high";
  }

  return "medium";
}

function priorityRank(task) {
  const priority = getPriority(task);
  if (priority === "high") {
    return 0;
  }
  if (priority === "medium") {
    return 1;
  }
  return 2;
}

function sortByUrgency(taskList) {
  return [...taskList].sort((a, b) => {
    const priorityDifference = priorityRank(a) - priorityRank(b);
    return priorityDifference || deadlineTime(a) - deadlineTime(b);
  });
}

function deadlineForInput(dateValue) {
  if (!dateValue) {
    return "";
  }

  if (dateValue.length === 10) {
    return `${dateValue}T23:59`;
  }

  return dateValue.slice(0, 16);
}

function formatDeadline(dateValue) {
  if (!dateValue) {
    return "No deadline";
  }

  const deadline = new Date(dateValue);
  if (Number.isNaN(deadline.getTime())) {
    return "Invalid deadline";
  }

  const difference = deadline.getTime() - Date.now();
  const absDifference = Math.abs(difference);
  const hours = Math.floor(absDifference / 3600000);
  const minutes = Math.max(1, Math.round((absDifference % 3600000) / 60000));
  const dateLabel = deadline.toLocaleString([], {
    dateStyle: "medium",
    timeStyle: "short",
  });

  if (difference < 0) {
    return `Overdue by ${hours}h ${minutes}m - ${dateLabel}`;
  }

  if (hours < 1) {
    return `Due in ${minutes}m - ${dateLabel}`;
  }

  if (hours < 72) {
    return `Due in ${hours}h ${minutes}m - ${dateLabel}`;
  }

  const days = Math.floor(hours / 24);
  return `Due in ${days} day${days === 1 ? "" : "s"} - ${dateLabel}`;
}

function taskToFirestore(task) {
  return {
    title: task.title,
    type: task.type,
    notes: task.notes || "",
    deadline: task.deadline || "",
    completed: Boolean(task.completed),
    createdAt: task.createdAt || new Date().toISOString(),
    updatedAt: task.updatedAt || new Date().toISOString(),
    syncedAt: PlannerFirebase.serverTimestamp(),
  };
}

function taskFromFirestore(doc) {
  const data = doc.data();
  return {
    id: doc.id,
    title: data.title || "",
    type: data.type || "Assignment",
    notes: data.notes || "",
    deadline: data.deadline || "",
    completed: Boolean(data.completed),
    createdAt: data.createdAt || new Date().toISOString(),
    updatedAt: data.updatedAt || new Date().toISOString(),
  };
}

function applyPending(cloudTasks, queue) {
  const map = new Map(cloudTasks.map((task) => [task.id, task]));

  queue.forEach((operation) => {
    if (operation.type === "delete") {
      map.delete(operation.id);
      return;
    }
    map.set(operation.task.id, operation.task);
  });

  return sortByUrgency(Array.from(map.values()));
}

function queueOperation(operation) {
  const queue = readPendingQueue().filter((item) => item.id !== operation.id);
  queue.push(operation);
  savePendingQueue(queue);
}

function visibleTasks() {
  if (currentFilter === "active") {
    return tasks.filter((task) => !task.completed);
  }

  if (currentFilter === "completed") {
    return tasks.filter((task) => task.completed);
  }

  return tasks;
}

function renderTasks() {
  const filteredTasks = sortByUrgency(visibleTasks());
  taskList.innerHTML = "";

  if (!filteredTasks.length) {
    totalCount.textContent = tasks.length;
    completedCount.textContent = tasks.filter((task) => task.completed).length;
    emptyState.classList.add("visible");
    return;
  }

  filteredTasks.forEach((task) => {
    const item = document.createElement("li");
    const priority = getPriority(task);
    item.className = `task-card${task.completed ? " completed" : ""}`;
    item.innerHTML = `
      <input class="task-check" type="checkbox" ${task.completed ? "checked" : ""} />
      <div>
        <h3 class="task-title"></h3>
        ${task.notes ? '<p class="task-notes"></p>' : ""}
        <div class="task-meta">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
      <div class="task-actions">
        <button class="task-action edit" type="button">Edit</button>
        <button class="task-action delete" type="button">Delete</button>
      </div>
    `;

    item.querySelector(".task-title").textContent = task.title;
    item.querySelector(".task-meta span:first-child").textContent = task.type;
    item.querySelector(".task-meta span:nth-child(2)").textContent = formatDeadline(task.deadline);
    const priorityTag = item.querySelector(".task-meta span:last-child");
    priorityTag.textContent = priorityLabels[priority];
    priorityTag.className = `priority-tag priority-tag-${priority}`;

    const notesElement = item.querySelector(".task-notes");
    if (notesElement) {
      notesElement.textContent = task.notes;
    }

    item.querySelector(".task-check").addEventListener("change", () => toggleTask(task.id));
    item.querySelector(".edit").addEventListener("click", () => startEditing(task.id));
    item.querySelector(".delete").addEventListener("click", () => deleteTask(task.id));
    taskList.appendChild(item);
  });

  totalCount.textContent = tasks.length;
  completedCount.textContent = tasks.filter((task) => task.completed).length;
  emptyState.classList.remove("visible");
}

function persistTasks(nextTasks) {
  tasks = sortByUrgency(nextTasks);
  saveLocalTasks(tasks);
  renderTasks();
}

function upsertTask(task) {
  const nextTasks = tasks.some((item) => item.id === task.id)
    ? tasks.map((item) => (item.id === task.id ? task : item))
    : [task, ...tasks];

  persistTasks(nextTasks);
  queueOperation({ type: "set", id: task.id, task });
  syncPendingChanges();
}

function resetForm() {
  editingTaskId = null;
  taskForm.reset();
  formTitle.textContent = "Add task";
  cancelEditButton.classList.add("hidden");
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = taskTitle.value.trim();
  const notes = taskNotes.value.trim();

  if (!title) {
    setTaskMessage("Please enter a task name.", "error");
    taskTitle.focus();
    return;
  }

  if (!taskDeadline.value) {
    setTaskMessage("Please choose a deadline date and time.", "error");
    taskDeadline.focus();
    return;
  }

  const existingTask = tasks.find((task) => task.id === editingTaskId);
  const now = new Date().toISOString();
  const task = {
    id: existingTask ? existingTask.id : createId(),
    title,
    type: taskType.value,
    deadline: taskDeadline.value,
    notes,
    completed: existingTask ? existingTask.completed : false,
    createdAt: existingTask ? existingTask.createdAt : now,
    updatedAt: now,
  };

  upsertTask(task);
  resetForm();
  setTaskMessage("Task saved.", "success");
});

function startEditing(taskId) {
  const task = tasks.find((item) => item.id === taskId);
  if (!task) {
    return;
  }

  editingTaskId = task.id;
  formTitle.textContent = "Update task";
  taskTitle.value = task.title;
  taskType.value = task.type;
  taskDeadline.value = deadlineForInput(task.deadline);
  taskNotes.value = task.notes;
  cancelEditButton.classList.remove("hidden");
  taskTitle.focus();
}

cancelEditButton.addEventListener("click", resetForm);

function toggleTask(taskId) {
  const task = tasks.find((item) => item.id === taskId);
  if (!task) {
    return;
  }

  upsertTask({
    ...task,
    completed: !task.completed,
    updatedAt: new Date().toISOString(),
  });
}

function deleteTask(taskId) {
  persistTasks(tasks.filter((task) => task.id !== taskId));
  queueOperation({ type: "delete", id: taskId });
  syncPendingChanges();
  setTaskMessage("Task deleted.", "success");
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    renderTasks();
  });
});

async function canUseCloud() {
  if (!navigator.onLine || session.localOnly || !PlannerFirebase.db()) {
    return false;
  }

  const auth = PlannerFirebase.auth();
  return Boolean(auth && auth.currentUser && auth.currentUser.uid === session.uid);
}

async function syncPendingChanges() {
  const queue = readPendingQueue();

  if (!queue.length) {
    setSyncStatus(session.localOnly ? "Local guest mode" : "Cloud sync on");
    return;
  }

  if (!(await canUseCloud())) {
    setSyncStatus("Saved locally - waiting for cloud");
    return;
  }

  const collection = PlannerFirebase.taskCollection(session.uid);
  const remaining = [...queue];
  setSyncStatus("Syncing local changes...");

  while (remaining.length) {
    const operation = remaining[0];
    try {
      if (operation.type === "delete") {
        await collection.doc(operation.id).delete();
      } else {
        await collection.doc(operation.id).set(taskToFirestore(operation.task));
      }
      remaining.shift();
      savePendingQueue(remaining);
    } catch (error) {
      console.warn("Task sync failed:", error);
      setSyncStatus("Saved locally - cloud unavailable");
      return;
    }
  }

  setSyncStatus("Cloud sync on");
}

function watchCloudTasks() {
  if (session.localOnly || !PlannerFirebase.db()) {
    setSyncStatus("Local guest mode");
    return;
  }

  if (unsubscribeTasks) {
    unsubscribeTasks();
  }

  unsubscribeTasks = PlannerFirebase.taskCollection(session.uid)
    .orderBy("createdAt", "desc")
    .onSnapshot(
      (snapshot) => {
        const cloudTasks = snapshot.docs.map(taskFromFirestore);
        persistTasks(applyPending(cloudTasks, readPendingQueue()));
        syncPendingChanges();
      },
      (error) => {
        console.warn("Cloud listener failed:", error);
        setSyncStatus("Saved locally - cloud unavailable");
      }
    );
}

async function upgradeLocalGuestIfPossible() {
  if (!session.localOnly || session.mode !== "guest" || !navigator.onLine) {
    return;
  }

  const auth = PlannerFirebase.auth();
  if (!auth) {
    return;
  }

  try {
    const oldUid = session.uid;
    const result = await auth.signInAnonymously();
    session = {
      uid: result.user.uid,
      email: "",
      name: "Guest Student",
      mode: "guest",
      localOnly: false,
    };
    PlannerFirebase.saveSession(session);
    PlannerFirebase.writeJson(PlannerFirebase.tasksKey(session.uid), PlannerFirebase.readJson(PlannerFirebase.tasksKey(oldUid), []));
    PlannerFirebase.writeJson(PlannerFirebase.queueKey(session.uid), PlannerFirebase.readJson(PlannerFirebase.queueKey(oldUid), []));
    tasks = readLocalTasks();
    await PlannerFirebase.userDoc(session.uid).set(
      {
        name: session.name,
        email: "",
        mode: "guest",
        updatedAt: PlannerFirebase.serverTimestamp(),
      },
      { merge: true }
    );
    watchCloudTasks();
    syncPendingChanges();
  } catch {
    setSyncStatus("Local guest mode");
  }
}

async function bootstrap() {
  const auth = PlannerFirebase.auth();

  if (auth) {
    await new Promise((resolve) => {
      const unsubscribe = auth.onAuthStateChanged((user) => {
        if (user && (!session || !session.localOnly)) {
          session = {
            uid: user.uid,
            email: user.email || "",
            name: user.displayName || (user.isAnonymous ? "Guest Student" : "Student"),
            mode: user.isAnonymous ? "guest" : "account",
            localOnly: false,
          };
          PlannerFirebase.saveSession(session);
        }
        unsubscribe();
        resolve();
      });
    });
  }

  if (!session) {
    window.location.assign("login.html");
    return;
  }

  userBadge.textContent = `${session.name} ${session.localOnly ? "(local)" : ""}`;
  tasks = readLocalTasks();
  renderTasks();
  startPriorityTimer();
  watchCloudTasks();
  syncPendingChanges();
  upgradeLocalGuestIfPossible();

  if (auth) {
    auth.onAuthStateChanged((user) => {
      if (!user || !session || user.uid !== session.uid) {
        return;
      }

      session = {
        ...session,
        email: user.email || session.email || "",
        name: user.displayName || session.name,
        mode: user.isAnonymous ? "guest" : "account",
        localOnly: false,
      };
      PlannerFirebase.saveSession(session);
      userBadge.textContent = session.name;
      watchCloudTasks();
      syncPendingChanges();
    });
  }
}

window.addEventListener("online", () => {
  upgradeLocalGuestIfPossible();
  syncPendingChanges();
});

signOutButton.addEventListener("click", async () => {
  if (unsubscribeTasks) {
    unsubscribeTasks();
  }

  const auth = PlannerFirebase.auth();
  if (auth && auth.currentUser) {
    await auth.signOut();
  }

  PlannerFirebase.clearSession();
  window.location.assign("login.html");
});

bootstrap();

function startPriorityTimer() {
  if (priorityTimer) {
    clearInterval(priorityTimer);
  }

  priorityTimer = setInterval(renderTasks, 60000);
}
