(function () {
  "use strict";

  const RAW_DATA = window.STRATBOOK_DATA || {};
  const META = RAW_DATA.meta || {};
  const PLAYERS = Array.isArray(RAW_DATA.players) ? RAW_DATA.players : [];
  const FACEIT_AUDIT = RAW_DATA.faceitAudit || {};
  const ALL_MAPS = [
    ...(window.STRATBOOK_DATA?.mapsCore || []),
    ...(window.STRATBOOK_DATA?.mapsExpanded || [])
  ];

  const STORAGE_KEYS = {
    unlocked: "bb_portal_unlocked",
    mapId: "cs2_esea_sb_map_v1",
    tab: "cs2_esea_sb_tab_v1",
    player: "cs2_esea_sb_player_v1",
    freeze: "cs2_esea_sb_freeze_v1",
    radarSide: "cs2_esea_sb_radar_side_v1",
    mastered: "cs2_esea_sb_mastered_v1"
  };

  const PORTAL_PASSCODE = "bucees";
  const VALID_TABS = new Set(["t", "ct", "board", "pos", "nades", "hq", "hub"]);

  const CONFIG_FILES = [
    {
      id: "prac",
      filename: "prac.cfg",
      usage: "exec prac",
      pathNote: "game/csgo/cfg/prac.cfg (local or MatchZy server)",
      content: `// ============================================================================
// Bucees Bandits | CS2 Team Practice & Utility Config (Local / MatchZy Ready)
// Place in: ...\\Counter-Strike Global Offensive\\game\\csgo\\cfg\\prac.cfg
// Usage in console: exec prac
// ============================================================================

sv_cheats 1

// Match & Round Rules (Allows full 5-stack on one side)
mp_limitteams 30
mp_autoteambalance 0
mp_roundtime 60
mp_roundtime_defuse 60
mp_roundtime_hostage 60
mp_maxmoney 60000
mp_startmoney 60000
mp_freezetime 0
mp_buytime 9999
mp_buy_anywhere 1
mp_ignore_round_win_conditions 1
mp_respawn_on_death_ct 1
mp_respawn_on_death_t 1
mp_autokick 0
mp_warmup_end

// Utility & Sub-Tick Lineup Verification
sv_infinite_ammo 2
ammo_grenade_limit_total 5
ammo_grenade_limit_flashbang 2
sv_grenade_trajectory_prac_pipreview 1
sv_grenade_trajectory_prac_trailtime 8
sv_grenade_trajectory_time_spectator 8
sv_showimpacts 1
sv_showimpacts_time 8
sv_regeneration_force_on 1

// Bots
bot_quota_mode normal
bot_kick
bot_stop 1

// Helpful Practice Keybinds
bind "n" "noclip"
bind "l" "sv_rethrow_last_grenade"
bind "k" "ent_fire smokegrenade_projectile kill; ent_fire molotov_projectile kill; ent_fire flashbang_projectile kill; ent_fire hegrenade_projectile kill; ent_fire inferno kill; stopsound"
bind "p" "bot_place"

mp_restartgame 1
say "[BUCEES BANDITS] PRAC loaded! N=Noclip | L=Rethrow | K=Clear | P=Bot"`
    },
    {
      id: "dryrun",
      filename: "dryrun.cfg",
      usage: "exec dryrun",
      pathNote: "game/csgo/cfg/dryrun.cfg (live-clock 5-man execute timing)",
      content: `// ============================================================================
// Bucees Bandits | Live-Timer 5-Man Dry-Run Config
// Place in: ...\\Counter-Strike Global Offensive\\game\\csgo\\cfg\\dryrun.cfg
// Usage in console: exec dryrun (or .dryrun on MatchZy)
// ============================================================================

sv_cheats 1

// Realistic ESEA Round Timers with Instant Full Buy
mp_limitteams 30
mp_autoteambalance 0
mp_roundtime 1.92
mp_roundtime_defuse 1.92
mp_freezetime 15
mp_buytime 20
mp_buy_anywhere 0
mp_maxmoney 60000
mp_startmoney 60000
mp_ignore_round_win_conditions 0
mp_respawn_on_death_ct 0
mp_respawn_on_death_t 0
mp_autokick 0
mp_warmup_end

// Realistic Ammo & Utility Limits
sv_infinite_ammo 0
ammo_grenade_limit_total 4
ammo_grenade_limit_flashbang 2
sv_grenade_trajectory_prac_pipreview 0
sv_showimpacts 0

// No Bots
bot_quota_mode normal
bot_kick

mp_restartgame 1
say "[BUCEES BANDITS] DRY-RUN loaded! 15s Freeze Time | 1:55 Round Clock | Full Comms"`
    },
    {
      id: "esea_scrim",
      filename: "esea_scrim.cfg",
      usage: "exec esea_scrim",
      pathNote: "game/csgo/cfg/esea_scrim.cfg (ESEA Season 60 MR12 rules)",
      content: `// ============================================================================
// Bucees Bandits | ESEA League Season 60 MR12 Scrim Config
// Server path: game/csgo/cfg/esea_scrim.cfg
// Usage: exec esea_scrim
// ============================================================================

sv_cheats 0
mp_maxrounds 24
mp_roundtime 1.92
mp_roundtime_defuse 1.92
mp_freezetime 15
mp_buytime 20
mp_buy_anywhere 0
mp_c4timer 40
mp_startmoney 800
mp_maxmoney 16000
mp_halftime 1
mp_halftime_duration 15

// Overtime (ESEA MR3 $10,000)
mp_overtime_enable 1
mp_overtime_maxrounds 6
mp_overtime_startmoney 10000
mp_overtime_halftime_pausetimer 0

// Competitive Rules & Comms
mp_friendlyfire 1
ff_damage_reduction_bullets 0.33
ff_damage_reduction_grenade 0.85
ff_damage_reduction_other 0.4
sv_alltalk 0
sv_deadtalk 1
sv_full_alltalk 0
mp_limitteams 0
mp_autoteambalance 0
mp_autokick 0
mp_spectators_max 10

// Tactical Timeouts (4 x 30s per team)
mp_team_timeout_max 4
mp_team_timeout_time 30

// Demo Recording (GOTV)
tv_enable 1
tv_autorecord 1
tv_delay 90

mp_warmup_end
mp_restartgame 1
say "[BUCEES BANDITS] ESEA Season 60 MR12 Scrim Config Loaded! Type .ready when set."`
    },
    {
      id: "autoexec",
      filename: "autoexec_player_binds.cfg",
      usage: "exec autoexec",
      pathNote: "Paste into your personal game/csgo/cfg/autoexec.cfg",
      content: `// ============================================================================
// Bucees Bandits | Standardized Player Practice & Match Binds
// Local path: ...\\Counter-Strike Global Offensive\\game\\csgo\\cfg\\autoexec.cfg
// Paste at the bottom of your autoexec.cfg (change keys to match your layout)
// ============================================================================

// Practice Server Quick Binds (Works in local prac.cfg & MatchZy .prac)
bind "n" "noclip"
bind "l" "sv_rethrow_last_grenade"
bind "k" "ent_fire smokegrenade_projectile kill; ent_fire molotov_projectile kill; ent_fire flashbang_projectile kill; ent_fire hegrenade_projectile kill; ent_fire inferno kill; stopsound"
bind "p" "bot_place"

// Nade Lineup Crosshair Toggle (Hold V to expand full-screen lineup lines)
// Adjust cl_crosshairsize back to your personal crosshair size (default: 2.5)
alias "+lineupcrosshair" "cl_crosshairsize 1000"
alias "-lineupcrosshair" "cl_crosshairsize 2.5"
bind "v" "+lineupcrosshair"

// Radar Zoom Toggle (Press Z to zoom radar out to see full map rotates)
bind "z" "toggle cl_radar_scale 0.35 0.65"

// Dedicated Grenade Keys (Uncomment and customize if you still scroll nades)
// bind "4" "slot6" // HE
// bind "f" "slot7" // Flash
// bind "c" "slot8" // Smoke
// bind "x" "slot10" // Molly / Incendiary

echo "[BUCEES BANDITS] Player binds loaded! N=Noclip | L=Rethrow | K=Clear | V=Lineup Crosshair | Z=Radar Zoom"`
    }
  ];

  // Safe localStorage wrappers for file:// compatibility
  function readStore(key, fallback) {
    try {
      const val = window.localStorage.getItem(key);
      return val === null ? fallback : val;
    } catch (_err) {
      return fallback;
    }
  }

  function writeStore(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (_err) {
      // Ignore storage quota or restricted file:// environments
    }
  }

  function removeStore(key) {
    try {
      window.localStorage.removeItem(key);
    } catch (_err) {
      // Ignore storage errors
    }
  }

  function loadMasteredMap() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEYS.mastered);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (_err) {
      return {};
    }
  }

  function saveMasteredMap(mapObj) {
    try {
      window.localStorage.setItem(STORAGE_KEYS.mastered, JSON.stringify(mapObj));
    } catch (_err) {
      // Ignore storage errors
    }
  }

  // Application State
  const initialMapId = readStore(STORAGE_KEYS.mapId, "");
  const hasSavedMap = ALL_MAPS.some((m) => m && m.id === initialMapId);
  const initialTab = readStore(STORAGE_KEYS.tab, "t");
  const initialPlayer = readStore(STORAGE_KEYS.player, "all");
  const initialRadarSide = readStore(STORAGE_KEYS.radarSide, "ct");
  const initialUnlocked = readStore(STORAGE_KEYS.unlocked, "0") === "1";

  const state = {
    isUnlocked: initialUnlocked,
    selectedMapId: hasSavedMap ? initialMapId : (ALL_MAPS[0]?.id || ""),
    activeTab: VALID_TABS.has(initialTab) ? initialTab : "t",
    focusPlayer: initialPlayer === "all" || PLAYERS.some((p) => p.id === initialPlayer)
      ? initialPlayer
      : "all",
    freezeMode: readStore(STORAGE_KEYS.freeze, "0") === "1",
    searchQuery: "",
    radarSide: ["ct", "t", "both"].includes(initialRadarSide) ? initialRadarSide : "ct",
    nadeSideFilter: "ALL",
    nadeTypeFilter: "ALL",
    nadePlayerFilter: "ALL",
    nadeMasteryFilter: "ALL",
    masteredNades: loadMasteredMap(),
    expandedTimelines: new Set(),
    hoveredPinPlayer: null,
    selectedCfgId: "prac",
    boardTool: "move",
    boardsByMap: {}
  };

  // Board interactive drag state (not persisted)
  const boardDrag = {
    active: false,
    mode: null, // "token" | "arrow"
    tokenIndex: -1,
    offsetX: 0,
    offsetY: 0,
    startX: 0,
    startY: 0,
    currX: 0,
    currY: 0,
    snapshotBeforeDrag: null
  };

  const BOARD_W = 860;
  const BOARD_H = 540;
  const BOARD_PAD_X = 48;
  const BOARD_PAD_Y = 38;

  // DOM References
  const els = {
    passcodeOverlay: document.getElementById("passcode-overlay"),
    passcodeForm: document.getElementById("passcode-form"),
    passcodeInput: document.getElementById("passcode-input"),
    passcodeError: document.getElementById("passcode-error"),
    lockPortalBtn: document.getElementById("lock-portal-btn"),
    leagueMeta: document.getElementById("league-meta"),
    mapPills: document.getElementById("map-pills"),
    playerPills: document.getElementById("player-pills"),
    viewTabs: document.getElementById("view-tabs"),
    quickSearch: document.getElementById("quick-search"),
    searchClear: document.getElementById("search-clear"),
    freezeToggle: document.getElementById("freeze-toggle"),
    mapBanner: document.getElementById("map-banner"),
    focusStrip: document.getElementById("focus-strip"),
    viewRoot: document.getElementById("view-root"),
    dataStatus: document.getElementById("data-status")
  };

  // Utilities
  function esc(val) {
    return String(val ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getSelectedMap() {
    return ALL_MAPS.find((m) => m && m.id === state.selectedMapId) || ALL_MAPS[0] || null;
  }

  function getPlayer(playerId) {
    const key = String(playerId || "").trim().toLowerCase();
    const found = PLAYERS.find(
      (p) => String(p.id).toLowerCase() === key || String(p.name).toLowerCase() === key
    );
    if (found) return found;
    return {
      id: playerId || "unknown",
      name: playerId || "Player",
      role: "",
      color: "#94a3b8",
      shortTag: String(playerId || "PLY").slice(0, 3).toUpperCase(),
      ctArchetype: "",
      tArchetype: "",
      coreDuties: [],
      proStudyRefs: []
    };
  }

  function getOrderedPlayerIds(assignmentObj) {
    const seen = new Set();
    const ordered = [];
    for (const p of PLAYERS) {
      if (p && p.id && !seen.has(p.id)) {
        seen.add(p.id);
        ordered.push(p.id);
      }
    }
    if (assignmentObj && typeof assignmentObj === "object") {
      for (const key of Object.keys(assignmentObj)) {
        if (!seen.has(key)) {
          seen.add(key);
          ordered.push(key);
        }
      }
    }
    return ordered;
  }

  function getFocusClass(playerId) {
    if (state.focusPlayer === "all") return "";
    return String(playerId).toLowerCase() === String(state.focusPlayer).toLowerCase()
      ? "is-focused"
      : "is-dimmed";
  }

  function getPriorityClass(priority) {
    const text = String(priority || "").toLowerCase();
    if (text.includes("ban") || text.includes("perma")) return "is-ban";
    if (text.includes("core") || text.includes("week 1")) return "is-core";
    return "";
  }

  function toArray(val) {
    if (Array.isArray(val)) return val;
    if (val === undefined || val === null || val === "") return [];
    return [val];
  }

  function matchesSearch(haystackParts) {
    const q = state.searchQuery.trim().toLowerCase();
    if (!q) return true;
    const joined = haystackParts
      .flat(3)
      .filter((x) => x !== undefined && x !== null)
      .map((x) => (typeof x === "object" ? JSON.stringify(x) : String(x)))
      .join(" ")
      .toLowerCase();
    return joined.includes(q);
  }

  function getNadeKey(mapId, nade) {
    return `${mapId}::${nade?.side || ""}::${nade?.type || ""}::${nade?.name || ""}`;
  }

  function copyText(text, btnEl) {
    const markCopied = () => {
      if (!btnEl) return;
      const orig = btnEl.dataset.origLabel || btnEl.textContent;
      btnEl.dataset.origLabel = orig;
      btnEl.textContent = "Copied!";
      btnEl.classList.add("is-copied");
      window.setTimeout(() => {
        btnEl.textContent = orig;
        btnEl.classList.remove("is-copied");
      }, 1400);
    };

    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(markCopied).catch(() => {
        fallbackCopy(text, markCopied);
      });
    } else {
      fallbackCopy(text, markCopied);
    }
  }

  function fallbackCopy(text, onSuccess) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    ta.style.top = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try {
      document.execCommand("copy");
      if (onSuccess) onSuccess();
    } catch (_err) {
      // Ignore if copy blocked
    }
    document.body.removeChild(ta);
  }

  // Passcode Gate Controls
  function applyLockState() {
    const locked = !state.isUnlocked;
    document.body.classList.toggle("is-locked", locked);
    if (els.passcodeOverlay) {
      els.passcodeOverlay.classList.toggle("hidden", !locked);
    }
    if (locked && els.passcodeInput) {
      els.passcodeInput.value = "";
      if (els.passcodeError) els.passcodeError.classList.add("hidden");
      window.setTimeout(() => {
        els.passcodeInput.focus();
      }, 30);
    }
  }

  function unlockPortal() {
    state.isUnlocked = true;
    writeStore(STORAGE_KEYS.unlocked, "1");
    applyLockState();
  }

  function lockPortal() {
    state.isUnlocked = false;
    removeStore(STORAGE_KEYS.unlocked);
    applyLockState();
  }

  // State Setters
  function setMap(mapId) {
    if (!ALL_MAPS.some((m) => m && m.id === mapId)) return;
    state.selectedMapId = mapId;
    writeStore(STORAGE_KEYS.mapId, mapId);
    renderAll();
  }

  function setTab(tabId) {
    if (!VALID_TABS.has(tabId)) return;
    state.activeTab = tabId;
    writeStore(STORAGE_KEYS.tab, tabId);
    renderAll();
  }

  function setFocusPlayer(playerId) {
    state.focusPlayer = playerId;
    writeStore(STORAGE_KEYS.player, playerId);
    renderAll();
  }

  function toggleFreezeMode() {
    state.freezeMode = !state.freezeMode;
    writeStore(STORAGE_KEYS.freeze, state.freezeMode ? "1" : "0");
    applyFreezeClass();
    renderHeaderControls();
  }

  function applyFreezeClass() {
    document.body.classList.toggle("freeze-mode", state.freezeMode);
  }

  // Render Top Header Controls
  function renderHeaderControls() {
    if (els.leagueMeta) {
      const leagueStr = META.league || "ESEA Season 60 Portal";
      els.leagueMeta.textContent = leagueStr;
    }

    // Map pills
    if (els.mapPills) {
      if (ALL_MAPS.length === 0) {
        els.mapPills.innerHTML = `<span class="badge badge-red">No maps loaded</span>`;
      } else {
        els.mapPills.innerHTML = ALL_MAPS.map((map, idx) => {
          const isActive = map.id === state.selectedMapId;
          const shortcut = map.shortcut || String(idx + 1);
          const pClass = getPriorityClass(map.priority);
          const shortPriority = map.priority
            ? `<span class="priority-dot ${pClass}">${esc(map.priority)}</span>`
            : "";
          return `
            <button
              type="button"
              class="map-pill ${isActive ? "is-active" : ""}"
              data-map-id="${esc(map.id)}"
              title="${esc(map.name)} (Key ${esc(shortcut)})"
            >
              <span class="keycap">${esc(shortcut)}</span>
              <span>${esc(map.name)}</span>
              ${shortPriority}
            </button>
          `;
        }).join("");
      }
    }

    // Player Focus pills
    if (els.playerPills) {
      const allActive = state.focusPlayer === "all";
      const pills = [
        `<button
          type="button"
          class="player-pill ${allActive ? "is-active" : ""}"
          data-player-id="all"
          style="--p-color:#38bdf8"
          title="Show all 5 players equally (Key 0)"
        >
          <span class="p-dot"></span>
          <span>ALL 5</span>
        </button>`
      ];

      for (const p of PLAYERS) {
        const isActive = state.focusPlayer === p.id;
        pills.push(`
          <button
            type="button"
            class="player-pill ${isActive ? "is-active" : ""}"
            data-player-id="${esc(p.id)}"
            style="--p-color:${esc(p.color || "#94a3b8")}"
            title="Focus ${esc(p.name)} (${esc(p.role || "")})"
          >
            <span class="p-dot"></span>
            <span>${esc(p.name)}</span>
            ${p.role ? `<span class="p-role">${esc(p.role)}</span>` : ""}
          </button>
        `);
      }

      els.playerPills.innerHTML = pills.join("");
    }

    // View Tabs
    if (els.viewTabs) {
      const tabButtons = els.viewTabs.querySelectorAll(".view-tab");
      tabButtons.forEach((btn) => {
        btn.classList.toggle("is-active", btn.dataset.tab === state.activeTab);
      });
    }

    // Freeze Mode button
    if (els.freezeToggle) {
      els.freezeToggle.classList.toggle("is-active", state.freezeMode);
      els.freezeToggle.setAttribute("aria-pressed", state.freezeMode ? "true" : "false");
    }

    // Search clear visibility
    if (els.searchClear) {
      els.searchClear.classList.toggle("hidden", !state.searchQuery);
    }

    // Footer data status
    if (els.dataStatus) {
      if (ALL_MAPS.length === 0 || PLAYERS.length === 0) {
        els.dataStatus.textContent = `Partial/Loading Data (${ALL_MAPS.length} maps, ${PLAYERS.length} players) | Offline Ready`;
        els.dataStatus.classList.add("is-warn");
      } else {
        els.dataStatus.textContent = `Bucees Bandits S60 | ${ALL_MAPS.length} Maps | ${PLAYERS.length} Players | Offline & Pages Ready`;
        els.dataStatus.classList.remove("is-warn");
      }
    }
  }

  // Render Map Subheader Banner & Focused Player Strip
  function renderMapBanner() {
    const map = getSelectedMap();
    if (!map) {
      els.mapBanner.innerHTML = `
        <div class="map-banner-left">
          <h1 class="map-banner-title">No Map Data Loaded</h1>
          <span class="map-meta-note">Ensure data/roster.js, data/maps-core.js, and data/maps-expanded.js are present.</span>
        </div>
      `;
    } else {
      const pClass = getPriorityClass(map.priority);
      const priorityBadgeClass = pClass === "is-core" ? "badge-core" : pClass === "is-ban" ? "badge-red" : "";
      const csnadesLink = map.csnadesUrl
        ? `<a class="ext-link-btn" href="${esc(map.csnadesUrl)}" target="_blank" rel="noopener noreferrer">csnades.gg</a>`
        : "";
      const cs2appLink = map.cs2appUrl
        ? `<a class="ext-link-btn" href="${esc(map.cs2appUrl)}" target="_blank" rel="noopener noreferrer">cs2.app</a>`
        : "";
      const prefireBadge = map.workshopPrefire
        ? `<span class="badge badge-ct" title="Recommended Steam Workshop Prefire Map">Prefire: ${esc(map.workshopPrefire)}</span>`
        : "";

      els.mapBanner.innerHTML = `
        <div class="map-banner-left">
          <h1 class="map-banner-title">
            <span>${esc(map.name)}</span>
            ${map.priority ? `<span class="badge ${priorityBadgeClass}">${esc(map.priority)}</span>` : ""}
          </h1>
          ${map.metaNote2026 ? `<span class="map-meta-note">${esc(map.metaNote2026)}</span>` : ""}
        </div>
        <div class="map-banner-links">
          ${prefireBadge}
          ${csnadesLink}
          ${cs2appLink}
        </div>
      `;
    }

    // Personal Focus Strip
    if (state.focusPlayer === "all") {
      els.focusStrip.classList.add("hidden");
      els.focusStrip.innerHTML = "";
    } else {
      const p = getPlayer(state.focusPlayer);
      els.focusStrip.classList.remove("hidden");
      els.focusStrip.style.setProperty("--p-color", p.color || "#38bdf8");
      const duties = toArray(p.coreDuties).slice(0, 2).join(" | ");
      els.focusStrip.innerHTML = `
        <div class="focus-strip-main">
          <span class="focus-strip-name">PERSONAL HUD: ${esc(p.name)}</span>
          ${p.role ? `<span class="badge">${esc(p.role)}</span>` : ""}
          ${p.tArchetype ? `<span class="focus-strip-meta">T: ${esc(p.tArchetype)}</span>` : ""}
          ${p.ctArchetype ? `<span class="focus-strip-meta">CT: ${esc(p.ctArchetype)}</span>` : ""}
          ${duties ? `<span class="focus-strip-meta">Duties: ${esc(duties)}</span>` : ""}
        </div>
        <div style="display:flex;gap:6px;align-items:center;">
          ${state.activeTab !== "pos" ? `<button type="button" class="focus-reset-btn" id="jump-my-hub-btn">My Hub (P)</button>` : ""}
          <button type="button" class="focus-reset-btn" id="reset-focus-btn">Show All 5 (0)</button>
        </div>
      `;
    }
  }

  // ==========================================================================
  // Tabs T & C: Strat Cards (T-Side Playbook & CT Setups)
  // ==========================================================================

  function renderStratCard(strat, side) {
    const sideClass = side === "t" ? "side-t" : "side-ct";
    const assignments = strat.assignments || {};
    const orderedIds = getOrderedPlayerIds(assignments);

    const rowsHtml = orderedIds
      .filter((pid) => assignments[pid] || PLAYERS.some((p) => p.id === pid))
      .map((pid) => {
        const player = getPlayer(pid);
        const info = assignments[pid] || { util: "None", task: "Support / Trade" };
        const utilText = info.util || "None";
        const isNoneUtil = String(utilText).trim().toLowerCase() === "none" || utilText.trim() === "-";
        const focusClass = getFocusClass(pid);
        const youBadge = focusClass === "is-focused" ? `<span class="you-chip">YOU</span>` : "";

        return `
          <div class="assign-row ${focusClass}" style="--p-color:${esc(player.color || "#94a3b8")}">
            <div class="player-tag">
              <span class="player-swatch"></span>
              <span>${esc(player.name)}</span>
              ${youBadge}
            </div>
            <div class="util-pill ${isNoneUtil ? "is-none" : ""}" title="${esc(utilText)}">${esc(utilText)}</div>
            <div class="assign-task">${esc(info.task || "")}</div>
          </div>
        `;
      })
      .join("");

    const timelineArr = Array.isArray(strat.timeline) ? strat.timeline : [];
    const stratKey = `${side}:${strat.id || strat.name}`;
    const isExpanded = state.expandedTimelines.has(stratKey);
    const timelineHtml = timelineArr.length
      ? `
        <button type="button" class="timeline-toggle-btn" data-timeline-key="${esc(stratKey)}">
          ${isExpanded ? "- Hide Timeline" : `+ Timeline (${timelineArr.length} steps)`}
        </button>
        <div class="timeline-box ${isExpanded ? "is-manual-open" : ""}">
          <div class="timeline-head">
            <span>Execution Timeline</span>
          </div>
          <div class="timeline-steps">
            ${timelineArr
              .map(
                (step) => `
                  <div class="timeline-step">
                    <span class="timeline-time">${esc(step.time || "")}</span>
                    <span class="timeline-action">${esc(step.action || "")}</span>
                  </div>
                `
              )
              .join("")}
          </div>
        </div>
      `
      : "";

    const ifThenArr = toArray(strat.ifThen);
    const ifThenHtml = ifThenArr.length
      ? `
        <div class="ifthen-box">
          <div class="ifthen-title">If-Then Audibles</div>
          <ul class="ifthen-list">
            ${ifThenArr.map((rule) => `<li>${esc(rule)}</li>`).join("")}
          </ul>
        </div>
      `
      : "";

    return `
      <article class="strat-card ${sideClass}">
        <div class="strat-header">
          <div class="strat-title-wrap">
            <div class="strat-badges">
              ${strat.category ? `<span class="badge ${side === "t" ? "badge-t" : "badge-ct"}">${esc(strat.category)}</span>` : ""}
              ${strat.buy ? `<span class="badge">${esc(strat.buy)}</span>` : ""}
            </div>
            <h2 class="strat-name">${esc(strat.name || "Untitled Strat")}</h2>
          </div>
          ${
            strat.triggerWord
              ? `<div class="trigger-pill"><span class="trigger-label">TRIGGER</span> ${esc(strat.triggerWord)}</div>`
              : ""
          }
        </div>

        ${
          strat.callShorthand
            ? `<div class="call-shorthand"><span class="call-prefix">CALL:</span>${esc(strat.callShorthand)}</div>`
            : ""
        }

        ${strat.goal ? `<p class="strat-goal">${esc(strat.goal)}</p>` : ""}

        <div class="assignments-list">${rowsHtml}</div>

        ${timelineHtml}
        ${ifThenHtml}
      </article>
    `;
  }

  function renderStratPlaybook(map, side) {
    if (!map) return renderMissingDataNotice();
    const list = side === "t" ? (map.tStrats || []) : (map.ctSetups || []);
    const filtered = list.filter((s) =>
      matchesSearch([
        s.name,
        s.category,
        s.buy,
        s.triggerWord,
        s.callShorthand,
        s.goal,
        s.ifThen,
        s.timeline,
        s.assignments
      ])
    );

    if (list.length === 0) {
      return `<div class="empty-state">No ${side === "t" ? "T-Side strats" : "CT setups"} defined for ${esc(map.name)} yet.</div>`;
    }
    if (filtered.length === 0) {
      return `<div class="empty-state">No ${side === "t" ? "T-Side strats" : "CT setups"} match "${esc(state.searchQuery)}". Press <kbd>Esc</kbd> to clear search.</div>`;
    }

    return `<div class="strat-grid">${filtered.map((s) => renderStratCard(s, side)).join("")}</div>`;
  }

  // ==========================================================================
  // Tab B: 2D Tactics Board (Interactive High-DPI HTML5 Canvas)
  // ==========================================================================

  function mapNormToBoard(nx, ny) {
    const cx = Math.max(0, Math.min(100, Number(nx) || 50));
    const cy = Math.max(0, Math.min(100, Number(ny) || 50));
    return {
      x: BOARD_PAD_X + (cx / 100) * (BOARD_W - BOARD_PAD_X * 2),
      y: BOARD_PAD_Y + (cy / 100) * (BOARD_H - BOARD_PAD_Y * 2)
    };
  }

  function buildTokensFromPins(map, side) {
    const pos = map?.positions || {};
    const pins = side === "ct"
      ? (Array.isArray(pos.ctPins) ? pos.ctPins : [])
      : (Array.isArray(pos.tPins) ? pos.tPins : []);

    if (pins.length > 0) {
      return pins.map((pin) => {
        const player = getPlayer(pin.player);
        const pt = mapNormToBoard(pin.x, pin.y);
        return {
          playerId: player.id,
          name: player.name,
          shortTag: (player.shortTag || player.name.slice(0, 3)).toUpperCase(),
          color: player.color || "#38bdf8",
          x: pt.x,
          y: pt.y
        };
      });
    }

    // Fallback if map has no pins
    return PLAYERS.map((p, idx) => ({
      playerId: p.id,
      name: p.name,
      shortTag: (p.shortTag || p.name.slice(0, 3)).toUpperCase(),
      color: p.color || "#38bdf8",
      x: 160 + idx * 130,
      y: side === "ct" ? 130 : 410
    }));
  }

  function getOrInitBoard(map) {
    if (!map) return null;
    if (!state.boardsByMap[map.id]) {
      state.boardsByMap[map.id] = {
        sideLabel: "T Default",
        tokens: buildTokensFromPins(map, "t"),
        arrows: [],
        utils: [],
        history: []
      };
    }
    return state.boardsByMap[map.id];
  }

  function snapshotBoard(board) {
    return {
      sideLabel: board.sideLabel,
      tokens: board.tokens.map((t) => ({ ...t })),
      arrows: board.arrows.map((a) => ({ ...a })),
      utils: board.utils.map((u) => ({ ...u }))
    };
  }

  function pushBoardHistory(board, customSnapshot) {
    const snap = customSnapshot || snapshotBoard(board);
    board.history.push(snap);
    if (board.history.length > 40) {
      board.history.shift();
    }
  }

  function getActiveArrowColor() {
    if (state.focusPlayer !== "all") {
      const p = getPlayer(state.focusPlayer);
      if (p && p.color) return p.color;
    }
    return "#f59e0b";
  }

  function renderBoardView(map) {
    if (!map) return renderMissingDataNotice();
    const board = getOrInitBoard(map);

    const tools = [
      { id: "move", label: "Move Tokens" },
      { id: "arrow", label: "Draw Arrow" },
      { id: "smoke", label: "Drop Smoke" },
      { id: "flash", label: "Drop Flash" },
      { id: "molly", label: "Drop Molly" },
      { id: "he", label: "Drop HE" }
    ];

    return `
      <div class="board-shell">
        <div class="board-toolbar">
          <div class="board-tool-group" role="group" aria-label="Tactics Board Tools">
            ${tools
              .map(
                (t) => `
                  <button
                    type="button"
                    class="board-tool-btn ${state.boardTool === t.id ? "is-active" : ""}"
                    data-board-tool="${t.id}"
                  >${esc(t.label)}</button>
                `
              )
              .join("")}
          </div>

          <div class="board-tool-group">
            <button type="button" class="board-tool-btn btn-t" id="board-load-t">Load T Default</button>
            <button type="button" class="board-tool-btn btn-ct" id="board-load-ct">Load CT Default</button>
            <button type="button" class="board-tool-btn" id="board-undo">Undo</button>
            <button type="button" class="board-tool-btn btn-danger" id="board-clear">Clear Drawings</button>
            <button type="button" class="board-tool-btn btn-export" id="board-export">Export PNG</button>
          </div>
        </div>

        <div class="board-canvas-card">
          <div class="board-canvas-wrap">
            <canvas
              id="tactics-canvas"
              class="board-canvas ${state.boardTool === "move" ? "tool-move" : ""}"
              width="${BOARD_W}"
              height="${BOARD_H}"
              aria-label="${esc(map.name)} interactive 2D tactics board"
            ></canvas>
          </div>
          <div class="board-statusbar">
            <span>Map: <strong>${esc(map.name)}</strong> | Preset: <strong>${esc(board.sideLabel)}</strong> | Tool: <strong>${esc(state.boardTool.toUpperCase())}</strong></span>
            <span>Drag tokens in Move mode, drag to draw arrows, or click to drop utility. Export PNG for Discord.</span>
          </div>
        </div>
      </div>
    `;
  }

  function drawArrowOnCtx(ctx, x1, y1, x2, y2, color, isPreview) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 8) return;

    const angle = Math.atan2(dy, dx);
    const headLen = 13;

    ctx.save();
    ctx.strokeStyle = color || "#f59e0b";
    ctx.fillStyle = color || "#f59e0b";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    if (isPreview) ctx.setLineDash([6, 5]);

    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2 - Math.cos(angle) * 6, y2 - Math.sin(angle) * 6);
    ctx.stroke();

    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(
      x2 - headLen * Math.cos(angle - Math.PI / 6),
      y2 - headLen * Math.sin(angle - Math.PI / 6)
    );
    ctx.lineTo(
      x2 - headLen * Math.cos(angle + Math.PI / 6),
      y2 - headLen * Math.sin(angle + Math.PI / 6)
    );
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawUtilOnCtx(ctx, u) {
    ctx.save();
    if (u.type === "smoke") {
      ctx.beginPath();
      ctx.arc(u.x, u.y, 26, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(203, 213, 225, 0.34)";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = "#e2e8f0";
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "#f8fafc";
      ctx.font = "800 10px JetBrains Mono, Consolas, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("SMK", u.x, u.y);
    } else if (u.type === "flash") {
      // Starburst flash icon
      ctx.beginPath();
      const spikes = 8;
      const outerR = 16;
      const innerR = 7;
      for (let i = 0; i < spikes * 2; i++) {
        const r = i % 2 === 0 ? outerR : innerR;
        const a = (i * Math.PI) / spikes;
        const px = u.x + Math.cos(a) * r;
        const py = u.y + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fillStyle = "rgba(250, 204, 21, 0.35)";
      ctx.fill();
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = "#fde047";
      ctx.stroke();
      ctx.fillStyle = "#fef9c3";
      ctx.font = "800 9.5px JetBrains Mono, Consolas, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("FLS", u.x, u.y + 24);
    } else if (u.type === "molly") {
      ctx.beginPath();
      ctx.arc(u.x, u.y, 23, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(249, 115, 22, 0.32)";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#fb923c";
      ctx.stroke();
      ctx.fillStyle = "#ffedd5";
      ctx.font = "800 10px JetBrains Mono, Consolas, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("MOL", u.x, u.y);
    } else if (u.type === "he") {
      ctx.beginPath();
      ctx.arc(u.x, u.y, 19, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(52, 211, 153, 0.28)";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = "#34d399";
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "#d1fae5";
      ctx.font = "800 10px JetBrains Mono, Consolas, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("HE", u.x, u.y);
    }
    ctx.restore();
  }

  function drawTacticsBoard() {
    const canvas = document.getElementById("tactics-canvas");
    const map = getSelectedMap();
    if (!canvas || !map) return;
    const board = getOrInitBoard(map);
    if (!board) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== BOARD_W * dpr || canvas.height !== BOARD_H * dpr) {
      canvas.width = BOARD_W * dpr;
      canvas.height = BOARD_H * dpr;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.save();
    ctx.scale(dpr, dpr);

    // 1. Background gradient
    const bgGrad = ctx.createRadialGradient(
      BOARD_W / 2,
      BOARD_H / 2,
      40,
      BOARD_W / 2,
      BOARD_H / 2,
      BOARD_W * 0.65
    );
    bgGrad.addColorStop(0, "#121b2c");
    bgGrad.addColorStop(1, "#080c14");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, BOARD_W, BOARD_H);

    // 2. Tactical Grid
    ctx.strokeStyle = "#1a2538";
    ctx.lineWidth = 1;
    const stepX = (BOARD_W - BOARD_PAD_X * 2) / 10;
    const stepY = (BOARD_H - BOARD_PAD_Y * 2) / 10;
    for (let i = 0; i <= 10; i++) {
      const gx = BOARD_PAD_X + i * stepX;
      ctx.beginPath();
      ctx.moveTo(gx, BOARD_PAD_Y);
      ctx.lineTo(gx, BOARD_H - BOARD_PAD_Y);
      ctx.stroke();

      const gy = BOARD_PAD_Y + i * stepY;
      ctx.beginPath();
      ctx.moveTo(BOARD_PAD_X, gy);
      ctx.lineTo(BOARD_W - BOARD_PAD_X, gy);
      ctx.stroke();
    }

    // Outer tactical frame
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(BOARD_PAD_X, BOARD_PAD_Y, BOARD_W - BOARD_PAD_X * 2, BOARD_H - BOARD_PAD_Y * 2);

    // Header watermark inside exported PNG
    ctx.fillStyle = "#94a3b8";
    ctx.font = "700 12px JetBrains Mono, Consolas, monospace";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText(`BUCEES BANDITS | ${map.name.toUpperCase()} | ${board.sideLabel.toUpperCase()}`, 16, 12);

    ctx.fillStyle = "#475569";
    ctx.textAlign = "right";
    ctx.fillText("ESEA SEASON 60 TACTICS BOARD", BOARD_W - 16, 12);

    // 3. Labeled Map Zones
    const zones = Array.isArray(map.positions?.zones) ? map.positions.zones : [];
    for (const z of zones) {
      const pt = mapNormToBoard(z.x, z.y);
      const label = String(z.label || "").toUpperCase();
      ctx.save();
      ctx.font = "700 13px JetBrains Mono, Consolas, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const metrics = ctx.measureText(label);
      const boxW = metrics.width + 16;
      const boxH = 22;

      ctx.fillStyle = "rgba(15, 23, 42, 0.72)";
      ctx.strokeStyle = "rgba(71, 85, 105, 0.55)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(pt.x - boxW / 2, pt.y - boxH / 2, boxW, boxH, 4);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#94a3b8";
      ctx.fillText(label, pt.x, pt.y + 0.5);
      ctx.restore();
    }

    // 4. Dropped Utilities
    for (const u of board.utils) {
      drawUtilOnCtx(ctx, u);
    }

    // 5. Drawn Arrows
    for (const a of board.arrows) {
      drawArrowOnCtx(ctx, a.x1, a.y1, a.x2, a.y2, a.color, false);
    }

    // Preview arrow while dragging
    if (boardDrag.active && boardDrag.mode === "arrow") {
      drawArrowOnCtx(
        ctx,
        boardDrag.startX,
        boardDrag.startY,
        boardDrag.currX,
        boardDrag.currY,
        getActiveArrowColor(),
        true
      );
    }

    // 6. Draggable 5-Player Color-Coded Tokens
    for (const tok of board.tokens) {
      const isFocused = state.focusPlayer !== "all" && state.focusPlayer === tok.playerId;
      const isDimmed = state.focusPlayer !== "all" && state.focusPlayer !== tok.playerId;

      ctx.save();
      if (isDimmed) ctx.globalAlpha = 0.4;

      if (isFocused) {
        ctx.beginPath();
        ctx.arc(tok.x, tok.y, 23, 0, Math.PI * 2);
        ctx.strokeStyle = tok.color;
        ctx.lineWidth = 2.5;
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(tok.x, tok.y, 17, 0, Math.PI * 2);
      ctx.fillStyle = tok.color;
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = "#f8fafc";
      ctx.stroke();

      ctx.fillStyle = "#0b0f17";
      ctx.font = "800 11px JetBrains Mono, Consolas, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(tok.shortTag, tok.x, tok.y + 0.5);

      // Player name pill below token
      ctx.font = "700 11.5px Inter, -apple-system, sans-serif";
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = "#080c14";
      ctx.strokeText(tok.name, tok.x, tok.y + 27);
      ctx.fillStyle = "#f1f5f9";
      ctx.fillText(tok.name, tok.x, tok.y + 27);

      ctx.restore();
    }

    ctx.restore();
  }

  function getCanvasCoords(canvas, clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * BOARD_W,
      y: ((clientY - rect.top) / rect.height) * BOARD_H
    };
  }

  function attachBoardCanvasListeners() {
    const canvas = document.getElementById("tactics-canvas");
    if (!canvas) return;
    drawTacticsBoard();

    canvas.addEventListener("pointerdown", (e) => {
      const map = getSelectedMap();
      const board = getOrInitBoard(map);
      if (!board) return;

      const pt = getCanvasCoords(canvas, e.clientX, e.clientY);

      if (state.boardTool === "move") {
        // Hit test top-most token
        for (let i = board.tokens.length - 1; i >= 0; i--) {
          const tok = board.tokens[i];
          if (Math.hypot(pt.x - tok.x, pt.y - tok.y) <= 22) {
            boardDrag.active = true;
            boardDrag.mode = "token";
            boardDrag.tokenIndex = i;
            boardDrag.offsetX = pt.x - tok.x;
            boardDrag.offsetY = pt.y - tok.y;
            boardDrag.snapshotBeforeDrag = snapshotBoard(board);
            canvas.setPointerCapture(e.pointerId);
            return;
          }
        }
      } else if (state.boardTool === "arrow") {
        boardDrag.active = true;
        boardDrag.mode = "arrow";
        boardDrag.startX = pt.x;
        boardDrag.startY = pt.y;
        boardDrag.currX = pt.x;
        boardDrag.currY = pt.y;
        canvas.setPointerCapture(e.pointerId);
      } else {
        // Utility drop tool: smoke, flash, molly, he
        pushBoardHistory(board);
        board.utils.push({
          type: state.boardTool,
          x: pt.x,
          y: pt.y
        });
        drawTacticsBoard();
      }
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!boardDrag.active) return;
      const map = getSelectedMap();
      const board = getOrInitBoard(map);
      if (!board) return;

      const pt = getCanvasCoords(canvas, e.clientX, e.clientY);
      if (boardDrag.mode === "token" && boardDrag.tokenIndex >= 0) {
        const tok = board.tokens[boardDrag.tokenIndex];
        tok.x = Math.max(20, Math.min(BOARD_W - 20, pt.x - boardDrag.offsetX));
        tok.y = Math.max(20, Math.min(BOARD_H - 28, pt.y - boardDrag.offsetY));
        drawTacticsBoard();
      } else if (boardDrag.mode === "arrow") {
        boardDrag.currX = pt.x;
        boardDrag.currY = pt.y;
        drawTacticsBoard();
      }
    });

    const finishDrag = (e) => {
      if (!boardDrag.active) return;
      const map = getSelectedMap();
      const board = getOrInitBoard(map);
      if (board) {
        if (boardDrag.mode === "token" && boardDrag.snapshotBeforeDrag) {
          pushBoardHistory(board, boardDrag.snapshotBeforeDrag);
        } else if (boardDrag.mode === "arrow") {
          const dist = Math.hypot(
            boardDrag.currX - boardDrag.startX,
            boardDrag.currY - boardDrag.startY
          );
          if (dist >= 12) {
            pushBoardHistory(board);
            board.arrows.push({
              x1: boardDrag.startX,
              y1: boardDrag.startY,
              x2: boardDrag.currX,
              y2: boardDrag.currY,
              color: getActiveArrowColor()
            });
          }
        }
      }
      boardDrag.active = false;
      boardDrag.mode = null;
      boardDrag.tokenIndex = -1;
      boardDrag.snapshotBeforeDrag = null;
      if (e && canvas.hasPointerCapture && canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
      drawTacticsBoard();
    };

    canvas.addEventListener("pointerup", finishDrag);
    canvas.addEventListener("pointercancel", finishDrag);
  }

  // ==========================================================================
  // Tab P: Positions & My Hub (Personal FACEIT Dashboard + 7-Map Cheat Table + Radar)
  // ==========================================================================

  function getPersonalNadeMastery(playerId) {
    let total = 0;
    let mastered = 0;
    const pidLower = String(playerId || "").toLowerCase();

    for (const m of ALL_MAPS) {
      const nades = Array.isArray(m.keyNades) ? m.keyNades : [];
      for (const n of nades) {
        if (String(n.player || "").toLowerCase() === pidLower) {
          total += 1;
          if (state.masteredNades[getNadeKey(m.id, n)]) {
            mastered += 1;
          }
        }
      }
    }
    const pct = total > 0 ? Math.round((mastered / total) * 100) : 0;
    return { total, mastered, pct };
  }

  function renderPersonalPlayerDashboard(playerId) {
    const player = getPlayer(playerId);
    const auditPlayer = FACEIT_AUDIT.players ? FACEIT_AUDIT.players[playerId] : null;
    const mastery = getPersonalNadeMastery(playerId);

    const kpisHtml = auditPlayer
      ? `
        <div class="stat-kpi-grid">
          <div class="stat-kpi">
            <span class="stat-kpi-label">K/D</span>
            <span class="stat-kpi-val">${esc(auditPlayer.kd)}</span>
          </div>
          <div class="stat-kpi">
            <span class="stat-kpi-label">ADR</span>
            <span class="stat-kpi-val">${esc(auditPlayer.adr)}</span>
          </div>
          <div class="stat-kpi">
            <span class="stat-kpi-label">HS%</span>
            <span class="stat-kpi-val">${esc(auditPlayer.hs)}</span>
          </div>
          <div class="stat-kpi">
            <span class="stat-kpi-label">Opening %</span>
            <span class="stat-kpi-val">${esc(auditPlayer.openingPct)}</span>
          </div>
          <div class="stat-kpi">
            <span class="stat-kpi-label">Util Dmg</span>
            <span class="stat-kpi-val">${esc(auditPlayer.utilDmg)}</span>
          </div>
          <div class="stat-kpi">
            <span class="stat-kpi-label">Traded %</span>
            <span class="stat-kpi-val is-warn">${esc(auditPlayer.tradedPct)}</span>
          </div>
          <div class="stat-kpi">
            <span class="stat-kpi-label">Clutches</span>
            <span class="stat-kpi-val is-good">${esc(auditPlayer.clutches)}</span>
          </div>
          <div class="stat-kpi">
            <span class="stat-kpi-label">Win Rate S10</span>
            <span class="stat-kpi-val">${esc(auditPlayer.winRateS10)}</span>
          </div>
        </div>
      `
      : "";

    const coachingHtml = auditPlayer
      ? `
        <div class="coaching-grid">
          <div class="coaching-box is-strength">
            <span class="coaching-label">Key Strength</span>
            <div class="coaching-text">${esc(auditPlayer.strength)}</div>
          </div>
          <div class="coaching-box is-leak">
            <span class="coaching-label">#1 Leak</span>
            <div class="coaching-text">${esc(auditPlayer.leak)}</div>
          </div>
          <div class="coaching-box is-fix">
            <span class="coaching-label">Coaching Fix</span>
            <div class="coaching-text">${esc(auditPlayer.fix)}</div>
          </div>
          <div class="coaching-box is-drill">
            <span class="coaching-label">Daily 20-Min Drill</span>
            <div class="coaching-text">${esc(auditPlayer.dailyDrill)}</div>
          </div>
        </div>
      `
      : "";

    const cheatRows = ALL_MAPS.map((m) => {
      const ctPos = m.positions?.ct?.[playerId] || null;
      const tPos = m.positions?.t?.[playerId] || null;
      const isCurrent = m.id === state.selectedMapId;
      const pClass = getPriorityClass(m.priority);
      const badgeCls = pClass === "is-core" ? "badge-core" : pClass === "is-ban" ? "badge-red" : "";
      return `
        <tr class="${isCurrent ? "is-active-map" : ""}" data-cheat-map="${esc(m.id)}" title="Click to switch active map to ${esc(m.name)}">
          <td>
            <strong>${esc(m.name)}</strong>
            ${m.priority ? `<span class="badge ${badgeCls}" style="margin-left:5px;">${esc(m.priority)}</span>` : ""}
          </td>
          <td>
            ${ctPos ? `<span class="pos-spot">${esc(ctPos.spot || "-")}</span> <span style="color:var(--text-secondary);">${esc(ctPos.role || "")}</span>` : "-"}
          </td>
          <td>
            ${tPos ? `<span class="pos-spot">${esc(tPos.spot || "-")}</span> <span style="color:var(--text-secondary);">${esc(tPos.role || "")}</span>` : "-"}
          </td>
        </tr>
      `;
    }).join("");

    return `
      <section class="player-hub-card" style="--p-color:${esc(player.color || "#38bdf8")}">
        <div class="player-hub-header">
          <div class="player-hub-identity">
            <h2 class="player-hub-name">${esc(auditPlayer ? auditPlayer.handle : player.name)}</h2>
            <span class="badge">${esc(player.role || "")}</span>
            ${
              auditPlayer
                ? `<span class="faceit-lvl-badge">FACEIT Lvl ${esc(auditPlayer.level)} | ${esc(auditPlayer.elo)} ELO (Peak ${esc(auditPlayer.peakElo)})</span>`
                : ""
            }
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            ${
              auditPlayer?.profileUrl
                ? `<a class="ext-link-btn" href="${esc(auditPlayer.profileUrl)}" target="_blank" rel="noopener noreferrer">FACEIT Profile</a>`
                : ""
            }
            <button type="button" class="focus-reset-btn" data-jump-player-nades="${esc(playerId)}">My Nades (${mastery.mastered}/${mastery.total})</button>
          </div>
        </div>

        ${kpisHtml}
        ${coachingHtml}

        <div class="personal-mastery-row">
          <div class="mastery-meter">
            <span>Personal Mandatory Nades Across All ${ALL_MAPS.length} Maps: <strong>${mastery.mastered}/${mastery.total}</strong> (${mastery.pct}%)</span>
            <div class="progress-track" aria-hidden="true">
              <div class="progress-fill" style="width:${mastery.pct}%"></div>
            </div>
          </div>
          <button type="button" class="copy-btn" data-jump-player-nades="${esc(playerId)}">Open ${esc(player.name)} Nade Library</button>
        </div>

        <div>
          <div class="coaching-label" style="margin-bottom:6px;">Complete ${ALL_MAPS.length}-Map CT &amp; T Position Cheat Table (Click any row to switch map)</div>
          <div class="cheat-table-wrap">
            <table class="cheat-table">
              <thead>
                <tr>
                  <th>Map</th>
                  <th>CT Spot &amp; Role</th>
                  <th>T Spot &amp; Role</th>
                </tr>
              </thead>
              <tbody>
                ${cheatRows}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `;
  }

  function renderRadarSvg(map) {
    const pos = map.positions || {};
    const zones = Array.isArray(pos.zones) ? pos.zones : [];
    const ctPins = Array.isArray(pos.ctPins) ? pos.ctPins : [];
    const tPins = Array.isArray(pos.tPins) ? pos.tPins : [];

    const gridLines = [20, 40, 60, 80]
      .map(
        (v) => `
        <line x1="${v}" y1="0" x2="${v}" y2="100" stroke="#1e293b" stroke-width="0.35" stroke-dasharray="1.5 1.5" />
        <line x1="0" y1="${v}" x2="100" y2="${v}" stroke="#1e293b" stroke-width="0.35" stroke-dasharray="1.5 1.5" />
      `
      )
      .join("");

    const zoneLabels = zones
      .map((z) => {
        const zx = Math.max(8, Math.min(92, Number(z.x) || 50));
        const zy = Math.max(6, Math.min(94, Number(z.y) || 50));
        return `
          <text
            x="${zx}"
            y="${zy}"
            text-anchor="middle"
            dominant-baseline="middle"
            fill="#64748b"
            font-size="3.1"
            font-family="JetBrains Mono, Consolas, monospace"
            font-weight="700"
            letter-spacing="0.06em"
            style="paint-order: stroke fill; stroke: #090d14; stroke-width: 1.4px; pointer-events: none;"
          >${esc(String(z.label || "").toUpperCase())}</text>
        `;
      })
      .join("");

    const renderPins = (pins, pinSide) =>
      pins
        .map((pin) => {
          const player = getPlayer(pin.player);
          const px = Math.max(5, Math.min(95, Number(pin.x) || 50));
          const py = Math.max(6, Math.min(92, Number(pin.y) || 50));
          const focusCls = getFocusClass(player.id);
          const isFocused = focusCls === "is-focused";
          const radius = isFocused ? 4.2 : 3.3;
          const ringColor =
            state.radarSide === "both"
              ? pinSide === "ct"
                ? "#38bdf8"
                : "#f59e0b"
              : "#f8fafc";
          const labelY = py > 83 ? py - 5.4 : py + 5.8;
          const shortCode = (player.shortTag || player.name || "P").slice(0, 3).toUpperCase();

          return `
            <g
              class="radar-pin-group ${focusCls}"
              data-pin-player="${esc(player.id)}"
            >
              ${
                isFocused
                  ? `<circle cx="${px}" cy="${py}" r="${radius + 2.2}" fill="none" stroke="${esc(player.color)}" stroke-width="0.7" stroke-opacity="0.75" />`
                  : ""
              }
              <circle
                cx="${px}"
                cy="${py}"
                r="${radius}"
                fill="${esc(player.color || "#94a3b8")}"
                stroke="${ringColor}"
                stroke-width="${state.radarSide === "both" ? "1.1" : "0.75"}"
              />
              <text
                x="${px}"
                y="${py + 0.2}"
                text-anchor="middle"
                dominant-baseline="middle"
                fill="#0b0f17"
                font-size="2.2"
                font-family="JetBrains Mono, Consolas, monospace"
                font-weight="800"
                style="pointer-events: none;"
              >${esc(shortCode)}</text>
              <text
                x="${px}"
                y="${labelY}"
                text-anchor="middle"
                dominant-baseline="middle"
                fill="#f1f5f9"
                font-size="2.75"
                font-family="Inter, sans-serif"
                font-weight="700"
                style="paint-order: stroke fill; stroke: #090d14; stroke-width: 1.6px; pointer-events: none;"
              >${esc(pin.label || player.name)}</text>
            </g>
          `;
        })
        .join("");

    const showCt = state.radarSide === "ct" || state.radarSide === "both";
    const showT = state.radarSide === "t" || state.radarSide === "both";

    return `
      <svg class="radar-svg" viewBox="0 0 100 100" role="img" aria-label="${esc(map.name)} tactical schematic radar">
        <rect x="0.5" y="0.5" width="99" height="99" fill="none" stroke="#1e293b" stroke-width="0.6" />
        ${gridLines}
        <line x1="50" y1="0" x2="50" y2="100" stroke="#334155" stroke-width="0.4" />
        <line x1="0" y1="50" x2="100" y2="50" stroke="#334155" stroke-width="0.4" />
        ${zoneLabels}
        ${showT ? renderPins(tPins, "t") : ""}
        ${showCt ? renderPins(ctPins, "ct") : ""}
      </svg>
    `;
  }

  function renderPositionCard(posMap, side, defaultName) {
    const orderedIds = getOrderedPlayerIds(posMap);
    const itemsHtml = orderedIds
      .filter((pid) => posMap && posMap[pid])
      .map((pid) => {
        const player = getPlayer(pid);
        const entry = posMap[pid];
        if (
          !matchesSearch([
            player.name,
            entry.spot,
            entry.role,
            entry.job,
            entry.fallback,
            defaultName
          ])
        ) {
          return "";
        }
        const focusCls = getFocusClass(pid);
        const hoverCls = state.hoveredPinPlayer === pid ? "is-radar-hover" : "";

        return `
          <div
            class="pos-player-item ${focusCls} ${hoverCls}"
            data-pos-player="${esc(pid)}"
            style="--p-color:${esc(player.color || "#94a3b8")}"
          >
            <div class="pos-player-top">
              <span class="player-tag">
                <span class="player-swatch"></span>
                <span>${esc(player.name)}</span>
                ${entry.role ? `<span class="badge">${esc(entry.role)}</span>` : ""}
              </span>
              ${entry.spot ? `<span class="pos-spot">${esc(entry.spot)}</span>` : ""}
            </div>
            ${entry.job ? `<div class="pos-job">${esc(entry.job)}</div>` : ""}
            ${entry.fallback ? `<div class="pos-fallback">Fallback: ${esc(entry.fallback)}</div>` : ""}
          </div>
        `;
      })
      .join("");

    return `
      <article class="pos-card ${side === "ct" ? "side-ct" : "side-t"}">
        <div class="pos-card-head">
          <h2 class="pos-card-title">${side === "ct" ? "CT Default" : "T Default"}: ${esc(defaultName || "Standard")}</h2>
          <span class="badge ${side === "ct" ? "badge-ct" : "badge-t"}">${side.toUpperCase()}</span>
        </div>
        ${itemsHtml || `<div class="empty-state">No matching ${side.toUpperCase()} positions.</div>`}
      </article>
    `;
  }

  function renderPositionsView(map) {
    if (!map) return renderMissingDataNotice();
    const pos = map.positions;

    const topHubHtml =
      state.focusPlayer !== "all"
        ? renderPersonalPlayerDashboard(state.focusPlayer)
        : `
          <div class="quick-pick-bar">
            <span class="quick-pick-label">Open a Personal Player Hub (FACEIT stats, daily drill &amp; 7-map cheat sheet):</span>
            <div class="quick-pick-btns">
              ${PLAYERS.map(
                (p) => `
                  <button
                    type="button"
                    class="player-pill"
                    data-quick-player="${esc(p.id)}"
                    style="--p-color:${esc(p.color || "#94a3b8")}"
                  >
                    <span class="p-dot"></span>
                    <span>${esc(p.name)}</span>
                    <span class="p-role">${esc(p.shortTag || "")}</span>
                  </button>
                `
              ).join("")}
            </div>
          </div>
        `;

    if (!pos) {
      return `${topHubHtml}<div class="empty-state">No position data available for ${esc(map.name)}.</div>`;
    }

    return `
      ${topHubHtml}
      <div class="pos-layout">
        <section class="radar-panel">
          <div class="radar-header">
            <h2 class="radar-title">${esc(map.name)} Tactical Schematic</h2>
            <div class="seg-group" role="group" aria-label="Radar Side Toggle">
              <button type="button" class="seg-btn ${state.radarSide === "ct" ? "is-active" : ""}" data-side="ct">CT Pins</button>
              <button type="button" class="seg-btn ${state.radarSide === "t" ? "is-active" : ""}" data-side="t">T Pins</button>
              <button type="button" class="seg-btn ${state.radarSide === "both" ? "is-active" : ""}" data-side="both">Both</button>
            </div>
          </div>
          <div class="radar-svg-wrap" id="radar-svg-wrap">
            ${renderRadarSvg(map)}
          </div>
          <div class="radar-legend">
            <span>Click pin to focus player</span>
            <span>${state.radarSide === "both" ? "Ring: Blue=CT | Amber=T" : "Schematic 0-100 grid"}</span>
          </div>
        </section>

        <section class="pos-cards-col">
          ${renderPositionCard(pos.ct || {}, "ct", pos.ctDefaultName)}
          ${renderPositionCard(pos.t || {}, "t", pos.tDefaultName)}
        </section>
      </div>
    `;
  }

  // ==========================================================================
  // Tab N: Nade Library (Normalized Molly/Molotov Filter + Mastered Persistence)
  // ==========================================================================

  function getNadeTypeClass(type) {
    const t = String(type || "").toLowerCase();
    if (t.includes("smoke")) return "type-smoke";
    if (t.includes("flash")) return "type-flash";
    if (t.includes("molly") || t.includes("molotov") || t.includes("inc")) return "type-molly";
    if (t.includes("he")) return "type-he";
    return "type-smoke";
  }

  function renderNadeMatrix(map) {
    if (!map) return renderMissingDataNotice();
    const allNades = Array.isArray(map.keyNades) ? map.keyNades : [];

    const totalCount = allNades.length;
    const masteredCount = allNades.filter((n) => !!state.masteredNades[getNadeKey(map.id, n)]).length;
    const pct = totalCount > 0 ? Math.round((masteredCount / totalCount) * 100) : 0;

    const filtered = allNades.filter((nade) => {
      if (state.nadeSideFilter !== "ALL" && String(nade.side || "").toUpperCase() !== state.nadeSideFilter) {
        return false;
      }
      if (state.nadeTypeFilter !== "ALL") {
        const nadeNorm = getNadeTypeClass(nade.type);
        const filterNorm = getNadeTypeClass(state.nadeTypeFilter);
        if (nadeNorm !== filterNorm) return false;
      }
      if (state.nadePlayerFilter !== "ALL" && String(nade.player || "").toLowerCase() !== state.nadePlayerFilter.toLowerCase()) {
        return false;
      }
      const key = getNadeKey(map.id, nade);
      const isMastered = !!state.masteredNades[key];
      if (state.nadeMasteryFilter === "MASTERED" && !isMastered) return false;
      if (state.nadeMasteryFilter === "TODO" && isMastered) return false;

      return matchesSearch([
        nade.name,
        nade.side,
        nade.type,
        nade.player,
        nade.throwType,
        nade.from,
        nade.usedIn,
        nade.tip
      ]);
    });

    const cardsHtml = filtered.length
      ? filtered
          .map((nade) => {
            const player = getPlayer(nade.player);
            const key = getNadeKey(map.id, nade);
            const isMastered = !!state.masteredNades[key];
            const focusCls = getFocusClass(player.id);
            const sideUpper = String(nade.side || "").toUpperCase();

            return `
              <article
                class="nade-card ${isMastered ? "is-mastered" : ""} ${focusCls}"
                style="--p-color:${esc(player.color || "#94a3b8")}"
              >
                <div class="nade-card-top">
                  <div class="nade-title-row">
                    <span class="badge ${sideUpper === "T" ? "badge-t" : "badge-ct"}">${esc(sideUpper || "-")}</span>
                    <span class="nade-type-badge ${getNadeTypeClass(nade.type)}">${esc(nade.type || "Nade")}</span>
                    <span class="nade-name">${esc(nade.name || "Lineup")}</span>
                  </div>
                  <label class="mastered-check">
                    <input type="checkbox" class="nade-master-cb" data-nade-key="${esc(key)}" ${isMastered ? "checked" : ""}>
                    <span>Mastered</span>
                  </label>
                </div>

                <div class="nade-meta-line">
                  <span class="player-tag">
                    <span class="player-swatch"></span>
                    <span>${esc(player.name)}</span>
                  </span>
                  ${nade.throwType ? `<span class="badge">${esc(nade.throwType)}</span>` : ""}
                  ${nade.from ? `<span>From: <strong>${esc(nade.from)}</strong></span>` : ""}
                  ${nade.usedIn ? `<span class="badge badge-t">Used: ${esc(nade.usedIn)}</span>` : ""}
                </div>

                ${nade.tip ? `<div class="nade-tip">${esc(nade.tip)}</div>` : ""}
              </article>
            `;
          })
          .join("")
      : `<div class="empty-state" style="grid-column:1/-1;">No nades match current filters on ${esc(map.name)}.</div>`;

    const csnadesBtn = map.csnadesUrl
      ? `<a class="ext-link-btn" href="${esc(map.csnadesUrl)}" target="_blank" rel="noopener noreferrer">csnades.gg (${esc(map.name)})</a>`
      : "";
    const cs2appBtn = map.cs2appUrl
      ? `<a class="ext-link-btn" href="${esc(map.cs2appUrl)}" target="_blank" rel="noopener noreferrer">cs2.app (${esc(map.name)})</a>`
      : "";

    return `
      <div class="nade-toolbar">
        <div class="nade-filters">
          <div class="seg-group" role="group" aria-label="Nade Side Filter">
            ${["ALL", "T", "CT"]
              .map(
                (s) =>
                  `<button type="button" class="seg-btn ${state.nadeSideFilter === s ? "is-active" : ""}" data-nade-side="${s}">${s}</button>`
              )
              .join("")}
          </div>

          <div class="seg-group" role="group" aria-label="Nade Type Filter">
            ${["ALL", "Smoke", "Flash", "Molly", "HE"]
              .map(
                (t) =>
                  `<button type="button" class="seg-btn ${state.nadeTypeFilter === t ? "is-active" : ""}" data-nade-type="${t}">${t}</button>`
              )
              .join("")}
          </div>

          <select id="nade-player-select" class="filter-select" aria-label="Filter nades by player">
            <option value="ALL" ${state.nadePlayerFilter === "ALL" ? "selected" : ""}>All Players</option>
            ${PLAYERS.map(
              (p) =>
                `<option value="${esc(p.id)}" ${state.nadePlayerFilter === p.id ? "selected" : ""}>${esc(p.name)}</option>`
            ).join("")}
          </select>

          <select id="nade-mastery-select" class="filter-select" aria-label="Filter nades by mastery">
            <option value="ALL" ${state.nadeMasteryFilter === "ALL" ? "selected" : ""}>All Status</option>
            <option value="TODO" ${state.nadeMasteryFilter === "TODO" ? "selected" : ""}>Unmastered Only</option>
            <option value="MASTERED" ${state.nadeMasteryFilter === "MASTERED" ? "selected" : ""}>Mastered Only</option>
          </select>
        </div>

        <div class="mastery-meter">
          <span>Mastered: <strong>${masteredCount}/${totalCount}</strong> (${pct}%)</span>
          <div class="progress-track" aria-hidden="true">
            <div class="progress-fill" style="width:${pct}%"></div>
          </div>
          ${csnadesBtn}
          ${cs2appBtn}
        </div>
      </div>

      <div class="nade-grid">${cardsHtml}</div>
    `;
  }

  // ==========================================================================
  // Tab V: Team HQ & FACEIT
  // ==========================================================================

  function renderTeamHqView() {
    const audit = FACEIT_AUDIT;
    const leak = audit.biggestLeak || null;
    const vetoPlan = Array.isArray(audit.vetoPlan) ? audit.vetoPlan : [];
    const auditPlayers = audit.players || {};

    const leakHtml = leak
      ? `
        <section class="leak-banner">
          <div class="leak-banner-tag">#1 TEAM LEAK | BUDDY RULE PRIORITY</div>
          <h2 class="leak-banner-title">${esc(leak.title)}</h2>
          <p class="leak-banner-summary">${esc(leak.summary)}</p>
          <div class="leak-banner-fix"><strong>Immediate Fix:</strong> ${esc(leak.fix)}</div>
        </section>
      `
      : "";

    const playerRows = PLAYERS.map((p) => {
      const fp = auditPlayers[p.id];
      if (!fp) return "";
      const isFocused = state.focusPlayer === p.id;
      return `
        <tr class="${isFocused ? "is-focused" : ""}" data-hq-player="${esc(p.id)}" title="Click to open ${esc(p.name)} Personal Hub">
          <td>
            <div class="player-tag" style="--p-color:${esc(p.color || "#94a3b8")}">
              <span class="player-swatch"></span>
              <span><strong>${esc(fp.handle)}</strong></span>
              <span class="badge">${esc(p.role || "")}</span>
            </div>
          </td>
          <td class="mono">Lvl ${esc(fp.level)} (${esc(fp.elo)} / Pk ${esc(fp.peakElo)})</td>
          <td class="mono">${esc(fp.winRateS10)}</td>
          <td class="mono">${esc(fp.kd)}</td>
          <td class="mono">${esc(fp.adr)}</td>
          <td class="mono">${esc(fp.hs)}</td>
          <td class="mono">${esc(fp.openingPct)}</td>
          <td class="mono">${esc(fp.utilDmg)}</td>
          <td class="mono" style="color:#fca5a5;">${esc(fp.tradedPct)}</td>
          <td class="mono" style="color:#4ade80;">${esc(fp.clutches)}</td>
        </tr>
      `;
    }).join("");

    const vetoCards = vetoPlan
      .map(
        (v) => `
          <article class="veto-card" style="--v-color:${esc(v.color || "#38bdf8")}">
            <div class="veto-card-head">
              <h3 class="veto-tier">${esc(v.tier)}</h3>
              <span class="veto-badge">${esc(v.badge)}</span>
            </div>
            <div class="veto-maps-row">
              ${toArray(v.maps).map((m) => `<span class="veto-map-chip">${esc(m)}</span>`).join("")}
            </div>
            <div class="veto-evidence"><strong>Data:</strong> ${esc(v.evidence)}</div>
            <div class="veto-action"><strong>Action:</strong> ${esc(v.action)}</div>
          </article>
        `
      )
      .join("");

    return `
      <div class="hq-layout">
        <section class="hq-header-card">
          <div>
            <h2 style="margin:0;font-size:17px;font-weight:800;">${esc(audit.teamName || "Bucees Bandits")} | FACEIT Scouting &amp; Veto HQ</h2>
            <div style="font-size:12px;color:var(--text-secondary);margin-top:2px;">
              ${esc(audit.division || "ESEA League Season 60")} | Audit Date: ${esc(audit.auditDate || "2026-12-30")}
            </div>
          </div>
          ${
            audit.teamPageUrl
              ? `<a class="ext-link-btn" href="${esc(audit.teamPageUrl)}" target="_blank" rel="noopener noreferrer">Open FACEIT Team Page</a>`
              : ""
          }
        </section>

        ${leakHtml}

        <section class="hub-card">
          <h2 class="hub-card-title">
            <span>5-Player Live FACEIT Stats Comparison (Click any player row for Personal Hub)</span>
            <span class="badge badge-ct">Season 10 Audit</span>
          </h2>
          <div class="faceit-table-wrap">
            <table class="faceit-table">
              <thead>
                <tr>
                  <th>Player / Role</th>
                  <th>Lvl &amp; ELO</th>
                  <th>Win Rate</th>
                  <th>K/D</th>
                  <th>ADR</th>
                  <th>HS%</th>
                  <th>Opening</th>
                  <th>Util Dmg</th>
                  <th>Traded %</th>
                  <th>Clutches</th>
                </tr>
              </thead>
              <tbody>
                ${playerRows || `<tr><td colspan="10">No FACEIT player stats loaded.</td></tr>`}
              </tbody>
            </table>
          </div>
        </section>

        <section class="hub-card">
          <h2 class="hub-card-title">
            <span>Season 60 Map Veto Planner</span>
            <span class="badge badge-core">4-Tier Pool Plan</span>
          </h2>
          <div class="veto-grid">
            ${vetoCards || `<div class="empty-state">No veto plan loaded.</div>`}
          </div>
        </section>
      </div>
    `;
  }

  // ==========================================================================
  // Tab H: Practice & Configs (4 Tabbed Configs + Pro Servers + Workshop + Schedule)
  // ==========================================================================

  function renderPracticeHub(map) {
    const iglChecks = toArray(META.igl4Check);
    const tools = Array.isArray(META.tools) ? META.tools : [];
    const workshopMaps = Array.isArray(META.workshopMaps) ? META.workshopMaps : [];
    const schedule = Array.isArray(META.weeklySchedule) ? META.weeklySchedule : [];
    const matchZyCmds = Array.isArray(META.matchZyCommands) ? META.matchZyCommands : [];
    const poolList = toArray(META.activeDutyPool);
    const proServers = Array.isArray(FACEIT_AUDIT.proServers) ? FACEIT_AUDIT.proServers : [];

    const activeCfg = CONFIG_FILES.find((c) => c.id === state.selectedCfgId) || CONFIG_FILES[0];

    const rosterCards = PLAYERS.map((p) => {
      const focusCls = getFocusClass(p.id);
      const duties = toArray(p.coreDuties);
      const refs = toArray(p.proStudyRefs);
      return `
        <div class="roster-card ${focusCls}" style="--p-color:${esc(p.color || "#94a3b8")}">
          <div class="roster-name">${esc(p.name)} <span class="badge">${esc(p.shortTag || "")}</span></div>
          <div class="roster-sub"><strong>${esc(p.role || "")}</strong></div>
          ${p.tArchetype ? `<div class="roster-sub">T: ${esc(p.tArchetype)}</div>` : ""}
          ${p.ctArchetype ? `<div class="roster-sub">CT: ${esc(p.ctArchetype)}</div>` : ""}
          ${
            duties.length
              ? `<ul class="mini-list">${duties.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>`
              : ""
          }
          ${
            refs.length
              ? `<div class="roster-sub">Pro POV: ${esc(refs.join(", "))}</div>`
              : ""
          }
        </div>
      `;
    }).join("");

    const toolsFiltered = tools.filter((t) =>
      matchesSearch([t.name, t.cost, t.bestUse, t.howWeUseIt])
    );

    const workshopFiltered = workshopMaps.filter((w) =>
      matchesSearch([w.name, w.replaces, w.category, w.howToUse])
    );

    const scheduleFiltered = schedule.filter((s) =>
      matchesSearch([s.day, s.focus, s.duration, s.checklist])
    );

    const cmdsFiltered = matchZyCmds.filter((c) => matchesSearch([c.cmd, c.purpose]));

    const serversFiltered = proServers.filter((s) =>
      matchesSearch([s.name, s.cost, s.bestFor])
    );

    return `
      <div class="hub-grid">
        <section class="hub-card hub-card-full">
          <h2 class="hub-card-title">
            <span>Server &amp; Player Configs (1-Click Copy)</span>
            <button type="button" class="copy-btn" id="copy-active-cfg">Copy ${esc(activeCfg.filename)}</button>
          </h2>
          <div class="cfg-tabs" role="tablist" aria-label="CS2 Config Files">
            ${CONFIG_FILES.map(
              (cfg) => `
                <button
                  type="button"
                  role="tab"
                  aria-selected="${cfg.id === activeCfg.id ? "true" : "false"}"
                  class="cfg-tab-btn ${cfg.id === activeCfg.id ? "is-active" : ""}"
                  data-cfg-id="${esc(cfg.id)}"
                >${esc(cfg.filename)}</button>
              `
            ).join("")}
          </div>
          <div class="cfg-meta-bar">
            <span>Path: <code class="mono">${esc(activeCfg.pathNote)}</code></span>
            <span>Console: <span class="badge badge-ct">${esc(activeCfg.usage)}</span></span>
          </div>
          <pre class="cfg-pre">${esc(activeCfg.content)}</pre>
        </section>

        <section class="hub-card hub-card-full">
          <h2 class="hub-card-title">
            <span>Free Pro Community Servers (DM, Retakes &amp; Executes)</span>
            <span class="badge badge-core">Free Tier</span>
          </h2>
          <div class="servers-grid">
            ${
              serversFiltered.length
                ? serversFiltered
                    .map(
                      (s) => `
                        <div class="server-card">
                          <div class="sub-item-head">
                            <span class="sub-item-title">
                              <a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.name)}</a>
                            </span>
                            <span class="badge badge-core">${esc(s.cost)}</span>
                          </div>
                          <div class="sub-item-body">${esc(s.bestFor)}</div>
                        </div>
                      `
                    )
                    .join("")
                : `<div class="empty-state">No pro community servers loaded.</div>`
            }
          </div>
        </section>

        <section class="hub-card hub-card-full">
          <h2 class="hub-card-title">
            <span>5-Player Roster &amp; Archetypes</span>
            <span class="badge">${PLAYERS.length} Players</span>
          </h2>
          ${
            PLAYERS.length
              ? `<div class="roster-grid">${rosterCards}</div>`
              : `<div class="empty-state">Roster data not loaded yet.</div>`
          }
        </section>

        <section class="hub-card">
          <h2 class="hub-card-title">
            <span>IGL 4-Check &amp; Map Pool Strategy</span>
            ${META.recommendedPermaban ? `<span class="badge badge-red">Permaban: ${esc(META.recommendedPermaban)}</span>` : ""}
          </h2>
          ${
            META.core3Start
              ? `<div class="sub-item"><div class="sub-item-title">Core 3 Rollout</div><div class="sub-item-body">${esc(Array.isArray(META.core3Start) ? META.core3Start.join(", ") : META.core3Start)}</div></div>`
              : ""
          }
          ${
            poolList.length
              ? `<div class="sub-item"><div class="sub-item-title">Active Duty Pool</div><div class="sub-item-body">${esc(poolList.join(" | "))}</div></div>`
              : ""
          }
          ${
            META.commsRule
              ? `<div class="sub-item"><div class="sub-item-title">Comms Rule</div><div class="sub-item-body">${esc(META.commsRule)}</div></div>`
              : ""
          }
          ${
            iglChecks.length
              ? `
                <div class="ifthen-box">
                  <div class="ifthen-title">IGL 4-Check Freeze-Time Checklist</div>
                  <ol class="ifthen-list">
                    ${iglChecks.map((item) => `<li>${esc(item)}</li>`).join("")}
                  </ol>
                </div>
              `
              : ""
          }
        </section>

        <section class="hub-card">
          <h2 class="hub-card-title">
            <span>Workflow Tools Stack</span>
            <span class="badge badge-core">Zero/Minimal Spend</span>
          </h2>
          <div class="tool-list">
            ${
              toolsFiltered.length
                ? toolsFiltered
                    .map(
                      (t) => `
                  <div class="sub-item">
                    <div class="sub-item-head">
                      <span class="sub-item-title">
                        ${t.url ? `<a href="${esc(t.url)}" target="_blank" rel="noopener noreferrer">${esc(t.name)}</a>` : esc(t.name)}
                      </span>
                      ${t.cost ? `<span class="badge badge-core">${esc(t.cost)}</span>` : ""}
                    </div>
                    ${t.bestUse ? `<div class="sub-item-body"><strong>Best use:</strong> ${esc(t.bestUse)}</div>` : ""}
                    ${t.howWeUseIt ? `<div class="sub-item-body"><strong>How we use it:</strong> ${esc(t.howWeUseIt)}</div>` : ""}
                  </div>
                `
                    )
                    .join("")
                : `<div class="empty-state">No workflow tools loaded.</div>`
            }
          </div>
        </section>

        <section class="hub-card">
          <h2 class="hub-card-title">
            <span>Free Steam Workshop (Refrag Replacements)</span>
            ${map?.workshopPrefire ? `<span class="badge badge-ct">${esc(map.name)}: ${esc(map.workshopPrefire)}</span>` : ""}
          </h2>
          <div class="workshop-list">
            ${
              workshopFiltered.length
                ? workshopFiltered
                    .map(
                      (w) => `
                  <div class="sub-item">
                    <div class="sub-item-head">
                      <span class="sub-item-title">${esc(w.name)}</span>
                      <div style="display:flex;gap:5px;flex-wrap:wrap;">
                        ${w.category ? `<span class="badge">${esc(w.category)}</span>` : ""}
                        ${w.dailyMins ? `<span class="badge badge-t">${esc(w.dailyMins)} min/day</span>` : ""}
                        ${w.replaces ? `<span class="badge badge-core">Replaces: ${esc(w.replaces)}</span>` : ""}
                      </div>
                    </div>
                    ${w.howToUse ? `<div class="sub-item-body">${esc(w.howToUse)}</div>` : ""}
                  </div>
                `
                    )
                    .join("")
                : `<div class="empty-state">No workshop maps loaded.</div>`
            }
          </div>
        </section>

        <section class="hub-card">
          <h2 class="hub-card-title">
            <span>Weekly 2-Match ESEA Practice Schedule</span>
            <span class="badge">Team Cadence</span>
          </h2>
          <div class="schedule-list">
            ${
              scheduleFiltered.length
                ? scheduleFiltered
                    .map((s) => {
                      const checklist = toArray(s.checklist);
                      return `
                        <div class="sub-item">
                          <div class="sub-item-head">
                            <span class="sub-item-title">${esc(s.day)}: ${esc(s.focus || "")}</span>
                            ${s.duration ? `<span class="badge badge-ct">${esc(s.duration)}</span>` : ""}
                          </div>
                          ${
                            checklist.length
                              ? `<ul class="mini-list">${checklist.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>`
                              : ""
                          }
                        </div>
                      `;
                    })
                    .join("")
                : `<div class="empty-state">No weekly schedule loaded.</div>`
            }
          </div>
        </section>

        <section class="hub-card hub-card-full">
          <h2 class="hub-card-title">
            <span>MatchZy Server Commands</span>
            <span class="badge badge-ct">Chat / Console</span>
          </h2>
          <div class="cmd-table">
            ${
              cmdsFiltered.length
                ? cmdsFiltered
                    .map(
                      (c) => `
                  <div class="cmd-row">
                    <span class="cmd-code">${esc(c.cmd)}</span>
                    <span class="cmd-desc">${esc(c.purpose || "")}</span>
                    <button type="button" class="copy-btn" data-copy-text="${esc(c.cmd)}">Copy</button>
                  </div>
                `
                    )
                    .join("")
                : `<div class="empty-state">No MatchZy commands loaded.</div>`
            }
          </div>
        </section>
      </div>
    `;
  }

  function renderMissingDataNotice() {
    return `
      <div class="empty-state">
        <strong>Stratbook map data is still loading or missing.</strong><br>
        Make sure <code>data/roster.js</code>, <code>data/maps-core.js</code>, and <code>data/maps-expanded.js</code> exist next to <code>index.html</code>.
      </div>
    `;
  }

  // Main View Router
  function renderView() {
    const map = getSelectedMap();
    let html = "";

    switch (state.activeTab) {
      case "t":
        html = renderStratPlaybook(map, "t");
        break;
      case "ct":
        html = renderStratPlaybook(map, "ct");
        break;
      case "board":
        html = renderBoardView(map);
        break;
      case "pos":
        html = renderPositionsView(map);
        break;
      case "nades":
        html = renderNadeMatrix(map);
        break;
      case "hq":
        html = renderTeamHqView();
        break;
      case "hub":
        html = renderPracticeHub(map);
        break;
      default:
        html = renderStratPlaybook(map, "t");
    }

    els.viewRoot.innerHTML = html;

    if (state.activeTab === "board") {
      attachBoardCanvasListeners();
    }
  }

  function renderAll() {
    applyFreezeClass();
    renderHeaderControls();
    renderMapBanner();
    renderView();
  }

  // Event Delegation
  function bindEvents() {
    // Passcode Form Submit
    els.passcodeForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const entered = String(els.passcodeInput?.value || "").trim().toLowerCase();
      if (entered === PORTAL_PASSCODE) {
        if (els.passcodeError) els.passcodeError.classList.add("hidden");
        unlockPortal();
      } else {
        if (els.passcodeError) {
          els.passcodeError.classList.remove("hidden");
        }
        if (els.passcodeInput) {
          els.passcodeInput.select();
          els.passcodeInput.focus();
        }
      }
    });

    // Lock Button
    els.lockPortalBtn?.addEventListener("click", () => {
      lockPortal();
    });

    // Map selection
    els.mapPills?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-map-id]");
      if (btn) setMap(btn.dataset.mapId);
    });

    // Player Focus selection
    els.playerPills?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-player-id]");
      if (btn) setFocusPlayer(btn.dataset.playerId);
    });

    // Focus Strip Buttons
    els.focusStrip?.addEventListener("click", (e) => {
      if (e.target.id === "reset-focus-btn") {
        setFocusPlayer("all");
      } else if (e.target.id === "jump-my-hub-btn") {
        setTab("pos");
      }
    });

    // View Tabs
    els.viewTabs?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-tab]");
      if (btn) setTab(btn.dataset.tab);
    });

    // Freeze Mode button
    els.freezeToggle?.addEventListener("click", () => {
      toggleFreezeMode();
    });

    // Search Input
    els.quickSearch?.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderHeaderControls();
      renderView();
    });

    els.searchClear?.addEventListener("click", () => {
      state.searchQuery = "";
      if (els.quickSearch) els.quickSearch.value = "";
      renderHeaderControls();
      renderView();
    });

    // View Root Interactive Controls
    els.viewRoot?.addEventListener("click", (e) => {
      // Timeline toggle in Freeze Mode
      const timelineBtn = e.target.closest("[data-timeline-key]");
      if (timelineBtn) {
        const key = timelineBtn.dataset.timelineKey;
        if (state.expandedTimelines.has(key)) {
          state.expandedTimelines.delete(key);
        } else {
          state.expandedTimelines.add(key);
        }
        renderView();
        return;
      }

      // 2D Board Controls
      const boardToolBtn = e.target.closest("[data-board-tool]");
      if (boardToolBtn) {
        state.boardTool = boardToolBtn.dataset.boardTool;
        renderView();
        return;
      }

      if (e.target.id === "board-load-t" || e.target.id === "board-load-ct") {
        const map = getSelectedMap();
        const board = getOrInitBoard(map);
        if (board) {
          const side = e.target.id === "board-load-ct" ? "ct" : "t";
          pushBoardHistory(board);
          board.sideLabel = side === "ct" ? "CT Default" : "T Default";
          board.tokens = buildTokensFromPins(map, side);
          renderView();
        }
        return;
      }

      if (e.target.id === "board-undo") {
        const map = getSelectedMap();
        const board = getOrInitBoard(map);
        if (board && board.history.length > 0) {
          const prev = board.history.pop();
          board.sideLabel = prev.sideLabel;
          board.tokens = prev.tokens;
          board.arrows = prev.arrows;
          board.utils = prev.utils;
          drawTacticsBoard();
        }
        return;
      }

      if (e.target.id === "board-clear") {
        const map = getSelectedMap();
        const board = getOrInitBoard(map);
        if (board && (board.arrows.length > 0 || board.utils.length > 0)) {
          pushBoardHistory(board);
          board.arrows = [];
          board.utils = [];
          drawTacticsBoard();
        }
        return;
      }

      if (e.target.id === "board-export") {
        const canvas = document.getElementById("tactics-canvas");
        const map = getSelectedMap();
        if (canvas && map) {
          drawTacticsBoard();
          const link = document.createElement("a");
          link.download = `${map.id}-tactic.png`;
          link.href = canvas.toDataURL("image/png");
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        }
        return;
      }

      // Quick-pick player in Positions & My Hub
      const quickPlayerBtn = e.target.closest("[data-quick-player]");
      if (quickPlayerBtn) {
        setFocusPlayer(quickPlayerBtn.dataset.quickPlayer);
        return;
      }

      // Jump to player's filtered Nade Library from Personal Hub
      const jumpNadesBtn = e.target.closest("[data-jump-player-nades]");
      if (jumpNadesBtn) {
        state.nadePlayerFilter = jumpNadesBtn.dataset.jumpPlayerNades;
        setTab("nades");
        return;
      }

      // 7-Map Cheat Table row click switches active map
      const cheatMapRow = e.target.closest("[data-cheat-map]");
      if (cheatMapRow) {
        setMap(cheatMapRow.dataset.cheatMap);
        return;
      }

      // Team HQ FACEIT table row click selects player and opens Personal Hub (P)
      const hqPlayerRow = e.target.closest("[data-hq-player]");
      if (hqPlayerRow) {
        const pid = hqPlayerRow.dataset.hqPlayer;
        state.focusPlayer = pid;
        writeStore(STORAGE_KEYS.player, pid);
        setTab("pos");
        return;
      }

      // Radar side toggle
      const radarSideBtn = e.target.closest("[data-side]");
      if (radarSideBtn) {
        state.radarSide = radarSideBtn.dataset.side;
        writeStore(STORAGE_KEYS.radarSide, state.radarSide);
        renderView();
        return;
      }

      // Radar pin click
      const pinGroup = e.target.closest("[data-pin-player]");
      if (pinGroup) {
        const pid = pinGroup.dataset.pinPlayer;
        setFocusPlayer(state.focusPlayer === pid ? "all" : pid);
        return;
      }

      // Nade filters
      const nadeSideBtn = e.target.closest("[data-nade-side]");
      if (nadeSideBtn) {
        state.nadeSideFilter = nadeSideBtn.dataset.nadeSide;
        renderView();
        return;
      }

      const nadeTypeBtn = e.target.closest("[data-nade-type]");
      if (nadeTypeBtn) {
        state.nadeTypeFilter = nadeTypeBtn.dataset.nadeType;
        renderView();
        return;
      }

      // Config tab selector
      const cfgTabBtn = e.target.closest("[data-cfg-id]");
      if (cfgTabBtn) {
        state.selectedCfgId = cfgTabBtn.dataset.cfgId;
        renderView();
        return;
      }

      // Copy active config
      if (e.target.id === "copy-active-cfg") {
        const activeCfg = CONFIG_FILES.find((c) => c.id === state.selectedCfgId) || CONFIG_FILES[0];
        if (activeCfg) copyText(activeCfg.content, e.target);
        return;
      }

      // Copy MatchZy command
      const copyCmdBtn = e.target.closest("[data-copy-text]");
      if (copyCmdBtn) {
        copyText(copyCmdBtn.dataset.copyText, copyCmdBtn);
      }
    });

    els.viewRoot?.addEventListener("change", (e) => {
      if (e.target.classList.contains("nade-master-cb")) {
        const key = e.target.dataset.nadeKey;
        if (e.target.checked) {
          state.masteredNades[key] = true;
        } else {
          delete state.masteredNades[key];
        }
        saveMasteredMap(state.masteredNades);
        renderView();
        return;
      }

      if (e.target.id === "nade-player-select") {
        state.nadePlayerFilter = e.target.value;
        renderView();
        return;
      }

      if (e.target.id === "nade-mastery-select") {
        state.nadeMasteryFilter = e.target.value;
        renderView();
      }
    });

    // Hover sync between radar pins and position cards
    els.viewRoot?.addEventListener("mouseover", (e) => {
      const pin = e.target.closest("[data-pin-player]");
      if (pin) {
        const pid = pin.dataset.pinPlayer;
        if (state.hoveredPinPlayer !== pid) {
          state.hoveredPinPlayer = pid;
          els.viewRoot.querySelectorAll("[data-pos-player]").forEach((el) => {
            el.classList.toggle("is-radar-hover", el.dataset.posPlayer === pid);
          });
        }
      }
    });

    els.viewRoot?.addEventListener("mouseout", (e) => {
      const pin = e.target.closest("[data-pin-player]");
      if (pin && state.hoveredPinPlayer !== null) {
        state.hoveredPinPlayer = null;
        els.viewRoot.querySelectorAll("[data-pos-player].is-radar-hover").forEach((el) => {
          el.classList.remove("is-radar-hover");
        });
      }
    });

    // Fast Keyboard Shortcuts for Freeze-Time Reference
    document.addEventListener("keydown", (e) => {
      // Strictly disable all global shortcuts while the passcode gate is visible
      if (!state.isUnlocked) return;

      const activeEl = document.activeElement;
      const isInputFocused =
        activeEl &&
        (activeEl.tagName === "INPUT" ||
          activeEl.tagName === "TEXTAREA" ||
          activeEl.tagName === "SELECT" ||
          activeEl.isContentEditable);

      if (e.key === "Escape") {
        if (state.searchQuery) {
          state.searchQuery = "";
          if (els.quickSearch) els.quickSearch.value = "";
          renderHeaderControls();
          renderView();
        }
        if (isInputFocused && activeEl.blur) {
          activeEl.blur();
        }
        return;
      }

      if (isInputFocused) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      const keyLower = e.key.toLowerCase();

      if (keyLower >= "1" && keyLower <= "7") {
        const byShortcut = ALL_MAPS.find((m) => String(m.shortcut) === keyLower);
        const byIndex = ALL_MAPS[Number(keyLower) - 1];
        const target = byShortcut || byIndex;
        if (target) {
          e.preventDefault();
          setMap(target.id);
        }
        return;
      }

      if (keyLower === "0") {
        e.preventDefault();
        setFocusPlayer("all");
        return;
      }

      if (keyLower === "t") {
        e.preventDefault();
        setTab("t");
      } else if (keyLower === "c") {
        e.preventDefault();
        setTab("ct");
      } else if (keyLower === "b") {
        e.preventDefault();
        setTab("board");
      } else if (keyLower === "p") {
        e.preventDefault();
        setTab("pos");
      } else if (keyLower === "n") {
        e.preventDefault();
        setTab("nades");
      } else if (keyLower === "v") {
        e.preventDefault();
        setTab("hq");
      } else if (keyLower === "h") {
        e.preventDefault();
        setTab("hub");
      } else if (keyLower === "m") {
        e.preventDefault();
        toggleFreezeMode();
      } else if (e.key === "/") {
        e.preventDefault();
        if (els.quickSearch) {
          els.quickSearch.focus();
          els.quickSearch.select();
        }
      }
    });
  }

  // Initialize App
  bindEvents();
  renderAll();
  applyLockState();
})();
