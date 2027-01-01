(function () {
  const appEl = document.getElementById('app');
  const soundToggle = document.getElementById('soundToggle');
  const soundLabel = document.getElementById('soundLabel');
  const soundPulse = document.getElementById('soundPulse');
  const goHome = document.getElementById('goHome');

  const STORAGE_KEY = 'dsa_vault_revision_v1';

  // Per-problem interactive step timestamps & sound cues aligned to each bespoke Canvas scene
  const SCENE_BEATS = {
    2: [
      { t: 0.2, label: 'Setup', sfx: 'tick' },
      { t: 3.2, label: '2 + 5 = 7', sfx: 'step' },
      { t: 9.2, label: '4 + 6 = 10 (c=1)', sfx: 'chime' },
      { t: 15.2, label: '3 + 4 + 1 = 8', sfx: 'step' },
      { t: 22.4, label: 'Solved', sfx: 'solved' },
    ],
    4: [
      { t: 0.2, label: 'Setup', sfx: 'tick' },
      { t: 2.7, label: 'Append nums2', sfx: 'step' },
      { t: 4.5, label: 'Append item 2', sfx: 'tick' },
      { t: 6.0, label: 'Append item 3', sfx: 'tick' },
      { t: 7.7, label: 'Sort', sfx: 'step' },
      { t: 12.0, label: 'Middle pair', sfx: 'chime' },
      { t: 14.7, label: 'Median = 4.0', sfx: 'chime' },
      { t: 19.0, label: 'Solved', sfx: 'solved' },
    ],
    7: [
      { t: 0.2, label: 'Start x=-123', sfx: 'tick' },
      { t: 3.2, label: 'ld=-3 → -3', sfx: 'step' },
      { t: 8.2, label: 'ld=-2 → -32', sfx: 'step' },
      { t: 13.2, label: 'ld=-1 → -321', sfx: 'chime' },
      { t: 18.2, label: 'Return -321', sfx: 'chime' },
      { t: 22.4, label: 'Solved', sfx: 'solved' },
    ],
    11: [
      { t: 0.2, label: 'i=0, j=8 → 8', sfx: 'tick' },
      { t: 6.9, label: 'i=1, j=8 → 49!', sfx: 'chime' },
      { t: 11.1, label: 'i=1, j=7 → 18', sfx: 'tick' },
      { t: 15.3, label: 'i=1, j=6 → 40', sfx: 'step' },
      { t: 19.5, label: 'i=1, j=5 → 16', sfx: 'tick' },
      { t: 24.4, label: 'Solved', sfx: 'solved' },
    ],
    12: [
      { t: 0.2, label: 'num=1994', sfx: 'tick' },
      { t: 3.2, label: 'M[1] → M', sfx: 'step' },
      { t: 7.7, label: 'C[9] → CM', sfx: 'step' },
      { t: 12.2, label: 'X[9] → XC', sfx: 'step' },
      { t: 16.7, label: 'I[4] → IV', sfx: 'chime' },
      { t: 20.8, label: 'Solved', sfx: 'solved' },
    ],
    15: [
      { t: 0.2, label: 'Sort & i=0', sfx: 'tick' },
      { t: 8.2, label: 'Found [-1,-1,2]', sfx: 'chime' },
      { t: 13.2, label: 'Found [-1,0,1]', sfx: 'chime' },
      { t: 18.2, label: 'Skip dup i=2', sfx: 'error' },
      { t: 24.4, label: 'Solved', sfx: 'solved' },
    ],
    19: [
      { t: 0.2, label: 'Count c=5', sfx: 'tick' },
      { t: 8.2, label: 'Walk to c-n=3', sfx: 'step' },
      { t: 15.2, label: 'Bypass node 4', sfx: 'chime' },
      { t: 22.4, label: 'Solved', sfx: 'solved' },
    ],
    29: [
      { t: 0.2, label: 'MIN / -1', sfx: 'tick' },
      { t: 4.2, label: 'Raw 2147483648', sfx: 'step' },
      { t: 10.2, label: 'Overflow clamp!', sfx: 'error' },
      { t: 15.7, label: 'Return MAX', sfx: 'chime' },
      { t: 18.6, label: 'Solved', sfx: 'solved' },
    ],
    32: [
      { t: 0.2, label: 'Init -1', sfx: 'tick' },
      { t: 3.1, label: 'i=0 ) anchor', sfx: 'error' },
      { t: 7.1, label: 'i=1 ( push', sfx: 'step' },
      { t: 11.1, label: 'i=2 ) len=2', sfx: 'chime' },
      { t: 15.1, label: 'i=3 ( push', sfx: 'step' },
      { t: 19.1, label: 'i=4 ) len=4', sfx: 'chime' },
      { t: 23.1, label: 'i=5 ) anchor', sfx: 'error' },
      { t: 28.8, label: 'Solved', sfx: 'solved' },
    ],
    33: [
      { t: 0.2, label: 'target=0', sfx: 'tick' },
      { t: 3.7, label: 'mid=3 → right', sfx: 'step' },
      { t: 11.7, label: 'mid=5 → left', sfx: 'step' },
      { t: 18.7, label: 'mid=4 → HIT!', sfx: 'chime' },
      { t: 24.4, label: 'Solved', sfx: 'solved' },
    ],
    34: [
      { t: 0.2, label: 'findFirst mid=2', sfx: 'tick' },
      { t: 6.3, label: 'hit 8 → push L', sfx: 'step' },
      { t: 9.9, label: 'first = 3', sfx: 'chime' },
      { t: 13.5, label: 'findLast mid=2', sfx: 'tick' },
      { t: 17.1, label: 'hit 8 → push R', sfx: 'step' },
      { t: 20.7, label: 'Range [3, 4]', sfx: 'chime' },
      { t: 24.4, label: 'Solved', sfx: 'solved' },
    ],
    43: [
      { t: 0.2, label: 'Strings "123","456"', sfx: 'tick' },
      { t: 3.7, label: 'int() parse', sfx: 'step' },
      { t: 7.7, label: 'Multiply 56088', sfx: 'chime' },
      { t: 11.7, label: 'str("56088")', sfx: 'chime' },
      { t: 14.6, label: 'Solved', sfx: 'solved' },
    ],
    50: [
      { t: 0.2, label: 'Setup pow(2,10)', sfx: 'tick' },
      { t: 4.5, label: '2^3 = 8', sfx: 'tick' },
      { t: 8.5, label: '2^7 = 128', sfx: 'step' },
      { t: 11.2, label: '2^10 = 1024', sfx: 'chime' },
      { t: 14.6, label: 'Solved', sfx: 'solved' },
    ],
    74: [
      { t: 0.2, label: 'Flatten 3×4', sfx: 'tick' },
      { t: 3.2, label: 'mid=5 (11 < 16)', sfx: 'step' },
      { t: 10.2, label: 'mid=8 (23 > 16)', sfx: 'step' },
      { t: 17.2, label: 'mid=6 → TRUE!', sfx: 'chime' },
      { t: 22.4, label: 'Solved', sfx: 'solved' },
    ],
    81: [
      { t: 0.2, label: 'L==M==H pinch', sfx: 'error' },
      { t: 12.2, label: 'Narrow [1..3]', sfx: 'step' },
      { t: 19.2, label: 'Found 0 ✓', sfx: 'chime' },
      { t: 24.4, label: 'Solved', sfx: 'solved' },
    ],
    82: [
      { t: 0.2, label: 'Read values', sfx: 'tick' },
      { t: 5.2, label: 'Flag cnt > 1', sfx: 'error' },
      { t: 12.2, label: 'Unlink 3 & 4', sfx: 'step' },
      { t: 19.2, label: '1 → 2 → 5', sfx: 'chime' },
      { t: 22.4, label: 'Solved', sfx: 'solved' },
    ],
    142: [
      { t: 0.2, label: 'Start at head', sfx: 'tick' },
      { t: 2.7, label: 'S=2, F=0', sfx: 'step' },
      { t: 6.7, label: 'S=0, F=2', sfx: 'step' },
      { t: 10.7, label: 'MEET at -4!', sfx: 'chime' },
      { t: 14.7, label: 'Reset F=head', sfx: 'tick' },
      { t: 18.7, label: 'ENTRY = 2!', sfx: 'chime' },
      { t: 26.4, label: 'Solved', sfx: 'solved' },
    ],
    153: [
      { t: 0.2, label: 'Setup', sfx: 'tick' },
      { t: 2.2, label: 'Scan 3,4,5', sfx: 'tick' },
      { t: 7.7, label: 'Hit min = 1!', sfx: 'chime' },
      { t: 14.6, label: 'Solved', sfx: 'solved' },
    ],
    154: [
      { t: 0.2, label: 'Setup', sfx: 'tick' },
      { t: 2.2, label: 'i=0 → 2', sfx: 'tick' },
      { t: 3.5, label: 'i=1 → 2', sfx: 'tick' },
      { t: 4.8, label: 'i=2 → 2', sfx: 'tick' },
      { t: 6.0, label: 'i=3 → 4', sfx: 'tick' },
      { t: 7.2, label: 'i=4 → 5', sfx: 'tick' },
      { t: 8.5, label: 'i=5 → 0 (min!)', sfx: 'chime' },
      { t: 10.0, label: 'i=6 → 1', sfx: 'tick' },
      { t: 11.2, label: 'i=7 → 2', sfx: 'tick' },
      { t: 15.0, label: 'Solved', sfx: 'solved' },
    ],
    162: [
      { t: 0.2, label: 'Skyline', sfx: 'tick' },
      { t: 3.7, label: 'Climb right →', sfx: 'step' },
      { t: 11.7, label: 'Check peak 6', sfx: 'step' },
      { t: 18.7, label: 'Peak idx=5!', sfx: 'chime' },
      { t: 22.4, label: 'Solved', sfx: 'solved' },
    ],
    167: [
      { t: 0.2, label: 'target = 9', sfx: 'tick' },
      { t: 3.2, label: '2+15=17 > 9', sfx: 'error' },
      { t: 9.2, label: '2+11=13 > 9', sfx: 'step' },
      { t: 15.2, label: '2+7=9 ✓', sfx: 'chime' },
      { t: 20.6, label: 'Solved', sfx: 'solved' },
    ],
    176: [
      { t: 0.2, label: 'Employee table', sfx: 'tick' },
      { t: 4.2, label: 'Subquery MAX=300', sfx: 'step' },
      { t: 9.7, label: 'Exclude 300', sfx: 'error' },
      { t: 14.7, label: '2nd MAX = 200', sfx: 'chime' },
      { t: 18.6, label: 'Solved', sfx: 'solved' },
    ],
    189: [
      { t: 0.2, label: 'k = 2 wrap', sfx: 'tick' },
      { t: 2.7, label: 'Map indices', sfx: 'step' },
      { t: 18.2, label: 'Copy back', sfx: 'chime' },
      { t: 22.4, label: 'Solved', sfx: 'solved' },
    ],
    192: [
      { t: 0.2, label: 'tr split', sfx: 'tick' },
      { t: 2.7, label: 'sort', sfx: 'step' },
      { t: 6.7, label: 'uniq -c', sfx: 'step' },
      { t: 10.7, label: 'sort -k1,1nr', sfx: 'step' },
      { t: 14.7, label: 'awk swap', sfx: 'chime' },
      { t: 22.4, label: 'Solved', sfx: 'solved' },
    ],
    194: [
      { t: 0.2, label: 'Input rows', sfx: 'tick' },
      { t: 3.2, label: 'Row 1 → a[i]', sfx: 'step' },
      { t: 8.2, label: 'Row 2 → a[i]', sfx: 'step' },
      { t: 13.2, label: 'Row 3 → a[i]', sfx: 'step' },
      { t: 18.2, label: 'END print', sfx: 'chime' },
      { t: 20.6, label: 'Solved', sfx: 'solved' },
    ],
    1622: [
      { t: 0.2, label: 'Init (1,0)', sfx: 'tick' },
      { t: 2.8, label: 'append(2)', sfx: 'step' },
      { t: 7.0, label: 'addAll(3)', sfx: 'step' },
      { t: 11.2, label: 'append(7)', sfx: 'chime' },
      { t: 15.4, label: 'multAll(2)', sfx: 'step' },
      { t: 19.6, label: 'getIndex(0)', sfx: 'chime' },
      { t: 23.8, label: 'getIndex(1)', sfx: 'chime' },
      { t: 30.6, label: 'Solved', sfx: 'solved' },
    ],
    2267: [
      { t: 0.2, label: 'Parity check', sfx: 'tick' },
      { t: 3.2, label: '(0,0) b=1', sfx: 'step' },
      { t: 7.2, label: '(0,1) b=2', sfx: 'step' },
      { t: 11.2, label: '(1,1) b=3 tight', sfx: 'error' },
      { t: 15.2, label: '(1,2) b=2', sfx: 'tick' },
      { t: 19.2, label: '(2,2) b=1', sfx: 'tick' },
      { t: 23.2, label: '(3,2) b=0 ✓', sfx: 'chime' },
      { t: 30.6, label: 'Solved', sfx: 'solved' },
    ],
    2573: [
      { t: 0.2, label: 'LCP matrix', sfx: 'tick' },
      { t: 3.2, label: "Paint 'a'", sfx: 'step' },
      { t: 9.2, label: "Paint 'b'", sfx: 'step' },
      { t: 15.2, label: 'Rebuild dp', sfx: 'tick' },
      { t: 20.5, label: 'Half verified', sfx: 'step' },
      { t: 26.8, label: 'Exact match ✓', sfx: 'chime' },
      { t: 30.6, label: 'Solved', sfx: 'solved' },
    ],
    3130: [
      { t: 0.2, label: 'Seed base', sfx: 'tick' },
      { t: 3.7, label: 'Cell (1,1)', sfx: 'step' },
      { t: 7.3, label: 'Cell (1,2)', sfx: 'step' },
      { t: 10.9, label: 'Cell (2,1)', sfx: 'step' },
      { t: 14.5, label: 'Cell (2,2)', sfx: 'step' },
      { t: 18.1, label: 'Subtract tail', sfx: 'error' },
      { t: 21.7, label: 'Cell (3,2)', sfx: 'chime' },
      { t: 25.4, label: 'Sum = 7', sfx: 'chime' },
      { t: 28.6, label: 'Solved', sfx: 'solved' },
    ],
    3474: [
      { t: 0.2, label: 'Setup', sfx: 'tick' },
      { t: 3.2, label: 'Lock T', sfx: 'step' },
      { t: 9.2, label: "Fill 'a'", sfx: 'tick' },
      { t: 15.2, label: 'F violation!', sfx: 'error' },
      { t: 21.2, label: "Flip 'a'→'b'", sfx: 'chime' },
      { t: 28.6, label: 'Solved', sfx: 'solved' },
    ],
    3548: [
      { t: 0.2, label: 'Grid', sfx: 'tick' },
      { t: 4.2, label: 'Cut row 0 ✗', sfx: 'error' },
      { t: 13.2, label: 'Cut row 1 ✓', sfx: 'chime' },
      { t: 24.2, label: '2×2 safe', sfx: 'chime' },
      { t: 30.6, label: 'Solved', sfx: 'solved' },
    ],
    3600: [
      { t: 0.2, label: 'mid = 4 ✓', sfx: 'chime' },
      { t: 11.2, label: 'mid = 6 ⚡', sfx: 'step' },
      { t: 22.2, label: 'mid = 7 ✗', sfx: 'error' },
      { t: 32.6, label: 'Solved', sfx: 'solved' },
    ],
    3666: [
      { t: 0.2, label: 'Start m=4', sfx: 'tick' },
      { t: 5.2, label: 'Jump #1 → 2', sfx: 'step' },
      { t: 15.2, label: 'Jump #2 → 0', sfx: 'chime' },
      { t: 25.2, label: 'Visited popped', sfx: 'tick' },
      { t: 30.6, label: 'Solved', sfx: 'solved' },
    ],
  };

  let manifest = [];
  let revData = loadRevData();
  let state = {
    view: 'list', // 'list' | 'detail'
    activeId: null,
    filter: 'all', // all | animated | Hard | Medium | Easy | mastered | review
    search: '',
  };

  // Live player state
  let player = {
    iframe: null,
    win: null,
    duration: 24,
    t: 0,
    playing: false,
    speed: 1,
    rafId: null,
    lastTs: 0,
    lastBeatIdx: -1,
    beats: [],
  };

  function loadRevData() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    } catch {
      return {};
    }
  }

  function saveRevData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(revData));
  }

  function getRev(id) {
    return revData[id] || { confidence: '', notes: '', updatedAt: null };
  }

  function updateRev(id, patch) {
    revData[id] = { ...getRev(id), ...patch, updatedAt: new Date().toISOString() };
    saveRevData();
  }

  function pingSoundUI() {
    soundPulse.classList.remove('ping');
    void soundPulse.offsetWidth;
    soundPulse.classList.add('ping');
    setTimeout(() => soundPulse.classList.remove('ping'), 130);
  }

  function playCue(name) {
    if (!window.SFX || !window.SFX.isEnabled()) return;
    if (typeof window.SFX[name] === 'function') {
      window.SFX[name]();
      pingSoundUI();
    }
  }

  function syncSoundButton() {
    const on = window.SFX.isEnabled();
    soundToggle.classList.toggle('on', on);
    soundToggle.classList.toggle('off', !on);
    soundLabel.textContent = on ? 'Sound ON' : 'Muted';
  }

  soundToggle.addEventListener('click', () => {
    window.SFX.toggle();
    syncSoundButton();
    pingSoundUI();
  });

  goHome.addEventListener('click', () => {
    playCue('ui');
    openList();
  });

  function stopPlayer() {
    player.playing = false;
    if (player.rafId) cancelAnimationFrame(player.rafId);
    player.rafId = null;
    player.win = null;
    player.iframe = null;
  }

  function openList() {
    stopPlayer();
    state.view = 'list';
    state.activeId = null;
    renderList();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function openDetail(id) {
    stopPlayer();
    state.view = 'detail';
    state.activeId = Number(id);
    const problem = manifest.find((p) => Number(p.id) === state.activeId);
    if (!problem) return openList();
    playCue('ui');
    renderDetail(problem);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[c]));
  }

  function formatTime(sec) {
    const s = Math.max(0, sec);
    return `${s.toFixed(1)}s`;
  }

  function currentBeatIndex(t, beats) {
    let idx = -1;
    for (let i = 0; i < beats.length; i++) {
      if (t >= beats[i].t) idx = i;
    }
    return idx;
  }

  function getFiltered() {
    const q = state.search.trim().toLowerCase();
    return manifest.filter((p) => {
      if (state.filter === 'animated' && !p.has_scene) return false;
      if (['Hard', 'Medium', 'Easy'].includes(state.filter) && p.difficulty !== state.filter) return false;
      const rev = getRev(p.id);
      if (state.filter === 'mastered' && rev.confidence !== 'mastered') return false;
      if (state.filter === 'review' && rev.confidence !== 'learning') return false;
      if (q) {
        const hay = `${p.id} ${p.title} ${p.lang || ''} ${p.difficulty}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    }).sort((a, b) => {
      // Animated problems float to the top when viewing All
      if (state.filter === 'all' && a.has_scene !== b.has_scene) return a.has_scene ? -1 : 1;
      return Number(a.id) - Number(b.id);
    });
  }

  function renderList() {
    const total = manifest.length;
    const easy = manifest.filter((p) => p.difficulty === 'Easy').length;
    const med = manifest.filter((p) => p.difficulty === 'Medium').length;
    const hard = manifest.filter((p) => p.difficulty === 'Hard').length;
    const anim = manifest.filter((p) => p.has_scene).length;
    const mastered = manifest.filter((p) => getRev(p.id).confidence === 'mastered').length;
    const revised = manifest.filter((p) => Boolean(getRev(p.id).confidence)).length;

    const list = getFiltered();

    appEl.innerHTML = `
      <section class="hero">
        <div class="card hero-main">
          <h1>Your DSA Achievement & Revision Vault</h1>
          <p>
            All <strong>${total} solved LeetCode submissions</strong> in one calm study desk —
            with <strong>interactive sound-enabled animations</strong> for your key approaches,
            personal revision tracking, and synced notes.
          </p>
          <div class="stat-grid">
            <div class="stat stat-easy">
              <div class="stat-val">${easy}</div>
              <div class="stat-lbl">Easy Solved</div>
            </div>
            <div class="stat stat-medium">
              <div class="stat-val">${med}</div>
              <div class="stat-lbl">Medium Solved</div>
            </div>
            <div class="stat stat-hard">
              <div class="stat-val">${hard}</div>
              <div class="stat-lbl">Hard Solved</div>
            </div>
            <div class="stat stat-anim">
              <div class="stat-val">${anim}</div>
              <div class="stat-lbl">Interactive Labs</div>
            </div>
          </div>
        </div>

        <div class="card progress-card">
          <h3>Vault Progress</h3>
          <div class="progress-row">
            <div class="progress-meta">
              <span>Interactive Animations</span>
              <strong>${anim} / ${total} (${total ? Math.round((anim / total) * 100) : 0}%)</strong>
            </div>
            <div class="bar"><span style="width:${total ? (anim / total) * 100 : 0}%;background:#58a6ff"></span></div>
          </div>
          <div class="progress-row">
            <div class="progress-meta">
              <span>Problems Reviewed</span>
              <strong>${revised} / ${total}</strong>
            </div>
            <div class="bar"><span style="width:${total ? (revised / total) * 100 : 0}%;background:#3fb950"></span></div>
          </div>
          <div class="progress-row" style="margin-bottom:0">
            <div class="progress-meta">
              <span>Mastered</span>
              <strong>${mastered} / ${total}</strong>
            </div>
            <div class="bar"><span style="width:${total ? (mastered / total) * 100 : 0}%;background:#eab308"></span></div>
          </div>
        </div>
      </section>

      <div class="controls">
        <input class="search" id="searchInput" type="search" placeholder="Search by LC number, title, or language..." value="${escapeHtml(state.search)}" />
        ${[
          ['all', `All (${total})`],
          ['animated', `Animated (${anim})`],
          ['Hard', `Hard (${hard})`],
          ['Medium', `Medium (${med})`],
          ['Easy', `Easy (${easy})`],
          ['mastered', `Mastered (${mastered})`],
          ['review', 'Needs Review'],
        ].map(([k, lbl]) => `
          <button class="chip ${state.filter === k ? 'active' : ''}" data-filter="${k}">${lbl}</button>
        `).join('')}
      </div>

      ${list.length === 0 ? `<div class="empty-state">No problems match your filter.</div>` : `
        <div class="grid">
          ${list.map((p) => {
            const rev = getRev(p.id);
            return `
              <article class="problem-card ${p.has_scene ? 'has-anim' : ''}" data-id="${p.id}">
                <div class="pc-top">
                  <span class="pc-id">LC ${p.id}</span>
                  <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end">
                    ${p.has_scene ? '<span class="badge badge-anim">🔊 Interactive</span>' : ''}
                    ${rev.confidence ? `<span class="badge badge-${rev.confidence}">${rev.confidence === 'mastered' ? '★ Mastered' : rev.confidence === 'good' ? 'Good' : 'Review'}</span>` : ''}
                    <span class="badge badge-${p.difficulty}">${p.difficulty}</span>
                  </div>
                </div>
                <div class="pc-title">${escapeHtml(p.title)}</div>
                <div class="pc-meta">
                  <span>${escapeHtml(p.lang_verbose || p.lang || '')}</span>
                  <span>${escapeHtml(p.runtime || '')}</span>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      `}
    `;

    document.getElementById('searchInput').addEventListener('input', (e) => {
      state.search = e.target.value;
      renderList();
      const inp = document.getElementById('searchInput');
      inp.focus();
      inp.setSelectionRange(inp.value.length, inp.value.length);
    });

    appEl.querySelectorAll('.chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        playCue('tick');
        state.filter = btn.dataset.filter;
        renderList();
      });
    });

    appEl.querySelectorAll('.problem-card').forEach((card) => {
      card.addEventListener('click', () => openDetail(card.dataset.id));
    });
  }

  async function renderDetail(problem) {
    const rev = getRev(problem.id);
    const beats = SCENE_BEATS[Number(problem.id)] || [];
    player.beats = beats;

    appEl.innerHTML = `
      <div class="detail-head">
        <div class="detail-title">
          <button class="btn" id="backBtn">← Vault</button>
          <span class="badge badge-${problem.difficulty}">LC ${problem.id} • ${problem.difficulty}</span>
          <h2>${escapeHtml(problem.title)}</h2>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <span class="btn btn-sm" style="cursor:default;color:var(--muted)">${escapeHtml(problem.lang_verbose || problem.lang)} • ${escapeHtml(problem.runtime || '')} • ${escapeHtml(problem.memory || '')}</span>
          <a class="btn btn-primary btn-sm" href="${escapeHtml(problem.leetcode_url)}" target="_blank" rel="noreferrer">Open on LeetCode ↗</a>
        </div>
      </div>

      ${problem.has_scene ? `
        <section class="card stage-card">
          <div class="stage-wrap" id="stageWrap">
            <iframe id="sceneFrame" src="${problem.folder}/scene/index.html" title="Interactive animation for LC ${problem.id}"></iframe>
          </div>
          <div class="player-bar">
            <button class="btn btn-primary" id="playPauseBtn">▶ Play</button>
            <button class="btn btn-sm" id="prevStepBtn" title="Previous step (←)">⏮ Step</button>
            <button class="btn btn-sm" id="nextStepBtn" title="Next step (→)">Step ⏭</button>
            <button class="btn btn-sm" id="resetBtn" title="Restart">↺</button>
            <input class="scrubber" id="scrubber" type="range" min="0" max="30" step="0.05" value="0" />
            <span class="time-label" id="timeLabel">0.0s / 30.0s</span>
            <select class="btn btn-sm" id="speedSelect" title="Playback speed">
              <option value="0.5">0.5×</option>
              <option value="1" selected>1×</option>
              <option value="1.5">1.5×</option>
              <option value="2">2×</option>
            </select>
          </div>
          <div class="step-strip" id="stepStrip" ${beats.length ? '' : 'style="display:none"'}>
            ${beats.map((b, i) => `<button class="step-pill" data-idx="${i}">${i + 1}. ${escapeHtml(b.label)}</button>`).join('')}
          </div>
        </section>
      ` : `
        <section class="card" style="margin-bottom:20px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px">
          <div>
            <strong>No interactive animation built yet for LC ${problem.id}.</strong>
            <div style="color:var(--muted);font-size:13.5px;margin-top:4px">Your exact submitted code and revision tracker are ready below.</div>
          </div>
          <span class="badge badge-anim">Queued</span>
        </section>
      `}

      <section class="detail-grid">
        <div class="card">
          <div class="code-head">
            <h3>Your Submitted Solution (${escapeHtml(problem.solution_file)})</h3>
            <button class="btn btn-sm" id="copyCodeBtn">Copy Code</button>
          </div>
          <pre class="code-box" id="codeBox">Loading solution...</pre>
        </div>

        <div class="card notes-card">
          <h3>Revision Status & Notes</h3>
          <div class="confidence-row">
            <button class="conf-btn ${rev.confidence === 'learning' ? 'active-learning' : ''}" data-conf="learning">Needs Review</button>
            <button class="conf-btn ${rev.confidence === 'good' ? 'active-good' : ''}" data-conf="good">Good</button>
            <button class="conf-btn ${rev.confidence === 'mastered' ? 'active-mastered' : ''}" data-conf="mastered">★ Mastered</button>
          </div>
          <textarea class="notes-input" id="notesInput" placeholder="Write the core intuition, edge cases, or mistakes to remember for revision...">${escapeHtml(rev.notes || '')}</textarea>
          <div class="hint-line">
            <span id="saveStatus">${rev.updatedAt ? `Saved • ${new Date(rev.updatedAt).toLocaleString()}` : 'Auto-saved in browser'}</span>
            <span><span class="kbd">Space</span> Play • <span class="kbd">←</span>/<span class="kbd">→</span> Step • <span class="kbd">M</span> Mute</span>
          </div>
        </div>
      </section>
    `;

    document.getElementById('backBtn').addEventListener('click', () => {
      playCue('ui');
      openList();
    });

    // Confidence buttons
    appEl.querySelectorAll('.conf-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.conf;
        updateRev(problem.id, { confidence: val });
        playCue(val === 'mastered' ? 'chime' : 'tick');
        appEl.querySelectorAll('.conf-btn').forEach((b) => {
          b.className = 'conf-btn' + (b.dataset.conf === val ? ` active-${val}` : '');
        });
        document.getElementById('saveStatus').textContent = 'Saved just now';
      });
    });

    // Auto-save notes
    let saveTimer = null;
    document.getElementById('notesInput').addEventListener('input', (e) => {
      clearTimeout(saveTimer);
      document.getElementById('saveStatus').textContent = 'Saving...';
      saveTimer = setTimeout(() => {
        updateRev(problem.id, { notes: e.target.value });
        document.getElementById('saveStatus').textContent = 'Saved just now';
      }, 250);
    });

    // Fetch exact submitted solution code
    const codeBox = document.getElementById('codeBox');
    let rawCode = '';
    try {
      const res = await fetch(`${problem.folder}/${problem.solution_file}`);
      if (res.ok) {
        rawCode = await res.text();
        codeBox.textContent = rawCode;
      } else {
        codeBox.textContent = 'Could not load solution file.';
      }
    } catch {
      codeBox.textContent = 'Could not load solution file (serve via local HTTP server).';
    }

    document.getElementById('copyCodeBtn').addEventListener('click', async () => {
      if (!rawCode) return;
      await navigator.clipboard.writeText(rawCode).catch(() => {});
      playCue('chime');
      const btn = document.getElementById('copyCodeBtn');
      btn.textContent = 'Copied!';
      setTimeout(() => (btn.textContent = 'Copy Code'), 1200);
    });

    if (problem.has_scene) {
      setupInteractivePlayer();
    }
  }

  function setupInteractivePlayer() {
    const iframe = document.getElementById('sceneFrame');
    const stageWrap = document.getElementById('stageWrap');
    const playPauseBtn = document.getElementById('playPauseBtn');
    const prevBtn = document.getElementById('prevStepBtn');
    const nextBtn = document.getElementById('nextStepBtn');
    const resetBtn = document.getElementById('resetBtn');
    const scrubber = document.getElementById('scrubber');
    const timeLabel = document.getElementById('timeLabel');
    const speedSelect = document.getElementById('speedSelect');

    function fitIframe() {
      if (!stageWrap || !iframe) return;
      const scale = stageWrap.clientWidth / 1920;
      iframe.style.width = '1920px';
      iframe.style.height = '1080px';
      iframe.style.transform = `scale(${scale})`;
    }
    fitIframe();
    window.addEventListener('resize', fitIframe);

    function drawAt(t, { fireCue = false } = {}) {
      player.t = Math.max(0, Math.min(player.duration, t));
      if (player.win && typeof player.win.renderFrame === 'function') {
        player.win.renderFrame(player.t);
      }
      scrubber.value = player.t.toFixed(2);
      timeLabel.textContent = `${formatTime(player.t)} / ${formatTime(player.duration)}`;

      const bIdx = currentBeatIndex(player.t, player.beats);
      if (bIdx !== player.lastBeatIdx) {
        if (fireCue && bIdx >= 0 && player.beats[bIdx]) {
          playCue(player.beats[bIdx].sfx);
        }
        player.lastBeatIdx = bIdx;
        document.querySelectorAll('.step-pill').forEach((el) => {
          el.classList.toggle('active', Number(el.dataset.idx) === bIdx);
        });
      }
    }

    function setPlaying(val) {
      player.playing = val;
      playPauseBtn.textContent = val ? '⏸ Pause' : '▶ Play';
      if (val) {
        window.SFX.unlock();
        if (player.t >= player.duration - 0.05) {
          player.t = 0;
          player.lastBeatIdx = -1;
        }
        player.lastTs = performance.now();
        const loop = (now) => {
          if (!player.playing) return;
          const dt = (now - player.lastTs) / 1000;
          player.lastTs = now;
          const nxt = player.t + dt * player.speed;
          if (nxt >= player.duration) {
            drawAt(player.duration, { fireCue: true });
            setPlaying(false);
            return;
          }
          drawAt(nxt, { fireCue: true });
          player.rafId = requestAnimationFrame(loop);
        };
        player.rafId = requestAnimationFrame(loop);
      } else if (player.rafId) {
        cancelAnimationFrame(player.rafId);
        player.rafId = null;
      }
    }

    function jumpToStep(delta) {
      const beats = player.beats;
      if (!beats.length) return;
      const cur = currentBeatIndex(player.t, beats);
      const next = Math.max(0, Math.min(beats.length - 1, cur + delta));
      drawAt(beats[next].t + 0.05, { fireCue: true });
    }

    function bindBeatPills() {
      const strip = document.getElementById('stepStrip');
      if (!strip) return;
      if (!player.beats.length) {
        strip.style.display = 'none';
        strip.innerHTML = '';
        return;
      }
      strip.style.display = '';
      strip.innerHTML = player.beats
        .map((b, i) => `<button class="step-pill" data-idx="${i}">${i + 1}. ${escapeHtml(b.label)}</button>`)
        .join('');
      strip.querySelectorAll('.step-pill').forEach((el) => {
        el.addEventListener('click', () => {
          setPlaying(false);
          const idx = Number(el.dataset.idx);
          drawAt(player.beats[idx].t + 0.05, { fireCue: true });
        });
      });
    }

    iframe.addEventListener('load', () => {
      player.iframe = iframe;
      player.win = iframe.contentWindow;
      const readyCheck = () => {
        if (player.win && player.win.__SCENE_READY) {
          player.duration = Number(player.win.SCENE_DURATION || 24);
          if (Array.isArray(player.win.SCENE_BEATS) && player.win.SCENE_BEATS.length) {
            player.beats = player.win.SCENE_BEATS;
            bindBeatPills();
          }
          scrubber.max = String(player.duration);
          player.lastBeatIdx = -1;
          drawAt(0.05, { fireCue: false });
          fitIframe();
        } else {
          setTimeout(readyCheck, 50);
        }
      };
      readyCheck();
    });

    playPauseBtn.addEventListener('click', () => {
      window.SFX.unlock();
      playCue('ui');
      setPlaying(!player.playing);
    });
    prevBtn.addEventListener('click', () => {
      setPlaying(false);
      jumpToStep(-1);
    });
    nextBtn.addEventListener('click', () => {
      setPlaying(false);
      jumpToStep(1);
    });
    resetBtn.addEventListener('click', () => {
      setPlaying(false);
      player.lastBeatIdx = -1;
      drawAt(0.05, { fireCue: true });
    });
    scrubber.addEventListener('input', (e) => {
      setPlaying(false);
      drawAt(Number(e.target.value), { fireCue: true });
    });
    speedSelect.addEventListener('change', (e) => {
      player.speed = Number(e.target.value);
      playCue('tick');
    });

    document.querySelectorAll('.step-pill').forEach((el) => {
      el.addEventListener('click', () => {
        setPlaying(false);
        const idx = Number(el.dataset.idx);
        drawAt(player.beats[idx].t + 0.05, { fireCue: true });
      });
    });

    // Save keyboard handler helpers
    window.__VAULT_KEYS = {
      togglePlay: () => {
        window.SFX.unlock();
        setPlaying(!player.playing);
      },
      prev: () => {
        setPlaying(false);
        jumpToStep(-1);
      },
      next: () => {
        setPlaying(false);
        jumpToStep(1);
      },
    };
  }

  // Global keyboard shortcuts
  window.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.key === 'm' || e.key === 'M') {
      window.SFX.toggle();
      syncSoundButton();
    } else if (e.key === 'Escape' && state.view === 'detail') {
      openList();
    } else if (state.view === 'detail' && window.__VAULT_KEYS) {
      if (e.code === 'Space') {
        e.preventDefault();
        window.__VAULT_KEYS.togglePlay();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        window.__VAULT_KEYS.next();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        window.__VAULT_KEYS.prev();
      }
    }
  });

  async function init() {
    syncSoundButton();
    try {
      const res = await fetch('problems/manifest.json');
      manifest = await res.json();
    } catch {
      appEl.innerHTML = `<div class="empty-state">Could not load <code>problems/manifest.json</code>. Start a local server with <code>python3 -m http.server</code>.</div>`;
      return;
    }
    renderList();
  }

  init();
})();
