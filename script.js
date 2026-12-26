(() => {
  const STORE_KEY = "youngvest_data_v2";
  const WEEKS = 16;
  const RING_C = 301.59;

  const I18N = {
    id: {
      locale: "id-ID",
      months: ["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"],
      daysShort: ["Min","Sen","Sel","Rab","Kam","Jum","Sab"],
      ghDays: ["Sen","","Rab","","Jum","",""],
      greet: { pagi: "Selamat pagi", siang: "Selamat siang", sore: "Selamat sore", malam: "Selamat malam" },
      theme: { auto: "Otomatis", pagi: "Pagi", siang: "Siang", sore: "Sore", malam: "Malam" },
      sched: { setiap: "Setiap hari", weekday: "Senin – Jumat", weekend: "Sabtu – Minggu" },
      lobby: { sub: "Bagaimana hari ini?", doneMeta: "{a} / {b} beres", bookMeta: "{n} buku", streakMeta: "{n} hari streak" },
      nav: { todo: "To-Do List", stats: "Statistik", journal: "Jurnal", settings: "Atur", settingsSub: "Habit & setelan" },
      common: { pond: "Kolam", saved: "Tersimpan otomatis", saveErr: "Memori penuh / gagal", optional: "(opsional)", add: "Tambah", save: "Simpan", cancel: "Batal", confirm: "Yakin?", itemCount: "{n} item", days: "{n} hari", tasks: "{n} tugas" },
      todo: {
        title: "To-Do List", progress: "Progres Hari Ini", ph: "Mau ngapain hari ini?", repeat: "Ulangi otomatis",
        schedule: "Jadwal ulang", target: "Target angka", addBtn: "Tambah ke daftar", todayOnly: "Khusus Hari Ini",
        recurring: "Berulang Otomatis", emptyTask: "Belum ada tugas khusus hari ini.", emptyHabit: "Belum ada habit aktif buat hari ini.",
        onceTag: "Sekali pakai"
      },
      journal: {
        shelfTitle: "Rak Jurnal", shelfSub: "Pilih buku atau ganti nama langsung di cover", newBook: "+ Buku Baru",
        shelf: "Rak", addPage: "+ Hal", swipeHint: "Geser kiri atau kanan di area buku buat balik halaman",
        gallery: "Pilih Galeri", camera: "Buka Kamera", addPhoto: "Tambah foto", pickPage: "Pilih Halaman",
        takePhoto: "Ambil Foto", switchCam: "Ganti Kamera", shutter: "Jepret foto", cover: "Sampul",
        coverHint: "Ketuk judul buat ubah nama", coverTag: "Jurnal", defaultBook: "Jurnal Baru",
        pageMeta: "{n} halaman", navCover: "Sampul · {n} hal", navPage: "Hal {i} / {n}",
        titlePh: "Judul halaman...", textPh: "Tulis cerita hari ini...", delPage: "Hapus hal",
        delLastErr: "Minimal harus ada 1 halaman.", camErr: "Kamera nggak bisa dibuka, pakai pilihan galeri atau unggah foto.",
        rename: "Ubah nama", newTile: "Hal Baru", untitled: "Tanpa judul"
      },
      stats: {
        title: "Statistik", today: "Hari Ini", done: "Selesai", left: "Tersisa", pond: "Kolam",
        pondIdle: "Siap dimulai", pondGrow: "Lagi tumbuh", pondFull: "Mekar penuh",
        streak: "Streak", currentStreak: "Beruntun sekarang", bestStreak: "Rekor terbaik",
        tapCell: "Ketuk kotak buat lihat detail.", less: "Dikit", more: "Banyak",
        cellDetail: "{date} · {n} selesai", cellEmpty: "{date} · belum ada tugas selesai",
        chartTitle: "Grafik Selesai", r7: "7 hari", rWeek: "Minggu",
        focusLabel: "{label} · {n} selesai", todayWord: "Hari ini",
        chartHint: "Centang tugas di To-Do List biar batangnya makin tinggi.",
        totalAll: "Total selesai", allTime: "sepanjang tercatat", avg7: "Rata-rata 7 hari",
        perDay: "tugas per hari", bestDay: "Hari terbaik", inOneDay: "tugas dalam sehari",
        consistency: "Konsistensi", activeWeek: "hari aktif minggu ini"
      },
      set: {
        title: "Atur", sub: "Habit otomatis, bahasa, tampilan, dan cadangan data",
        langTheme: "Bahasa & Suasana Kolam", language: "Bahasa", themeLock: "Tema waktu",
        nickname: "Nama panggilan", nicknamePh: "Masukkan nama Anda", reduceMotion: "Matikan animasi kolam",
        habitsTitle: "Habit Otomatis", habitPh: "Tambah habit berulang baru...", emptyHabit: "Belum ada habit tersimpan.",
        pause: "Jeda", paused: "Dijeda", resume: "Aktifkan",
        streakTitle: "Streak & Waktu Reset", thresholdDesc: "Atur batas maksimum tugas selesai buat gradasi warna kotak streak.",
        lvl1: "Tipis", lvl2: "Sedang", lvl3: "Pekat",
        threshPrev: "Tipis 1–{t1} · Sedang {t1p}–{t2} · Pekat {t2p}–{t3} · Pekat banget {t3p}+",
        resetHour: "Jam pergantian hari",
        dataTitle: "Cadangan & Data", export: "Export JSON", import: "Import JSON",
        exportOk: "Backup berhasil diunduh", importOk: "Backup berhasil dimuat", importErr: "File backup nggak valid",
        resetToday: "Reset tugas hari ini", resetStats: "Reset riwayat statistik", resetAll: "Reset semua data",
        resetDone: "Data sudah direset"
      }
    },
    en: {
      locale: "en-US",
      months: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
      daysShort: ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],
      ghDays: ["Mon","","Wed","","Fri","",""],
      greet: { pagi: "Good morning", siang: "Good afternoon", sore: "Good evening", malam: "Good night" },
      theme: { auto: "Auto", pagi: "Morning", siang: "Midday", sore: "Sunset", malam: "Night" },
      sched: { setiap: "Every day", weekday: "Mon – Fri", weekend: "Sat – Sun" },
      lobby: { sub: "How is today going?", doneMeta: "{a} / {b} done", bookMeta: "{n} book(s)", streakMeta: "{n}d streak" },
      nav: { todo: "To-Do List", stats: "Stats", journal: "Journal", settings: "Settings", settingsSub: "Habits & prefs" },
      common: { pond: "Pond", saved: "Auto-saved", saveErr: "Storage full / failed", optional: "(optional)", add: "Add", save: "Save", cancel: "Cancel", confirm: "Sure?", itemCount: "{n} items", days: "{n} days", tasks: "{n} tasks" },
      todo: {
        title: "To-Do List", progress: "Today's Progress", ph: "What do you want to do today?", repeat: "Repeat automatically",
        schedule: "Repeat schedule", target: "Target count", addBtn: "Add to list", todayOnly: "Today Only",
        recurring: "Recurring Habits", emptyTask: "No one-off tasks for today.", emptyHabit: "No active habits scheduled today.",
        onceTag: "One-time"
      },
      journal: {
        shelfTitle: "Journal Shelf", shelfSub: "Pick a book or rename directly on the cover", newBook: "+ New Book",
        shelf: "Shelf", addPage: "+ Page", swipeHint: "Swipe left or right on the book to turn pages",
        gallery: "Choose Gallery", camera: "Open Camera", addPhoto: "Add photo", pickPage: "Pick Page",
        takePhoto: "Take Photo", switchCam: "Switch Camera", shutter: "Snap photo", cover: "Cover",
        coverHint: "Tap title to rename", coverTag: "Journal", defaultBook: "New Journal",
        pageMeta: "{n} page(s)", navCover: "Cover · {n}p", navPage: "Page {i} / {n}",
        titlePh: "Page title...", textPh: "Write about your day...", delPage: "Delete page",
        delLastErr: "At least 1 page is required.", camErr: "Camera unavailable, try gallery or fallback upload.",
        rename: "Rename", newTile: "New Page", untitled: "Untitled"
      },
      stats: {
        title: "Stats", today: "Today", done: "Done", left: "Left", pond: "Pond",
        pondIdle: "Ready to start", pondGrow: "Growing", pondFull: "Full bloom",
        streak: "Streak", currentStreak: "Current streak", bestStreak: "Best streak",
        tapCell: "Tap a square for details.", less: "Less", more: "More",
        cellDetail: "{date} · {n} done", cellEmpty: "{date} · no tasks completed",
        chartTitle: "Completed Chart", r7: "7 days", rWeek: "Week",
        focusLabel: "{label} · {n} done", todayWord: "Today",
        chartHint: "Check off tasks in To-Do List to grow the bars.",
        totalAll: "Total done", allTime: "all recorded days", avg7: "7-day average",
        perDay: "tasks per day", bestDay: "Best day", inOneDay: "tasks in a day",
        consistency: "Consistency", activeWeek: "active days this week"
      },
      set: {
        title: "Settings", sub: "Recurring habits, language, look, and backup",
        langTheme: "Language & Pond Mood", language: "Language", themeLock: "Time theme",
        nickname: "Nickname", nicknamePh: "Enter your name", reduceMotion: "Disable pond animations",
        habitsTitle: "Recurring Habits", habitPh: "Add a new recurring habit...", emptyHabit: "No saved habits yet.",
        pause: "Pause", paused: "Paused", resume: "Resume",
        streakTitle: "Streak & Day Reset", thresholdDesc: "Set max completed tasks for each streak heatmap shade.",
        lvl1: "Light", lvl2: "Medium", lvl3: "Dark",
        threshPrev: "Light 1–{t1} · Medium {t1p}–{t2} · Dark {t2p}–{t3} · Deepest {t3p}+",
        resetHour: "Day rollover hour",
        dataTitle: "Backup & Data", export: "Export JSON", import: "Import JSON",
        exportOk: "Backup downloaded", importOk: "Backup imported", importErr: "Invalid backup file",
        resetToday: "Reset today's tasks", resetStats: "Reset stats history", resetAll: "Reset all data",
        resetDone: "Data reset complete"
      }
    }
  };

  const makeDefaultState = () => ({
    settings: { lang: "id", themeMode: "auto", nickname: "", reduceMotion: false, resetHour: 0, thresholds: [2, 4, 6] },
    habits: [
      { id: "h1", text: "Minum air putih", schedule: "setiap", target: 8, paused: false },
      { id: "h2", text: "Baca 10 menit", schedule: "setiap", target: 1, paused: false },
      { id: "h3", text: "Rapihin meja", schedule: "weekday", target: 1, paused: false }
    ],
    dailyLogs: {},
    journal: {
      books: [{
        id: "b1", title: "Jurnal Pertamaku",
        pages: [{ id: "p1", title: "", text: "", createdAt: "", stickers: [] }]
      }]
    }
  });

  const uid = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

  const getLangDict = () => I18N[state.settings.lang] || I18N.id;
  const t = (path, vars = {}) => {
    let cur = path.split(".").reduce((o, k) => (o && o[k] !== undefined ? o[k] : undefined), getLangDict());
    if (cur === undefined) cur = path;
    return String(cur).replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? vars[k] : `{${k}}`));
  };

  const loadState = () => {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const base = makeDefaultState();
        return {
          settings: { ...base.settings, ...(parsed.settings || {}) },
          habits: Array.isArray(parsed.habits) ? parsed.habits : base.habits,
          dailyLogs: parsed.dailyLogs && typeof parsed.dailyLogs === "object" ? parsed.dailyLogs : {},
          journal: parsed.journal && Array.isArray(parsed.journal.books) && parsed.journal.books.length ? parsed.journal : base.journal
        };
      }
    } catch (_) {}
    return makeDefaultState();
  };

  let state = loadState();
  let currentView = "lobby";
  let viewSwitchSeq = 0;
  let editingTaskId = null;
  let editingHabitId = null;
  let confirmTokens = {};
  let chartRange = "7";
  let selectedChartKey = null;
  let selectedGhKey = null;
  let activeBookId = null;
  let currentPageIdx = -1;
  let isFlipping = false;
  let selectedStickerId = null;
  let editingShelfBookId = null;
  let camStream = null;
  let camFacing = "environment";
  let saveTimer = null;
  let pendingSavePill = null;
  let lastTheme = "";
  let animFlags = { newId: null, toggledId: null, bumpedId: null, movedId: null };
  const clearAnimFlags = () => { animFlags = { newId: null, toggledId: null, bumpedId: null, movedId: null }; };

  const flashPill = (id, msg, isErr = false, pulse = false) => {
    const el = document.getElementById(id);
    if (!el) return;
    const changed = el.textContent !== msg;
    el.textContent = msg;
    el.classList.toggle("error", isErr);
    if ((changed || pulse || isErr) && !state.settings.reduceMotion) {
      el.classList.remove("pill-bump");
      void el.offsetWidth;
      el.classList.add("pill-bump");
    }
  };

  const saveState = (pillId) => {
    if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; pendingSavePill = null; }
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
      const msg = t("common.saved");
      ["save-status", "jurnal-save-status", "set-status"].forEach((id) => {
        if (!pillId || pillId === id) flashPill(id, msg, false);
      });
      return true;
    } catch (_) {
      ["save-status", "jurnal-save-status", "set-status"].forEach((id) => flashPill(id, t("common.saveErr"), true, true));
      return false;
    }
  };

  const saveStateDebounced = (pillId) => {
    pendingSavePill = pillId;
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(() => saveState(pendingSavePill), 260);
  };

  const flushPendingSave = () => {
    if (saveTimer) saveState(pendingSavePill);
  };

  // SLIDING BAR THUMBS
  const ensureThumb = (group) => {
    const cls = group.classList.contains("pill-group") ? "pill-thumb" : "seg-thumb";
    let thumb = group.querySelector(`.${cls}`);
    if (!thumb) {
      thumb = document.createElement("span");
      thumb.className = cls;
      thumb.setAttribute("aria-hidden", "true");
      group.prepend(thumb);
    }
    return thumb;
  };

  const moveThumb = (group, activeEl, instant = false) => {
    if (!group) return;
    const thumb = ensureThumb(group);
    if (!activeEl || !group.offsetWidth) { thumb.style.opacity = "0"; return; }
    const apply = () => {
      thumb.style.opacity = "1";
      thumb.style.width = `${activeEl.offsetWidth}px`;
      thumb.style.height = `${activeEl.offsetHeight}px`;
      thumb.style.transform = `translate3d(${activeEl.offsetLeft}px, ${activeEl.offsetTop}px, 0)`;
    };
    if (instant || state.settings.reduceMotion) {
      thumb.style.transition = "none";
      apply();
      void thumb.offsetWidth;
      thumb.style.transition = "";
    } else {
      apply();
    }
  };

  const syncAllThumbs = (instant = false) => {
    document.querySelectorAll(".seg-toggle, .pill-group").forEach((g) => {
      const act = g.querySelector(".active");
      if (act) moveThumb(g, act, instant);
    });
  };

  // TAP RIPPLE (pakai <i> + position:absolute!important supaya nggak pernah melarin kartu)
  const initTapRipples = () => {
    document.addEventListener("pointerdown", (e) => {
      if (state.settings.reduceMotion) return;
      const target = e.target.closest(".glass-card, .btn-primary, .btn-secondary, .btn-danger-soft, .btn-danger, .chip-btn, .back-btn, .tool-pill");
      if (!target || target.disabled) return;
      const rect = target.getBoundingClientRect();
      if (!rect.width) return;
      const size = Math.min(180, Math.max(rect.width, rect.height) * 0.9);
      const rip = document.createElement("i");
      rip.className = "tap-ripple";
      rip.setAttribute("aria-hidden", "true");
      rip.style.width = `${size}px`;
      rip.style.height = `${size}px`;
      rip.style.left = `${e.clientX - rect.left}px`;
      rip.style.top = `${e.clientY - rect.top}px`;
      target.appendChild(rip);
      rip.addEventListener("animationend", () => rip.remove(), { once: true });
      setTimeout(() => rip.remove(), 450);
    }, { passive: true });
  };

  const setScheduleOpen = (open) => document.getElementById("schedule-wrap")?.classList.toggle("is-open", !!open);
  const setPhotoMenuOpen = (open) => {
    document.getElementById("photo-menu")?.classList.toggle("is-open", !!open);
    document.getElementById("fab-add-photo")?.classList.toggle("open", !!open);
  };

  const triggerSwapAnim = (el) => {
    if (!el || state.settings.reduceMotion) return;
    el.classList.remove("view-enter");
    void el.offsetWidth;
    el.classList.add("view-enter");
    el.addEventListener("animationend", (e) => { if (e.target === el) el.classList.remove("view-enter"); }, { once: true });
  };

  // DATES & DATA
  const getEffectiveDate = (offsetDays = 0) => {
    const d = new Date();
    d.setHours(d.getHours() - (Number(state.settings.resetHour) || 0));
    d.setHours(0, 0, 0, 0);
    if (offsetDays) d.setDate(d.getDate() + offsetDays);
    return d;
  };
  const toKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const fmtDateShort = (d) => `${d.getDate()} ${getLangDict().months[d.getMonth()]} ${d.getFullYear()}`;
  const fmtDateLong = (d) => d.toLocaleDateString(getLangDict().locale, { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  const getDayLog = (key) => {
    if (!state.dailyLogs[key]) state.dailyLogs[key] = { tasks: [], habitState: {}, doneCount: 0 };
    const log = state.dailyLogs[key];
    if (!Array.isArray(log.tasks)) log.tasks = [];
    if (!log.habitState || typeof log.habitState !== "object") log.habitState = {};
    return log;
  };

  const habitApplies = (habit, dateObj) => {
    if (habit.paused) return false;
    const dow = dateObj.getDay();
    if (habit.schedule === "weekday") return dow >= 1 && dow <= 5;
    if (habit.schedule === "weekend") return dow === 0 || dow === 6;
    return true;
  };

  const getTodayStats = () => {
    const today = getEffectiveDate();
    const key = toKey(today);
    const log = getDayLog(key);
    const activeHabits = state.habits.filter((h) => habitApplies(h, today));
    const total = log.tasks.length + activeHabits.length;
    const done = log.tasks.filter((x) => x.done).length + activeHabits.filter((h) => log.habitState[h.id]?.done).length;
    return { today, key, log, activeHabits, total, done };
  };

  const syncTodayCount = () => {
    const { log, done } = getTodayStats();
    log.doneCount = done;
    saveState();
    updateLobbySummary();
  };

  const getDayDoneCount = (key) => {
    if (key === toKey(getEffectiveDate())) return getTodayStats().done;
    return Math.max(0, Number(state.dailyLogs[key]?.doneCount) || 0);
  };

  const getLevel = (count) => {
    const [t1, t2, t3] = state.settings.thresholds;
    if (count <= 0) return 0;
    if (count <= t1) return 1;
    if (count <= t2) return 2;
    if (count <= t3) return 3;
    return 4;
  };

  const calcStreak = () => {
    const today = getEffectiveDate();
    let current = 0;
    const cursor = new Date(today);
    if (getDayDoneCount(toKey(cursor)) <= 0) cursor.setDate(cursor.getDate() - 1);
    while (getDayDoneCount(toKey(cursor)) > 0) {
      current += 1;
      cursor.setDate(cursor.getDate() - 1);
    }

    const activeKeys = new Set(Object.keys(state.dailyLogs).filter((k) => getDayDoneCount(k) > 0));
    if (getTodayStats().done > 0) activeKeys.add(toKey(today));
    const sorted = [...activeKeys].sort();
    let best = 0, run = 0, prev = null;
    for (const k of sorted) {
      const [y, m, d] = k.split("-").map(Number);
      const ms = new Date(y, m - 1, d).getTime();
      run = prev !== null && Math.round((ms - prev) / 86400000) === 1 ? run + 1 : 1;
      if (run > best) best = run;
      prev = ms;
    }
    return { current, best };
  };

  const confirmTwoTap = (tokenKey, btn, normalLabel, onConfirm) => {
    if (confirmTokens[tokenKey]) {
      clearTimeout(confirmTokens[tokenKey]);
      delete confirmTokens[tokenKey];
      onConfirm();
      return;
    }
    btn.classList.add("confirm-del");
    btn.textContent = t("common.confirm");
    confirmTokens[tokenKey] = setTimeout(() => {
      delete confirmTokens[tokenKey];
      btn.classList.remove("confirm-del");
      btn.textContent = normalLabel;
    }, 2800);
  };

  // THEME & CLOCK
  const getWaktuFromHour = (h) => {
    if (h >= 5 && h <= 10) return "pagi";
    if (h >= 11 && h <= 14) return "siang";
    if (h >= 15 && h <= 17) return "sore";
    return "malam";
  };

  const applyThemeAndMotion = () => {
    const mode = state.settings.themeMode;
    const waktu = mode === "auto" ? getWaktuFromHour(new Date().getHours()) : mode;
    if (waktu !== lastTheme) {
      lastTheme = waktu;
      document.body.dataset.waktu = waktu;
      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) metaTheme.content = { pagi:"#8FB28C", siang:"#568D98", sore:"#63485E", malam:"#121E2A" }[waktu];
    }
    document.body.classList.toggle("no-motion", !!state.settings.reduceMotion);
    return waktu;
  };

  const updateClockAndGreeting = () => {
    const now = new Date();
    const waktu = applyThemeAndMotion();
    const eff = getEffectiveDate();
    const clockEl = document.getElementById("live-clock");
    if (clockEl) clockEl.textContent = now.toLocaleTimeString(getLangDict().locale, { hour: "2-digit", minute: "2-digit", hour12: false });
    const dateLong = fmtDateLong(eff);
    const dateEl = document.getElementById("live-date");
    if (dateEl && dateEl.textContent !== dateLong) dateEl.textContent = dateLong;
    const todoDateEl = document.getElementById("todo-date");
    if (todoDateEl && todoDateEl.textContent !== dateLong) todoDateEl.textContent = dateLong;
    const nick = (state.settings.nickname || "").trim();
    const greetText = `${getLangDict().greet[waktu]}${nick ? `, ${nick}` : ""}!`;
    const greetEl = document.getElementById("greeting");
    if (greetEl && greetEl.textContent !== greetText) greetEl.textContent = greetText;
    const badgeEl = document.getElementById("waktu-badge");
    if (badgeEl) badgeEl.textContent = getLangDict().theme[waktu];
  };

  const updateLobbySummary = () => {
    const { done, total } = getTodayStats();
    const { current } = calcStreak();
    document.getElementById("todo-summary").textContent = t("lobby.doneMeta", { a: done, b: total });
    document.getElementById("jurnal-summary").textContent = t("lobby.bookMeta", { n: state.journal.books.length });
    document.getElementById("stat-summary").textContent = t("lobby.streakMeta", { n: current });
  };

  const applyI18n = () => {
    document.documentElement.lang = state.settings.lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
    updateClockAndGreeting();
    updateLobbySummary();
    if (currentView === "todo") renderTodo();
    if (currentView === "statistik") renderStats({ instantThumbs: false, animateRing: false });
    if (currentView === "jurnal") renderJournal(false);
    if (currentView === "atur") { renderSettingsControls(true); renderSettingsHabits(); }
    requestAnimationFrame(() => syncAllThumbs(false));
  };

  const showView = (name) => {
    if (name === currentView) return;
    flushPendingSave();
    const prev = currentView;
    const nextEl = document.getElementById(`view-${name}`);
    if (!nextEl) return;
    currentView = name;
    const seq = ++viewSwitchSeq;
    if (camStream || document.getElementById("camera-modal")?.classList.contains("is-open")) closeCamera();
    setPhotoMenuOpen(false);
    closePicker();

    document.querySelectorAll(".page").forEach((p) => {
      p.classList.remove("active", "enter-forward", "enter-back");
    });
    nextEl.classList.add("active");

    if (!state.settings.reduceMotion && prev !== name) {
      const cls = name === "lobby" ? "enter-back" : "enter-forward";
      nextEl.classList.add(cls);
      const cleanup = () => { if (seq === viewSwitchSeq) nextEl.classList.remove(cls); };
      nextEl.addEventListener("animationend", (e) => { if (e.target === nextEl) cleanup(); }, { once: true });
      setTimeout(cleanup, 280);
    }

    if (name === "todo") renderTodo(true);
    if (name === "statistik") renderStats({ instantThumbs: true, animateRing: true });
    if (name === "jurnal") renderJournal(false);
    if (name === "atur") { renderSettingsControls(true); renderSettingsHabits(); }
    updateLobbySummary();
    window.scrollTo(0, 0);
  };

  // FROG EYE TRACKING (rAF-throttled + cached rect)
  const initFrogTracking = () => {
    const face = document.getElementById("frog-face-track");
    const pL = document.getElementById("pupil-l"), pR = document.getElementById("pupil-r");
    const gL = document.getElementById("glint-l"), gR = document.getElementById("glint-r");
    if (!face || !pL || !pR) return;
    let faceRect = null;
    let rafId = 0;
    let lastX = 0, lastY = 0;
    const updateRect = () => { if (currentView === "lobby") faceRect = face.getBoundingClientRect(); };
    window.addEventListener("resize", updateRect, { passive: true });
    const renderEyes = () => {
      rafId = 0;
      if (state.settings.reduceMotion || currentView !== "lobby") return;
      if (!faceRect || !faceRect.width) faceRect = face.getBoundingClientRect();
      if (!faceRect.width) return;
      const dx = lastX - (faceRect.left + faceRect.width / 2);
      const dy = lastY - (faceRect.top + faceRect.height / 2);
      const dist = Math.hypot(dx, dy) || 1;
      const mag = Math.min(2.3, dist / 60);
      const ox = (dx / dist) * mag, oy = (dy / dist) * mag;
      pL.setAttribute("cx", (103 + ox).toFixed(2)); pL.setAttribute("cy", (76.8 + oy).toFixed(2));
      pR.setAttribute("cx", (129 + ox).toFixed(2)); pR.setAttribute("cy", (76.8 + oy).toFixed(2));
      gL.setAttribute("cx", (104.1 + ox).toFixed(2)); gL.setAttribute("cy", (75.6 + oy).toFixed(2));
      gR.setAttribute("cx", (130.1 + ox).toFixed(2)); gR.setAttribute("cy", (75.6 + oy).toFixed(2));
    };
    const move = (e) => {
      if (state.settings.reduceMotion || currentView !== "lobby") return;
      lastX = e.clientX; lastY = e.clientY;
      if (!rafId) rafId = requestAnimationFrame(renderEyes);
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", move, { passive: true });
  };

  // TO-DO LIST
  const renderTodo = (animateFill = false) => {
    const { log, activeHabits, total, done } = getTodayStats();
    const targetPct = total > 0 ? Math.round((done / total) * 100) : 0;
    document.getElementById("progress-text").textContent = `${done} / ${total}`;
    const fillEl = document.getElementById("progress-fill");
    if (animateFill && !state.settings.reduceMotion) {
      fillEl.style.width = "0%";
      requestAnimationFrame(() => { fillEl.style.width = `${targetPct}%`; });
    } else {
      fillEl.style.width = `${targetPct}%`;
    }
    document.getElementById("task-count").textContent = t("common.itemCount", { n: log.tasks.length });
    document.getElementById("habit-count").textContent = t("common.itemCount", { n: activeHabits.length });

    const taskUl = document.getElementById("task-list");
    taskUl.innerHTML = log.tasks.length ? "" : `<li class="empty-state">${esc(t("todo.emptyTask"))}</li>`;
    log.tasks.forEach((item) => {
      const li = document.createElement("li");
      const extra = item.id === animFlags.newId ? " row-enter" : item.id === animFlags.toggledId ? " just-done" : "";
      li.className = `todo-row${item.done ? " selesai" : ""}${extra}`;
      if (editingTaskId === item.id) {
        li.innerHTML = `
          <div class="edit-row">
            <input type="text" class="field edit-txt" maxlength="80" value="${esc(item.text)}">
            <div class="opt-row">
              <input type="number" class="field field-num edit-tgt" min="1" max="999" value="${item.target}">
              <div class="edit-actions">
                <button type="button" class="mini-btn cancel-ed">${esc(t("common.cancel"))}</button>
                <button type="button" class="mini-btn simpan save-ed">${esc(t("common.save"))}</button>
              </div>
            </div>
          </div>`;
        li.querySelector(".cancel-ed").onclick = () => { editingTaskId = null; renderTodo(); };
        li.querySelector(".save-ed").onclick = () => {
          const txt = li.querySelector(".edit-txt").value.trim();
          if (!txt) return;
          const tgt = clamp(Number(li.querySelector(".edit-tgt").value) || 1, 1, 999);
          item.text = txt; item.target = tgt;
          item.progress = item.done ? tgt : clamp(item.progress, 0, tgt);
          editingTaskId = null; syncTodayCount(); renderTodo();
        };
      } else {
        const bumpCls = item.id === animFlags.bumpedId ? " bump" : "";
        const counterHtml = item.target > 1
          ? `<div class="counter-box"><button type="button" class="step-btn dec">-</button><span class="counter-num${bumpCls}">${item.progress}/${item.target}</span><button type="button" class="step-btn inc">+</button></div>`
          : "";
        li.innerHTML = `
          <label class="todo-check-wrap">
            <input type="checkbox" ${item.done ? "checked" : ""}>
            <div class="todo-info"><span class="todo-text">${esc(item.text)}</span><span class="todo-tag">${esc(t("todo.onceTag"))}</span></div>
          </label>
          <div class="todo-actions">
            ${counterHtml}
            <button type="button" class="icon-btn edit" title="Edit">&#9998;</button>
            <button type="button" class="icon-btn del" title="Delete">&times;</button>
          </div>`;
        li.querySelector('input[type="checkbox"]').onchange = (e) => {
          item.done = e.target.checked;
          item.progress = item.done ? item.target : 0;
          animFlags.toggledId = item.id;
          syncTodayCount(); renderTodo();
        };
        if (item.target > 1) {
          li.querySelector(".dec").onclick = () => { item.progress = Math.max(0, item.progress - 1); item.done = item.progress >= item.target; animFlags.bumpedId = item.id; syncTodayCount(); renderTodo(); };
          li.querySelector(".inc").onclick = () => { item.progress = Math.min(item.target, item.progress + 1); item.done = item.progress >= item.target; animFlags.bumpedId = item.id; syncTodayCount(); renderTodo(); };
        }
        li.querySelector(".edit").onclick = () => { editingTaskId = item.id; renderTodo(); };
        li.querySelector(".del").onclick = (e) => confirmTwoTap(`t-${item.id}`, e.currentTarget, "×", () => {
          log.tasks = log.tasks.filter((x) => x.id !== item.id);
          syncTodayCount(); renderTodo();
        });
      }
      taskUl.appendChild(li);
    });

    const habitUl = document.getElementById("habit-list");
    habitUl.innerHTML = activeHabits.length ? "" : `<li class="empty-state">${esc(t("todo.emptyHabit"))}</li>`;
    activeHabits.forEach((h) => {
      if (!log.habitState[h.id]) log.habitState[h.id] = { progress: 0, done: false };
      const st = log.habitState[h.id];
      const tgt = Math.max(1, Number(h.target) || 1);
      const li = document.createElement("li");
      const extra = h.id === animFlags.newId ? " row-enter" : h.id === animFlags.toggledId ? " just-done" : "";
      li.className = `todo-row${st.done ? " selesai" : ""}${extra}`;
      const bumpCls = h.id === animFlags.bumpedId ? " bump" : "";
      const counterHtml = tgt > 1
        ? `<div class="counter-box"><button type="button" class="step-btn dec">-</button><span class="counter-num${bumpCls}">${st.progress}/${tgt}</span><button type="button" class="step-btn inc">+</button></div>`
        : "";
      li.innerHTML = `
        <label class="todo-check-wrap">
          <input type="checkbox" ${st.done ? "checked" : ""}>
          <div class="todo-info"><span class="todo-text">${esc(h.text)}</span><span class="todo-tag">${esc(t(`sched.${h.schedule}`))}</span></div>
        </label>
        <div class="todo-actions">${counterHtml}</div>`;
      li.querySelector('input[type="checkbox"]').onchange = (e) => {
        st.done = e.target.checked; st.progress = st.done ? tgt : 0;
        animFlags.toggledId = h.id;
        syncTodayCount(); renderTodo();
      };
      if (tgt > 1) {
        li.querySelector(".dec").onclick = () => { st.progress = Math.max(0, st.progress - 1); st.done = st.progress >= tgt; animFlags.bumpedId = h.id; syncTodayCount(); renderTodo(); };
        li.querySelector(".inc").onclick = () => { st.progress = Math.min(tgt, st.progress + 1); st.done = st.progress >= tgt; animFlags.bumpedId = h.id; syncTodayCount(); renderTodo(); };
      }
      habitUl.appendChild(li);
    });
    clearAnimFlags();
  };

  // STATISTIK (terpisah: ring/summary, heatmap, bar chart -> klik cepat & ringan)
  const renderStatsSummary = (animateRing = false) => {
    const { key: todayKey, total, done } = getTodayStats();
    const left = Math.max(0, total - done);
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    const ringEl = document.getElementById("stat-ring-fill");
    const targetOffset = String(RING_C * (1 - pct / 100));
    if (animateRing && !state.settings.reduceMotion) {
      ringEl.style.strokeDashoffset = String(RING_C);
      requestAnimationFrame(() => { ringEl.style.strokeDashoffset = targetOffset; });
    } else {
      ringEl.style.strokeDashoffset = targetOffset;
    }

    document.getElementById("stat-ring-lotus").classList.toggle("bloom", pct >= 100 && total > 0);
    document.getElementById("stat-ring-pct").textContent = `${pct}%`;
    document.getElementById("stat-ring-frac").textContent = `${done} / ${total}`;
    document.getElementById("stat-today-done").textContent = t("common.tasks", { n: done });
    document.getElementById("stat-today-left").textContent = t("common.tasks", { n: left });
    document.getElementById("stat-pond-status").textContent = done === 0 ? t("stats.pondIdle") : pct >= 100 ? t("stats.pondFull") : t("stats.pondGrow");

    const { current, best } = calcStreak();
    document.getElementById("stat-streak-badge").textContent = t("common.days", { n: current });
    document.getElementById("stat-streak-big").textContent = t("common.days", { n: current });
    document.getElementById("stat-streak-best").textContent = t("common.days", { n: best });

    const allKeys = new Set(Object.keys(state.dailyLogs));
    allKeys.add(todayKey);
    let totalAll = 0, bestDay = 0;
    allKeys.forEach((k) => { const v = getDayDoneCount(k); totalAll += v; if (v > bestDay) bestDay = v; });
    let sum7 = 0, act7 = 0;
    for (let i = 0; i < 7; i++) {
      const v = getDayDoneCount(toKey(getEffectiveDate(-i)));
      sum7 += v; if (v > 0) act7 += 1;
    }
    document.getElementById("stat-total-all").textContent = String(totalAll);
    document.getElementById("stat-avg-week").textContent = (sum7 / 7).toFixed(1).replace(/\.0$/, "");
    document.getElementById("stat-best-day").textContent = String(bestDay);
    document.getElementById("stat-consistency").textContent = `${act7}/7`;
  };

  const renderStatsHeatmap = () => {
    const today = getEffectiveDate();
    const todayKey = toKey(today);
    const daysCol = document.getElementById("gh-days");
    daysCol.innerHTML = getLangDict().ghDays.map((d) => `<span>${d}</span>`).join("");
    const monthsEl = document.getElementById("gh-months");
    const gridEl = document.getElementById("gh-grid");
    const noteEl = document.getElementById("gh-detail-note");
    monthsEl.innerHTML = "";
    gridEl.innerHTML = "";

    const dayIdx = (today.getDay() + 6) % 7;
    const thisMon = new Date(today.getFullYear(), today.getMonth(), today.getDate() - dayIdx);
    const startMon = new Date(thisMon.getFullYear(), thisMon.getMonth(), thisMon.getDate() - (WEEKS - 1) * 7);

    const mStarts = [];
    for (let w = 0; w < WEEKS; w++) {
      let found = null;
      for (let r = 0; r < 7; r++) {
        const d = new Date(startMon.getFullYear(), startMon.getMonth(), startMon.getDate() + w * 7 + r);
        if (d.getDate() === 1) { found = d.getMonth(); break; }
      }
      if (w === 0) mStarts.push({ w: 0, m: startMon.getMonth() });
      else if (found !== null) mStarts.push({ w, m: found });
    }
    const mFrag = document.createDocumentFragment();
    mStarts.forEach((it, idx) => {
      if (it.w === 0 && mStarts[idx + 1]?.w === 1) return;
      const sp = document.createElement("span");
      sp.className = "gh-month-label";
      sp.style.gridColumn = String(it.w + 1);
      sp.textContent = getLangDict().months[it.m];
      mFrag.appendChild(sp);
    });
    monthsEl.appendChild(mFrag);

    const frag = document.createDocumentFragment();
    for (let w = 0; w < WEEKS; w++) {
      for (let r = 0; r < 7; r++) {
        const d = new Date(startMon.getFullYear(), startMon.getMonth(), startMon.getDate() + w * 7 + r);
        const k = toKey(d);
        if (d > today) {
          const g = document.createElement("span");
          g.className = "gh-cell is-future";
          frag.appendChild(g);
          continue;
        }
        const v = getDayDoneCount(k);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `gh-cell lvl-${getLevel(v)}${k === todayKey ? " is-today" : ""}${k === selectedGhKey ? " selected" : ""}`;
        const label = v > 0 ? t("stats.cellDetail", { date: fmtDateShort(d), n: v }) : t("stats.cellEmpty", { date: fmtDateShort(d) });
        btn.title = label; btn.setAttribute("aria-label", label);
        btn.onclick = () => {
          selectedGhKey = k;
          gridEl.querySelectorAll(".gh-cell.selected").forEach((el) => el.classList.remove("selected"));
          btn.classList.add("selected");
          noteEl.textContent = label;
        };
        frag.appendChild(btn);
      }
    }
    gridEl.appendChild(frag);
    const scrollEl = document.getElementById("gh-scroll");
    if (scrollEl) scrollEl.scrollLeft = scrollEl.scrollWidth;
  };

  const renderStatsChart = (animateBars = true) => {
    const today = getEffectiveDate();
    const todayKey = toKey(today);
    const done = getTodayStats().done;
    const dayIdx = (today.getDay() + 6) % 7;
    const thisMon = new Date(today.getFullYear(), today.getMonth(), today.getDate() - dayIdx);

    const chartEl = document.getElementById("stat-bar-chart");
    const focusEl = document.getElementById("chart-focus-label");
    chartEl.innerHTML = "";
    const cDays = [];
    if (chartRange === "week") {
      for (let i = 0; i < 7; i++) cDays.push(new Date(thisMon.getFullYear(), thisMon.getMonth(), thisMon.getDate() + i));
    } else {
      for (let i = 6; i >= 0; i--) cDays.push(getEffectiveDate(-i));
    }
    const vals = cDays.map((d) => getDayDoneCount(toKey(d)));
    const maxV = Math.max(1, ...vals);
    const barsToGrow = [];
    const frag = document.createDocumentFragment();
    cDays.forEach((d, idx) => {
      const k = toKey(d), v = vals[idx];
      const hPct = v > 0 ? Math.max(12, Math.round((v / maxV) * 100)) : 0;
      const targetH = v > 0 ? `${hPct}%` : "6px";
      const col = document.createElement("button");
      col.type = "button";
      col.className = `chart-col${v > 0 ? " has-val" : ""}${k === todayKey ? " is-today" : ""}${k === selectedChartKey ? " selected" : ""}`;
      col.innerHTML = `<span class="chart-val">${v > 0 ? v : ""}</span><span class="chart-track"><span class="chart-bar" style="height:${!animateBars || state.settings.reduceMotion ? targetH : "6px"}"></span></span><span class="chart-day">${getLangDict().daysShort[d.getDay()]}</span>`;
      barsToGrow.push({ bar: col.querySelector(".chart-bar"), h: targetH });
      col.onclick = () => {
        selectedChartKey = k;
        chartEl.querySelectorAll(".chart-col.selected").forEach((el) => el.classList.remove("selected"));
        col.classList.add("selected");
        focusEl.textContent = t("stats.focusLabel", { label: k === todayKey ? t("stats.todayWord") : fmtDateShort(d), n: v });
      };
      frag.appendChild(col);
    });
    chartEl.appendChild(frag);
    if (animateBars && !state.settings.reduceMotion) {
      requestAnimationFrame(() => barsToGrow.forEach(({ bar, h }) => { bar.style.height = h; }));
    }
    if (!selectedChartKey) focusEl.textContent = t("stats.focusLabel", { label: t("stats.todayWord"), n: done });
  };

  const renderStats = ({ instantThumbs = false, animateRing = false } = {}) => {
    renderStatsSummary(animateRing);
    renderStatsHeatmap();
    renderStatsChart(animateRing);
    const seg = document.getElementById("chart-range-7")?.parentElement;
    if (seg) requestAnimationFrame(() => moveThumb(seg, seg.querySelector(".active"), instantThumbs));
  };

  // JURNAL
  const getActiveBook = () => state.journal.books.find((b) => b.id === activeBookId) || null;

  const renderJournal = (animateSwap = true) => {
    const shelfEl = document.getElementById("jurnal-shelf");
    const bookEl = document.getElementById("jurnal-book");
    const fabWrap = document.getElementById("fab-wrap");
    const book = getActiveBook();
    if (!book) {
      shelfEl.classList.remove("hidden");
      bookEl.classList.add("hidden");
      fabWrap.classList.add("hidden");
      if (animateSwap) triggerSwapAnim(shelfEl);
      renderShelf();
    } else {
      shelfEl.classList.add("hidden");
      bookEl.classList.remove("hidden");
      fabWrap.classList.toggle("hidden", currentPageIdx < 0);
      if (animateSwap) triggerSwapAnim(bookEl);
      renderBookSurface();
    }
  };

  const renderShelf = () => {
    const grid = document.getElementById("book-shelf-grid");
    grid.innerHTML = "";
    state.journal.books.forEach((b) => {
      const card = document.createElement("div");
      card.className = "shelf-book-card";
      const isEditing = editingShelfBookId === b.id;
      card.innerHTML = `
        <span class="shelf-ribbon"></span>
        <div class="shelf-book-top">
          <button type="button" class="cover-mini-btn ren-btn" title="${esc(t("journal.rename"))}">&#9998;</button>
          ${state.journal.books.length > 1 ? `<button type="button" class="cover-mini-btn del-btn">&times;</button>` : ""}
        </div>
        <div class="shelf-book-label">
          ${isEditing ? `<input type="text" class="shelf-title-input" maxlength="40" value="${esc(b.title)}">` : `<div class="shelf-book-title">${esc(b.title)}</div>`}
        </div>
        <div class="shelf-book-meta">${esc(t("journal.pageMeta", { n: b.pages.length }))}</div>`;

      if (isEditing) {
        const inp = card.querySelector(".shelf-title-input");
        setTimeout(() => { inp.focus(); inp.select(); }, 10);
        const commit = () => {
          const val = inp.value.trim();
          if (val) b.title = val;
          editingShelfBookId = null; saveState("jurnal-save-status"); renderShelf();
        };
        inp.onclick = (e) => e.stopPropagation();
        inp.onblur = commit;
        inp.onkeydown = (e) => { if (e.key === "Enter") commit(); if (e.key === "Escape") { editingShelfBookId = null; renderShelf(); } };
      }

      card.querySelector(".ren-btn").onclick = (e) => { e.stopPropagation(); editingShelfBookId = b.id; renderShelf(); };
      const delBtn = card.querySelector(".del-btn");
      if (delBtn) delBtn.onclick = (e) => {
        e.stopPropagation();
        confirmTwoTap(`bk-${b.id}`, delBtn, "×", () => {
          state.journal.books = state.journal.books.filter((x) => x.id !== b.id);
          saveState("jurnal-save-status"); updateLobbySummary(); renderShelf();
        });
      };
      card.onclick = () => {
        if (editingShelfBookId === b.id) return;
        activeBookId = b.id; currentPageIdx = -1; selectedStickerId = null; renderJournal(true);
      };
      grid.appendChild(card);
    });
  };

  const buildPageMarkup = (book, idx) => {
    if (idx < 0) {
      return `
        <div class="page-surface cover-surface">
          <span class="cover-ribbon"></span>
          <span class="cover-top-tag">${esc(t("journal.coverTag"))}</span>
          <div class="cover-plate">
            <input type="text" id="cover-title-inp" class="cover-title-input" maxlength="40" value="${esc(book.title)}">
            <span class="cover-edit-hint">${esc(t("journal.coverHint"))}</span>
          </div>
          <span class="cover-bottom-note">${esc(t("journal.pageMeta", { n: book.pages.length }))}</span>
        </div>`;
    }
    const p = book.pages[idx];
    const dateLabel = p.createdAt ? p.createdAt : fmtDateShort(getEffectiveDate());
    return `
      <div class="page-surface paper-surface">
        <div class="paper-meta-row">
          <span class="paper-date">${esc(dateLabel)}</span>
          <button type="button" id="btn-del-page" class="paper-del-btn">${esc(t("journal.delPage"))}</button>
        </div>
        <input type="text" id="page-title-inp" class="page-title-input" maxlength="60" placeholder="${esc(t("journal.titlePh"))}" value="${esc(p.title)}">
        <textarea id="page-text-inp" class="page-text-input" placeholder="${esc(t("journal.textPh"))}">${esc(p.text)}</textarea>
        <div id="stickers-layer" class="stickers-layer"></div>
      </div>`;
  };

  const renderStickers = (page) => {
    const layer = document.getElementById("stickers-layer");
    if (!layer) return;
    layer.innerHTML = "";
    (page.stickers || []).forEach((s) => {
      const wrap = document.createElement("div");
      wrap.className = `stamp-item${selectedStickerId === s.id ? " selected" : ""}`;
      wrap.style.left = `${s.x}%`; wrap.style.top = `${s.y}%`;
      wrap.style.width = `${s.w}px`; wrap.style.transform = `translate(-50%,-50%) rotate(${s.rot}deg)`;
      wrap.innerHTML = `
        ${selectedStickerId === s.id ? `<div class="sticker-tools">
          <button type="button" class="sticker-tool-btn r-l" title="Rotate Left">&#8634;</button>
          <button type="button" class="sticker-tool-btn r-r" title="Rotate Right">&#8635;</button>
          <button type="button" class="sticker-tool-btn s-d" title="Smaller">&minus;</button>
          <button type="button" class="sticker-tool-btn s-u" title="Bigger">+</button>
          <button type="button" class="sticker-tool-btn del">&times;</button>
        </div>` : ""}
        <div class="stamp-frame"><img class="stamp-photo" src="${s.src}" alt="" draggable="false"></div>`;

      wrap.addEventListener("pointerdown", (e) => {
        if (e.target.closest(".sticker-tool-btn")) return;
        e.stopPropagation();
        if (selectedStickerId !== s.id) { selectedStickerId = s.id; renderStickers(page); }
        const rect = layer.getBoundingClientRect();
        const startX = e.clientX, startY = e.clientY, origX = s.x, origY = s.y;
        const onMove = (ev) => {
          s.x = clamp(origX + ((ev.clientX - startX) / rect.width) * 100, 12, 88);
          s.y = clamp(origY + ((ev.clientY - startY) / rect.height) * 100, 12, 88);
          wrap.style.left = `${s.x}%`; wrap.style.top = `${s.y}%`;
        };
        const onUp = () => {
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerup", onUp);
          window.removeEventListener("pointercancel", onUp);
          saveStateDebounced("jurnal-save-status");
        };
        window.addEventListener("pointermove", onMove);
        window.addEventListener("pointerup", onUp);
        window.addEventListener("pointercancel", onUp);
      });

      if (selectedStickerId === s.id) {
        wrap.querySelector(".r-l").onclick = (e) => { e.stopPropagation(); s.rot = (s.rot || 0) - 10; saveState("jurnal-save-status"); renderStickers(page); };
        wrap.querySelector(".r-r").onclick = (e) => { e.stopPropagation(); s.rot = (s.rot || 0) + 10; saveState("jurnal-save-status"); renderStickers(page); };
        wrap.querySelector(".s-d").onclick = (e) => { e.stopPropagation(); s.w = clamp(s.w - 16, 70, 230); saveState("jurnal-save-status"); renderStickers(page); };
        wrap.querySelector(".s-u").onclick = (e) => { e.stopPropagation(); s.w = clamp(s.w + 16, 70, 230); saveState("jurnal-save-status"); renderStickers(page); };
        wrap.querySelector(".del").onclick = (e) => {
          e.stopPropagation();
          page.stickers = page.stickers.filter((x) => x.id !== s.id);
          selectedStickerId = null; saveState("jurnal-save-status"); renderStickers(page);
        };
      }
      layer.appendChild(wrap);
    });
  };

  const renderBookSurface = () => {
    const book = getActiveBook();
    if (!book) return;
    currentPageIdx = clamp(currentPageIdx, -1, book.pages.length - 1);
    const base = document.getElementById("book-live-page");
    base.innerHTML = buildPageMarkup(book, currentPageIdx);

    document.getElementById("btn-open-picker").textContent = currentPageIdx < 0 ? t("journal.cover") : `${currentPageIdx + 1} / ${book.pages.length}`;
    document.getElementById("book-nav-label").textContent = currentPageIdx < 0
      ? t("journal.navCover", { n: book.pages.length })
      : t("journal.navPage", { i: currentPageIdx + 1, n: book.pages.length });
    document.getElementById("btn-prev-page").disabled = currentPageIdx <= -1;
    document.getElementById("btn-next-page").disabled = currentPageIdx >= book.pages.length - 1;
    document.getElementById("fab-wrap").classList.toggle("hidden", currentPageIdx < 0);
    if (currentPageIdx < 0) setPhotoMenuOpen(false);

    if (currentPageIdx < 0) {
      const inp = document.getElementById("cover-title-inp");
      inp.oninput = () => { book.title = inp.value; saveStateDebounced("jurnal-save-status"); };
    } else {
      const page = book.pages[currentPageIdx];
      document.getElementById("page-title-inp").oninput = (e) => { page.title = e.target.value; saveStateDebounced("jurnal-save-status"); };
      document.getElementById("page-text-inp").oninput = (e) => { page.text = e.target.value; saveStateDebounced("jurnal-save-status"); };
      document.getElementById("btn-del-page").onclick = (e) => {
        if (book.pages.length <= 1) { flashPill("jurnal-save-status", t("journal.delLastErr"), true, true); return; }
        confirmTwoTap(`pg-${page.id}`, e.currentTarget, t("journal.delPage"), () => {
          book.pages.splice(currentPageIdx, 1);
          currentPageIdx = Math.min(currentPageIdx, book.pages.length - 1);
          saveState("jurnal-save-status"); renderBookSurface();
        });
      };
      base.onclick = (e) => {
        if (!e.target.closest(".stamp-item") && selectedStickerId) { selectedStickerId = null; renderStickers(page); }
      };
      renderStickers(page);
    }
  };

  const turnPage = (dir) => {
    const book = getActiveBook();
    if (!book || isFlipping) return;
    const nextIdx = currentPageIdx + dir;
    if (nextIdx < -1 || nextIdx >= book.pages.length) return;
    selectedStickerId = null;
    if (state.settings.reduceMotion) { currentPageIdx = nextIdx; renderBookSurface(); return; }

    isFlipping = true;
    const flipLayer = document.getElementById("flip-layer");
    const sheet = document.createElement("div");
    sheet.className = `flip-sheet ${dir > 0 ? "anim-next" : "anim-prev"}`;
    const frontHtml = buildPageMarkup(book, dir > 0 ? currentPageIdx : nextIdx);
    sheet.innerHTML = `<div class="flip-face">${frontHtml}</div><div class="flip-face flip-back"></div>`;
    flipLayer.innerHTML = "";
    flipLayer.appendChild(sheet);

    currentPageIdx = nextIdx;
    renderBookSurface();
    setTimeout(() => { flipLayer.innerHTML = ""; isFlipping = false; }, 360);
  };

  const closePicker = () => document.getElementById("page-picker-modal")?.classList.remove("is-open");

  const openPicker = () => {
    const book = getActiveBook();
    if (!book) return;
    const grid = document.getElementById("page-picker-grid");
    grid.innerHTML = "";
    const makeTile = (cls, num, title, onClick) => {
      const btn = document.createElement("button");
      btn.type = "button"; btn.className = `picker-tile ${cls}`;
      btn.innerHTML = `<span class="picker-num">${esc(num)}</span><span class="picker-preview-title">${esc(title)}</span>`;
      btn.onclick = () => { onClick(); closePicker(); };
      grid.appendChild(btn);
    };
    makeTile(`cover-tile${currentPageIdx === -1 ? " active" : ""}`, t("journal.cover"), book.title, () => { currentPageIdx = -1; renderBookSurface(); });
    book.pages.forEach((p, idx) => {
      makeTile(currentPageIdx === idx ? "active" : "", `#${idx + 1}`, p.title || t("journal.untitled"), () => { currentPageIdx = idx; renderBookSurface(); });
    });
    makeTile("add-tile", "+", t("journal.newTile"), () => {
      book.pages.push({ id: uid(), title: "", text: "", createdAt: fmtDateShort(getEffectiveDate()), stickers: [] });
      currentPageIdx = book.pages.length - 1; saveState("jurnal-save-status"); renderBookSurface();
    });
    document.getElementById("page-picker-modal").classList.add("is-open");
  };

  const addStickerFromDataUrl = (dataUrl) => {
    const book = getActiveBook();
    if (!book || currentPageIdx < 0) return;
    const page = book.pages[currentPageIdx];
    const img = new Image();
    img.onload = () => {
      const maxDim = 560;
      const ratio = Math.min(1, maxDim / Math.max(img.width, img.height));
      const cv = document.createElement("canvas");
      cv.width = Math.max(1, Math.round(img.width * ratio));
      cv.height = Math.max(1, Math.round(img.height * ratio));
      cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
      const compact = cv.toDataURL("image/jpeg", 0.7);
      if (!Array.isArray(page.stickers)) page.stickers = [];
      const st = { id: uid(), src: compact, x: 50, y: 52, w: 138, rot: (Math.random() * 10 - 5) };
      page.stickers.push(st); selectedStickerId = st.id;
      saveState("jurnal-save-status"); renderStickers(page);
    };
    img.src = dataUrl;
  };

  const closeCamera = () => {
    if (camStream) { camStream.getTracks().forEach((tr) => tr.stop()); camStream = null; }
    document.getElementById("camera-modal")?.classList.remove("is-open");
  };

  const openCamera = async () => {
    const modal = document.getElementById("camera-modal");
    const video = document.getElementById("camera-video");
    const errEl = document.getElementById("camera-error");
    errEl.classList.add("hidden");
    modal.classList.add("is-open");
    if (!navigator.mediaDevices?.getUserMedia) {
      closeCamera(); document.getElementById("input-camera-fallback").click(); return;
    }
    try {
      if (camStream) camStream.getTracks().forEach((tr) => tr.stop());
      camStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: camFacing }, audio: false });
      video.srcObject = camStream;
    } catch (_) {
      errEl.textContent = t("journal.camErr");
      errEl.classList.remove("hidden");
    }
  };

  // SETTINGS (terpisah: controls vs habits supaya klik tema/bahasa instan)
  const updateThresholdPreview = () => {
    const [t1, t2, t3] = state.settings.thresholds;
    document.getElementById("set-threshold-preview").textContent = t("set.threshPrev", { t1, t1p: t1 + 1, t2, t2p: t2 + 1, t3, t3p: t3 + 1 });
  };

  const renderSettingsControls = (instantThumbs = false) => {
    document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === state.settings.lang));
    document.querySelectorAll(".choice-pill[data-theme]").forEach((b) => b.classList.toggle("active", b.dataset.theme === state.settings.themeMode));

    const nickInp = document.getElementById("set-nickname");
    if (document.activeElement !== nickInp) nickInp.value = state.settings.nickname || "";
    document.getElementById("set-reduce-motion").checked = !!state.settings.reduceMotion;
    const [t1, t2, t3] = state.settings.thresholds;
    document.getElementById("set-t1").value = t1;
    document.getElementById("set-t2").value = t2;
    document.getElementById("set-t3").value = t3;
    updateThresholdPreview();
    document.getElementById("set-reset-hour").value = String(state.settings.resetHour || 0);

    const langSeg = document.querySelector(".lang-btn")?.parentElement;
    const themeGroup = document.getElementById("theme-lock-group");
    requestAnimationFrame(() => {
      if (langSeg) moveThumb(langSeg, langSeg.querySelector(".active"), instantThumbs);
      if (themeGroup) moveThumb(themeGroup, themeGroup.querySelector(".active"), instantThumbs);
    });
  };

  const renderSettingsHabits = () => {
    document.getElementById("set-habit-count").textContent = t("common.itemCount", { n: state.habits.length });
    const ul = document.getElementById("set-habit-list");
    ul.innerHTML = state.habits.length ? "" : `<li class="empty-state">${esc(t("set.emptyHabit"))}</li>`;

    state.habits.forEach((h, idx) => {
      const li = document.createElement("li");
      const extra = h.id === animFlags.newId ? " row-enter" : h.id === animFlags.movedId ? " row-swap" : "";
      li.className = `todo-row${h.paused ? " paused" : ""}${extra}`;
      if (editingHabitId === h.id) {
        li.innerHTML = `
          <div class="edit-row">
            <input type="text" class="field ed-txt" maxlength="80" value="${esc(h.text)}">
            <div class="opt-row">
              <select class="field field-sm ed-sch">
                <option value="setiap" ${h.schedule === "setiap" ? "selected" : ""}>${esc(t("sched.setiap"))}</option>
                <option value="weekday" ${h.schedule === "weekday" ? "selected" : ""}>${esc(t("sched.weekday"))}</option>
                <option value="weekend" ${h.schedule === "weekend" ? "selected" : ""}>${esc(t("sched.weekend"))}</option>
              </select>
              <input type="number" class="field field-num ed-tgt" min="1" max="999" value="${h.target || 1}">
            </div>
            <div class="edit-actions">
              <button type="button" class="mini-btn c-ed">${esc(t("common.cancel"))}</button>
              <button type="button" class="mini-btn simpan s-ed">${esc(t("common.save"))}</button>
            </div>
          </div>`;
        li.querySelector(".c-ed").onclick = () => { editingHabitId = null; renderSettingsHabits(); };
        li.querySelector(".s-ed").onclick = () => {
          const txt = li.querySelector(".ed-txt").value.trim();
          if (!txt) return;
          h.text = txt;
          h.schedule = li.querySelector(".ed-sch").value;
          h.target = clamp(Number(li.querySelector(".ed-tgt").value) || 1, 1, 999);
          editingHabitId = null; syncTodayCount(); renderSettingsHabits();
        };
      } else {
        const tag = `${t(`sched.${h.schedule}`)}${h.target > 1 ? ` · ${h.target}x` : ""}${h.paused ? ` · ${t("set.paused")}` : ""}`;
        li.innerHTML = `
          <div class="todo-info"><span class="todo-text">${esc(h.text)}</span><span class="todo-tag">${esc(tag)}</span></div>
          <div class="todo-actions">
            <button type="button" class="icon-btn up" ${idx === 0 ? "disabled" : ""} title="Up">&uarr;</button>
            <button type="button" class="icon-btn dn" ${idx === state.habits.length - 1 ? "disabled" : ""} title="Down">&darr;</button>
            <button type="button" class="icon-btn p-btn${h.paused ? " pause-on" : ""}">${esc(h.paused ? t("set.resume") : t("set.pause"))}</button>
            <button type="button" class="icon-btn ed-btn" title="Edit">&#9998;</button>
            <button type="button" class="icon-btn del" title="Delete">&times;</button>
          </div>`;
        li.querySelector(".up").onclick = () => {
          if (idx > 0) {
            [state.habits[idx - 1], state.habits[idx]] = [state.habits[idx], state.habits[idx - 1]];
            animFlags.movedId = h.id;
            saveState("set-status"); renderSettingsHabits();
          }
        };
        li.querySelector(".dn").onclick = () => {
          if (idx < state.habits.length - 1) {
            [state.habits[idx + 1], state.habits[idx]] = [state.habits[idx], state.habits[idx + 1]];
            animFlags.movedId = h.id;
            saveState("set-status"); renderSettingsHabits();
          }
        };
        li.querySelector(".p-btn").onclick = () => { h.paused = !h.paused; animFlags.movedId = h.id; syncTodayCount(); renderSettingsHabits(); };
        li.querySelector(".ed-btn").onclick = () => { editingHabitId = h.id; renderSettingsHabits(); };
        li.querySelector(".del").onclick = (e) => confirmTwoTap(`hb-${h.id}`, e.currentTarget, "×", () => {
          state.habits = state.habits.filter((x) => x.id !== h.id);
          syncTodayCount(); renderSettingsHabits();
        });
      }
      ul.appendChild(li);
    });
    clearAnimFlags();
  };

  // INTRO (ringkas ~1.4 detik)
  const runIntro = () => {
    const ov = document.getElementById("intro-overlay");
    if (state.settings.reduceMotion) { ov.classList.add("hidden"); document.body.classList.remove("intro-aktif"); return; }
    const txt = document.getElementById("intro-text");
    const box = document.getElementById("loading-box");
    const num = document.getElementById("loading-num");
    const bar = document.getElementById("loading-bar");
    setTimeout(() => txt.classList.add("tampil"), 30);
    setTimeout(() => { txt.classList.remove("tampil"); txt.classList.add("hilang"); }, 540);
    setTimeout(() => {
      txt.classList.add("hidden"); box.classList.remove("hidden");
      let p = 0;
      const iv = setInterval(() => {
        p = Math.min(100, p + 10);
        num.textContent = `${p}%`; bar.style.width = `${p}%`;
        if (p >= 100) {
          clearInterval(iv);
          ov.classList.add("keluar");
          document.body.classList.remove("intro-aktif");
          setTimeout(() => ov.classList.add("hidden"), 400);
        }
      }, 28);
    }, 860);
  };

  window.youngvestStat = {
    setHari(dateKey, count) {
      getDayLog(dateKey).doneCount = Math.max(0, Number(count) || 0);
      saveState(); updateLobbySummary();
      if (currentView === "statistik") renderStats({ instantThumbs: true, animateRing: false });
    }
  };

  // BIND EVENTS
  document.addEventListener("DOMContentLoaded", () => {
    initTapRipples();
    document.querySelectorAll("[data-view]").forEach((btn) => btn.addEventListener("click", () => showView(btn.dataset.view)));

    // To-Do form
    document.getElementById("todo-repeat").onchange = (e) => setScheduleOpen(e.target.checked);
    document.getElementById("todo-form").onsubmit = (e) => {
      e.preventDefault();
      const inp = document.getElementById("todo-input");
      const text = inp.value.trim();
      if (!text) return;
      const repeat = document.getElementById("todo-repeat").checked;
      const target = clamp(Number(document.getElementById("todo-target").value) || 1, 1, 999);
      const newId = uid();
      animFlags.newId = newId;
      if (repeat) {
        state.habits.push({ id: newId, text, schedule: document.getElementById("todo-schedule").value, target, paused: false });
      } else {
        getTodayStats().log.tasks.push({ id: newId, text, target, progress: 0, done: false });
      }
      inp.value = ""; document.getElementById("todo-target").value = "";
      document.getElementById("todo-repeat").checked = false;
      setScheduleOpen(false);
      syncTodayCount(); renderTodo();
    };

    // Journal events
    document.getElementById("btn-new-book").onclick = () => {
      state.journal.books.push({ id: uid(), title: t("journal.defaultBook"), pages: [{ id: uid(), title: "", text: "", createdAt: fmtDateShort(getEffectiveDate()), stickers: [] }] });
      saveState("jurnal-save-status"); updateLobbySummary(); renderShelf();
    };
    document.getElementById("btn-back-shelf").onclick = () => { flushPendingSave(); activeBookId = null; selectedStickerId = null; setPhotoMenuOpen(false); renderJournal(true); };
    document.getElementById("btn-add-page").onclick = () => {
      const book = getActiveBook(); if (!book) return;
      book.pages.push({ id: uid(), title: "", text: "", createdAt: fmtDateShort(getEffectiveDate()), stickers: [] });
      currentPageIdx = book.pages.length - 1; saveState("jurnal-save-status"); renderBookSurface();
    };
    document.getElementById("btn-prev-page").onclick = () => turnPage(-1);
    document.getElementById("btn-next-page").onclick = () => turnPage(1);
    document.getElementById("btn-open-picker").onclick = openPicker;
    document.getElementById("btn-close-picker").onclick = closePicker;
    document.querySelector('[data-close="picker"]').onclick = closePicker;

    const stage = document.getElementById("book-stage");
    let sx = 0, sy = 0, swiping = false;
    stage.addEventListener("touchstart", (e) => {
      if (e.target.closest("input,textarea,button,.stamp-item")) { swiping = false; return; }
      sx = e.touches[0].clientX; sy = e.touches[0].clientY; swiping = true;
    }, { passive: true });
    stage.addEventListener("touchend", (e) => {
      if (!swiping) return; swiping = false;
      const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) turnPage(dx < 0 ? 1 : -1);
    }, { passive: true });

    const fab = document.getElementById("fab-add-photo");
    const pMenu = document.getElementById("photo-menu");
    fab.onclick = () => setPhotoMenuOpen(!pMenu.classList.contains("is-open"));
    document.getElementById("btn-pick-gallery").onclick = () => { setPhotoMenuOpen(false); document.getElementById("input-gallery").click(); };
    document.getElementById("btn-open-camera").onclick = () => { setPhotoMenuOpen(false); openCamera(); };
    const handleFileImg = (e) => {
      const f = e.target.files?.[0]; e.target.value = ""; if (!f) return;
      const rd = new FileReader(); rd.onload = () => addStickerFromDataUrl(rd.result); rd.readAsDataURL(f);
    };
    document.getElementById("input-gallery").onchange = handleFileImg;
    document.getElementById("input-camera-fallback").onchange = handleFileImg;
    document.getElementById("btn-close-camera").onclick = closeCamera;
    document.querySelector('[data-close="camera"]').onclick = closeCamera;
    document.getElementById("btn-switch-camera").onclick = () => { camFacing = camFacing === "environment" ? "user" : "environment"; openCamera(); };
    document.getElementById("btn-shutter").onclick = () => {
      const v = document.getElementById("camera-video");
      if (!v.videoWidth) return;
      const cv = document.getElementById("camera-canvas");
      cv.width = v.videoWidth; cv.height = v.videoHeight;
      cv.getContext("2d").drawImage(v, 0, 0);
      addStickerFromDataUrl(cv.toDataURL("image/jpeg", 0.8));
      closeCamera();
    };

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { closePicker(); closeCamera(); setPhotoMenuOpen(false); }
    });

    // Stats chart range (instan, nggak rebuild heatmap!)
    const b7 = document.getElementById("chart-range-7"), bW = document.getElementById("chart-range-week");
    const segRange = b7.parentElement;
    b7.onclick = () => {
      if (chartRange === "7") return;
      chartRange = "7"; selectedChartKey = null;
      b7.classList.add("active"); bW.classList.remove("active");
      moveThumb(segRange, b7, false);
      renderStatsChart(true);
    };
    bW.onclick = () => {
      if (chartRange === "week") return;
      chartRange = "week"; selectedChartKey = null;
      bW.classList.add("active"); b7.classList.remove("active");
      moveThumb(segRange, bW, false);
      renderStatsChart(true);
    };

    // Settings events (instan, nggak rebuild list habit!)
    document.querySelectorAll(".lang-btn").forEach((btn) => btn.onclick = () => {
      if (state.settings.lang === btn.dataset.lang) return;
      state.settings.lang = btn.dataset.lang;
      saveState("set-status");
      applyI18n();
    });
    const themeGroup = document.getElementById("theme-lock-group");
    document.querySelectorAll(".choice-pill[data-theme]").forEach((btn) => btn.onclick = () => {
      state.settings.themeMode = btn.dataset.theme;
      document.querySelectorAll(".choice-pill[data-theme]").forEach((b) => b.classList.toggle("active", b === btn));
      moveThumb(themeGroup, btn, false);
      saveState("set-status");
      updateClockAndGreeting();
    });
    document.getElementById("set-nickname").oninput = (e) => {
      state.settings.nickname = e.target.value;
      updateClockAndGreeting();
      saveStateDebounced("set-status");
    };
    document.getElementById("set-reduce-motion").onchange = (e) => {
      state.settings.reduceMotion = e.target.checked;
      saveState("set-status");
      applyThemeAndMotion();
    };
    document.getElementById("set-habit-form").onsubmit = (e) => {
      e.preventDefault();
      const inp = document.getElementById("set-habit-input");
      const text = inp.value.trim(); if (!text) return;
      const newId = uid();
      animFlags.newId = newId;
      state.habits.push({
        id: newId, text,
        schedule: document.getElementById("set-habit-schedule").value,
        target: clamp(Number(document.getElementById("set-habit-target").value) || 1, 1, 999),
        paused: false
      });
      inp.value = ""; document.getElementById("set-habit-target").value = "1";
      syncTodayCount(); renderSettingsHabits();
    };
    const saveThresholds = () => {
      let t1 = clamp(Number(document.getElementById("set-t1").value) || 2, 1, 50);
      let t2 = clamp(Number(document.getElementById("set-t2").value) || t1 + 2, t1 + 1, 60);
      let t3 = clamp(Number(document.getElementById("set-t3").value) || t2 + 2, t2 + 1, 99);
      state.settings.thresholds = [t1, t2, t3];
      document.getElementById("set-t1").value = t1;
      document.getElementById("set-t2").value = t2;
      document.getElementById("set-t3").value = t3;
      saveState("set-status"); updateThresholdPreview();
    };
    ["set-t1", "set-t2", "set-t3"].forEach((id) => document.getElementById(id).onchange = saveThresholds);
    document.getElementById("set-reset-hour").onchange = (e) => {
      state.settings.resetHour = clamp(Number(e.target.value) || 0, 0, 6);
      saveState("set-status"); updateClockAndGreeting(); updateLobbySummary();
    };

    // Backup JSON
    document.getElementById("btn-export-json").onclick = () => {
      flushPendingSave();
      const url = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: "application/json" }));
      const a = document.createElement("a");
      a.href = url;
      a.download = `youngvest-backup-${toKey(getEffectiveDate())}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      flashPill("set-status", t("set.exportOk"), false, true);
    };
    document.getElementById("btn-import-json").onclick = () => document.getElementById("input-import-json").click();
    document.getElementById("input-import-json").onchange = (e) => {
      const f = e.target.files?.[0]; e.target.value = ""; if (!f) return;
      const rd = new FileReader();
      rd.onload = () => {
        try {
          const data = JSON.parse(String(rd.result));
          if (!data || typeof data !== "object" || !data.settings) throw new Error("bad");
          localStorage.setItem(STORE_KEY, JSON.stringify(data));
          state = loadState(); applyI18n();
          flashPill("set-status", t("set.importOk"), false, true);
        } catch (_) { flashPill("set-status", t("set.importErr"), true, true); }
      };
      rd.readAsText(f);
    };

    // Separate resets
    document.getElementById("btn-reset-today").onclick = (e) => confirmTwoTap("rst-today", e.currentTarget, t("set.resetToday"), () => {
      delete state.dailyLogs[toKey(getEffectiveDate())];
      saveState("set-status"); updateLobbySummary(); flashPill("set-status", t("set.resetDone"), false, true);
    });
    document.getElementById("btn-reset-stats").onclick = (e) => confirmTwoTap("rst-stats", e.currentTarget, t("set.resetStats"), () => {
      state.dailyLogs = {};
      saveState("set-status"); updateLobbySummary(); flashPill("set-status", t("set.resetDone"), false, true);
    });
    document.getElementById("btn-reset-all").onclick = (e) => confirmTwoTap("rst-all", e.currentTarget, t("set.resetAll"), () => {
      localStorage.removeItem(STORE_KEY);
      state = makeDefaultState(); activeBookId = null; currentPageIdx = -1;
      saveState("set-status"); applyI18n(); flashPill("set-status", t("set.resetDone"), false, true);
    });

    window.addEventListener("resize", () => syncAllThumbs(true), { passive: true });
    window.addEventListener("visibilitychange", () => { if (document.hidden) flushPendingSave(); });
    window.addEventListener("beforeunload", flushPendingSave);

    applyI18n();
    initFrogTracking();
    setInterval(updateClockAndGreeting, 15000);
    runIntro();
  });
})();