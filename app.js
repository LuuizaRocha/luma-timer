/* ================================================================
   LUMA — personalização
   Adicione wallpapers aqui: cada objeto precisa apenas de name e url.
   O LUMA cria um identificador único automaticamente para cada opção.
   ================================================================ */
const WALLPAPERS = [
  { name: "𐙚", url: "https://i.pinimg.com/1200x/5e/ae/5e/5eae5e653ea5d7ab83d468debaf6e51f.jpg" },
  { name: "𐙚", url: "https://i.pinimg.com/1200x/d2/9f/d5/d29fd566fea22be831c09505a36d0dad.jpg" },
  { name: "✿", url: "https://i.pinimg.com/1200x/82/2f/d2/822fd216d7f5dda1494c5bbc46d0f1b3.jpg" },
  { name: "☕︎", url: "https://i.pinimg.com/1200x/92/8e/ef/928eef345d8f6d62ec65a0fa47290efe.jpg" },
  { name: "ꫂ᭪݁", url: "https://i.pinimg.com/1200x/da/14/d5/da14d5305bc593db9b56a3644036cb02.jpg" },
  { name: "✿", url: "https://i.pinimg.com/736x/21/df/f9/21dff90c830abc44b35f9e104100645c.jpg" },
  { name: "☕︎", url: "https://i.pinimg.com/736x/2d/fa/df/2dfadfa35c3ef613c0f124416c7ad548.jpg" },
  { name: "𐙚", url: "https://i.pinimg.com/736x/30/58/50/3058501a0fec223a248f5aef51cf262d.jpg" },
  { name: "✿", url: "https://i.pinimg.com/736x/27/2a/6f/272a6f24a47f66576f1d25eecb12cab5.jpg" },
  { name: "☕︎", url: "https://i.pinimg.com/1200x/18/58/36/185836fd5620d1f89553b4737feac59b.jpg" }
];

// Keys exclusivos gerados pela posição evitam conflitos mesmo quando nomes se repetem.
const WALLPAPER_OPTIONS = WALLPAPERS.map((wallpaper, index) => ({
  ...wallpaper,
  key: `wallpaper-${String(index + 1).padStart(2, "0")}`
}));

const AMBIENT_SOUNDS = {
  rain: "https://sfxmint.com/dl/ambience-rain-63.mp3",
  ocean: "https://sfxmint.com/dl/ambience-ocean-53.mp3",
  forest: "https://sfxmint.com/dl/ambience-forest-55.mp3",
  fire: "https://sfxmint.com/dl/ambience-fireplace-03.mp3",
  cafe: "https://sfxmint.com/dl/cafe-interior-ambience-10.mp3"
};

const MODES = {
  focus: { label: "Foco", caption: "TEMPO DE FOCO", seconds: 25 * 60 },
  short: { label: "Pausa", caption: "PAUSA CURTA", seconds: 5 * 60 },
  long: { label: "Pausa longa", caption: "PAUSA LONGA", seconds: 15 * 60 }
};

const STORAGE_KEYS = {
  wallpaper: "luma-v3-wallpaper",
  transparent: "luma-v3-transparent",
  tasks: "luma-v3-tasks",
  sessions: "luma-v3-sessions",
  soundVolumes: "luma-v3-sound-volumes"
};

const $ = (id) => document.getElementById(id);
const safeGet = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch {
    return fallback;
  }
};
const safeSet = (key, value) => {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage may be unavailable */ }
};

// ------------------------------
// Wallpaper and glass appearance
// ------------------------------
function setWallpaper(key, persist = true) {
  const wallpaper = WALLPAPER_OPTIONS.find((item) => item.key === key) || WALLPAPER_OPTIONS[0];
  document.querySelector(".wallpaper").style.backgroundImage = `url("${wallpaper.url}")`;
  document.querySelectorAll(".wallpaper-option").forEach((button) => {
    const active = button.dataset.wallpaper === wallpaper.key;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  if (persist) safeSet(STORAGE_KEYS.wallpaper, wallpaper.key);
}

function renderWallpapers() {
  const container = $("wallpaper-options");
  container.replaceChildren();
  $("wallpaper-menu").querySelector(".menu-title").textContent = `Escolher wallpaper · ${WALLPAPER_OPTIONS.length}`;

  WALLPAPER_OPTIONS.forEach((wallpaper, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "wallpaper-option";
    button.dataset.wallpaper = wallpaper.key;
    button.title = `Wallpaper ${index + 1}`;
    button.style.backgroundImage = `url("${wallpaper.url}")`;
    button.setAttribute("aria-label", `Usar wallpaper ${index + 1}`);

    const label = document.createElement("span");
    label.textContent = wallpaper.name || `Wallpaper ${index + 1}`;
    button.append(label);

    // Se o host bloquear a imagem, a opção continua visível e sinaliza o problema.
    const checker = new Image();
    checker.onload = () => button.classList.remove("is-unavailable");
    checker.onerror = () => button.classList.add("is-unavailable");
    checker.src = wallpaper.url;

    button.addEventListener("click", () => {
      setWallpaper(wallpaper.key);
      $("wallpaper-menu").hidden = true;
      $("wallpaper-button").setAttribute("aria-expanded", "false");
    });
    container.append(button);
  });

  const savedKey = safeGet(STORAGE_KEYS.wallpaper, WALLPAPER_OPTIONS[0].key);
  const validSavedKey = WALLPAPER_OPTIONS.some((wallpaper) => wallpaper.key === savedKey)
    ? savedKey
    : WALLPAPER_OPTIONS[0].key;
  setWallpaper(validSavedKey, false);
}

$("wallpaper-button").addEventListener("click", () => {
  const menu = $("wallpaper-menu");
  menu.hidden = !menu.hidden;
  $("wallpaper-button").setAttribute("aria-expanded", String(!menu.hidden));
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".wallpaper-wrap")) {
    $("wallpaper-menu").hidden = true;
    $("wallpaper-button").setAttribute("aria-expanded", "false");
  }
});
renderWallpapers();

function setTransparency(enabled) {
  document.body.classList.toggle("transparent-ui", enabled);
  $("transparency-button").setAttribute("aria-pressed", String(enabled));
  $("transparency-button").innerHTML = `<span class="button-icon" aria-hidden="true">◌</span> ${enabled ? "Transparência ligada" : "Transparência"}`;
  safeSet(STORAGE_KEYS.transparent, enabled);
}
setTransparency(safeGet(STORAGE_KEYS.transparent, false));
$("transparency-button").addEventListener("click", () => {
  setTransparency(!document.body.classList.contains("transparent-ui"));
});

function setFocusMode(enabled) {
  document.body.classList.toggle("focus-mode", enabled);
  $("focus-mode-button").setAttribute("aria-pressed", String(enabled));
  $("focus-mode-button").innerHTML = `<span class="button-icon" aria-hidden="true">◎</span> ${enabled ? "Sair do foco" : "Modo foco"}`;
}
$("focus-mode-button").addEventListener("click", () => {
  setFocusMode(!document.body.classList.contains("focus-mode"));
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && document.body.classList.contains("focus-mode")) setFocusMode(false);
});

// ------------------------------
// Timer and Pomodoro cycles
// ------------------------------
let mode = "focus";
let totalSeconds = MODES.focus.seconds;
let remainingSeconds = totalSeconds;
let running = false;
let deadline = null;
let timerHandle = null;
let customDuration = false;
let cyclesEnabled = false;
let focusCount = 0;
let cycleTransition = null;
const CIRCUMFERENCE = 2 * Math.PI * 148;
$("timer-progress").style.strokeDasharray = String(CIRCUMFERENCE);

function formatTime(seconds) {
  const safe = Math.max(0, Math.floor(seconds));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  return hours > 0
    ? `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`
    : `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function todayKey() {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
function getTodaySessions() {
  const records = safeGet(STORAGE_KEYS.sessions, {});
  return Number(records[todayKey()] || 0);
}
function addCompletedSession() {
  const records = safeGet(STORAGE_KEYS.sessions, {});
  records[todayKey()] = Number(records[todayKey()] || 0) + 1;
  safeSet(STORAGE_KEYS.sessions, records);
  $("today-count").textContent = records[todayKey()];
}

function renderCycleState() {
  $("cycle-button").textContent = cyclesEnabled ? "Encerrar ciclos" : "Iniciar ciclos automáticos";
  $("cycle-button").setAttribute("aria-pressed", String(cyclesEnabled));
  $("cycle-progress").textContent = `${focusCount} de 4 focos`;
}

function updateTimerDisplay() {
  $("time-value").textContent = formatTime(remainingSeconds);
  $("timer-caption").textContent = customDuration ? "TEMPO PERSONALIZADO" : MODES[mode].caption;
  $("session-pill").textContent = customDuration ? "PERSONALIZADO" : MODES[mode].label.toUpperCase();
  $("timer-state").textContent = running ? "Em andamento" : remainingSeconds === 0 ? "Concluído" : remainingSeconds < totalSeconds ? "Pausado" : "Pronto para começar";
  $("start-button").textContent = running ? "Pausar" : remainingSeconds === totalSeconds ? "Começar" : "Continuar";
  const progress = totalSeconds > 0 ? (totalSeconds - remainingSeconds) / totalSeconds : 0;
  $("timer-progress").style.strokeDashoffset = String(CIRCUMFERENCE * (1 - Math.min(1, Math.max(0, progress))));
  document.title = `${formatTime(remainingSeconds)} · LUMA`;
}

function stopTicker() {
  if (timerHandle !== null) window.clearInterval(timerHandle);
  timerHandle = null;
}
function setTimerSeconds(seconds, asCustom = false) {
  stopTicker();
  running = false;
  deadline = null;
  totalSeconds = Math.max(1, Math.floor(seconds));
  remainingSeconds = totalSeconds;
  customDuration = asCustom;
  updateTimerDisplay();
}
function selectMode(nextMode, fromCycle = false) {
  if (!MODES[nextMode]) return;
  if (cycleTransition) window.clearTimeout(cycleTransition);
  cycleTransition = null;
  if (cyclesEnabled && !fromCycle) stopCycles(false);
  mode = nextMode;
  customDuration = false;
  document.querySelectorAll(".mode-button").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.mode === mode);
  });
  setTimerSeconds(MODES[mode].seconds, false);
}

function startTimer() {
  if (running) return;
  if (remainingSeconds <= 0) setTimerSeconds(totalSeconds, customDuration);
  running = true;
  deadline = Date.now() + remainingSeconds * 1000;
  stopTicker();
  timerHandle = window.setInterval(tick, 200);
  updateTimerDisplay();
}

function pauseTimer() {
  if (!running) return;
  remainingSeconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  running = false;
  deadline = null;
  stopTicker();
  updateTimerDisplay();
}

function tick() {
  if (!running || deadline === null) return;
  remainingSeconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  if (remainingSeconds <= 0) {
    remainingSeconds = 0;
    running = false;
    deadline = null;
    stopTicker();
    finishTimer();
  } else {
    updateTimerDisplay();
  }
}

function resetTimer() {
  if (cycleTransition) window.clearTimeout(cycleTransition);
  cycleTransition = null;
  setTimerSeconds(totalSeconds, customDuration);
}

function completeSound() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    const context = new AudioContextClass();
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = 660;
    gain.gain.setValueAtTime(0.0001, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.12, context.currentTime + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.7);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.72);
    oscillator.onended = () => context.close();
  } catch { /* audio may be unavailable */ }
}

function finishTimer() {
  updateTimerDisplay();
  completeSound();
  if (mode === "focus" && !customDuration) addCompletedSession();
  toast(mode === "focus" ? "Sessão de foco concluída." : "Pausa concluída.");
  if (!cyclesEnabled) return;
  if (mode === "focus") {
    focusCount += 1;
    renderCycleState();
    const nextMode = focusCount >= 4 ? "long" : "short";
    cycleTransition = window.setTimeout(() => {
      if (!cyclesEnabled) return;
      if (nextMode === "long") focusCount = 0;
      selectMode(nextMode, true);
      startTimer();
      renderCycleState();
    }, 1300);
  } else {
    if (mode === "long") focusCount = 0;
    cycleTransition = window.setTimeout(() => {
      if (!cyclesEnabled) return;
      selectMode("focus", true);
      startTimer();
      renderCycleState();
    }, 1300);
  }
}

function startCycles() {
  cyclesEnabled = true;
  focusCount = 0;
  selectMode("focus", true);
  renderCycleState();
  startTimer();
  toast("Ciclos automáticos iniciados.");
}
function stopCycles(showToast = true) {
  cyclesEnabled = false;
  if (cycleTransition) window.clearTimeout(cycleTransition);
  cycleTransition = null;
  renderCycleState();
  if (showToast) toast("Ciclos automáticos encerrados.");
}

$("start-button").addEventListener("click", () => running ? pauseTimer() : startTimer());
$("reset-button").addEventListener("click", resetTimer);
$("add-time-button").addEventListener("click", () => {
  const wasRunning = running;
  const current = running ? Math.max(0, Math.ceil((deadline - Date.now()) / 1000)) : remainingSeconds;
  totalSeconds = current + 300;
  remainingSeconds = totalSeconds;
  customDuration = true;
  if (wasRunning) {
    deadline = Date.now() + remainingSeconds * 1000;
    updateTimerDisplay();
  } else {
    updateTimerDisplay();
  }
});
document.querySelectorAll(".mode-button").forEach((button) => {
  button.addEventListener("click", () => selectMode(button.dataset.mode));
});
$("cycle-button").addEventListener("click", () => {
  if (cyclesEnabled) stopCycles();
  else startCycles();
});
$("custom-time-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const hours = Number($("custom-hours").value);
  const minutes = Number($("custom-minutes").value);
  const seconds = Number($("custom-seconds").value);
  if (![hours, minutes, seconds].every(Number.isFinite) || hours < 0 || minutes < 0 || minutes > 59 || seconds < 0 || seconds > 59) {
    toast("Confira o tempo informado.");
    return;
  }
  if (cyclesEnabled) stopCycles(false);
  const total = hours * 3600 + minutes * 60 + seconds;
  if (total < 1) { toast("Escolha pelo menos um segundo."); return; }
  setTimerSeconds(total, true);
});

$("today-count").textContent = getTodaySessions();
renderCycleState();
updateTimerDisplay();

// ------------------------------
// To-do list
// ------------------------------
let tasks = safeGet(STORAGE_KEYS.tasks, []);
if (!Array.isArray(tasks)) tasks = [];
let activeTaskId = tasks.find((task) => task.active && !task.done)?.id ?? null;

function saveTasks() {
  safeSet(STORAGE_KEYS.tasks, tasks.map((task) => ({ ...task, active: task.id === activeTaskId && !task.done })));
}
function renderTasks() {
  const list = $("task-list");
  list.replaceChildren();
  const remaining = tasks.filter((task) => !task.done).length;
  $("task-counter").textContent = `${remaining} pendentes`;
  $("task-empty").hidden = tasks.length > 0;
  const activeTask = tasks.find((task) => task.id === activeTaskId && !task.done);
  $("active-task").hidden = !activeTask;
  if (activeTask) $("active-task-name").textContent = activeTask.text;

  tasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = `task-item${task.done ? " is-done" : ""}${task.id === activeTaskId && !task.done ? " is-active" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-check";
    checkbox.checked = Boolean(task.done);
    checkbox.setAttribute("aria-label", `Concluir ${task.text}`);
    checkbox.addEventListener("change", () => {
      task.done = checkbox.checked;
      if (task.done && task.id === activeTaskId) activeTaskId = null;
      saveTasks();
      renderTasks();
    });

    const name = document.createElement("button");
    name.type = "button";
    name.className = "task-name";
    name.textContent = task.text;
    name.title = "Definir como tarefa atual";
    name.disabled = task.done;
    name.addEventListener("click", () => {
      activeTaskId = activeTaskId === task.id ? null : task.id;
      saveTasks();
      renderTasks();
    });

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "task-delete";
    remove.textContent = "×";
    remove.setAttribute("aria-label", `Excluir ${task.text}`);
    remove.addEventListener("click", () => {
      tasks = tasks.filter((candidate) => candidate.id !== task.id);
      if (activeTaskId === task.id) activeTaskId = null;
      saveTasks();
      renderTasks();
    });

    item.append(checkbox, name, remove);
    list.append(item);
  });
  saveTasks();
}

$("task-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = $("task-input");
  const text = input.value.trim();
  if (!text) return;
  tasks.push({ id: (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`), text, done: false, active: false });
  input.value = "";
  renderTasks();
  input.focus();
});
$("clear-active-task").addEventListener("click", () => {
  activeTaskId = null;
  saveTasks();
  renderTasks();
});
renderTasks();

// ------------------------------
// Spotify
// ------------------------------
// A playlist fixa é carregada diretamente pelo iframe em index.html.
// Não é necessário inserir link nem fazer login no LUMA.

// ------------------------------
// Ambient audio
// ------------------------------
const activeSounds = new Map();
const soundVolumes = safeGet(STORAGE_KEYS.soundVolumes, { rain: 35, ocean: 35, forest: 30, fire: 30, cafe: 25 });

function updateSoundCount() {
  $("ambience-count").textContent = `${activeSounds.size} ativos`;
}
function setSoundButton(id, isActive) {
  const row = document.querySelector(`[data-sound="${id}"]`);
  const button = row?.querySelector(".sound-toggle");
  if (!button) return;
  button.classList.toggle("is-active", isActive);
  button.textContent = isActive ? "Ⅱ" : "▶";
  button.setAttribute("aria-pressed", String(isActive));
  button.setAttribute("aria-label", `${isActive ? "Desativar" : "Ativar"} ${row.querySelector(".sound-name").textContent.toLowerCase()}`);
}

async function toggleSound(id) {
  if (activeSounds.has(id)) {
    const audio = activeSounds.get(id);
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
    activeSounds.delete(id);
    setSoundButton(id, false);
    updateSoundCount();
    return;
  }
  const src = AMBIENT_SOUNDS[id];
  if (!src) return;
  const audio = new Audio(src);
  audio.loop = true;
  audio.preload = "none";
  audio.volume = Math.max(0, Math.min(100, Number(soundVolumes[id] ?? 30))) / 100;
  activeSounds.set(id, audio);
  setSoundButton(id, true);
  updateSoundCount();
  try {
    await audio.play();
  } catch {
    activeSounds.delete(id);
    setSoundButton(id, false);
    updateSoundCount();
    toast("Não foi possível carregar este som. Tente novamente ou troque o link em AMBIENT_SOUNDS.");
  }
}

document.querySelectorAll(".ambience-row").forEach((row) => {
  const id = row.dataset.sound;
  const slider = row.querySelector('input[type="range"]');
  slider.value = Number(soundVolumes[id] ?? slider.value);
  slider.addEventListener("input", () => {
    const volume = Number(slider.value);
    soundVolumes[id] = volume;
    safeSet(STORAGE_KEYS.soundVolumes, soundVolumes);
    if (activeSounds.has(id)) activeSounds.get(id).volume = volume / 100;
  });
  row.querySelector(".sound-toggle").addEventListener("click", () => toggleSound(id));
});
updateSoundCount();

// ------------------------------
// Small status message
// ------------------------------
let toastTimeout = null;
function toast(message) {
  const element = $("toast");
  element.textContent = message;
  element.classList.add("is-visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => element.classList.remove("is-visible"), 2600);
}
