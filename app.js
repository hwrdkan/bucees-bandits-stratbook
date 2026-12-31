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
    side: "cs2_esea_sb_side_v1",
    player: "cs2_esea_sb_player_v1",
    freeze: "cs2_esea_sb_freeze_v1",
    radarSide: "cs2_esea_sb_radar_side_v1",
    mastered: "cs2_esea_sb_mastered_v1"
  };

  const PORTAL_PASSCODE = "bucees";
  const VALID_TABS = new Set(["playbook", "board", "myhub", "nades", "hq"]);

  // Season 60 Veto Tier Metadata
  const MAP_TIERS = {
    cache: { label: "CORE", color: "#22c55e" },
    ancient: { label: "CORE", color: "#22c55e" },
    dust2: { label: "CORE", color: "#22c55e" },
    nuke: { label: "SLEEPER", color: "#38bdf8" },
    mirage: { label: "REBUILD", color: "#f59e0b" },
    inferno: { label: "REBUILD", color: "#f59e0b" },
    anubis: { label: "BAN", color: "#ef4444" }
  };

  const ROLE_SHORT = {
    plactus: "IGL",
    tmike: "Rifler",
    mystic: "AWP",
    dl337: "Entry",
    slyme: "Util/Lurk"
  };

  // Crisp inline Lucide-style SVG Icons (zero raw emojis)
  const ICONS = {
    users: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    crosshair: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="22" y1="12" x2="18" y2="12"/><line x1="6" y1="12" x2="2" y2="12"/><line x1="12" y1="6" x2="12" y2="2"/><line x1="12" y1="22" x2="12" y2="18"/></svg>`,
    shield: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/></svg>`,
    flame: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`,
    grid: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
    external: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
    move: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="5 9 2 12 5 15"/><polyline points="9 5 12 2 15 5"/><polyline points="15 19 12 22 9 19"/><polyline points="19 9 22 12 19 15"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="12" y1="2" x2="12" y2="22"/></svg>`,
    arrow: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>`,
    cloud: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>`,
    zap: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
    bomb: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="13" r="8"/><path d="M14.35 4.65 16.3 2.7a2.41 2.41 0 0 1 3.4 0l1.6 1.6a2.4 2.4 0 0 1 0 3.4l-1.95 1.95"/></svg>`,
    undo: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/></svg>`,
    trash: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>`,
    download: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
    copy: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`,
    alert: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    chevron: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>`,
    clock: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    terminal: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
    server: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>`,
    calendar: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`
  };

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

  // Normalize legacy stored tab names gracefully
  function resolveInitialTab(savedTab) {
    if (VALID_TABS.has(savedTab)) return savedTab;
    if (savedTab === "t" || savedTab === "ct") return "playbook";
    if (savedTab === "pos") return "myhub";
    if (savedTab === "hub") return "hq";
    return "playbook";
  }

  const savedTabRaw = readStore(STORAGE_KEYS.tab, "playbook");
  const savedSideRaw = readStore(STORAGE_KEYS.side, savedTabRaw === "ct" ? "ct" : "t");
  const initialMapId = readStore(STORAGE_KEYS.mapId, "");
  const hasSavedMap = ALL_MAPS.some((m) => m && m.id === initialMapId);
  const initialPlayer = readStore(STORAGE_KEYS.player, "all");
  const initialRadarSide = readStore(STORAGE_KEYS.radarSide, "ct");
  const initialUnlocked = readStore(STORAGE_KEYS.unlocked, "0") === "1";

  const state = {
    isUnlocked: initialUnlocked,
    selectedMapId: hasSavedMap ? initialMapId : (ALL_MAPS[0]?.id || ""),
    activeTab: resolveInitialTab(savedTabRaw),
    playbookSide: savedSideRaw === "ct" ? "ct" : "t",
    selectedStratIdx: 0, // 0..3 or "all"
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
    hoveredPinPlayer: null,
    selectedCfgId: "prac",
    hqSection: "audit", // "audit" | "configs" | "servers" | "schedule"
    boardTool: "move",
    boardsByMap: {},
    mobileRailOpen: false
  };

  // Board interactive drag state
  const boardDrag = {
    active: false,
    mode: null,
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
    viewRoot: document.getElementById("view-root"),
    dataStatus: document.getElementById("data-status"),
    mobileRailToggle: document.getElementById("mobile-rail-toggle"),
    mobileRailCurrent: document.getElementById("mobile-rail-current"),
    mobileBackdrop: document.getElementById("mobile-backdrop")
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

  function hexToRgba(hex, alpha) {
    const clean = String(hex || "").replace("#", "");
    if (clean.length !== 6) return `rgba(56, 189, 248, ${alpha})`;
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function getSelectedMap() {
    return ALL_MAPS.find((m) => m && m.id === state.selectedMapId) || ALL_MAPS[0] || null;
  }

  function getMapTier(map) {
    const id = String(map?.id || "").toLowerCase();
    if (MAP_TIERS[id]) return MAP_TIERS[id];
    const p = String(map?.priority || "").toLowerCase();
    if (p.includes("ban")) return { label: "BAN", color: "#ef4444" };
    if (p.includes("core")) return { label: "CORE", color: "#22c55e" };
    return { label: "POOL", color: "#38bdf8" };
  }

  function getPlayer(playerId) {
    const key = String(playerId || "").trim().toLowerCase();
    const found = PLAYERS.find(
      (p) => String(p.id).toLowerCase() === key || String(p.name).toLowerCase() === key
    );
    const auditEntry = found && FACEIT_AUDIT.players ? FACEIT_AUDIT.players[found.id] : null;
    if (found) {
      return {
        ...found,
        displayName: auditEntry?.handle || found.name,
        shortRole: ROLE_SHORT[found.id] || found.shortTag || found.role || ""
      };
    }
    return {
      id: playerId || "unknown",
      name: playerId || "Player",
      displayName: playerId || "Player",
      role: "",
      shortRole: "",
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
      const orig = btnEl.dataset.origHtml || btnEl.innerHTML;
      btnEl.dataset.origHtml = orig;
      btnEl.textContent = "Copied!";
      btnEl.classList.add("is-copied");
      window.setTimeout(() => {
        btnEl.innerHTML = orig;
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

  // Dynamic Ambient Spotlight Tint
  function updateAmbientTint() {
    let hex = state.playbookSide === "ct" ? "#38bdf8" : "#f59e0b";
    if (state.focusPlayer !== "all") {
      const p = getPlayer(state.focusPlayer);
      if (p && p.color) hex = p.color;
    } else if (state.activeTab === "hq" || state.activeTab === "board") {
      hex = "#38bdf8";
    }
    document.documentElement.style.setProperty("--ambient-tint", hexToRgba(hex, 0.14));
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
    setMobileRail(false);
    applyLockState();
  }

  function setMobileRail(open) {
    state.mobileRailOpen = !!open;
    document.body.classList.toggle("mobile-rail-open", state.mobileRailOpen);
    if (els.mobileBackdrop) {
      els.mobileBackdrop.classList.toggle("hidden", !state.mobileRailOpen);
    }
    if (els.mobileRailToggle) {
      els.mobileRailToggle.setAttribute("aria-expanded", state.mobileRailOpen ? "true" : "false");
    }
  }

  // State Setters
  function setMap(mapId) {
    if (!ALL_MAPS.some((m) => m && m.id === mapId)) return;
    state.selectedMapId = mapId;
    if (state.selectedStratIdx !== "all") state.selectedStratIdx = 0;
    writeStore(STORAGE_KEYS.mapId, mapId);
    setMobileRail(false);
    renderAll();
  }

  function setTab(tabId) {
    if (!VALID_TABS.has(tabId)) return;
    state.activeTab = tabId;
    writeStore(STORAGE_KEYS.tab, tabId);
    renderAll();
  }

  function setPlaybookSide(side) {
    state.playbookSide = side === "ct" ? "ct" : "t";
    if (state.selectedStratIdx !== "all") state.selectedStratIdx = 0;
    writeStore(STORAGE_KEYS.side, state.playbookSide);
    state.activeTab = "playbook";
    writeStore(STORAGE_KEYS.tab, "playbook");
    renderAll();
  }

  function setFocusPlayer(playerId) {
    state.focusPlayer = playerId;
    writeStore(STORAGE_KEYS.player, playerId);
    setMobileRail(false);
    renderAll();
  }

  function toggleFreezeMode() {
    state.freezeMode = !state.freezeMode;
    writeStore(STORAGE_KEYS.freeze, state.freezeMode ? "1" : "0");
    applyFreezeClass();
    renderChrome();
  }

  function applyFreezeClass() {
    document.body.classList.toggle("freeze-mode", state.freezeMode);
  }

  // ==========================================================================
  // Render Sidebar Rail + Topbar Chrome
  // ==========================================================================

  function renderChrome() {
    updateAmbientTint();

    if (els.leagueMeta) {
      els.leagueMeta.textContent = "ESEA S60 LIVE";
    }

    const activeMap = getSelectedMap();
    if (els.mobileRailCurrent) {
      const pName = state.focusPlayer === "all" ? "IGL" : getPlayer(state.focusPlayer).displayName;
      els.mobileRailCurrent.textContent = `${activeMap ? activeMap.name : "Maps"} | ${pName}`;
    }

    // Perspective Switcher (IGL / All 5 + 5 Players)
    if (els.playerPills) {
      const isAll = state.focusPlayer === "all";
      const items = [
        `
          <button
            type="button"
            class="perspective-pill is-igl-all ${isAll ? "is-active" : ""}"
            data-player-id="all"
            style="--p-color:#38bdf8"
            title="Full 5-player IGL view (Key 0)"
          >
            <span class="pill-left">
              ${ICONS.users}
              <span class="p-name">IGL / All 5</span>
            </span>
            <span class="p-role-sub">TEAM</span>
          </button>
        `
      ];

      for (const rawP of PLAYERS) {
        const p = getPlayer(rawP.id);
        const isActive = state.focusPlayer === p.id;
        items.push(`
          <button
            type="button"
            class="perspective-pill ${isActive ? "is-active" : ""}"
            data-player-id="${esc(p.id)}"
            style="--p-color:${esc(p.color || "#94a3b8")}"
            title="Switch perspective to ${esc(p.displayName)} (${esc(p.role || "")})"
          >
            <span class="pill-left">
              <span class="p-dot"></span>
              <span class="p-name">${esc(p.displayName)}</span>
            </span>
            <span class="p-role-sub">${esc(p.shortRole)}</span>
          </button>
        `);
      }

      els.playerPills.innerHTML = items.join("");
    }

    // ESEA Season 60 Map Rail (1-7)
    if (els.mapPills) {
      if (ALL_MAPS.length === 0) {
        els.mapPills.innerHTML = `<span class="badge badge-red">No maps loaded</span>`;
      } else {
        els.mapPills.innerHTML = ALL_MAPS.map((map, idx) => {
          const isActive = map.id === state.selectedMapId;
          const shortcut = map.shortcut || String(idx + 1);
          const tier = getMapTier(map);
          return `
            <button
              type="button"
              class="map-rail-btn ${isActive ? "is-active" : ""}"
              data-map-id="${esc(map.id)}"
              style="--tier-color:${esc(tier.color)}"
              title="${esc(map.name)} - ${esc(tier.label)} (Key ${esc(shortcut)})"
            >
              <span class="map-rail-left">
                <kbd>${esc(shortcut)}</kbd>
                <span class="map-rail-name">${esc(map.name)}</span>
              </span>
              <span class="tier-chip">
                <span class="tier-dot"></span>
                ${esc(tier.label)}
              </span>
            </button>
          `;
        }).join("");
      }
    }

    // 5-Tab Segmented Navigation
    if (els.viewTabs) {
      els.viewTabs.querySelectorAll(".nav-tab").forEach((btn) => {
        btn.classList.toggle("is-active", btn.dataset.tab === state.activeTab);
      });
    }

    // Freeze Mode pill
    if (els.freezeToggle) {
      els.freezeToggle.classList.toggle("is-active", state.freezeMode);
      els.freezeToggle.setAttribute("aria-pressed", state.freezeMode ? "true" : "false");
    }

    // Search clear visibility
    if (els.searchClear) {
      els.searchClear.classList.toggle("hidden", !state.searchQuery);
    }
    const searchWrap = els.quickSearch?.closest(".search-wrap");
    if (searchWrap) {
      searchWrap.classList.toggle("has-value", !!state.searchQuery);
    }

    // Footer data status
    if (els.dataStatus) {
      if (ALL_MAPS.length === 0 || PLAYERS.length === 0) {
        els.dataStatus.textContent = `Partial Data (${ALL_MAPS.length} maps, ${PLAYERS.length} players)`;
        els.dataStatus.classList.add("is-warn");
      } else {
        els.dataStatus.textContent = `Bucees Bandits S60 | ${ALL_MAPS.length} Maps | ${PLAYERS.length} Players | Offline Ready`;
        els.dataStatus.classList.remove("is-warn");
      }
    }
  }

  // ==========================================================================
  // Tab 1: Playbook (IGL-First & Player-First Ergonomics)
  // ==========================================================================

  function getShortStratLabel(strat, idx) {
    const cat = String(strat.category || "").trim();
    const name = String(strat.name || `Strat ${idx + 1}`).trim();
    if (cat.toLowerCase().includes("pistol")) return "Pistol";
    if (cat.toLowerCase().includes("default")) return "Default";
    if (name.length <= 20) return name;
    return name.split(/[:(]/)[0].trim().slice(0, 20);
  }

  function renderHeroCallCard(strat, side, map) {
    const isT = side === "t";
    const sideAccent = isT ? "var(--accent-t)" : "var(--accent-ct)";
    const assignments = strat.assignments || {};
    const orderedIds = getOrderedPlayerIds(assignments);
    const timelineArr = Array.isArray(strat.timeline) ? strat.timeline : [];
    const ifThenArr = toArray(strat.ifThen);
    const iglChecks = toArray(META.igl4Check);

    let rolesBlockHtml = "";

    if (state.focusPlayer !== "all") {
      // PLAYER-FIRST MODE: Giant "YOUR JOB" spotlight + compact 2x2 teammates underneath
      const me = getPlayer(state.focusPlayer);
      const myInfo = assignments[me.id] || { util: "None", task: "Support / Trade with pack" };
      const myUtil = myInfo.util || "None";
      const isNoneUtil = String(myUtil).trim().toLowerCase() === "none" || myUtil.trim() === "-";
      const posFallback = isT
        ? map.positions?.t?.[me.id]?.spot
        : (map.positions?.ct?.[me.id]?.fallback || map.positions?.ct?.[me.id]?.spot);

      const othersHtml = orderedIds
        .filter((pid) => pid !== me.id && (assignments[pid] || PLAYERS.some((p) => p.id === pid)))
        .map((pid) => {
          const pl = getPlayer(pid);
          const info = assignments[pid] || { util: "None", task: "Support / Trade" };
          const utilText = info.util || "None";
          const noneCls = String(utilText).trim().toLowerCase() === "none" || utilText.trim() === "-" ? "is-none" : "";
          return `
            <div class="teammate-mini-card" style="--p-color:${esc(pl.color)}">
              <div class="teammate-mini-top">
                <span class="teammate-mini-name">
                  <span class="player-swatch"></span>
                  ${esc(pl.displayName)}
                </span>
                <span class="util-pill ${noneCls}" title="${esc(utilText)}">${esc(utilText)}</span>
              </div>
              <div class="teammate-mini-task">${esc(info.task || "")}</div>
            </div>
          `;
        })
        .join("");

      rolesBlockHtml = `
        <div class="your-job-spotlight" style="--p-color:${esc(me.color)}">
          <div class="your-job-head">
            <span class="your-job-kicker">
              ${ICONS.crosshair}
              <span>YOUR JOB (${esc(me.displayName)} | ${esc(me.shortRole)})</span>
            </span>
            <span class="your-job-util ${isNoneUtil ? "is-none" : ""}">UTIL: ${esc(myUtil)}</span>
          </div>
          <div class="your-job-task">${esc(myInfo.task || "")}</div>
          <div class="your-job-footer">
            ${strat.triggerWord ? `<span><strong>Trigger:</strong> ${esc(strat.triggerWord)}</span>` : ""}
            ${posFallback ? `<span><strong>${isT ? "Default Spot" : "Fallback"}:</strong> ${esc(posFallback)}</span>` : ""}
          </div>
        </div>

        <div class="section-kicker">Teammates Reference</div>
        <div class="teammates-mini-grid">${othersHtml}</div>
      `;
    } else {
      // IGL / ALL 5 MODE: Cleanly aligned 5-player table
      const rowsHtml = orderedIds
        .filter((pid) => assignments[pid] || PLAYERS.some((p) => p.id === pid))
        .map((pid) => {
          const pl = getPlayer(pid);
          const info = assignments[pid] || { util: "None", task: "Support / Trade" };
          const utilText = info.util || "None";
          const noneCls = String(utilText).trim().toLowerCase() === "none" || utilText.trim() === "-" ? "is-none" : "";
          return `
            <div class="assign-row" style="--p-color:${esc(pl.color)}">
              <div class="player-tag">
                <span class="player-swatch"></span>
                <span>${esc(pl.displayName)}</span>
              </div>
              <div class="util-pill ${noneCls}" title="${esc(utilText)}">${esc(utilText)}</div>
              <div class="assign-task">${esc(info.task || "")}</div>
            </div>
          `;
        })
        .join("");

      rolesBlockHtml = `<div class="assign-table">${rowsHtml}</div>`;
    }

    const timelineHtml = timelineArr.length
      ? `
        <div>
          <div class="section-kicker" style="margin-bottom:8px;">${ICONS.clock} Stage Timeline</div>
          <div class="stage-timeline">
            ${timelineArr
              .map(
                (step) => `
                  <div class="stage-step">
                    <span class="stage-time">${esc(step.time || "")}</span>
                    <span class="stage-action">${esc(step.action || "")}</span>
                  </div>
                `
              )
              .join("")}
          </div>
        </div>
      `
      : "";

    const audiblesHtml = ifThenArr.length
      ? `
        <div class="audibles-strip">
          <div class="section-kicker">${ICONS.zap} If-Then Audibles</div>
          <ul class="audibles-list">
            ${ifThenArr.map((rule) => `<li>${esc(rule)}</li>`).join("")}
          </ul>
        </div>
      `
      : "";

    const iglFooterHtml =
      state.focusPlayer === "all" && iglChecks.length
        ? `
          <details class="igl-check-details">
            <summary class="igl-check-summary">
              <span style="display:inline-flex;align-items:center;gap:7px;">${ICONS.shield} IGL 4-Check Mid-Round Protocol</span>
              ${ICONS.chevron}
            </summary>
            <div class="igl-check-grid">
              ${iglChecks
                .map(
                  (chk, idx) => `
                    <div class="igl-check-item">
                      <span class="igl-check-num">0${idx + 1}</span>
                      <span>${esc(chk)}</span>
                    </div>
                  `
                )
                .join("")}
            </div>
          </details>
        `
        : "";

    return `
      <article class="hero-call-card ${isT ? "side-t" : "side-ct"}" style="--side-accent:${sideAccent}">
        <div class="hero-call-top">
          <div class="hero-call-title-block">
            <div class="hero-badges-row">
              <span class="badge ${isT ? "badge-t" : "badge-ct"}">${isT ? "T-SIDE" : "CT-SIDE"}</span>
              ${strat.category ? `<span class="badge">${esc(strat.category)}</span>` : ""}
              ${strat.buy ? `<span class="badge badge-green">${esc(strat.buy)}</span>` : ""}
            </div>
            <h2 class="hero-strat-name">${esc(strat.name || "Untitled Strat")}</h2>
          </div>

          ${
            strat.triggerWord
              ? `
                <div class="trigger-glow-badge">
                  <span class="trigger-kicker">TRIGGER WORD</span>
                  <span class="trigger-word">${esc(strat.triggerWord)}</span>
                </div>
              `
              : ""
          }
        </div>

        ${
          strat.callShorthand
            ? `
              <div class="hero-shorthand">
                <span class="hero-shorthand-prefix">CALL</span>
                <span>${esc(strat.callShorthand)}</span>
              </div>
            `
            : ""
        }

        ${strat.goal ? `<p class="hero-goal">${esc(strat.goal)}</p>` : ""}

        ${rolesBlockHtml}
        ${timelineHtml}
        ${audiblesHtml}
        ${iglFooterHtml}
      </article>
    `;
  }

  function renderCompactStratCard(strat, idx, side) {
    const isT = side === "t";
    const sideAccent = isT ? "var(--accent-t)" : "var(--accent-ct)";
    const assignments = strat.assignments || {};
    const orderedIds = getOrderedPlayerIds(assignments);

    const rowsHtml = orderedIds
      .filter((pid) => assignments[pid] || PLAYERS.some((p) => p.id === pid))
      .map((pid) => {
        const pl = getPlayer(pid);
        const info = assignments[pid] || { util: "None", task: "Support" };
        const utilText = info.util || "None";
        const noneCls = String(utilText).trim().toLowerCase() === "none" || utilText.trim() === "-" ? "is-none" : "";
        return `
          <div class="assign-row ${getFocusClass(pid)}" style="--p-color:${esc(pl.color)}">
            <div class="player-tag">
              <span class="player-swatch"></span>
              <span>${esc(pl.displayName)}</span>
            </div>
            <div class="util-pill ${noneCls}" title="${esc(utilText)}">${esc(utilText)}</div>
            <div class="assign-task">${esc(info.task || "")}</div>
          </div>
        `;
      })
      .join("");

    return `
      <article class="strat-compact-card" style="--side-accent:${sideAccent}">
        <div class="hero-call-top">
          <div class="hero-call-title-block">
            <div class="hero-badges-row">
              ${strat.category ? `<span class="badge ${isT ? "badge-t" : "badge-ct"}">${esc(strat.category)}</span>` : ""}
              ${strat.buy ? `<span class="badge">${esc(strat.buy)}</span>` : ""}
            </div>
            <h3 style="margin:0;font-family:var(--font-display);font-size:17px;font-weight:700;">${esc(strat.name)}</h3>
          </div>
          <button type="button" class="focus-this-btn" data-strat-idx="${idx}">Focus</button>
        </div>
        ${
          strat.callShorthand
            ? `<div class="hero-shorthand" style="padding:8px 12px;font-size:14px;"><span class="hero-shorthand-prefix">CALL</span><span>${esc(strat.callShorthand)}</span></div>`
            : ""
        }
        <div class="assign-table">${rowsHtml}</div>
      </article>
    `;
  }

  function renderPlaybookView(map) {
    if (!map) return renderMissingDataNotice();
    const side = state.playbookSide;
    const isT = side === "t";
    const sideAccent = isT ? "var(--accent-t)" : "var(--accent-ct)";
    const tier = getMapTier(map);
    const list = isT ? (map.tStrats || []) : (map.ctSetups || []);
    const hasSearch = state.searchQuery.trim().length > 0;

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

    // Clamp selectedStratIdx if out of range
    if (state.selectedStratIdx !== "all" && (state.selectedStratIdx >= list.length || state.selectedStratIdx < 0)) {
      state.selectedStratIdx = 0;
    }

    const stratPillsHtml = list
      .map((s, idx) => {
        const isActive = !hasSearch && state.selectedStratIdx === idx;
        return `
          <button
            type="button"
            class="strat-pill ${isActive ? "is-active" : ""}"
            data-strat-idx="${idx}"
            style="--side-accent:${sideAccent}"
          >
            <span class="strat-pill-num">${idx + 1}</span>
            <span>${esc(getShortStratLabel(s, idx))}</span>
          </button>
        `;
      })
      .join("");

    const allToggleActive = hasSearch || state.selectedStratIdx === "all";

    let bodyHtml = "";
    if (list.length === 0) {
      bodyHtml = `<div class="empty-state">No ${isT ? "T-Side strats" : "CT setups"} defined for ${esc(map.name)} yet.</div>`;
    } else if (filtered.length === 0) {
      bodyHtml = `<div class="empty-state">No ${isT ? "T-Side strats" : "CT setups"} match "${esc(state.searchQuery)}". Press <kbd>Esc</kbd> to clear search.</div>`;
    } else if (allToggleActive) {
      bodyHtml = `
        <div class="strat-bento-grid">
          ${filtered
            .map((s) => {
              const origIdx = list.indexOf(s);
              return renderCompactStratCard(s, origIdx >= 0 ? origIdx : 0, side);
            })
            .join("")}
        </div>
      `;
    } else {
      const activeStrat = list[state.selectedStratIdx] || list[0];
      bodyHtml = renderHeroCallCard(activeStrat, side, map);
    }

    return `
      <div class="playbook-controls">
        <div class="playbook-controls-left">
          <div class="map-context-chip">
            <span class="map-context-name">${esc(map.name)}</span>
            <span class="tier-chip" style="--tier-color:${esc(tier.color)}">
              <span class="tier-dot"></span>
              ${esc(tier.label)}
            </span>
          </div>

          <div class="side-switch" role="group" aria-label="Side Selector">
            <button type="button" class="side-btn is-t ${isT ? "is-active" : ""}" data-playbook-side="t">
              ${ICONS.flame}
              <span>T-Side</span>
              <kbd>T</kbd>
            </button>
            <button type="button" class="side-btn is-ct ${!isT ? "is-active" : ""}" data-playbook-side="ct">
              ${ICONS.shield}
              <span>CT-Side</span>
              <kbd>C</kbd>
            </button>
          </div>
        </div>

        <div class="playbook-meta-links">
          ${map.csnadesUrl ? `<a class="ext-link-btn" href="${esc(map.csnadesUrl)}" target="_blank" rel="noopener noreferrer">csnades.gg ${ICONS.external}</a>` : ""}
          ${map.cs2appUrl ? `<a class="ext-link-btn" href="${esc(map.cs2appUrl)}" target="_blank" rel="noopener noreferrer">cs2.app ${ICONS.external}</a>` : ""}
        </div>
      </div>

      <div class="strat-selector-bar">
        <div class="strat-pills" role="group" aria-label="Select Strat">
          ${stratPillsHtml}
          <button
            type="button"
            class="strat-pill is-all-toggle ${allToggleActive ? "is-active" : ""}"
            data-strat-idx="all"
            style="--side-accent:${sideAccent}"
          >
            ${ICONS.grid}
            <span>All ${list.length}</span>
          </button>
        </div>
      </div>

      ${bodyHtml}

      ${
        map.metaNote2026
          ? `
            <div class="map-meta-strip">
              <span><strong>${esc(map.name)} Meta:</strong> ${esc(map.metaNote2026)}</span>
              ${map.workshopPrefire ? `<span class="badge badge-ct">${esc(map.workshopPrefire)}</span>` : ""}
            </div>
          `
          : ""
      }
    `;
  }

  // ==========================================================================
  // Tab 2: Upgraded 2D Tactics Board (Tactical Blueprint Schematic)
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
          name: player.displayName,
          shortTag: (player.shortTag || player.name.slice(0, 3)).toUpperCase(),
          color: player.color || "#38bdf8",
          x: pt.x,
          y: pt.y
        };
      });
    }

    return PLAYERS.map((rawP, idx) => {
      const p = getPlayer(rawP.id);
      return {
        playerId: p.id,
        name: p.displayName,
        shortTag: (p.shortTag || p.name.slice(0, 3)).toUpperCase(),
        color: p.color || "#38bdf8",
        x: 160 + idx * 130,
        y: side === "ct" ? 130 : 410
      };
    });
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
      { id: "move", label: "Move", icon: ICONS.move },
      { id: "arrow", label: "Arrow", icon: ICONS.arrow },
      { id: "smoke", label: "Smoke", icon: ICONS.cloud },
      { id: "flash", label: "Flash", icon: ICONS.zap },
      { id: "molly", label: "Molly", icon: ICONS.flame },
      { id: "he", label: "HE", icon: ICONS.bomb }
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
                  >${t.icon}<span>${esc(t.label)}</span></button>
                `
              )
              .join("")}
          </div>

          <div class="board-tool-group">
            <button type="button" class="board-tool-btn btn-t" id="board-load-t">Load T Default</button>
            <button type="button" class="board-tool-btn btn-ct" id="board-load-ct">Load CT Default</button>
            <button type="button" class="board-tool-btn" id="board-undo">${ICONS.undo}<span>Undo</span></button>
            <button type="button" class="board-tool-btn btn-danger" id="board-clear">${ICONS.trash}<span>Clear</span></button>
            <button type="button" class="board-tool-btn btn-export" id="board-export">${ICONS.download}<span>Export PNG</span></button>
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
            <span>Map: <strong>${esc(map.name)}</strong> | Preset: <strong>${esc(board.sideLabel)}</strong> | Tool: <strong class="mono">${esc(state.boardTool.toUpperCase())}</strong></span>
            <span>Drag tokens in Move mode, drag to draw arrows, or click to place utility. Export PNG for Discord.</span>
          </div>
        </div>
      </div>
    `;
  }

  function isBombsiteLabel(label) {
    const upper = String(label || "").toUpperCase();
    return (
      upper.includes("A SITE") ||
      upper.includes("B SITE") ||
      upper.includes("SITE A") ||
      upper.includes("SITE B") ||
      upper === "A" ||
      upper === "B" ||
      upper.includes("BOMBSITE")
    );
  }

  function drawBlueprintSchematic(ctx, zones) {
    if (!zones.length) return;
    const pts = zones.map((z) => ({
      ...z,
      pt: mapNormToBoard(z.x, z.y),
      isSite: isBombsiteLabel(z.label)
    }));

    // 1. Tactical lane corridors connecting nearest neighbor zones
    ctx.save();
    const drawnPairs = new Set();
    for (let i = 0; i < pts.length; i++) {
      const dists = [];
      for (let j = 0; j < pts.length; j++) {
        if (i === j) continue;
        const d = Math.hypot(pts[i].pt.x - pts[j].pt.x, pts[i].pt.y - pts[j].pt.y);
        dists.push({ j, d });
      }
      dists.sort((a, b) => a.d - b.d);
      const neighbors = dists.slice(0, 2);
      for (const n of neighbors) {
        if (n.d > 330) continue;
        const key = i < n.j ? `${i}-${n.j}` : `${n.j}-${i}`;
        if (drawnPairs.has(key)) continue;
        drawnPairs.add(key);

        // Outer corridor wall stroke
        ctx.beginPath();
        ctx.moveTo(pts[i].pt.x, pts[i].pt.y);
        ctx.lineTo(pts[n.j].pt.x, pts[n.j].pt.y);
        ctx.strokeStyle = "rgba(30, 41, 59, 0.55)";
        ctx.lineWidth = 22;
        ctx.lineCap = "round";
        ctx.stroke();

        // Inner blueprint centerline
        ctx.beginPath();
        ctx.moveTo(pts[i].pt.x, pts[i].pt.y);
        ctx.lineTo(pts[n.j].pt.x, pts[n.j].pt.y);
        ctx.strokeStyle = "rgba(56, 189, 248, 0.16)";
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 6]);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }

    // 2. Room pads & A/B Bombsite dashed hazard zones
    for (const z of pts) {
      if (z.isSite) {
        const w = 116;
        const h = 76;
        const rx = z.pt.x - w / 2;
        const ry = z.pt.y - h / 2;

        ctx.fillStyle = "rgba(239, 68, 68, 0.10)";
        ctx.beginPath();
        ctx.roundRect(rx, ry, w, h, 8);
        ctx.fill();

        ctx.strokeStyle = "rgba(245, 158, 11, 0.65)";
        ctx.lineWidth = 1.8;
        ctx.setLineDash([6, 4]);
        ctx.stroke();
        ctx.setLineDash([]);

        // Corner brackets on bombsite
        ctx.strokeStyle = "#f59e0b";
        ctx.lineWidth = 2;
        const b = 10;
        ctx.beginPath();
        ctx.moveTo(rx, ry + b); ctx.lineTo(rx, ry); ctx.lineTo(rx + b, ry);
        ctx.moveTo(rx + w - b, ry); ctx.lineTo(rx + w, ry); ctx.lineTo(rx + w, ry + b);
        ctx.moveTo(rx, ry + h - b); ctx.lineTo(rx, ry + h); ctx.lineTo(rx + b, ry + h);
        ctx.moveTo(rx + w - b, ry + h); ctx.lineTo(rx + w, ry + h); ctx.lineTo(rx + w, ry + h - b);
        ctx.stroke();
      } else {
        // Subtle schematic room node
        ctx.fillStyle = "rgba(15, 23, 42, 0.65)";
        ctx.strokeStyle = "rgba(56, 189, 248, 0.18)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(z.pt.x - 42, z.pt.y - 20, 84, 40, 6);
        ctx.fill();
        ctx.stroke();
      }
    }

    // 3. Crisp Callout Labels
    for (const z of pts) {
      const label = String(z.label || "").toUpperCase();
      ctx.font = z.isSite
        ? "700 13px Chakra Petch, JetBrains Mono, monospace"
        : "600 11.5px JetBrains Mono, Consolas, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const metrics = ctx.measureText(label);
      const boxW = metrics.width + 14;
      const boxH = 22;

      ctx.fillStyle = z.isSite ? "rgba(15, 23, 42, 0.88)" : "rgba(2, 6, 23, 0.78)";
      ctx.strokeStyle = z.isSite ? "rgba(245, 158, 11, 0.55)" : "rgba(148, 163, 184, 0.25)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(z.pt.x - boxW / 2, z.pt.y - boxH / 2, boxW, boxH, 4);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = z.isSite ? "#fde68a" : "#cbd5e1";
      ctx.fillText(label, z.pt.x, z.pt.y + 0.5);
    }
    ctx.restore();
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
      ctx.font = "700 10px JetBrains Mono, Consolas, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("SMK", u.x, u.y);
    } else if (u.type === "flash") {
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
      ctx.font = "700 9.5px JetBrains Mono, Consolas, monospace";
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
      ctx.font = "700 10px JetBrains Mono, Consolas, monospace";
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
      ctx.font = "700 10px JetBrains Mono, Consolas, monospace";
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

    // 1. Deep Blueprint Background Gradient
    const bgGrad = ctx.createRadialGradient(
      BOARD_W / 2,
      BOARD_H / 2,
      40,
      BOARD_W / 2,
      BOARD_H / 2,
      BOARD_W * 0.68
    );
    bgGrad.addColorStop(0, "#0f1a2e");
    bgGrad.addColorStop(1, "#040814");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, BOARD_W, BOARD_H);

    // 2. Subtle Blueprint Coordinate Grid
    ctx.strokeStyle = "rgba(56, 189, 248, 0.08)";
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

    // Outer tactical blueprint frame
    ctx.strokeStyle = "rgba(56, 189, 248, 0.28)";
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
    ctx.fillText("ESEA S60 TACTICAL BLUEPRINT", BOARD_W - 16, 12);

    // 3. Tactical Blueprint Schematic (Corridors + Bombsites + Zone Labels)
    const zones = Array.isArray(map.positions?.zones) ? map.positions.zones : [];
    drawBlueprintSchematic(ctx, zones);

    // 4. Dropped Utilities
    for (const u of board.utils) {
      drawUtilOnCtx(ctx, u);
    }

    // 5. Drawn Arrows
    for (const a of board.arrows) {
      drawArrowOnCtx(ctx, a.x1, a.y1, a.x2, a.y2, a.color, false);
    }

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

    // 6. Draggable 5-Player Tokens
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

      ctx.fillStyle = "#020617";
      ctx.font = "700 10.5px JetBrains Mono, Consolas, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(tok.shortTag, tok.x, tok.y + 0.5);

      ctx.font = "700 11.5px Inter, -apple-system, sans-serif";
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = "#020617";
      ctx.strokeText(tok.name, tok.x, tok.y + 27);
      ctx.fillStyle = "#f8fafc";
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
  // Tab 3: My Hub (Personal Bento Dashboard + 5-Player Roster Bento + Radar)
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

  function renderPersonalBentoHub(playerId) {
    const player = getPlayer(playerId);
    const fp = FACEIT_AUDIT.players ? FACEIT_AUDIT.players[playerId] : null;
    const mastery = getPersonalNadeMastery(playerId);

    // SVG Progress Ring math
    const r = 46;
    const circ = 2 * Math.PI * r;
    const offset = circ - (mastery.pct / 100) * circ;

    const cheatRows = ALL_MAPS.map((m) => {
      const ctPos = m.positions?.ct?.[playerId] || null;
      const tPos = m.positions?.t?.[playerId] || null;
      const isCurrent = m.id === state.selectedMapId;
      const tier = getMapTier(m);
      return `
        <tr class="${isCurrent ? "is-active-row" : ""}" data-cheat-map="${esc(m.id)}" title="Click to switch active map to ${esc(m.name)}">
          <td>
            <div style="display:flex;align-items:center;gap:8px;">
              <strong>${esc(m.name)}</strong>
              <span class="tier-chip" style="--tier-color:${esc(tier.color)}"><span class="tier-dot"></span>${esc(tier.label)}</span>
            </div>
          </td>
          <td>
            ${ctPos ? `<span class="pos-spot">${esc(ctPos.spot || "-")}</span> <span style="color:var(--text-secondary);margin-left:4px;">${esc(ctPos.role || "")}</span>` : "-"}
          </td>
          <td>
            ${tPos ? `<span class="pos-spot">${esc(tPos.spot || "-")}</span> <span style="color:var(--text-secondary);margin-left:4px;">${esc(tPos.role || "")}</span>` : "-"}
          </td>
        </tr>
      `;
    }).join("");

    return `
      <div class="bento-top-grid">
        <section class="player-hero-bento" style="--p-color:${esc(player.color)}">
          <div class="player-hero-top">
            <div>
              <h2 class="player-hero-name">
                <span class="p-dot" style="--p-color:${esc(player.color)};width:12px;height:12px;"></span>
                <span>${esc(player.displayName)}</span>
                <span class="badge">${esc(player.role || "")}</span>
              </h2>
              <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;font-size:12.5px;color:var(--text-secondary);">
                ${player.tArchetype ? `<span><strong>T:</strong> ${esc(player.tArchetype)}</span>` : ""}
                ${player.ctArchetype ? `<span><strong>CT:</strong> ${esc(player.ctArchetype)}</span>` : ""}
              </div>
            </div>

            <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
              ${
                fp
                  ? `<span class="elo-badge">FACEIT Lvl ${esc(fp.level)} | ${esc(fp.elo)} ELO (Peak ${esc(fp.peakElo)})</span>`
                  : ""
              }
              ${
                fp?.profileUrl
                  ? `<a class="ext-link-btn" href="${esc(fp.profileUrl)}" target="_blank" rel="noopener noreferrer">FACEIT ${ICONS.external}</a>`
                  : ""
              }
            </div>
          </div>

          ${
            fp
              ? `
                <div class="kpi-strip-4">
                  <div class="kpi-tile">
                    <span class="kpi-label">K/D Ratio</span>
                    <span class="kpi-val">${esc(fp.kd)}</span>
                    <span class="kpi-sub">WR: ${esc(fp.winRateS10)}</span>
                  </div>
                  <div class="kpi-tile">
                    <span class="kpi-label">ADR</span>
                    <span class="kpi-val">${esc(fp.adr)}</span>
                    <span class="kpi-sub">HS: ${esc(fp.hs)}</span>
                  </div>
                  <div class="kpi-tile">
                    <span class="kpi-label">Opening %</span>
                    <span class="kpi-val">${esc(fp.openingPct)}</span>
                    <span class="kpi-sub">Clutches: ${esc(fp.clutches)}</span>
                  </div>
                  <div class="kpi-tile">
                    <span class="kpi-label">Traded % / Util</span>
                    <span class="kpi-val is-warn">${esc(fp.tradedPct)}</span>
                    <span class="kpi-sub">Util Dmg: ${esc(fp.utilDmg)}</span>
                  </div>
                </div>
              `
              : ""
          }
        </section>

        <section class="ring-bento-card">
          <div class="section-kicker">Nade Mastery (All ${ALL_MAPS.length} Maps)</div>
          <div class="ring-svg-box">
            <svg width="114" height="114" viewBox="0 0 114 114" aria-hidden="true">
              <circle cx="57" cy="57" r="${r}" fill="none" stroke="rgba(148,163,184,0.16)" stroke-width="8" />
              <circle
                cx="57"
                cy="57"
                r="${r}"
                fill="none"
                stroke="#22c55e"
                stroke-width="8"
                stroke-linecap="round"
                stroke-dasharray="${circ.toFixed(1)}"
                stroke-dashoffset="${offset.toFixed(1)}"
                transform="rotate(-90 57 57)"
              />
            </svg>
            <div class="ring-center-text">
              <span class="ring-pct">${mastery.pct}%</span>
              <span class="ring-count">${mastery.mastered}/${mastery.total}</span>
            </div>
          </div>
          <button type="button" class="btn-action" data-jump-player-nades="${esc(playerId)}">
            Practice My Nades
          </button>
        </section>
      </div>

      ${
        fp
          ? `
            <div class="coaching-bento-grid">
              <div class="coaching-card is-strength">
                <span class="coaching-card-label">Key Strength</span>
                <div class="coaching-card-body">${esc(fp.strength)}</div>
              </div>
              <div class="coaching-card is-leak">
                <span class="coaching-card-label">#1 Leak</span>
                <div class="coaching-card-body">${esc(fp.leak)}</div>
              </div>
              <div class="coaching-card is-fix">
                <span class="coaching-card-label">Coaching Fix</span>
                <div class="coaching-card-body">${esc(fp.fix)}</div>
              </div>
              <div class="coaching-card is-drill">
                <span class="coaching-card-label">20-Min Daily Drill</span>
                <div class="coaching-card-body">${esc(fp.dailyDrill)}</div>
              </div>
            </div>
          `
          : ""
      }

      <section class="table-card">
        <div class="table-card-head">
          <h3 class="table-card-title">${esc(player.displayName)} | ${ALL_MAPS.length}-Map CT &amp; T Position Cheat Table</h3>
          <span class="badge badge-ct">Click any map to switch</span>
        </div>
        <div class="data-table-wrap">
          <table class="data-table">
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
      </section>
    `;
  }

  function renderRosterBentoGrid() {
    const cards = PLAYERS.map((rawP) => {
      const p = getPlayer(rawP.id);
      const fp = FACEIT_AUDIT.players ? FACEIT_AUDIT.players[p.id] : null;
      const mastery = getPersonalNadeMastery(p.id);
      return `
        <button
          type="button"
          class="roster-bento-card"
          data-quick-player="${esc(p.id)}"
          style="--p-color:${esc(p.color)}"
        >
          <div class="roster-bento-head">
            <span class="roster-bento-name">${esc(p.displayName)}</span>
            <span class="badge">${esc(p.shortRole)}</span>
          </div>
          <div style="font-size:12px;color:var(--text-secondary);line-height:1.35;">
            ${esc(p.tArchetype || p.role || "")}
          </div>
          ${
            fp
              ? `
                <div class="roster-bento-stats">
                  <div class="mini-stat-box">ELO<strong>${esc(fp.elo)}</strong></div>
                  <div class="mini-stat-box">ADR<strong>${esc(fp.adr.split(" ")[0])}</strong></div>
                  <div class="mini-stat-box">K/D<strong>${esc(fp.kd.split(" ")[0])}</strong></div>
                  <div class="mini-stat-box">Nades<strong>${mastery.mastered}/${mastery.total}</strong></div>
                </div>
              `
              : ""
          }
        </button>
      `;
    }).join("");

    return `
      <section style="display:flex;flex-direction:column;gap:10px;">
        <div class="table-card-head">
          <h2 class="table-card-title">Bucees Bandits 5-Player Roster (Click any card for Personal Hub)</h2>
          <span class="badge badge-green">ESEA S60 Active 5</span>
        </div>
        <div class="roster-bento-grid">${cards}</div>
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
            font-size="3.0"
            font-family="JetBrains Mono, Consolas, monospace"
            font-weight="600"
            letter-spacing="0.06em"
            style="paint-order: stroke fill; stroke: #040814; stroke-width: 1.4px; pointer-events: none;"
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
            <g class="radar-pin-group ${focusCls}" data-pin-player="${esc(player.id)}">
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
                fill="#020617"
                font-size="2.1"
                font-family="JetBrains Mono, Consolas, monospace"
                font-weight="700"
                style="pointer-events: none;"
              >${esc(shortCode)}</text>
              <text
                x="${px}"
                y="${labelY}"
                text-anchor="middle"
                dominant-baseline="middle"
                fill="#f8fafc"
                font-size="2.7"
                font-family="Inter, sans-serif"
                font-weight="700"
                style="paint-order: stroke fill; stroke: #040814; stroke-width: 1.6px; pointer-events: none;"
              >${esc(pin.label || player.displayName)}</text>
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
            player.displayName,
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
                <span>${esc(player.displayName)}</span>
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
          <h3 class="pos-card-title">${side === "ct" ? "CT Default" : "T Default"}: ${esc(defaultName || "Standard")}</h3>
          <span class="badge ${side === "ct" ? "badge-ct" : "badge-t"}">${side.toUpperCase()}</span>
        </div>
        ${itemsHtml || `<div class="empty-state">No matching ${side.toUpperCase()} positions.</div>`}
      </article>
    `;
  }

  function renderMyHubView(map) {
    if (!map) return renderMissingDataNotice();
    const pos = map.positions;
    const topSection =
      state.focusPlayer !== "all"
        ? renderPersonalBentoHub(state.focusPlayer)
        : renderRosterBentoGrid();

    if (!pos) {
      return `${topSection}<div class="empty-state">No position data available for ${esc(map.name)}.</div>`;
    }

    return `
      ${topSection}
      <div class="pos-layout">
        <section class="radar-panel">
          <div class="radar-header">
            <h3 class="radar-title">${esc(map.name)} Tactical Radar</h3>
            <div class="seg-group" role="group" aria-label="Radar Side Toggle">
              <button type="button" class="seg-btn ${state.radarSide === "ct" ? "is-active" : ""}" data-side="ct">CT</button>
              <button type="button" class="seg-btn ${state.radarSide === "t" ? "is-active" : ""}" data-side="t">T</button>
              <button type="button" class="seg-btn ${state.radarSide === "both" ? "is-active" : ""}" data-side="both">Both</button>
            </div>
          </div>
          <div class="radar-svg-wrap" id="radar-svg-wrap">
            ${renderRadarSvg(map)}
          </div>
          <div class="radar-legend">
            <span>Click pin to focus player</span>
            <span>${state.radarSide === "both" ? "Ring: Cyan=CT | Amber=T" : "Schematic 0-100 grid"}</span>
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
  // Tab 4: Sleek Nade Library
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
        if (getNadeTypeClass(nade.type) !== getNadeTypeClass(state.nadeTypeFilter)) return false;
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
                    <span>Done</span>
                  </label>
                </div>

                <div class="nade-meta-line">
                  <span class="player-tag">
                    <span class="player-swatch"></span>
                    <span>${esc(player.displayName)}</span>
                  </span>
                  ${nade.throwType ? `<span class="throw-keycap">${esc(nade.throwType)}</span>` : ""}
                  ${nade.from ? `<span>From: <strong>${esc(nade.from)}</strong></span>` : ""}
                  ${nade.usedIn ? `<span class="badge badge-t">${esc(nade.usedIn)}</span>` : ""}
                </div>

                ${nade.tip ? `<div class="nade-tip">${esc(nade.tip)}</div>` : ""}
              </article>
            `;
          })
          .join("")
      : `<div class="empty-state" style="grid-column:1/-1;">No nades match current filters on ${esc(map.name)}.</div>`;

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
            ${PLAYERS.map((rawP) => {
              const p = getPlayer(rawP.id);
              return `<option value="${esc(p.id)}" ${state.nadePlayerFilter === p.id ? "selected" : ""}>${esc(p.displayName)}</option>`;
            }).join("")}
          </select>

          <select id="nade-mastery-select" class="filter-select" aria-label="Filter nades by mastery">
            <option value="ALL" ${state.nadeMasteryFilter === "ALL" ? "selected" : ""}>All Status</option>
            <option value="TODO" ${state.nadeMasteryFilter === "TODO" ? "selected" : ""}>Todo Only</option>
            <option value="MASTERED" ${state.nadeMasteryFilter === "MASTERED" ? "selected" : ""}>Mastered Only</option>
          </select>
        </div>

        <div class="mastery-meter">
          <span>${esc(map.name)}: <strong class="mono">${masteredCount}/${totalCount}</strong> (${pct}%)</span>
          <div class="progress-track" aria-hidden="true">
            <div class="progress-fill" style="width:${pct}%"></div>
          </div>
          ${map.csnadesUrl ? `<a class="ext-link-btn" href="${esc(map.csnadesUrl)}" target="_blank" rel="noopener noreferrer">csnades.gg ${ICONS.external}</a>` : ""}
          ${map.cs2appUrl ? `<a class="ext-link-btn" href="${esc(map.cs2appUrl)}" target="_blank" rel="noopener noreferrer">cs2.app ${ICONS.external}</a>` : ""}
        </div>
      </div>

      <div class="nade-grid">${cardsHtml}</div>
    `;
  }

  // ==========================================================================
  // Tab 5: Unified Team HQ (FACEIT Audit & Veto | Configs | Servers | Schedule)
  // ==========================================================================

  function renderTeamHqView(map) {
    const audit = FACEIT_AUDIT;
    const leak = audit.biggestLeak || null;
    const vetoPlan = Array.isArray(audit.vetoPlan) ? audit.vetoPlan : [];
    const auditPlayers = audit.players || {};
    const proServers = Array.isArray(audit.proServers) ? audit.proServers : [];
    const workshopMaps = Array.isArray(META.workshopMaps) ? META.workshopMaps : [];
    const tools = Array.isArray(META.tools) ? META.tools : [];
    const schedule = Array.isArray(META.weeklySchedule) ? META.weeklySchedule : [];
    const matchZyCmds = Array.isArray(META.matchZyCommands) ? META.matchZyCommands : [];
    const activeCfg = CONFIG_FILES.find((c) => c.id === state.selectedCfgId) || CONFIG_FILES[0];

    const subSections = [
      { id: "audit", label: "FACEIT Audit & Veto", icon: ICONS.shield },
      { id: "configs", label: "Configs & Binds", icon: ICONS.terminal },
      { id: "servers", label: "Workshop & Pro Servers", icon: ICONS.server },
      { id: "schedule", label: "Weekly Schedule", icon: ICONS.calendar }
    ];

    let sectionHtml = "";

    if (state.hqSection === "audit") {
      const playerRows = PLAYERS.map((rawP) => {
        const p = getPlayer(rawP.id);
        const fp = auditPlayers[p.id];
        if (!fp) return "";
        const isFocused = state.focusPlayer === p.id;
        return `
          <tr class="${isFocused ? "is-active-row" : ""}" data-hq-player="${esc(p.id)}" title="Click to open ${esc(p.displayName)} Personal Hub">
            <td>
              <div class="player-tag" style="--p-color:${esc(p.color)}">
                <span class="player-swatch"></span>
                <span><strong>${esc(fp.handle)}</strong></span>
                <span class="badge">${esc(p.shortRole)}</span>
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
                <h4 class="veto-tier">${esc(v.tier)}</h4>
                <span class="veto-badge">${esc(v.badge)}</span>
              </div>
              <div class="veto-maps-row">
                ${toArray(v.maps).map((m) => `<span class="veto-map-chip">${esc(m)}</span>`).join("")}
              </div>
              <div class="veto-text"><strong>Data:</strong> ${esc(v.evidence)}</div>
              <div class="veto-text"><strong>Action:</strong> ${esc(v.action)}</div>
            </article>
          `
        )
        .join("");

      sectionHtml = `
        ${
          leak
            ? `
              <section class="leak-alert-banner">
                <div class="leak-tag" style="display:inline-flex;align-items:center;gap:6px;">${ICONS.alert} #1 TEAM LEAK | BUDDY RULE PRIORITY</div>
                <h3 class="leak-title">${esc(leak.title)}</h3>
                <div style="font-size:13.5px;color:var(--text-secondary);">${esc(leak.summary)}</div>
                <div class="leak-fix-box"><strong>Immediate Fix:</strong> ${esc(leak.fix)}</div>
              </section>
            `
            : ""
        }

        <section class="table-card">
          <div class="table-card-head">
            <h3 class="table-card-title">5-Player Live FACEIT Audit (Click any row for Personal Hub)</h3>
            <span class="badge badge-ct">Season 10 Audit | ${esc(audit.auditDate || "2026-12-30")}</span>
          </div>
          <div class="data-table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Player</th>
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

        <section class="table-card">
          <div class="table-card-head">
            <h3 class="table-card-title">Season 60 Map Veto Planner</h3>
            <span class="badge badge-green">4-Tier Pool Plan</span>
          </div>
          <div class="veto-bento-grid">
            ${vetoCards || `<div class="empty-state">No veto plan loaded.</div>`}
          </div>
        </section>
      `;
    } else if (state.hqSection === "configs") {
      const cmdsFiltered = matchZyCmds.filter((c) => matchesSearch([c.cmd, c.purpose]));
      sectionHtml = `
        <section class="table-card">
          <div class="table-card-head">
            <h3 class="table-card-title">Server &amp; Player Configs (1-Click Copy)</h3>
            <button type="button" class="btn-action" id="copy-active-cfg">${ICONS.copy}<span>Copy ${esc(activeCfg.filename)}</span></button>
          </div>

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

        <section class="table-card">
          <div class="table-card-head">
            <h3 class="table-card-title">MatchZy Server Commands</h3>
            <span class="badge badge-ct">Chat / Console</span>
          </div>
          <div class="cmd-grid">
            ${
              cmdsFiltered.length
                ? cmdsFiltered
                    .map(
                      (c) => `
                        <div class="cmd-row">
                          <span class="cmd-code">${esc(c.cmd)}</span>
                          <span class="cmd-desc">${esc(c.purpose || "")}</span>
                          <button type="button" class="btn-action" style="height:28px;padding:0 9px;font-size:11.5px;" data-copy-text="${esc(c.cmd)}">Copy</button>
                        </div>
                      `
                    )
                    .join("")
                : `<div class="empty-state">No MatchZy commands loaded.</div>`
            }
          </div>
        </section>
      `;
    } else if (state.hqSection === "servers") {
      const serversFiltered = proServers.filter((s) => matchesSearch([s.name, s.cost, s.bestFor]));
      const workshopFiltered = workshopMaps.filter((w) => matchesSearch([w.name, w.replaces, w.category, w.howToUse]));
      const toolsFiltered = tools.filter((t) => matchesSearch([t.name, t.cost, t.bestUse, t.howWeUseIt]));

      sectionHtml = `
        <section class="table-card">
          <div class="table-card-head">
            <h3 class="table-card-title">Free Pro Community Servers (DM, Retakes &amp; Executes)</h3>
            <span class="badge badge-green">Free Tier</span>
          </div>
          <div class="bento-2col">
            ${
              serversFiltered.length
                ? serversFiltered
                    .map(
                      (s) => `
                        <div class="sub-bento-card">
                          <div class="sub-bento-head">
                            <span class="sub-bento-title"><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.name)} ${ICONS.external}</a></span>
                            <span class="badge badge-green">${esc(s.cost)}</span>
                          </div>
                          <div class="sub-bento-body">${esc(s.bestFor)}</div>
                        </div>
                      `
                    )
                    .join("")
                : `<div class="empty-state">No servers loaded.</div>`
            }
          </div>
        </section>

        <section class="table-card">
          <div class="table-card-head">
            <h3 class="table-card-title">Free Steam Workshop Maps (Refrag Replacements)</h3>
            ${map?.workshopPrefire ? `<span class="badge badge-ct">${esc(map.name)}: ${esc(map.workshopPrefire)}</span>` : ""}
          </div>
          <div class="bento-2col">
            ${
              workshopFiltered.length
                ? workshopFiltered
                    .map(
                      (w) => `
                        <div class="sub-bento-card">
                          <div class="sub-bento-head">
                            <span class="sub-bento-title">${esc(w.name)}</span>
                            <div style="display:flex;gap:5px;flex-wrap:wrap;">
                              ${w.dailyMins ? `<span class="badge badge-t">${esc(w.dailyMins)}m/day</span>` : ""}
                              ${w.replaces ? `<span class="badge badge-green">${esc(w.replaces)}</span>` : ""}
                            </div>
                          </div>
                          <div class="sub-bento-body">${esc(w.howToUse || "")}</div>
                        </div>
                      `
                    )
                    .join("")
                : `<div class="empty-state">No workshop maps loaded.</div>`
            }
          </div>
        </section>

        <section class="table-card">
          <div class="table-card-head">
            <h3 class="table-card-title">Workflow Tools Stack</h3>
            <span class="badge">Zero / Minimal Spend</span>
          </div>
          <div class="bento-3col">
            ${
              toolsFiltered.length
                ? toolsFiltered
                    .map(
                      (t) => `
                        <div class="sub-bento-card">
                          <div class="sub-bento-head">
                            <span class="sub-bento-title">${t.url ? `<a href="${esc(t.url)}" target="_blank" rel="noopener noreferrer">${esc(t.name)} ${ICONS.external}</a>` : esc(t.name)}</span>
                            ${t.cost ? `<span class="badge badge-green">${esc(t.cost)}</span>` : ""}
                          </div>
                          ${t.bestUse ? `<div class="sub-bento-body"><strong>Use:</strong> ${esc(t.bestUse)}</div>` : ""}
                          ${t.howWeUseIt ? `<div class="sub-bento-body">${esc(t.howWeUseIt)}</div>` : ""}
                        </div>
                      `
                    )
                    .join("")
                : `<div class="empty-state">No tools loaded.</div>`
            }
          </div>
        </section>
      `;
    } else {
      // Weekly Schedule + Comms Rule + IGL 4-Check
      const scheduleFiltered = schedule.filter((s) => matchesSearch([s.day, s.focus, s.duration, s.checklist]));
      const iglChecks = toArray(META.igl4Check);
      sectionHtml = `
        <section class="table-card">
          <div class="table-card-head">
            <h3 class="table-card-title">Weekly 2-Match ESEA Practice Schedule</h3>
            <span class="badge badge-ct">Season 60 Cadence</span>
          </div>
          <div class="bento-2col">
            ${
              scheduleFiltered.length
                ? scheduleFiltered
                    .map((s) => {
                      const checklist = toArray(s.checklist);
                      return `
                        <div class="sub-bento-card">
                          <div class="sub-bento-head">
                            <span class="sub-bento-title">${esc(s.day)}</span>
                            ${s.duration ? `<span class="badge badge-ct">${esc(s.duration)}</span>` : ""}
                          </div>
                          <div style="font-size:12.5px;color:var(--text-primary);font-weight:600;">${esc(s.focus || "")}</div>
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

        <div class="bento-2col">
          <section class="table-card">
            <h3 class="table-card-title">Team Comms &amp; Map Pool Protocol</h3>
            ${META.commsRule ? `<div class="sub-bento-card"><div class="section-kicker">Comms Rule</div><div class="sub-bento-body" style="color:var(--text-primary);">${esc(META.commsRule)}</div></div>` : ""}
            ${META.recommendedPermaban ? `<div class="sub-bento-card"><div class="section-kicker">Permaban Policy</div><div class="sub-bento-body">${esc(META.recommendedPermaban)}</div></div>` : ""}
          </section>

          <section class="table-card">
            <h3 class="table-card-title">IGL 4-Check Mid-Round Checklist</h3>
            <div style="display:flex;flex-direction:column;gap:8px;">
              ${iglChecks
                .map(
                  (item, idx) => `
                    <div class="igl-check-item">
                      <span class="igl-check-num">0${idx + 1}</span>
                      <span>${esc(item)}</span>
                    </div>
                  `
                )
                .join("")}
            </div>
          </section>
        </div>
      `;
    }

    return `
      <div class="hq-subnav">
        <div class="hq-jump-pills" role="tablist" aria-label="Team HQ Sections">
          ${subSections
            .map(
              (sec) => `
                <button
                  type="button"
                  role="tab"
                  aria-selected="${state.hqSection === sec.id ? "true" : "false"}"
                  class="hq-jump-btn ${state.hqSection === sec.id ? "is-active" : ""}"
                  data-hq-section="${sec.id}"
                >${sec.icon}<span>${esc(sec.label)}</span></button>
              `
            )
            .join("")}
        </div>
        ${
          audit.teamPageUrl
            ? `<a class="ext-link-btn" href="${esc(audit.teamPageUrl)}" target="_blank" rel="noopener noreferrer">FACEIT Team Page ${ICONS.external}</a>`
            : ""
        }
      </div>

      ${sectionHtml}
    `;
  }

  function renderMissingDataNotice() {
    return `
      <div class="empty-state">
        <strong>Stratbook map data is still loading or missing.</strong><br>
        Ensure <code>data/roster.js</code>, <code>data/maps-core.js</code>, <code>data/maps-expanded.js</code>, and <code>data/faceit-stats.js</code> exist next to <code>index.html</code>.
      </div>
    `;
  }

  // Main View Router
  function renderView() {
    const map = getSelectedMap();
    let html = "";

    switch (state.activeTab) {
      case "playbook":
        html = renderPlaybookView(map);
        break;
      case "board":
        html = renderBoardView(map);
        break;
      case "myhub":
        html = renderMyHubView(map);
        break;
      case "nades":
        html = renderNadeMatrix(map);
        break;
      case "hq":
        html = renderTeamHqView(map);
        break;
      default:
        html = renderPlaybookView(map);
    }

    els.viewRoot.innerHTML = html;

    if (state.activeTab === "board") {
      attachBoardCanvasListeners();
    }
  }

  function renderAll() {
    applyFreezeClass();
    renderChrome();
    renderView();
  }

  // ==========================================================================
  // Event Delegation & Keyboard Shortcuts
  // ==========================================================================

  function bindEvents() {
    // Passcode Form Submit
    els.passcodeForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const entered = String(els.passcodeInput?.value || "").trim().toLowerCase();
      if (entered === PORTAL_PASSCODE) {
        if (els.passcodeError) els.passcodeError.classList.add("hidden");
        unlockPortal();
      } else {
        if (els.passcodeError) els.passcodeError.classList.remove("hidden");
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

    // Mobile Rail Toggle & Backdrop
    els.mobileRailToggle?.addEventListener("click", () => {
      setMobileRail(!state.mobileRailOpen);
    });

    els.mobileBackdrop?.addEventListener("click", () => {
      setMobileRail(false);
    });

    // Map Rail Selection
    els.mapPills?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-map-id]");
      if (btn) setMap(btn.dataset.mapId);
    });

    // Perspective Switcher Selection
    els.playerPills?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-player-id]");
      if (btn) setFocusPlayer(btn.dataset.playerId);
    });

    // 5-Tab Segmented Nav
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
      renderChrome();
      renderView();
    });

    els.searchClear?.addEventListener("click", () => {
      state.searchQuery = "";
      if (els.quickSearch) els.quickSearch.value = "";
      renderChrome();
      renderView();
    });

    // View Root Interactive Controls
    els.viewRoot?.addEventListener("click", (e) => {
      // Playbook Side Switch
      const sideBtn = e.target.closest("[data-playbook-side]");
      if (sideBtn) {
        setPlaybookSide(sideBtn.dataset.playbookSide);
        return;
      }

      // Playbook Strat Focus Pill
      const stratBtn = e.target.closest("[data-strat-idx]");
      if (stratBtn) {
        const raw = stratBtn.dataset.stratIdx;
        state.selectedStratIdx = raw === "all" ? "all" : Number(raw);
        if (state.searchQuery && raw !== "all") {
          state.searchQuery = "";
          if (els.quickSearch) els.quickSearch.value = "";
          renderChrome();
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

      const targetBtn = e.target.closest("button");
      const btnId = targetBtn ? targetBtn.id : "";

      if (btnId === "board-load-t" || btnId === "board-load-ct") {
        const map = getSelectedMap();
        const board = getOrInitBoard(map);
        if (board) {
          const side = btnId === "board-load-ct" ? "ct" : "t";
          pushBoardHistory(board);
          board.sideLabel = side === "ct" ? "CT Default" : "T Default";
          board.tokens = buildTokensFromPins(map, side);
          renderView();
        }
        return;
      }

      if (btnId === "board-undo") {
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

      if (btnId === "board-clear") {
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

      if (btnId === "board-export") {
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

      // Quick-pick player in Roster Bento Grid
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

      // Team HQ sub-section jump pills
      const hqSecBtn = e.target.closest("[data-hq-section]");
      if (hqSecBtn) {
        state.hqSection = hqSecBtn.dataset.hqSection;
        renderView();
        return;
      }

      // Team HQ FACEIT table row click opens Personal Hub (My Hub)
      const hqPlayerRow = e.target.closest("[data-hq-player]");
      if (hqPlayerRow) {
        const pid = hqPlayerRow.dataset.hqPlayer;
        state.focusPlayer = pid;
        writeStore(STORAGE_KEYS.player, pid);
        setTab("myhub");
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
      if (btnId === "copy-active-cfg") {
        const activeCfg = CONFIG_FILES.find((c) => c.id === state.selectedCfgId) || CONFIG_FILES[0];
        if (activeCfg) copyText(activeCfg.content, targetBtn);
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
        if (state.mobileRailOpen) setMobileRail(false);
        if (state.searchQuery) {
          state.searchQuery = "";
          if (els.quickSearch) els.quickSearch.value = "";
          renderChrome();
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
        setPlaybookSide("t");
      } else if (keyLower === "c") {
        e.preventDefault();
        setPlaybookSide("ct");
      } else if (keyLower === "b") {
        e.preventDefault();
        setTab("board");
      } else if (keyLower === "p") {
        e.preventDefault();
        setTab("myhub");
      } else if (keyLower === "n") {
        e.preventDefault();
        setTab("nades");
      } else if (keyLower === "v" || keyLower === "h") {
        e.preventDefault();
        setTab("hq");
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
