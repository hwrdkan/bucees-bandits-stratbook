(function () {
  "use strict";

  const RAW_DATA = window.STRATBOOK_DATA || {};
  const META = RAW_DATA.meta || {};
  const PLAYERS = Array.isArray(RAW_DATA.players) ? RAW_DATA.players : [];
  const FACEIT_AUDIT = RAW_DATA.faceitAudit || {};
  const MATCH_TOOLS = RAW_DATA.matchTools || {};
  const STRAT_ROUTES = RAW_DATA.stratRoutes || {};
  const RAW_MAPS = [
    ...(RAW_DATA.mapsCore || []),
    ...(RAW_DATA.mapsExpanded || [])
  ];

  // Priority order matching Bucees Bandits ESEA S60 veto plan
  const MAP_PRIORITY_ORDER = [
    "cache",
    "ancient",
    "dust2",
    "nuke",
    "mirage",
    "inferno",
    "anubis"
  ];

  const ALL_MAPS = MAP_PRIORITY_ORDER
    .map((id) => RAW_MAPS.find((m) => m && m.id === id))
    .filter(Boolean)
    .concat(RAW_MAPS.filter((m) => m && !MAP_PRIORITY_ORDER.includes(m.id)));

  const MAP_TIERS = {
    cache: { short: "CORE", badge: "CORE 3", color: "#22c55e" },
    ancient: { short: "CORE", badge: "CORE 3", color: "#22c55e" },
    dust2: { short: "CORE", badge: "CORE 3", color: "#22c55e" },
    nuke: { short: "SLEEPER", badge: "SLEEPER", color: "#38bdf8" },
    mirage: { short: "REBUILD", badge: "REBUILD", color: "#f59e0b" },
    inferno: { short: "REBUILD", badge: "REBUILD", color: "#f59e0b" },
    anubis: { short: "BAN", badge: "PERMABAN", color: "#ef4444" }
  };

  const STORAGE_KEYS = {
    unlocked: "bb_portal_unlocked",
    workspace: "bb_v3_workspace",
    mapId: "cs2_esea_sb_map_v1",
    side: "cs2_esea_sb_side_v1",
    player: "cs2_esea_sb_player_v1",
    playerPicked: "bb_v3_player_picked",
    focus: "cs2_esea_sb_freeze_v1",
    mastered: "cs2_esea_sb_mastered_v1",
    prepTab: "bb_v3_prep_tab",
    roleTab: "bb_v3_role_tab",
    pracChecks: "bb_prac_checks_v1"
  };

  const PORTAL_PASSCODE = "bucees";
  const VALID_WORKSPACES = new Set(["match", "role", "prep"]);
  const VALID_PREP_TABS = new Set(["veto", "economy", "audit", "configs"]);
  const VALID_ROLE_TABS = new Set(["spots", "nades"]);

  const VETO_SEQUENCES = {
    bo1: [
      { actor: "Bucees Bandits", action: "BAN" },
      { actor: "Opponent", action: "BAN" },
      { actor: "Bucees Bandits", action: "BAN" },
      { actor: "Opponent", action: "BAN" },
      { actor: "Bucees Bandits", action: "BAN" },
      { actor: "Opponent", action: "BAN" }
    ],
    bo3: [
      { actor: "Bucees Bandits", action: "BAN" },
      { actor: "Opponent", action: "BAN" },
      { actor: "Bucees Bandits", action: "PICK" },
      { actor: "Opponent", action: "PICK" },
      { actor: "Bucees Bandits", action: "BAN" },
      { actor: "Opponent", action: "BAN" }
    ]
  };

  const ICONS = {
    external: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
    chevron: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>`,
    copy: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`,
    flame: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`,
    maximize: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>`,
    refresh: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>`,
    alert: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    map: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>`,
    play: `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="6 3 20 12 6 21 6 3"/></svg>`,
    pause: `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>`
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
      id: "bots",
      filename: "bots.cfg",
      usage: "exec bots",
      pathNote: "game/csgo/cfg/bots.cfg (5 CT site bots + 1-key placement & shooting toggle)",
      content: `// ============================================================================
// Bucees Bandits | 1-Command Site Bot Setup (Built-In Practice Competitive)
// Path: ...\\Counter-Strike Global Offensive\\game\\csgo\\cfg\\bots.cfg
// Usage in console: exec bots
// ============================================================================

sv_cheats 1
mp_autoteambalance 0
mp_limitteams 30
bot_quota_mode normal
bot_join_team ct
bot_kick

// Spawn 5 CT bots frozen and passive while you place them
bot_stop 1
bot_dont_shoot 1
bot_crouch 0
bot_difficulty 3
bot_add_ct
bot_add_ct
bot_add_ct
bot_add_ct
bot_add_ct

// 1-Key Host Controls
bind "n" "noclip"
bind "p" "bot_place"
bind "[" "toggle bot_dont_shoot 0 1"
bind "]" "toggle bot_crouch 0 1"
bind "o" "mp_restartgame 1"

say "[BUCEES BANDITS] 5 CT BOTS READY! N=Fly | P=Place Bot | [=Toggle Shooting | ]=Crouch | O=Reset"`
    },
    {
      id: "bots_live",
      filename: "bots_live.cfg",
      usage: "exec bots_live",
      pathNote: "game/csgo/cfg/bots_live.cfg (10 live CT bots + \\ Backslash Camp-Freeze bind)",
      content: `// ============================================================================
// Bucees Bandits | 10 Max Live CT Bots (Auto-Defend A, Mid & B Every Round)
// Path: ...\\Counter-Strike Global Offensive\\game\\csgo\\cfg\\bots_live.cfg
// Usage in console: exec bots_live
// ============================================================================

sv_cheats 1
mp_autoteambalance 0
mp_limitteams 30
bot_quota_mode normal
bot_join_team ct
bot_kick

// 10 Active Expert CT Bots
bot_stop 0
bot_dont_shoot 0
bot_allow_rogues 0
bot_crouch 0
bot_difficulty 3
bot_add_ct
bot_add_ct
bot_add_ct
bot_add_ct
bot_add_ct
bot_add_ct
bot_add_ct
bot_add_ct
bot_add_ct
bot_add_ct

// 1:55 round | 10s freeze time | $60,000
mp_roundtime 1.92
mp_roundtime_defuse 1.92
mp_freezetime 10
mp_buytime 9999
mp_buy_anywhere 1
mp_maxmoney 60000
mp_startmoney 60000
mp_ignore_round_win_conditions 0
mp_respawn_on_death_ct 0
mp_respawn_on_death_t 0
sv_infinite_ammo 0
sv_grenade_trajectory_prac_pipreview 1

bind "o" "mp_restartgame 1"
bind "\\" "toggle bot_stop 1 0"

mp_restartgame 1
say "[BUCEES BANDITS] 10 LIVE CT BOTS! Wait 10s for them to reach A/B, then press \\ to freeze them camping on site (they still shoot!). O=Reset."`
    },
    {
      id: "bots_live_t",
      filename: "bots_live_t.cfg",
      usage: "exec bots_live_t",
      pathNote: "game/csgo/cfg/bots_live_t.cfg (10 live T bots attacking your CT setup)",
      content: `// ============================================================================
// Bucees Bandits | 10 Max Live T Bots (Attack Your CT Setup Every Round)
// Path: ...\\Counter-Strike Global Offensive\\game\\csgo\\cfg\\bots_live_t.cfg
// Usage in console: exec bots_live_t
// ============================================================================

sv_cheats 1
mp_autoteambalance 0
mp_limitteams 30
bot_quota_mode normal
bot_join_team t
bot_kick

// 10 Active Expert T Bots
bot_stop 0
bot_dont_shoot 0
bot_crouch 0
bot_difficulty 3
bot_add_t
bot_add_t
bot_add_t
bot_add_t
bot_add_t
bot_add_t
bot_add_t
bot_add_t
bot_add_t
bot_add_t

// 1:55 round | 10s freeze time | $60,000
mp_roundtime 1.92
mp_roundtime_defuse 1.92
mp_freezetime 10
mp_buytime 9999
mp_buy_anywhere 1
mp_maxmoney 60000
mp_startmoney 60000
mp_ignore_round_win_conditions 0
mp_respawn_on_death_ct 0
mp_respawn_on_death_t 0
sv_infinite_ammo 0
sv_grenade_trajectory_prac_pipreview 1

bind "o" "mp_restartgame 1"

mp_restartgame 1
say "[BUCEES BANDITS] 10 LIVE T BOTS ACTIVE! Hold your CT positions! Press O to reset."`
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

  // Safe localStorage helpers (file:// safe)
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
      // Ignore storage errors
    }
  }

  function readJsonStore(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : fallback;
    } catch (_err) {
      return fallback;
    }
  }

  function writeJsonStore(key, obj) {
    try {
      window.localStorage.setItem(key, JSON.stringify(obj));
    } catch (_err) {
      // Ignore storage errors
    }
  }

  function removeStore(key) {
    try {
      window.localStorage.removeItem(key);
    } catch (_err) {
      // Ignore storage errors
    }
  }

  function loadMastered() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEYS.mastered);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (_err) {
      return {};
    }
  }

  function saveMastered(obj) {
    try {
      window.localStorage.setItem(STORAGE_KEYS.mastered, JSON.stringify(obj));
    } catch (_err) {
      // Ignore storage errors
    }
  }

  // Initial State
  const savedWorkspace = readStore(STORAGE_KEYS.workspace, "match");
  const savedMapId = readStore(STORAGE_KEYS.mapId, "");
  const savedSide = readStore(STORAGE_KEYS.side, "t");
  const savedPlayer = readStore(STORAGE_KEYS.player, "all");
  const savedPrepTab = readStore(STORAGE_KEYS.prepTab, "veto");
  const savedRoleTab = readStore(STORAGE_KEYS.roleTab, "spots");

  const state = {
    isUnlocked: readStore(STORAGE_KEYS.unlocked, "0") === "1",
    hasPickedSeat: readStore(STORAGE_KEYS.playerPicked, "0") === "1",
    workspace: VALID_WORKSPACES.has(savedWorkspace) ? savedWorkspace : "match",
    mapId: ALL_MAPS.some((m) => m.id === savedMapId) ? savedMapId : (ALL_MAPS[0]?.id || "cache"),
    side: savedSide === "ct" ? "ct" : "t",
    stratIdx: 0,
    playerId: savedPlayer === "all" || PLAYERS.some((p) => p.id === savedPlayer) ? savedPlayer : "all",
    rolePreviewPlayerId: PLAYERS.some((p) => p.id === savedPlayer) ? savedPlayer : "dl337",
    roleTab: VALID_ROLE_TABS.has(savedRoleTab) ? savedRoleTab : "spots",
    focusMode: readStore(STORAGE_KEYS.focus, "0") === "1",
    showAllTeammates: false,
    showAudibles: false,
    showTimeline: false,
    showMobileRadar: false,
    radarPhase: 0,
    radarPlaying: false,
    masteredNades: loadMastered(),
    nadeSideFilter: "ALL",
    nadeTypeFilter: "ALL",
    nadeMasteryFilter: "ALL",
    nadeOnlyMine: false,
    prepTab: VALID_PREP_TABS.has(savedPrepTab) ? savedPrepTab : "veto",
    cfgId: "prac",
    vetoFormat: "bo1",
    vetoActions: [], // [{ mapId, actor, action }]
    drawer: {
      open: false,
      playerId: null,
      utilText: ""
    },
    shortcutsOpen: false
  };

  // DOM References
  const els = {
    passcodeOverlay: document.getElementById("passcode-overlay"),
    passcodeForm: document.getElementById("passcode-form"),
    passcodeInput: document.getElementById("passcode-input"),
    passcodeError: document.getElementById("passcode-error"),
    seatOverlay: document.getElementById("seat-overlay"),
    seatGrid: document.getElementById("seat-grid"),
    workspaceNavBtns: Array.from(document.querySelectorAll(".ws-pill, .mobile-nav-btn")),
    playerSelect: document.getElementById("player-select"),
    playerSelectDot: document.getElementById("player-select-dot"),
    shortcutsBtn: document.getElementById("shortcuts-btn"),
    shortcutsPopover: document.getElementById("shortcuts-popover"),
    shortcutsClose: document.getElementById("shortcuts-close"),
    lockPortalBtn: document.getElementById("lock-portal-btn"),
    workspaceRoot: document.getElementById("workspace-root"),
    drawerBackdrop: document.getElementById("drawer-backdrop"),
    nadeDrawer: document.getElementById("nade-drawer"),
    drawerEyebrow: document.getElementById("nade-drawer-eyebrow"),
    drawerTitle: document.getElementById("nade-drawer-title"),
    drawerBody: document.getElementById("nade-drawer-body"),
    drawerFooter: document.getElementById("nade-drawer-footer"),
    drawerCloseBtn: document.getElementById("drawer-close-btn"),
    toast: document.getElementById("toast")
  };

  let toastTimer = null;
  let radarPlayTimer = null;

  // Helpers
  function esc(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    if (!els.toast) return;
    els.toast.textContent = message;
    els.toast.hidden = false;
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      els.toast.hidden = true;
    }, 2200);
  }

  function getActiveMap() {
    return ALL_MAPS.find((m) => m.id === state.mapId) || ALL_MAPS[0];
  }

  function getPlayerById(id) {
    return PLAYERS.find((p) => p.id === id) || null;
  }

  function getHandle(playerId) {
    const audit = FACEIT_AUDIT.players?.[playerId];
    if (audit && audit.handle) return audit.handle;
    const p = getPlayerById(playerId);
    return p ? p.name : playerId;
  }

  function normalizeNadeType(rawType) {
    const clean = String(rawType || "").trim().toLowerCase();
    if (clean === "molotov" || clean === "molly" || clean === "incendiary") return "Molly";
    if (clean === "smoke") return "Smoke";
    if (clean === "flash" || clean === "flashbang") return "Flash";
    if (clean === "he" || clean === "he grenade") return "HE";
    return rawType || "Utility";
  }

  function getNadeKey(mapId, nade) {
    return `${mapId}::${nade.side}::${nade.name}`;
  }

  function isNadeMastered(mapId, nade) {
    return Boolean(state.masteredNades[getNadeKey(mapId, nade)]);
  }

  function toggleNadeMastered(mapId, nade) {
    const key = getNadeKey(mapId, nade);
    if (state.masteredNades[key]) {
      delete state.masteredNades[key];
    } else {
      state.masteredNades[key] = true;
    }
    saveMastered(state.masteredNades);
  }

  function getPlayerNadeStats(playerId) {
    let total = 0;
    let mastered = 0;
    ALL_MAPS.forEach((map) => {
      (map.keyNades || []).forEach((nade) => {
        if (nade.player === playerId) {
          total += 1;
          if (isNadeMastered(map.id, nade)) mastered += 1;
        }
      });
    });
    return { total, mastered, pct: total ? Math.round((mastered / total) * 100) : 0 };
  }

  function copyToClipboard(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(`Copied ${label}`),
        () => fallbackCopy(text, label)
      );
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(`Copied ${label}`);
    } catch (_err) {
      showToast("Copy blocked by browser");
    }
    document.body.removeChild(ta);
  }

  // Passcode Gate & First-Visit Seat Picker
  function renderSeatPicker() {
    if (!els.seatGrid) return;
    const playerButtons = PLAYERS.map((p) => `
      <button type="button" class="seat-btn" data-action="pick-seat" data-player-id="${esc(p.id)}">
        <span class="seat-dot" style="background:${p.color}"></span>
        <span class="seat-meta">
          <span class="seat-name">${esc(getHandle(p.id))}</span>
          <span class="seat-role">${esc(p.role)}</span>
        </span>
      </button>
    `).join("");

    const iglButton = `
      <button type="button" class="seat-btn is-igl" data-action="pick-seat" data-player-id="all">
        <span class="seat-dot" style="background:#38bdf8"></span>
        <span class="seat-meta">
          <span class="seat-name">IGL / Full Team View</span>
          <span class="seat-role">All 5 roles &amp; caller sheet</span>
        </span>
      </button>
    `;

    els.seatGrid.innerHTML = playerButtons + iglButton;
  }

  function syncGate() {
    if (state.isUnlocked) {
      els.passcodeOverlay.hidden = true;
      const showSeat = !state.hasPickedSeat;
      if (els.seatOverlay) {
        if (showSeat) renderSeatPicker();
        els.seatOverlay.hidden = !showSeat;
      }
      document.body.classList.toggle("is-locked", showSeat);
    } else {
      els.passcodeOverlay.hidden = false;
      if (els.seatOverlay) els.seatOverlay.hidden = true;
      document.body.classList.add("is-locked");
      closeNadeDrawer();
      setShortcutsOpen(false);
      window.setTimeout(() => {
        els.passcodeInput && els.passcodeInput.focus();
      }, 30);
    }
  }

  function pickSeat(playerId) {
    if (playerId !== "all" && !PLAYERS.some((p) => p.id === playerId)) return;
    state.playerId = playerId;
    if (playerId !== "all") {
      state.rolePreviewPlayerId = playerId;
    }
    state.hasPickedSeat = true;
    state.workspace = "match";
    state.showAllTeammates = false;
    state.showAudibles = false;
    writeStore(STORAGE_KEYS.player, playerId);
    writeStore(STORAGE_KEYS.playerPicked, "1");
    writeStore(STORAGE_KEYS.workspace, "match");
    syncGate();
    renderAll();
  }

  function handleUnlockSubmit(evt) {
    evt.preventDefault();
    const entered = String(els.passcodeInput.value || "").trim().toLowerCase();
    if (entered === PORTAL_PASSCODE) {
      state.isUnlocked = true;
      writeStore(STORAGE_KEYS.unlocked, "1");
      els.passcodeInput.value = "";
      els.passcodeError.textContent = "";
      syncGate();
      renderAll();
    } else {
      els.passcodeError.textContent = "Incorrect team passcode. Try again.";
      els.passcodeInput.select();
    }
  }

  function lockPortal() {
    stopRadarPlayback(false);
    state.isUnlocked = false;
    removeStore(STORAGE_KEYS.unlocked);
    syncGate();
  }

  // Header & Chrome Sync
  function syncHeader() {
    els.workspaceNavBtns.forEach((btn) => {
      const active = btn.dataset.workspace === state.workspace;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-current", active ? "page" : "false");
    });

    if (els.playerSelect) {
      els.playerSelect.value = state.playerId;
    }

    if (els.playerSelectDot) {
      const player = getPlayerById(state.playerId);
      els.playerSelectDot.style.background = player ? player.color : "#38bdf8";
    }

    document.body.classList.toggle("is-focus-mode", state.focusMode && state.workspace === "match");
  }

  function setShortcutsOpen(open) {
    state.shortcutsOpen = Boolean(open);
    if (els.shortcutsPopover) els.shortcutsPopover.hidden = !state.shortcutsOpen;
    if (els.shortcutsBtn) els.shortcutsBtn.setAttribute("aria-expanded", String(state.shortcutsOpen));
  }

  // State Mutators
  function setWorkspace(ws) {
    if (!VALID_WORKSPACES.has(ws)) return;
    const changed = state.workspace !== ws;
    if (ws !== "match") {
      stopRadarPlayback(false);
    }
    state.workspace = ws;
    if (ws !== "match" && state.focusMode) {
      state.focusMode = false;
      writeStore(STORAGE_KEYS.focus, "0");
    }
    writeStore(STORAGE_KEYS.workspace, ws);
    renderAll();
    if (changed && window.innerWidth <= 768) {
      window.scrollTo(0, 0);
    }
  }

  function setMap(mapId) {
    if (!ALL_MAPS.some((m) => m.id === mapId)) return;
    resetRadarState();
    state.mapId = mapId;
    state.stratIdx = 0;
    state.showAllTeammates = false;
    state.showAudibles = false;
    state.showTimeline = false;
    writeStore(STORAGE_KEYS.mapId, mapId);
    renderAll();
  }

  function setSide(side) {
    resetRadarState();
    state.side = side === "ct" ? "ct" : "t";
    state.stratIdx = 0;
    state.showAllTeammates = false;
    state.showAudibles = false;
    state.showTimeline = false;
    writeStore(STORAGE_KEYS.side, state.side);
    renderAll();
  }

  function setStratIndex(idx) {
    const map = getActiveMap();
    const list = state.side === "ct" ? (map.ctSetups || []) : (map.tStrats || []);
    if (idx >= 0 && idx < list.length) {
      resetRadarState();
      state.stratIdx = idx;
      state.showAllTeammates = false;
      state.showAudibles = false;
      state.showTimeline = false;
      renderAll();
    }
  }

  function setPlayer(playerId) {
    if (playerId !== "all" && !PLAYERS.some((p) => p.id === playerId)) return;
    state.playerId = playerId;
    if (playerId !== "all") {
      state.rolePreviewPlayerId = playerId;
    }
    state.hasPickedSeat = true;
    state.showAllTeammates = false;
    state.showAudibles = false;
    writeStore(STORAGE_KEYS.player, playerId);
    writeStore(STORAGE_KEYS.playerPicked, "1");
    renderAll();
  }

  function toggleFocusMode() {
    state.focusMode = !state.focusMode;
    writeStore(STORAGE_KEYS.focus, state.focusMode ? "1" : "0");
    renderAll();
  }

  // =========================================================================
  // Slide-Over Nade Drawer
  // =========================================================================
  function openNadeDrawer(playerId, utilText) {
    state.drawer = {
      open: true,
      playerId: playerId || null,
      utilText: utilText || ""
    };
    renderNadeDrawer();
    els.drawerBackdrop.hidden = false;
    els.nadeDrawer.hidden = false;
    document.body.classList.add("drawer-open");
    window.requestAnimationFrame(() => {
      if (state.drawer.open && els.nadeDrawer) {
        els.nadeDrawer.classList.add("is-open");
      }
    });
  }

  function closeNadeDrawer() {
    state.drawer.open = false;
    if (els.nadeDrawer) {
      els.nadeDrawer.classList.remove("is-open");
      els.nadeDrawer.hidden = true;
    }
    if (els.drawerBackdrop) els.drawerBackdrop.hidden = true;
    document.body.classList.remove("drawer-open");
  }

  function renderNadeDrawer() {
    if (!state.drawer.open) return;
    const map = getActiveMap();
    const activeSideUpper = state.side.toUpperCase();
    const allNades = Array.isArray(map.keyNades) ? map.keyNades : [];
    const targetPlayer = state.drawer.playerId;

    let matching = allNades.filter(
      (n) => n.side.toUpperCase() === activeSideUpper && (!targetPlayer || n.player === targetPlayer)
    );
    let fallbackNote = "";

    if (matching.length === 0 && targetPlayer) {
      matching = allNades.filter((n) => n.side.toUpperCase() === activeSideUpper);
      fallbackNote = `No dedicated ${activeSideUpper}-side lineup card saved for ${getHandle(targetPlayer)} on ${map.name}. Showing all ${activeSideUpper}-side team lineups for ${map.name}.`;
    }

    if (matching.length === 0) {
      matching = allNades;
      fallbackNote = `Showing all saved lineups for ${map.name}.`;
    }

    const playerLabel = targetPlayer ? `${getHandle(targetPlayer)} | ` : "";
    els.drawerEyebrow.textContent = `${map.name.toUpperCase()} | ${activeSideUpper}-SIDE UTILITY`;
    els.drawerTitle.textContent = state.drawer.utilText
      ? `${playerLabel}${state.drawer.utilText}`
      : `${playerLabel}${map.name} Lineups`;

    const cardsHtml = matching.map((nade) => {
      const mastered = isNadeMastered(map.id, nade);
      const nadeType = normalizeNadeType(nade.type);
      const owner = getPlayerById(nade.player);
      const nadeKey = getNadeKey(map.id, nade);
      return `
        <article class="drawer-nade-card ${mastered ? "is-mastered" : ""}">
          <div class="drawer-nade-top">
            <h3 class="drawer-nade-name">${esc(nade.name)}</h3>
            <label class="mastery-check">
              <input type="checkbox" data-action="toggle-nade" data-map-id="${esc(map.id)}" data-nade-key="${esc(nadeKey)}" ${mastered ? "checked" : ""}>
              <span>Mastered</span>
            </label>
          </div>
          <div class="drawer-nade-meta">
            <span class="badge ${nade.side === "T" ? "badge-amber" : "badge-cyan"}">${esc(nade.side)}-Side</span>
            <span class="badge">${esc(nadeType)}</span>
            <span class="badge">${esc(nade.throwType || "Standard")}</span>
            ${owner ? `<span class="badge" style="border-color:${owner.color}55;color:${owner.color}">${esc(getHandle(owner.id))}</span>` : ""}
          </div>
          <p class="drawer-nade-detail"><strong>From:</strong> ${esc(nade.from || "Check guide")} ${nade.usedIn ? `| <strong>Used in:</strong> ${esc(nade.usedIn)}` : ""}</p>
          <p class="drawer-nade-tip">${esc(nade.tip || "")}</p>
        </article>
      `;
    }).join("");

    els.drawerBody.innerHTML = `
      ${fallbackNote ? `<div class="drawer-note">${esc(fallbackNote)}</div>` : ""}
      ${cardsHtml || `<div class="drawer-note">No saved utility cards for this map yet.</div>`}
    `;

    els.drawerFooter.innerHTML = `
      <a class="btn btn-primary btn-sm" href="${esc(map.csnadesUrl || "https://csnades.gg/guides")}" target="_blank" rel="noopener noreferrer">
        <span>csnades.gg (${esc(map.name)})</span>
        ${ICONS.external}
      </a>
      <a class="btn btn-sm" href="${esc(map.cs2appUrl || "https://www.cs2.app/nade-directory")}" target="_blank" rel="noopener noreferrer">
        <span>cs2.app Lineups</span>
        ${ICONS.external}
      </a>
    `;
  }

  // =========================================================================
  // Dynamic Per-Strat Radar Routes & Phase Playback
  // =========================================================================
  function getActiveStratContext() {
    const map = getActiveMap();
    const isCt = state.side === "ct";
    const strats = isCt ? (map.ctSetups || []) : (map.tStrats || []);
    const activeIdx = Math.min(state.stratIdx, Math.max(0, strats.length - 1));
    const strat = strats[activeIdx] || strats[0] || null;
    return { map, isCt, strats, activeIdx, strat };
  }

  function getStratPhases(strat) {
    if (!strat || !strat.id) return null;
    const routesMap = (window.STRATBOOK_DATA && window.STRATBOOK_DATA.stratRoutes) || STRAT_ROUTES;
    const route = routesMap && routesMap[strat.id];
    if (!route || !Array.isArray(route.phases) || route.phases.length === 0) {
      return null;
    }
    return route.phases;
  }

  function buildRadarArrowsSvg(phases, phaseIdx, activePlayerId) {
    if (!Array.isArray(phases) || phaseIdx <= 0 || phaseIdx >= phases.length) return "";
    const prevPins = phases[phaseIdx - 1]?.pins || {};
    const currPins = phases[phaseIdx]?.pins || {};
    const hasSelectedPlayer = Boolean(activePlayerId && activePlayerId !== "all");

    // Draw dimmed arrows first so the selected player's arrow sits cleanly on top
    const orderedPlayers = hasSelectedPlayer
      ? PLAYERS.filter((p) => p.id !== activePlayerId).concat(PLAYERS.filter((p) => p.id === activePlayerId))
      : PLAYERS;

    return orderedPlayers.map((p) => {
      const from = prevPins[p.id];
      const to = currPins[p.id];
      if (!from || !to) return "";

      const dx = Number(to.x) - Number(from.x);
      const dy = Number(to.y) - Number(from.y);
      const dist = Math.hypot(dx, dy);
      if (dist < 3) return "";

      const isFocus = hasSelectedPlayer && p.id === activePlayerId;
      const strokeOpacity = hasSelectedPlayer ? (isFocus ? 0.95 : 0.18) : 0.82;
      const strokeWidth = hasSelectedPlayer ? (isFocus ? 1.15 : 0.75) : 0.9;
      const headLen = isFocus ? 2.8 : 2.3;
      const headHalfW = isFocus ? 1.55 : 1.25;

      const ux = dx / dist;
      const uy = dy / dist;
      const px = -uy;
      const py = ux;

      const startTrim = Math.min(1.5, dist * 0.15);
      const endTrim = Math.min(3.1, dist * 0.34);

      const sx = Number(from.x) + ux * startTrim;
      const sy = Number(from.y) + uy * startTrim;
      const tx = Number(to.x) - ux * endTrim;
      const ty = Number(to.y) - uy * endTrim;
      const lx = tx - ux * (headLen * 0.72);
      const ly = ty - uy * (headLen * 0.72);

      const ax1 = tx;
      const ay1 = ty;
      const ax2 = tx - ux * headLen + px * headHalfW;
      const ay2 = ty - uy * headLen + py * headHalfW;
      const ax3 = tx - ux * headLen - px * headHalfW;
      const ay3 = ty - uy * headLen - py * headHalfW;

      const pts = `${ax1.toFixed(2)},${ay1.toFixed(2)} ${ax2.toFixed(2)},${ay2.toFixed(2)} ${ax3.toFixed(2)},${ay3.toFixed(2)}`;

      return `
        <g data-arrow-player="${esc(p.id)}">
          <line
            class="radar-route-line"
            x1="${sx.toFixed(2)}"
            y1="${sy.toFixed(2)}"
            x2="${lx.toFixed(2)}"
            y2="${ly.toFixed(2)}"
            stroke="${esc(p.color)}"
            stroke-width="${strokeWidth}"
            stroke-opacity="${strokeOpacity}"
            stroke-dasharray="2.4 1.8"
            stroke-linecap="round"
          />
          <polygon
            points="${pts}"
            fill="${esc(p.color)}"
            fill-opacity="${strokeOpacity}"
          />
        </g>
      `;
    }).join("");
  }

  function stopRadarPlayback(syncDom) {
    if (radarPlayTimer) {
      window.clearInterval(radarPlayTimer);
      radarPlayTimer = null;
    }
    state.radarPlaying = false;
    if (syncDom) {
      const playBtn = document.getElementById("radar-play-btn");
      if (playBtn) {
        playBtn.classList.remove("is-playing");
        playBtn.setAttribute("aria-pressed", "false");
        playBtn.setAttribute("aria-label", "Play phase animation");
        playBtn.innerHTML = `${ICONS.play}<span>Play</span>`;
      }
    }
  }

  function resetRadarState() {
    stopRadarPlayback(false);
    state.radarPhase = 0;
  }

  function updateRadarPhaseDOM() {
    const { strat } = getActiveStratContext();
    const phases = getStratPhases(strat);
    if (!phases) return;

    const phaseIdx = Math.max(0, Math.min(state.radarPhase, phases.length - 1));
    state.radarPhase = phaseIdx;
    const activePhase = phases[phaseIdx];

    const badgeEl = document.getElementById("radar-phase-badge");
    if (badgeEl) {
      badgeEl.textContent = activePhase.label || `Phase ${phaseIdx + 1}`;
    }

    const noteEl = document.getElementById("radar-phase-note");
    if (noteEl) {
      noteEl.textContent = activePhase.note || "";
    }

    const phaseBtns = document.querySelectorAll('.radar-phase-btn[data-action="select-radar-phase"]');
    phaseBtns.forEach((btn) => {
      const active = Number(btn.dataset.phaseIdx) === phaseIdx;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const playBtn = document.getElementById("radar-play-btn");
    if (playBtn) {
      playBtn.classList.toggle("is-playing", state.radarPlaying);
      playBtn.setAttribute("aria-pressed", String(state.radarPlaying));
      playBtn.setAttribute("aria-label", state.radarPlaying ? "Pause phase playback" : "Play phase animation");
      playBtn.innerHTML = `${state.radarPlaying ? ICONS.pause : ICONS.play}<span>${state.radarPlaying ? "Pause" : "Play"}</span>`;
    }

    const svgEl = document.getElementById("radar-routes-svg");
    if (svgEl) {
      svgEl.innerHTML = buildRadarArrowsSvg(phases, phaseIdx, state.playerId);
    }

    const pinsLayer = document.getElementById("radar-pins-layer");
    if (pinsLayer) {
      const pinEls = pinsLayer.querySelectorAll(".radar-pin[data-pin-player]");
      pinEls.forEach((pinEl) => {
        const pid = pinEl.dataset.pinPlayer;
        const pin = activePhase.pins && activePhase.pins[pid];
        if (pin) {
          pinEl.style.left = `${pin.x}%`;
          pinEl.style.top = `${pin.y}%`;
          pinEl.style.visibility = "visible";
          const tagText = pin.tag || getHandle(pid);
          const tagEl = pinEl.querySelector(".pin-tag");
          if (tagEl) tagEl.textContent = tagText;
          pinEl.setAttribute("title", `${getHandle(pid)}: ${tagText}`);
        } else {
          pinEl.style.visibility = "hidden";
        }
      });
    }
  }

  function selectRadarPhase(idx) {
    const { strat } = getActiveStratContext();
    const phases = getStratPhases(strat);
    if (!phases || idx < 0 || idx >= phases.length) return;
    stopRadarPlayback(false);
    state.radarPhase = idx;
    updateRadarPhaseDOM();
  }

  function toggleRadarPlay() {
    if (state.radarPlaying) {
      stopRadarPlayback(true);
      return;
    }
    const { strat } = getActiveStratContext();
    const phases = getStratPhases(strat);
    if (!phases || phases.length < 2) return;

    state.radarPlaying = true;
    state.radarPhase = (state.radarPhase + 1) % phases.length;
    updateRadarPhaseDOM();

    radarPlayTimer = window.setInterval(() => {
      if (state.workspace !== "match") {
        stopRadarPlayback(false);
        return;
      }
      const current = getActiveStratContext();
      const currentPhases = getStratPhases(current.strat);
      if (!currentPhases || currentPhases.length < 2) {
        stopRadarPlayback(true);
        return;
      }
      state.radarPhase = (state.radarPhase + 1) % currentPhases.length;
      updateRadarPhaseDOM();
    }, 2200);
  }

  // =========================================================================
  // Workspace 1: Match Mode
  // =========================================================================
  function getStratShortLabel(strat, idx) {
    if (!strat) return `${idx + 1}. Strat`;
    const shortMap = {
      Pistol: "Pistol",
      Default: "Default",
      Execute: "A Exec",
      Split: "B Split",
      Aggression: "Aggro",
      Retake: strat.callShorthand || "Retake"
    };
    if (strat.callShorthand) {
      return strat.callShorthand
        .replace(/-/g, " ")
        .toLowerCase()
        .replace(/\b\w/g, (c) => c.toUpperCase());
    }
    return shortMap[strat.category] || strat.category || strat.name;
  }

  function renderMatchMode() {
    const map = getActiveMap();
    const isCt = state.side === "ct";
    const strats = isCt ? (map.ctSetups || []) : (map.tStrats || []);
    const activeIdx = Math.min(state.stratIdx, Math.max(0, strats.length - 1));
    const strat = strats[activeIdx] || strats[0];

    // Context Strip: 7 Map Pills + Side Switch + Focus Mode
    const mapPillsHtml = ALL_MAPS.map((m) => {
      const tier = MAP_TIERS[m.id] || { color: "#94a3b8" };
      const active = m.id === map.id;
      return `
        <button type="button" class="map-pill ${active ? "is-active" : ""}" data-action="select-map" data-map-id="${esc(m.id)}">
          <span class="tier-dot" style="background:${tier.color}"></span>
          <span>${esc(m.name)}</span>
        </button>
      `;
    }).join("");

    // 4 Strat Selector Buttons
    const stratBtnsHtml = strats.map((st, idx) => {
      const active = idx === activeIdx;
      const label = getStratShortLabel(st, idx);
      return `
        <button type="button" class="strat-tab-btn ${isCt ? "is-ct" : ""} ${active ? "is-active" : ""}" data-action="select-strat" data-strat-idx="${idx}">
          <span class="strat-num">${idx + 1}</span>
          <span class="strat-tab-meta">
            <span class="strat-tab-label">${esc(label)}</span>
            <span class="strat-tab-cat">${esc(st.category || (isCt ? "CT Setup" : "T Strat"))}</span>
          </span>
        </button>
      `;
    }).join("");

    // Left Column Content (Player Mode vs IGL View)
    let callBodyHtml = "";
    const activePlayer = state.playerId !== "all" ? getPlayerById(state.playerId) : null;

    if (activePlayer && strat) {
      const posObj = isCt
        ? map.positions?.ct?.[activePlayer.id]
        : map.positions?.t?.[activePlayer.id];
      const assignment = strat.assignments?.[activePlayer.id] || { util: "Standard Util", task: "Support the pack." };
      const utilParts = String(assignment.util || "Utility")
        .split("+")
        .map((s) => s.trim())
        .filter(Boolean);

      const utilPillsHtml = utilParts.map((part) => `
        <button type="button" class="util-pill-btn" data-action="open-nade-drawer" data-player-id="${esc(activePlayer.id)}" data-util="${esc(part)}">
          ${ICONS.flame}
          <span>${esc(part)}</span>
        </button>
      `).join("");

      const otherPlayers = PLAYERS.filter((p) => p.id !== activePlayer.id);
      const teammatesRowsHtml = otherPlayers.map((p) => {
        const a = strat.assignments?.[p.id] || { util: "Util", task: "" };
        return `
          <div class="caller-row">
            <div class="player-chip">
              <span class="player-chip-dot" style="background:${p.color}"></span>
              <div>
                <span>${esc(getHandle(p.id))}</span>
                <span class="player-chip-role">${esc(p.role)}</span>
              </div>
            </div>
            <div>
              <button type="button" class="util-pill-btn" data-action="open-nade-drawer" data-player-id="${esc(p.id)}" data-util="${esc(a.util)}">
                ${ICONS.flame}
                <span>${esc(a.util)}</span>
              </button>
            </div>
            <div class="caller-task">${esc(a.task)}</div>
          </div>
        `;
      }).join("");

      const audiblesCount = Array.isArray(strat.ifThen) ? strat.ifThen.length : 0;

      callBodyHtml = `
        <div class="your-play-card" style="--player-accent:${activePlayer.color}">
          <div class="your-play-head">
            <span class="your-play-eyebrow">
              <span class="player-chip-dot" style="background:${activePlayer.color}"></span>
              <span>YOUR PLAY (${esc(getHandle(activePlayer.id))})</span>
            </span>
            <span class="role-meta-label">${esc(activePlayer.role)}</span>
          </div>
          <div class="play-steps">
            <div class="play-step">
              <span class="step-label">1. WHERE TO GO</span>
              <div class="step-value">
                ${esc(posObj?.spot || "Default Spot")}
                ${posObj?.role ? `<span class="step-sub">${esc(posObj.role)}</span>` : ""}
              </div>
            </div>
            <div class="play-step">
              <span class="step-label">2. WHAT TO THROW</span>
              <div class="step-value">
                <div class="util-pills-wrap">${utilPillsHtml}</div>
                <span class="step-sub">Tap utility to open lineup tips</span>
              </div>
            </div>
            <div class="play-step">
              <span class="step-label">3. YOUR JOB</span>
              <div class="step-value">
                ${esc(assignment.task)}
                <span class="step-sub">${esc(posObj?.fallback ? `Fallback: ${posObj.fallback}` : `Goal: ${strat.goal || ""}`)}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="quiet-accordions">
          ${audiblesCount > 0 ? `
            <div class="quiet-accordion">
              <button type="button" class="collapse-toggle" data-action="toggle-audibles" aria-expanded="${state.showAudibles}">
                <span>If-Then Audibles (${audiblesCount})</span>
                ${ICONS.chevron}
              </button>
              <div class="collapse-body" ${state.showAudibles ? "" : "hidden"}>
                ${renderAudiblesHtml(strat.ifThen, true)}
              </div>
            </div>
          ` : ""}

          <div class="quiet-accordion">
            <button type="button" class="collapse-toggle" data-action="toggle-teammates" aria-expanded="${state.showAllTeammates}">
              <span>All 5 Teammates (${otherPlayers.length} others)</span>
              ${ICONS.chevron}
            </button>
            <div class="collapse-body" ${state.showAllTeammates ? "" : "hidden"}>
              <div class="caller-sheet is-borderless">${teammatesRowsHtml}</div>
            </div>
          </div>
        </div>
      `;
    } else if (strat) {
      // IGL View (All 5)
      const callerRowsHtml = PLAYERS.map((p) => {
        const a = strat.assignments?.[p.id] || { util: "Util", task: "" };
        return `
          <div class="caller-row">
            <div class="player-chip">
              <span class="player-chip-dot" style="background:${p.color}"></span>
              <div>
                <span>${esc(getHandle(p.id))}</span>
                <span class="player-chip-role">${esc(p.role)}</span>
              </div>
            </div>
            <div>
              <button type="button" class="util-pill-btn" data-action="open-nade-drawer" data-player-id="${esc(p.id)}" data-util="${esc(a.util)}">
                ${ICONS.flame}
                <span>${esc(a.util)}</span>
              </button>
            </div>
            <div class="caller-task">${esc(a.task)}</div>
          </div>
        `;
      }).join("");

      const timelineHtml = (strat.timeline || []).map((step) => `
        <div class="timeline-item">
          <span class="timeline-time">${esc(step.time)}</span>
          <span>${esc(step.action)}</span>
        </div>
      `).join("");

      const iglChecksHtml = (META.igl4Check || []).map((check) => `
        <div class="igl-check-pill">${esc(check)}</div>
      `).join("");

      callBodyHtml = `
        <div class="caller-sheet is-borderless">${callerRowsHtml}</div>
        ${renderAudiblesHtml(strat.ifThen, false)}
        <div class="quiet-accordion">
          <button type="button" class="collapse-toggle" data-action="toggle-timeline" aria-expanded="${state.showTimeline}">
            <span>Timeline &amp; IGL 4-Check</span>
            ${ICONS.chevron}
          </button>
          <div class="collapse-body" ${state.showTimeline ? "" : "hidden"}>
            <div class="timeline-list">${timelineHtml}</div>
            <div class="igl-checks-grid">${iglChecksHtml}</div>
          </div>
        </div>
      `;
    }

    // Right Column: Dynamic Per-Strat CS2 Radar + Phase Scrubber
    const defaultSetupName = isCt ? (map.positions?.ctDefaultName || "CT Default") : (map.positions?.tDefaultName || "T Default");
    const phases = getStratPhases(strat);
    const hasRoutes = Boolean(phases);
    const phaseIdx = hasRoutes ? Math.max(0, Math.min(state.radarPhase, phases.length - 1)) : 0;
    const activePhase = hasRoutes ? phases[phaseIdx] : null;
    const radarSubLabel = strat?.name || defaultSetupName;
    const radarBadgeLabel = activePhase ? (activePhase.label || `Phase ${phaseIdx + 1}`) : (isCt ? "CT DEFAULT" : "T DEFAULT");

    let pinsHtml = "";
    if (hasRoutes && activePhase) {
      pinsHtml = PLAYERS.map((p) => {
        const pin = activePhase.pins && activePhase.pins[p.id];
        if (!pin) return "";
        const isHighlighted = activePlayer && activePlayer.id === p.id;
        const isDimmed = activePlayer && activePlayer.id !== p.id;
        const shortInit = p.shortTag || p.id.slice(0, 3).toUpperCase();
        const tagText = pin.tag || getHandle(p.id);
        return `
          <div class="radar-pin ${isHighlighted ? "is-highlighted" : ""} ${isDimmed ? "is-dimmed" : ""}" data-pin-player="${esc(p.id)}" title="${esc(`${getHandle(p.id)}: ${tagText}`)}" style="left:${pin.x}%;top:${pin.y}%;color:${p.color}">
            <span class="pin-dot" style="background:${p.color}">${esc(shortInit)}</span>
            <span class="pin-tag">${esc(tagText)}</span>
          </div>
        `;
      }).join("");
    } else {
      const staticPins = isCt ? (map.positions?.ctPins || []) : (map.positions?.tPins || []);
      pinsHtml = staticPins.map((pin) => {
        const p = getPlayerById(pin.player);
        const color = p ? p.color : "#38bdf8";
        const isHighlighted = activePlayer && activePlayer.id === pin.player;
        const isDimmed = activePlayer && activePlayer.id !== pin.player;
        const shortInit = p ? p.shortTag : pin.player.slice(0, 3).toUpperCase();
        return `
          <div class="radar-pin ${isHighlighted ? "is-highlighted" : ""} ${isDimmed ? "is-dimmed" : ""}" data-pin-player="${esc(pin.player)}" style="left:${pin.x}%;top:${pin.y}%;color:${color}">
            <span class="pin-dot" style="background:${color}">${esc(shortInit)}</span>
            <span class="pin-tag">${esc(getHandle(pin.player))}</span>
          </div>
        `;
      }).join("");
    }

    const phaseScrubberHtml = hasRoutes ? `
      <div class="radar-scrubber-wrap">
        <div class="radar-scrubber">
          <div class="radar-phase-pills" role="group" aria-label="Round phases">
            ${phases.map((ph, idx) => `
              <button type="button" class="radar-phase-btn ${isCt ? "is-ct" : ""} ${idx === phaseIdx ? "is-active" : ""}" data-action="select-radar-phase" data-phase-idx="${idx}" aria-pressed="${idx === phaseIdx}">
                ${esc(ph.label || `Phase ${idx + 1}`)}
              </button>
            `).join("")}
          </div>
          <button type="button" id="radar-play-btn" class="radar-play-btn ${state.radarPlaying ? "is-playing" : ""}" data-action="toggle-radar-play" aria-pressed="${state.radarPlaying}" aria-label="${state.radarPlaying ? "Pause phase playback" : "Play phase animation"}">
            ${state.radarPlaying ? ICONS.pause : ICONS.play}
            <span>${state.radarPlaying ? "Pause" : "Play"}</span>
          </button>
        </div>
        <p id="radar-phase-note" class="radar-phase-note">${esc(activePhase?.note || "")}</p>
      </div>
    ` : "";

    const arrowsSvgHtml = hasRoutes ? buildRadarArrowsSvg(phases, phaseIdx, state.playerId) : "";

    const mapNotesHtml = map.metaNote2026 ? `
      <details class="map-notes-toggle">
        <summary class="map-notes-summary">
          <span>Map Notes (${esc(map.name)} 2026 Meta)</span>
          ${ICONS.chevron}
        </summary>
        <p class="map-notes-body">${esc(map.metaNote2026)}</p>
      </details>
    ` : "";

    return `
      <div class="context-strip">
        <div class="map-pills-row" role="tablist" aria-label="Maps">${mapPillsHtml}</div>
        <div class="context-right">
          <div class="side-segment" role="group" aria-label="Select side">
            <button type="button" class="side-btn is-t ${!isCt ? "is-active" : ""}" data-action="select-side" data-side="t">T-SIDE</button>
            <button type="button" class="side-btn is-ct ${isCt ? "is-active" : ""}" data-action="select-side" data-side="ct">CT-SIDE</button>
          </div>
          <button type="button" class="focus-btn ${state.focusMode ? "is-active" : ""}" data-action="toggle-focus">
            ${ICONS.maximize}
            <span>${state.focusMode ? "Exit Focus" : "Focus"}</span>
          </button>
        </div>
      </div>

      <div class="strat-selector-grid" role="tablist" aria-label="Strats">
        ${stratBtnsHtml}
      </div>

      <div class="match-hero-grid">
        <section class="card call-card ${isCt ? "is-ct-side" : "is-t-side"}">
          <div class="call-header">
            <div class="call-title-block">
              <h1 class="call-title">${esc(strat?.name || "Select a Strat")}</h1>
              <p class="call-goal">${esc(strat?.callShorthand ? `${strat.callShorthand} | ${strat.goal || ""}` : (strat?.goal || ""))}</p>
            </div>
            <div class="trigger-box ${isCt ? "is-ct" : ""}">
              <span class="trigger-label">Trigger Word</span>
              <span class="trigger-word">${esc(strat?.triggerWord || "GO")}</span>
            </div>
          </div>
          ${callBodyHtml}
          ${mapNotesHtml}
        </section>

        <button type="button" class="mobile-radar-toggle" data-action="toggle-mobile-radar" aria-expanded="${state.showMobileRadar}">
          <span class="mobile-radar-toggle-left">
            ${ICONS.map}
            <span>${state.showMobileRadar ? "Hide Map Radar" : "Show Map Radar"}</span>
          </span>
          <span class="mobile-radar-toggle-right">${esc(map.name)} ${ICONS.chevron}</span>
        </button>

        <aside class="card radar-card ${state.showMobileRadar ? "is-mobile-open" : ""}">
          <div class="radar-top">
            <div class="radar-top-meta">
              <h2 class="radar-title">${esc(map.name.toUpperCase())} RADAR</h2>
              <span class="radar-sub">${esc(radarSubLabel)}</span>
            </div>
            <span id="radar-phase-badge" class="badge radar-phase-badge ${isCt ? "badge-cyan" : "badge-amber"}">${esc(radarBadgeLabel)}</span>
          </div>

          ${phaseScrubberHtml}

          <div class="radar-frame">
            <img class="radar-img" src="assets/radars/${esc(map.id)}.png" alt="${esc(map.name)} official CS2 radar">
            <svg class="radar-routes-svg" id="radar-routes-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${arrowsSvgHtml}</svg>
            <div class="radar-pins-layer" id="radar-pins-layer">${pinsHtml}</div>
          </div>

          <div class="radar-actions">
            <a class="btn btn-primary btn-sm" href="https://stratbook.pro/map" target="_blank" rel="noopener noreferrer">
              <span>Live 5-Man Board</span>
              ${ICONS.external}
            </a>
            <a class="btn btn-sm" href="${esc(map.instantGuideUrl || map.csnadesUrl || "https://csnades.gg/guides")}" target="_blank" rel="noopener noreferrer">
              <span>Instant Smokes</span>
              ${ICONS.external}
            </a>
          </div>
        </aside>
      </div>
    `;
  }

  function renderAudiblesHtml(ifThenList, compact) {
    if (!Array.isArray(ifThenList) || ifThenList.length === 0) return "";
    const items = ifThenList.map((line) => `<li>${esc(line)}</li>`).join("");
    return `
      <div class="audibles-box ${compact ? "is-compact" : ""}">
        ${compact ? "" : `<div class="audibles-title">If-Then Audibles</div>`}
        <ul class="audibles-list">${items}</ul>
      </div>
    `;
  }

  // =========================================================================
  // Workspace 2: My Role & Nades (2 Clean Sub-Tabs)
  // =========================================================================
  function renderRoleWorkspace() {
    const activePlayerId = state.playerId !== "all" ? state.playerId : state.rolePreviewPlayerId;
    const player = getPlayerById(activePlayerId) || PLAYERS[0];
    const stats = FACEIT_AUDIT.players?.[player.id] || {};
    const nadeStats = getPlayerNadeStats(player.id);
    const activeMap = getActiveMap();

    // 5-Player Quick Picker Strip
    const pickerHtml = PLAYERS.map((p) => {
      const isSelected = p.id === player.id;
      return `
        <button type="button" class="picker-card ${isSelected ? "is-active" : ""}" data-action="pick-role-player" data-player-id="${esc(p.id)}">
          <span class="picker-dot" style="background:${p.color}"></span>
          <div>
            <span class="picker-name">${esc(getHandle(p.id))}</span>
            <span class="picker-role">${esc(p.role)}</span>
          </div>
        </button>
      `;
    }).join("");

    // 2-Pill Sub-Switcher
    const roleSubtabsHtml = `
      <div class="role-subtab-bar" role="tablist" aria-label="Role sections">
        <button type="button" class="role-subtab-btn ${state.roleTab === "spots" ? "is-active" : ""}" data-action="select-role-tab" data-role-tab="spots">
          My Spots &amp; Coaching
        </button>
        <button type="button" class="role-subtab-btn ${state.roleTab === "nades" ? "is-active" : ""}" data-action="select-role-tab" data-role-tab="nades">
          My Nade Checklist <span class="count-pill">${nadeStats.mastered}/${nadeStats.total}</span>
        </button>
      </div>
    `;

    let tabBodyHtml = "";

    if (state.roleTab === "spots") {
      // 7-Map CT & T Position Cheat Table
      const posRowsHtml = ALL_MAPS.map((m) => {
        const tier = MAP_TIERS[m.id] || { color: "#94a3b8" };
        const ct = m.positions?.ct?.[player.id] || {};
        const t = m.positions?.t?.[player.id] || {};
        return `
          <tr class="is-clickable" data-action="jump-map-match" data-map-id="${esc(m.id)}">
            <td>
              <div style="display:flex;align-items:center;gap:8px;font-weight:600;color:var(--text-primary)">
                <span class="tier-dot" style="background:${tier.color}"></span>
                <span>${esc(m.name)}</span>
              </div>
            </td>
            <td>
              <strong style="color:var(--cyan)">${esc(ct.spot || "Anchor/Rotator")}</strong>
              <div style="font-size:12px;color:var(--text-muted);margin-top:2px">${esc(ct.job || "")}</div>
            </td>
            <td>
              <strong style="color:var(--amber)">${esc(t.spot || "Pack/Lurk")}</strong>
              <div style="font-size:12px;color:var(--text-muted);margin-top:2px">${esc(t.job || "")}</div>
            </td>
          </tr>
        `;
      }).join("");

      tabBodyHtml = `
        <div class="stack-lg">
          <section class="card card-pad">
            <div class="kpi-header">
              <div class="kpi-player-title">
                <span class="player-chip-dot" style="background:${player.color}"></span>
                <div>
                  <h2 class="section-heading" style="margin:0">${esc(getHandle(player.id))}</h2>
                  <p class="section-sub">${esc(player.role)} | FACEIT Lvl ${esc(stats.level ?? "-")}</p>
                </div>
              </div>
              ${stats.profileUrl ? `
                <a class="btn btn-ghost btn-sm" href="${esc(stats.profileUrl)}" target="_blank" rel="noopener noreferrer">
                  <span>FACEIT Profile</span>
                  ${ICONS.external}
                </a>
              ` : ""}
            </div>

            <div class="kpi-strip-4">
              <div class="stat-tile">
                <span class="stat-label">ELO</span>
                <span class="stat-value">${esc(stats.elo ?? "-")}</span>
              </div>
              <div class="stat-tile">
                <span class="stat-label">K/D</span>
                <span class="stat-value">${esc(stats.kd || "-")}</span>
              </div>
              <div class="stat-tile">
                <span class="stat-label">ADR</span>
                <span class="stat-value">${esc(stats.adr || "-")}</span>
              </div>
              <div class="stat-tile">
                <span class="stat-label">Traded %</span>
                <span class="stat-value" style="color:var(--amber)">${esc(stats.tradedPct || "-")}</span>
              </div>
            </div>

            <div class="priority-focus-card">
              <div class="priority-focus-head">
                <span class="priority-eyebrow">THIS WEEK'S PRIORITY</span>
              </div>
              <div class="priority-rows">
                <div class="priority-row">
                  <span class="priority-label">#1 Leak</span>
                  <p class="priority-text">${esc(stats.leak || "Isolated dry duels without a trade partner.")}</p>
                </div>
                <div class="priority-row">
                  <span class="priority-label">Exact Fix</span>
                  <p class="priority-text">${esc(stats.fix || "Stay connected within 1.5s of your buddy.")}</p>
                </div>
                <div class="priority-row">
                  <span class="priority-label">20-Min Drill</span>
                  <p class="priority-text">${esc(stats.dailyDrill || "10m Aim Botz + 10m FFA DM")}</p>
                </div>
              </div>
            </div>
          </section>

          <section class="card card-pad">
            <div style="margin-bottom:16px">
              <h2 class="section-heading">7-Map CT &amp; T Positions</h2>
              <p class="section-sub">Click any map to open Match Mode.</p>
            </div>
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Map</th>
                    <th>CT-Side Default</th>
                    <th>T-Side Default</th>
                  </tr>
                </thead>
                <tbody>${posRowsHtml}</tbody>
              </table>
            </div>
          </section>
        </div>
      `;
    } else {
      // Tab 2: My Nade Checklist
      const mapSwitchPills = ALL_MAPS.map((m) => `
        <button type="button" class="filter-chip ${m.id === activeMap.id ? "is-active" : ""}" data-action="select-map" data-map-id="${esc(m.id)}">${esc(m.name)}</button>
      `).join("");

      const allMapNades = activeMap.keyNades || [];
      const filteredNades = allMapNades.filter((n) => {
        if (state.nadeOnlyMine && n.player !== player.id) return false;
        if (state.nadeSideFilter !== "ALL" && n.side.toUpperCase() !== state.nadeSideFilter) return false;
        if (state.nadeTypeFilter !== "ALL" && normalizeNadeType(n.type) !== state.nadeTypeFilter) return false;
        const mastered = isNadeMastered(activeMap.id, n);
        if (state.nadeMasteryFilter === "MASTERED" && !mastered) return false;
        if (state.nadeMasteryFilter === "UNLEARNED" && mastered) return false;
        return true;
      });

      const nadeRowsHtml = filteredNades.map((nade) => {
        const mastered = isNadeMastered(activeMap.id, nade);
        const nadeKey = getNadeKey(activeMap.id, nade);
        const owner = getPlayerById(nade.player);
        const nType = normalizeNadeType(nade.type);
        return `
          <article class="nade-row-card ${mastered ? "is-mastered" : ""}">
            <div class="nade-row-main">
              <label class="mastery-check">
                <input type="checkbox" data-action="toggle-nade" data-map-id="${esc(activeMap.id)}" data-nade-key="${esc(nadeKey)}" ${mastered ? "checked" : ""}>
                <span class="sr-only">Mark ${esc(nade.name)} mastered</span>
              </label>
              <div class="nade-row-content">
                <div class="nade-row-head">
                  <h4 class="drawer-nade-name">${esc(nade.name)}</h4>
                  <div class="nade-row-tags">
                    <span class="badge ${nade.side === "T" ? "badge-amber" : "badge-cyan"}">${esc(nade.side)}</span>
                    <span class="badge">${esc(nType)}</span>
                    <span class="badge">${esc(nade.throwType || "Standard")}</span>
                    ${owner ? `<span class="nade-owner-tag"><span class="tier-dot" style="background:${owner.color}"></span>${esc(getHandle(owner.id))}</span>` : ""}
                  </div>
                </div>
                <p class="drawer-nade-detail"><strong>From:</strong> ${esc(nade.from || "Map guide")} ${nade.usedIn ? `| <strong>Used in:</strong> ${esc(nade.usedIn)}` : ""}</p>
                ${nade.tip ? `<p class="drawer-nade-tip">${esc(nade.tip)}</p>` : ""}
              </div>
            </div>
          </article>
        `;
      }).join("");

      tabBodyHtml = `
        <section class="card card-pad">
          <div class="nade-checklist-head">
            <div>
              <h2 class="section-heading">Nade Checklist: ${esc(activeMap.name)}</h2>
              <p class="section-sub">Track sub-tick lineups on MatchZy .prac.</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <a class="btn btn-primary btn-sm" href="${esc(activeMap.csnadesUrl || "https://csnades.gg/guides")}" target="_blank" rel="noopener noreferrer">
                <span>csnades.gg</span>
                ${ICONS.external}
              </a>
              <a class="btn btn-sm" href="${esc(activeMap.cs2appUrl || "https://www.cs2.app/nade-directory")}" target="_blank" rel="noopener noreferrer">
                <span>cs2.app</span>
                ${ICONS.external}
              </a>
            </div>
          </div>

          <div class="progress-wrap" style="margin-top:16px;margin-bottom:18px">
            <div class="progress-head">
              <span>${esc(getHandle(player.id))} Mastery (All 7 Maps)</span>
              <span class="mono">${nadeStats.mastered} / ${nadeStats.total} (${nadeStats.pct}%)</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${nadeStats.pct}%"></div>
            </div>
          </div>

          <div class="filter-bar">
            <div class="filter-group" aria-label="Choose map">${mapSwitchPills}</div>
          </div>

          <div class="filter-bar" style="margin-top:0">
            <div class="filter-group">
              ${["ALL", "T", "CT"].map((s) => `
                <button type="button" class="filter-chip ${state.nadeSideFilter === s ? "is-active" : ""}" data-action="filter-nade-side" data-value="${s}">${s === "ALL" ? "All Sides" : `${s}-Side`}</button>
              `).join("")}
            </div>
            <div class="filter-group">
              ${["ALL", "Smoke", "Molly", "Flash", "HE"].map((t) => `
                <button type="button" class="filter-chip ${state.nadeTypeFilter === t ? "is-active" : ""}" data-action="filter-nade-type" data-value="${t}">${t === "ALL" ? "All Types" : t}</button>
              `).join("")}
            </div>
            <div class="filter-group">
              ${[
                { id: "ALL", label: "All" },
                { id: "UNLEARNED", label: "To Learn" },
                { id: "MASTERED", label: "Mastered" }
              ].map((m) => `
                <button type="button" class="filter-chip ${state.nadeMasteryFilter === m.id ? "is-active" : ""}" data-action="filter-nade-mastery" data-value="${m.id}">${m.label}</button>
              `).join("")}
              <button type="button" class="filter-chip ${state.nadeOnlyMine ? "is-active" : ""}" data-action="toggle-nade-mine">Only ${esc(getHandle(player.id))}</button>
            </div>
          </div>

          <div class="nade-list">
            ${nadeRowsHtml || `<div class="drawer-note">No nades match your current filters on ${esc(activeMap.name)}.</div>`}
          </div>
        </section>
      `;
    }

    return `
      <div class="player-picker-strip" role="group" aria-label="Select player study sheet">
        ${pickerHtml}
      </div>
      ${roleSubtabsHtml}
      ${tabBodyHtml}
    `;
  }

  // =========================================================================
  // Workspace 3: Team Prep (4 Clean Sub-Tabs)
  // =========================================================================
  function renderTeamPrep() {
    const tabs = [
      { id: "veto", label: "Map Veto" },
      { id: "economy", label: "Economy & Retakes" },
      { id: "audit", label: "Team Audit" },
      { id: "configs", label: "Practice & Configs" }
    ];

    const subtabBarHtml = tabs.map((t) => `
      <button type="button" class="subtab-btn ${state.prepTab === t.id ? "is-active" : ""}" data-action="select-prep-tab" data-prep-tab="${t.id}">
        ${esc(t.label)}
      </button>
    `).join("");

    let contentHtml = "";
    if (state.prepTab === "veto") contentHtml = renderPrepVeto();
    else if (state.prepTab === "economy") contentHtml = renderPrepEconomy();
    else if (state.prepTab === "audit") contentHtml = renderPrepAudit();
    else contentHtml = renderPrepConfigs();

    return `
      <div class="subtab-bar" role="tablist" aria-label="Team Prep Sections">${subtabBarHtml}</div>
      ${contentHtml}
    `;
  }

  function renderPrepVeto() {
    const sequence = VETO_SEQUENCES[state.vetoFormat] || VETO_SEQUENCES.bo1;
    const stepIndex = state.vetoActions.length;
    const isComplete = stepIndex >= sequence.length;
    const currentStep = isComplete ? null : sequence[stepIndex];

    const actionByMap = {};
    state.vetoActions.forEach((act, idx) => {
      actionByMap[act.mapId] = { ...act, stepNumber: idx + 1 };
    });

    const remainingMaps = ALL_MAPS.filter((m) => !actionByMap[m.id]);
    const deciderMap = isComplete && remainingMaps.length === 1 ? remainingMaps[0] : null;

    const stepTrackHtml = sequence.map((step, idx) => {
      const done = idx < stepIndex;
      const current = idx === stepIndex;
      const who = step.actor === "Bucees Bandits" ? "BB" : "OPP";
      return `<span class="veto-step-pill ${done ? "is-complete" : ""} ${current ? "is-current" : ""}">${idx + 1}. ${who} ${step.action}</span>`;
    }).join("") + `<span class="veto-step-pill ${isComplete ? "is-complete" : ""}">7. DECIDER</span>`;

    const picksList = state.vetoActions.filter((a) => a.action === "PICK");
    let statusTitle = "";
    let statusSub = "";
    if (isComplete && deciderMap) {
      if (state.vetoFormat === "bo3") {
        const map1 = ALL_MAPS.find((m) => m.id === picksList[0]?.mapId)?.name || "-";
        const map2 = ALL_MAPS.find((m) => m.id === picksList[1]?.mapId)?.name || "-";
        statusTitle = `BO3 Locked: Map 1 ${map1} | Map 2 ${map2} | Decider ${deciderMap.name}`;
      } else {
        statusTitle = `BO1 Match Map Locked: ${deciderMap.name}`;
      }
      statusSub = "Click Reset Veto to run another scenario or jump into Match Mode.";
    } else if (currentStep) {
      statusTitle = `Step ${stepIndex + 1} of ${sequence.length}: ${currentStep.actor} ${currentStep.action}`;
      statusSub = `Click any available map below to ${currentStep.action.toLowerCase()} it.`;
    }

    const cardsHtml = ALL_MAPS.map((map) => {
      const tier = MAP_TIERS[map.id] || { badge: "POOL", color: "#94a3b8" };
      const act = actionByMap[map.id];
      const isDecider = deciderMap && deciderMap.id === map.id;

      let stateClass = "is-available";
      let stateLabel = "AVAILABLE";
      let overlayHtml = "";

      if (act && act.action === "BAN") {
        stateClass = "is-banned";
        stateLabel = `BANNED (${act.actor === "Bucees Bandits" ? "BB" : "OPP"})`;
        overlayHtml = `<div class="veto-state-overlay" style="color:var(--red)">BANNED</div>`;
      } else if (act && act.action === "PICK") {
        stateClass = "is-picked";
        stateLabel = `PICKED (${act.actor === "Bucees Bandits" ? "BB" : "OPP"})`;
        overlayHtml = `<div class="veto-state-overlay" style="color:var(--cyan)">PICKED</div>`;
      } else if (isDecider) {
        stateClass = "is-decider";
        stateLabel = "DECIDER MAP";
        overlayHtml = `<div class="veto-state-overlay" style="color:var(--green)">DECIDER</div>`;
      }

      return `
        <button type="button" class="veto-map-card ${stateClass}" data-action="veto-click-map" data-map-id="${esc(map.id)}" ${stateClass !== "is-available" ? "disabled" : ""}>
          <div class="veto-map-thumb">
            <img src="assets/radars/${esc(map.id)}.png" alt="${esc(map.name)} radar preview">
            ${overlayHtml}
          </div>
          <div class="veto-map-info">
            <div class="veto-map-head">
              <span class="veto-map-name">${esc(map.name)}</span>
              <span class="badge" style="color:${tier.color};border-color:${tier.color}55">${esc(tier.badge)}</span>
            </div>
            <span class="mono" style="font-size:11px;color:var(--text-muted)">${esc(stateLabel)}</span>
          </div>
        </button>
      `;
    }).join("");

    return `
      <div class="card card-pad">
        <div class="veto-toolbar">
          <div>
            <h2 class="section-heading">Interactive ESEA Map Veto Simulator</h2>
            <p class="section-sub">Recommended Permaban: ${esc(META.recommendedPermaban || "Anubis")}</p>
          </div>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
            <div class="side-segment" role="group" aria-label="Veto format">
              <button type="button" class="side-btn is-ct ${state.vetoFormat === "bo1" ? "is-active" : ""}" data-action="set-veto-format" data-format="bo1">BO1 (6 Bans)</button>
              <button type="button" class="side-btn is-ct ${state.vetoFormat === "bo3" ? "is-active" : ""}" data-action="set-veto-format" data-format="bo3">BO3 (B-B-P-P-B-B)</button>
            </div>
            <button type="button" class="btn btn-sm" data-action="reset-veto">
              ${ICONS.refresh}
              <span>Reset Veto</span>
            </button>
          </div>
        </div>

        <div class="veto-banner ${isComplete ? "is-done" : ""}">
          <div>
            <div style="font-family:var(--font-display);font-size:16px;font-weight:700">${esc(statusTitle)}</div>
            <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px">${esc(statusSub)}</div>
          </div>
          <div class="veto-step-track">${stepTrackHtml}</div>
        </div>

        <div class="veto-grid">${cardsHtml}</div>
      </div>
    `;
  }

  function renderPrepEconomy() {
    const eco = MATCH_TOOLS.economyMR12 || {};
    const lossRows = (eco.lossBonus || []).map((row) => `
      <tr>
        <td style="font-weight:600;color:var(--text-primary)">${esc(row.streak)}</td>
        <td class="mono" style="font-weight:700;color:var(--green)">${esc(row.amount)}</td>
        <td>${esc(row.note)}</td>
      </tr>
    `).join("");

    const ruleCards = (eco.buyRules || []).map((rule) => `
      <article class="eco-rule-card">
        <h4>${esc(rule.title)}</h4>
        <p class="eco-rule-line"><strong style="color:var(--amber)">T-Side:</strong> ${esc(rule.tRule)}</p>
        <p class="eco-rule-line"><strong style="color:var(--cyan)">CT-Side:</strong> ${esc(rule.ctRule)}</p>
      </article>
    `).join("");

    const pistolRows = (eco.pistolDefaults || []).map((row) => {
      const p = getPlayerById(row.player);
      return `
        <tr>
          <td>
            <div class="player-chip">
              <span class="player-chip-dot" style="background:${p ? p.color : "#38bdf8"}"></span>
              <span>${esc(getHandle(row.player))}</span>
            </div>
          </td>
          <td>${esc(row.tBuy)}</td>
          <td>${esc(row.ctBuy)}</td>
        </tr>
      `;
    }).join("");

    return `
      <div class="stack-lg">
        <section class="card card-pad">
          <div style="margin-bottom:14px">
            <h2 class="section-heading">MR12 Loss Bonus Ladder</h2>
            <p class="section-sub">Fast freeze-time money check for synced team buys.</p>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Loss Streak</th>
                  <th>Bonus / Player</th>
                  <th>Tactical Note</th>
                </tr>
              </thead>
              <tbody>${lossRows}</tbody>
            </table>
          </div>
        </section>

        <section class="card card-pad">
          <div style="margin-bottom:14px">
            <h2 class="section-heading">4 Core MR12 Buy Rules</h2>
            <p class="section-sub">Never force alone when 4 teammates are saving.</p>
          </div>
          <div class="grid-2">${ruleCards}</div>
        </section>

        <section class="card card-pad">
          <div style="margin-bottom:14px">
            <h2 class="section-heading">4 Pro CT Retake Rules &amp; Save Clock</h2>
            <p class="section-sub">Vitality / NAVI / MOUZ retake checklist: sync first, use HE smoke-breaks, and protect economy on unwinnable retakes.</p>
          </div>
          <div class="grid-2">
            ${(MATCH_TOOLS.retakeRules2026 || []).map((r) => `
              <article class="eco-rule-card">
                <h4>${esc(r.num)}. ${esc(r.title)}</h4>
                <p style="margin:0;font-size:13px;color:var(--text-secondary)">${esc(r.detail)}</p>
              </article>
            `).join("")}
          </div>
        </section>

        <details class="card prep-accordion">
          <summary class="prep-accordion-summary">
            <div>
              <span class="prep-accordion-title">5-Player Pistol Round Buy Defaults</span>
              <span class="prep-accordion-sub">Standardized Round 1 &amp; Round 13 utility split</span>
            </div>
            <span class="prep-accordion-meta">
              <span class="count-pill">5 Players</span>
              ${ICONS.chevron}
            </span>
          </summary>
          <div class="prep-accordion-body">
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Player</th>
                    <th>T-Side Pistol Buy</th>
                    <th>CT-Side Pistol Buy</th>
                  </tr>
                </thead>
                <tbody>${pistolRows}</tbody>
              </table>
            </div>
          </div>
        </details>
      </div>
    `;
  }

  function renderPrepAudit() {
    const leak = FACEIT_AUDIT.biggestLeak || {};
    const playerRows = PLAYERS.map((p) => {
      const s = FACEIT_AUDIT.players?.[p.id] || {};
      return `
        <tr class="is-clickable" data-action="open-player-role" data-player-id="${esc(p.id)}">
          <td>
            <div class="player-chip">
              <span class="player-chip-dot" style="background:${p.color}"></span>
              <div>
                <span>${esc(getHandle(p.id))}</span>
                <span class="player-chip-role">${esc(p.role)}</span>
              </div>
            </div>
          </td>
          <td class="mono">Lvl ${esc(s.level ?? "-")} (${esc(s.elo ?? "-")})</td>
          <td class="mono">${esc(s.kd || "-")}</td>
          <td class="mono">${esc(s.adr || "-")}</td>
          <td class="mono">${esc(s.openingPct || "-")}</td>
          <td class="mono">${esc(s.utilDmg || "-")}</td>
          <td class="mono" style="color:var(--amber)">${esc(s.tradedPct || "-")}</td>
        </tr>
      `;
    }).join("");

    const vetoCards = (FACEIT_AUDIT.vetoPlan || []).map((tier) => `
      <article class="resource-card" style="border-left:3px solid ${tier.color}">
        <div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px">
            <h4>${esc(tier.tier)}</h4>
            <span class="badge" style="color:${tier.color};border-color:${tier.color}55">${esc(tier.badge)}</span>
          </div>
          <p style="color:var(--text-primary);font-weight:600;margin-bottom:6px">${esc((tier.maps || []).join(", "))}</p>
          <p>${esc(tier.evidence)}</p>
        </div>
        <p style="color:var(--text-secondary)"><strong>Action:</strong> ${esc(tier.action)}</p>
      </article>
    `).join("");

    return `
      <div class="stack-lg">
        <div class="alert-banner">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">
            <h3 style="display:flex;align-items:center;gap:8px">${ICONS.alert} <span>Buddy Rule Alert: ${esc(leak.title || "Increase Traded Deaths")}</span></h3>
            ${FACEIT_AUDIT.teamPageUrl ? `
              <a class="btn btn-sm" href="${esc(FACEIT_AUDIT.teamPageUrl)}" target="_blank" rel="noopener noreferrer">
                <span>FACEIT Team Page</span>
                ${ICONS.external}
              </a>
            ` : ""}
          </div>
          <p>${esc(leak.summary || "")}</p>
          <p><strong style="color:var(--text-primary)">Fix:</strong> ${esc(leak.fix || "")}</p>
        </div>

        <section class="card card-pad">
          <div style="margin-bottom:14px">
            <h2 class="section-heading">5-Player FACEIT Comparison</h2>
            <p class="section-sub">Click any player row to open their personal Role &amp; Nades study room.</p>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Player</th>
                  <th>Level / ELO</th>
                  <th>K/D</th>
                  <th>ADR</th>
                  <th>Opening %</th>
                  <th>Util Dmg</th>
                  <th>Traded %</th>
                </tr>
              </thead>
              <tbody>${playerRows}</tbody>
            </table>
          </div>
        </section>

        <section class="card card-pad">
          <div style="margin-bottom:14px">
            <h2 class="section-heading">Season 60 Map Pool Priority</h2>
            <p class="section-sub">Evidence-backed veto tiers from FACEIT Season 10 team reps.</p>
          </div>
          <div class="grid-2">${vetoCards}</div>
        </section>
      </div>
    `;
  }

  function renderPrepConfigs() {
    const activeCfg = CONFIG_FILES.find((c) => c.id === state.cfgId) || CONFIG_FILES[0];

    const cfgTabsHtml = CONFIG_FILES.map((c) => `
      <button type="button" class="filter-chip ${c.id === activeCfg.id ? "is-active" : ""}" data-action="select-cfg" data-cfg-id="${c.id}">
        ${esc(c.filename)}
      </button>
    `).join("");

    const proServersHtml = (FACEIT_AUDIT.proServers || []).map((srv) => `
      <article class="resource-card">
        <div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px">
            <h4>${esc(srv.name)}</h4>
            <span class="badge badge-green">${esc(srv.cost)}</span>
          </div>
          <p>${esc(srv.bestFor)}</p>
        </div>
        <a class="btn btn-sm" href="${esc(srv.url)}" target="_blank" rel="noopener noreferrer">
          <span>Open Server</span>
          ${ICONS.external}
        </a>
      </article>
    `).join("");

    const workshopHtml = (META.workshopMaps || []).map((wm) => `
      <article class="resource-card">
        <div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px">
            <h4>${esc(wm.name)}</h4>
            <span class="badge">${esc(wm.dailyMins)} min/day</span>
          </div>
          <p style="color:var(--cyan);margin-bottom:4px">${esc(wm.category)} (Replaces ${esc(wm.replaces)})</p>
          <p>${esc(wm.howToUse)}</p>
        </div>
      </article>
    `).join("");

    const ecoToolsHtml = (MATCH_TOOLS.ecosystemTools || []).map((tool) => `
      <article class="resource-card">
        <div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px">
            <h4>${esc(tool.name)}</h4>
            <span class="badge badge-green">${esc(tool.cost)}</span>
          </div>
          <p style="color:var(--amber);margin-bottom:4px">${esc(tool.category)}</p>
          <p>${esc(tool.why)}</p>
        </div>
        <a class="btn btn-sm" href="${esc(tool.url)}" target="_blank" rel="noopener noreferrer">
          <span>Launch Tool</span>
          ${ICONS.external}
        </a>
      </article>
    `).join("");

    const scheduleHtml = (META.weeklySchedule || []).map((item) => `
      <article class="schedule-card">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
          <h4 style="margin:0;font-size:14px">${esc(item.day)}</h4>
          <span class="badge">${esc(item.duration)}</span>
        </div>
        <p style="margin:4px 0 0;font-size:12px;color:var(--cyan)">${esc(item.focus)}</p>
        <ul>
          ${(item.checklist || []).map((c) => `<li>${esc(c)}</li>`).join("")}
        </ul>
      </article>
    `).join("");

    const patchNotesHtml = (MATCH_TOOLS.patchMeta2026 || []).map((p) => `
      <article class="resource-card">
        <div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px">
            <h4>${esc(p.title)}</h4>
            <span class="badge">${esc(p.tag)}</span>
          </div>
          <p>${esc(p.detail)}</p>
        </div>
      </article>
    `).join("");

    const serversCount = (FACEIT_AUDIT.proServers || []).length;
    const workshopCount = (META.workshopMaps || []).length;
    const toolsCount = (MATCH_TOOLS.ecosystemTools || []).length;
    const patchCount = (MATCH_TOOLS.patchMeta2026 || []).length;
    const scheduleCount = (META.weeklySchedule || []).length;

    const activeMap = getActiveMap();
    const regimen = MATCH_TOOLS.practiceRegimen || {};
    const blocks = regimen.blocks || [];
    const pracChecks = readJsonStore(STORAGE_KEYS.pracChecks, {});
    const doneBlocks = blocks.filter((b) => !!pracChecks[b.id]).length;

    const mapPickPills = ALL_MAPS.filter((m) => m.id !== "anubis").map((m) => {
      const tier = MAP_TIERS[m.id] || { color: "#94a3b8" };
      const isAct = activeMap && m.id === activeMap.id;
      return `
        <button type="button" class="filter-chip ${isAct ? "is-active" : ""}" data-action="select-map" data-map-id="${esc(m.id)}" style="display:inline-flex;align-items:center;gap:6px">
          <span style="width:7px;height:7px;border-radius:50%;background:${tier.color};display:inline-block"></span>
          <span>${esc(m.name)}</span>
        </button>
      `;
    }).join("");

    const activeMapStrats = activeMap ? (activeMap.tStrats || []).map((s) => s.name).join(" | ") : "";
    const blocksHtml = blocks.map((b) => {
      const checked = !!pracChecks[b.id];
      return `
        <article class="resource-card" style="${checked ? "opacity:0.65;border-color:rgba(34,197,94,0.35)" : ""}">
          <div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px;flex-wrap:wrap">
              <label style="display:inline-flex;align-items:center;gap:8px;cursor:pointer;font-weight:700;font-size:14px;color:var(--text-primary)">
                <input type="checkbox" data-action="toggle-prac-block" data-block-id="${esc(b.id)}" ${checked ? "checked" : ""} style="width:18px;height:18px;accent-color:#22c55e;cursor:pointer">
                <span style="${checked ? "text-decoration:line-through" : ""}">${esc(b.title)}</span>
              </label>
              <span class="badge">${esc(b.time)}</span>
            </div>
            <ul style="margin:0 0 10px 18px;padding:0;display:flex;flex-direction:column;gap:4px;font-size:12.5px;color:var(--text-secondary)">
              ${(b.steps || []).map((st) => `<li>${esc(st)}</li>`).join("")}
            </ul>
          </div>
          <button type="button" class="btn btn-sm" data-action="${esc(b.ctaAction)}">
            <span>${esc(b.ctaLabel)}</span>
          </button>
        </article>
      `;
    }).join("");

    const fourWeekRows = (regimen.fourWeekPlan || []).map((w) => `
      <tr>
        <td style="font-weight:700;color:var(--text-primary)">${esc(w.week)}</td>
        <td style="color:var(--cyan)">${esc(w.maps)}</td>
        <td>${esc(w.focus)}</td>
      </tr>
    `).join("");

    return `
      <div class="stack-lg">
        <section class="card card-pad">
          <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:12px">
            <div>
              <h2 class="section-heading">Tonight's 60-Min Practice Runbook (${esc(activeMap ? activeMap.name : "Select Map")})</h2>
              <p class="section-sub">${esc(regimen.rule || "Pick one map per session and follow Blocks 1-4.")} | Progress: <strong style="color:var(--text-primary)">${doneBlocks}/${blocks.length}</strong></p>
            </div>
            <button type="button" class="btn btn-sm" data-action="reset-prac-checks">Reset Checklist</button>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px">${mapPickPills}</div>
          ${activeMapStrats ? `<p style="margin:0 0 14px;font-size:12px;color:var(--text-muted)"><strong style="color:var(--amber)">Tonight's 4 T Strats (${esc(activeMap.name)}):</strong> ${esc(activeMapStrats)}</p>` : ""}

          <div class="grid-2">${blocksHtml}</div>
        </section>

        <div class="prep-accordions-stack">
          <details class="card prep-accordion">
            <summary class="prep-accordion-summary">
              <div>
                <span class="prep-accordion-title">7 Core Team Philosophies (Bucees Bandits Rules)</span>
                <span class="prep-accordion-sub">The 7 habits that turn a 5-stack PUG into an ESEA League team</span>
              </div>
              <span class="prep-accordion-meta">
                <span class="count-pill">${(regimen.corePhilosophies || []).length} Rules</span>
                ${ICONS.chevron}
              </span>
            </summary>
            <div class="prep-accordion-body">
              <div class="grid-2">
                ${(regimen.corePhilosophies || []).map((p) => `
                  <article class="resource-card">
                    <div>
                      <h4 style="margin-bottom:6px;color:var(--amber)">${esc(p.num)}. ${esc(p.title)}</h4>
                      <p>${esc(p.detail)}</p>
                    </div>
                  </article>
                `).join("")}
              </div>
            </div>
          </details>

          <details class="card prep-accordion">
            <summary class="prep-accordion-summary">
              <div>
                <span class="prep-accordion-title">How Any Teammate Hosts Practice (Step-by-Step Guide)</span>
                <span class="prep-accordion-sub">Zero dedicated server needed: built-in CS2 Practice + exec prac / bots / dryrun + 3v2 drills</span>
              </div>
              <span class="prep-accordion-meta">
                <span class="count-pill">${(regimen.hostGuide || []).length} Steps</span>
                ${ICONS.chevron}
              </span>
            </summary>
            <div class="prep-accordion-body">
              <div class="grid-2">
                ${(regimen.hostGuide || []).map((g) => `
                  <article class="resource-card">
                    <div>
                      <h4 style="margin-bottom:6px;color:var(--cyan)">${esc(g.step)}</h4>
                      <p>${esc(g.detail)}</p>
                    </div>
                  </article>
                `).join("")}
              </div>
            </div>
          </details>

          <details class="card prep-accordion">
            <summary class="prep-accordion-summary">
              <div>
                <span class="prep-accordion-title">4-Week ESEA Season 60 Map Rotation</span>
                <span class="prep-accordion-sub">Which map to drill each night (Core 3 -> Nuke -> Mirage/Inferno)</span>
              </div>
              <span class="prep-accordion-meta">
                <span class="count-pill">4-Week Plan</span>
                ${ICONS.chevron}
              </span>
            </summary>
            <div class="prep-accordion-body">
              <div class="table-wrap">
                <table class="data-table">
                  <thead><tr><th>Week</th><th>Practice Maps</th><th>Goal</th></tr></thead>
                  <tbody>${fourWeekRows}</tbody>
                </table>
              </div>
            </div>
          </details>

          <details class="card prep-accordion">
            <summary class="prep-accordion-summary">
              <div>
                <span class="prep-accordion-title">Quick Practice Configs (prac.cfg / dryrun.cfg)</span>
                <span class="prep-accordion-sub">${esc(activeCfg.pathNote)} | Console: ${esc(activeCfg.usage)}</span>
              </div>
              <span class="prep-accordion-meta">
                <span class="count-pill">${CONFIG_FILES.length} Configs</span>
                ${ICONS.chevron}
              </span>
            </summary>
            <div class="prep-accordion-body">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:10px">
                <div class="cfg-tabs" style="margin:0">${cfgTabsHtml}</div>
                <button type="button" class="btn btn-primary btn-sm" data-action="copy-cfg" data-cfg-id="${esc(activeCfg.id)}">
                  ${ICONS.copy}
                  <span>Copy ${esc(activeCfg.filename)}</span>
                </button>
              </div>
              <pre class="code-block"><code>${esc(activeCfg.content)}</code></pre>
            </div>
          </details>
          <details class="card prep-accordion">
            <summary class="prep-accordion-summary">
              <div>
                <span class="prep-accordion-title">Free Pro Warmup &amp; Retake Servers</span>
                <span class="prep-accordion-sub">FFA DM, retakes, and executes before scrims</span>
              </div>
              <span class="prep-accordion-meta">
                <span class="count-pill">${serversCount} Free Servers</span>
                ${ICONS.chevron}
              </span>
            </summary>
            <div class="prep-accordion-body">
              <div class="grid-2">${proServersHtml}</div>
            </div>
          </details>

          <details class="card prep-accordion">
            <summary class="prep-accordion-summary">
              <div>
                <span class="prep-accordion-title">Free Steam Workshop Maps</span>
                <span class="prep-accordion-sub">Prefire, spray control, and arena training</span>
              </div>
              <span class="prep-accordion-meta">
                <span class="count-pill">${workshopCount} Workshop Maps</span>
                ${ICONS.chevron}
              </span>
            </summary>
            <div class="prep-accordion-body">
              <div class="grid-3">${workshopHtml}</div>
            </div>
          </details>

          <details class="card prep-accordion">
            <summary class="prep-accordion-summary">
              <div>
                <span class="prep-accordion-title">Free CS2 Ecosystem Tools</span>
                <span class="prep-accordion-sub">Live boards, sub-tick lineups, and demo analytics</span>
              </div>
              <span class="prep-accordion-meta">
                <span class="count-pill">${toolsCount} Free Tools</span>
                ${ICONS.chevron}
              </span>
            </summary>
            <div class="prep-accordion-body">
              <div class="grid-3">${ecoToolsHtml}</div>
            </div>
          </details>

          <details class="card prep-accordion">
            <summary class="prep-accordion-summary">
              <div>
                <span class="prep-accordion-title">2026 CS2 Patch &amp; Engine Notes</span>
                <span class="prep-accordion-sub">Map geometry updates and engine changes for S60</span>
              </div>
              <span class="prep-accordion-meta">
                <span class="count-pill">${patchCount} Patch Notes</span>
                ${ICONS.chevron}
              </span>
            </summary>
            <div class="prep-accordion-body">
              <div class="grid-3">${patchNotesHtml}</div>
            </div>
          </details>

          <details class="card prep-accordion">
            <summary class="prep-accordion-summary">
              <div>
                <span class="prep-accordion-title">Weekly 2-Match ESEA Schedule</span>
                <span class="prep-accordion-sub">Structured cadence for Open division progression</span>
              </div>
              <span class="prep-accordion-meta">
                <span class="count-pill">${scheduleCount}-Day Schedule</span>
                ${ICONS.chevron}
              </span>
            </summary>
            <div class="prep-accordion-body">
              <div class="grid-2">${scheduleHtml}</div>
            </div>
          </details>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // Master Render
  // =========================================================================
  function renderAll() {
    syncHeader();
    if (!els.workspaceRoot) return;

    if (state.workspace === "match") {
      els.workspaceRoot.innerHTML = renderMatchMode();
    } else if (state.workspace === "role") {
      els.workspaceRoot.innerHTML = renderRoleWorkspace();
    } else {
      els.workspaceRoot.innerHTML = renderTeamPrep();
    }

    if (state.drawer.open) {
      renderNadeDrawer();
    }
  }

  // =========================================================================
  // Event Wiring
  // =========================================================================
  function handleDelegatedClick(evt) {
    const target = evt.target.closest("[data-action]");
    if (!target) return;

    const action = target.dataset.action;

    switch (action) {
      case "pick-seat":
        pickSeat(target.dataset.playerId);
        break;
      case "select-map":
        setMap(target.dataset.mapId);
        break;
      case "select-side":
        setSide(target.dataset.side);
        break;
      case "select-strat":
        setStratIndex(Number(target.dataset.stratIdx));
        break;
      case "toggle-focus":
        toggleFocusMode();
        break;
      case "toggle-audibles":
        state.showAudibles = !state.showAudibles;
        renderAll();
        break;
      case "toggle-teammates":
        state.showAllTeammates = !state.showAllTeammates;
        renderAll();
        break;
      case "toggle-timeline":
        state.showTimeline = !state.showTimeline;
        renderAll();
        break;
      case "toggle-mobile-radar":
        state.showMobileRadar = !state.showMobileRadar;
        if (!state.showMobileRadar) {
          stopRadarPlayback(false);
        }
        renderAll();
        break;
      case "select-radar-phase":
        selectRadarPhase(Number(target.dataset.phaseIdx));
        break;
      case "toggle-radar-play":
        toggleRadarPlay();
        break;
      case "open-nade-drawer":
        openNadeDrawer(target.dataset.playerId, target.dataset.util);
        break;
      case "pick-role-player":
        setPlayer(target.dataset.playerId);
        break;
      case "select-role-tab":
        if (VALID_ROLE_TABS.has(target.dataset.roleTab)) {
          state.roleTab = target.dataset.roleTab;
          writeStore(STORAGE_KEYS.roleTab, state.roleTab);
          renderAll();
        }
        break;
      case "jump-map-match":
        resetRadarState();
        state.mapId = target.dataset.mapId;
        state.stratIdx = 0;
        writeStore(STORAGE_KEYS.mapId, state.mapId);
        setWorkspace("match");
        break;
      case "filter-nade-side":
        state.nadeSideFilter = target.dataset.value;
        renderAll();
        break;
      case "filter-nade-type":
        state.nadeTypeFilter = target.dataset.value;
        renderAll();
        break;
      case "filter-nade-mastery":
        state.nadeMasteryFilter = target.dataset.value;
        renderAll();
        break;
      case "toggle-nade-mine":
        state.nadeOnlyMine = !state.nadeOnlyMine;
        renderAll();
        break;
      case "select-prep-tab":
        if (VALID_PREP_TABS.has(target.dataset.prepTab)) {
          state.prepTab = target.dataset.prepTab;
          writeStore(STORAGE_KEYS.prepTab, state.prepTab);
          renderAll();
        }
        break;
      case "set-veto-format":
        state.vetoFormat = target.dataset.format === "bo3" ? "bo3" : "bo1";
        state.vetoActions = [];
        renderAll();
        break;
      case "reset-veto":
        state.vetoActions = [];
        renderAll();
        break;
      case "veto-click-map": {
        const mapId = target.dataset.mapId;
        const seq = VETO_SEQUENCES[state.vetoFormat] || VETO_SEQUENCES.bo1;
        if (state.vetoActions.length >= seq.length) return;
        if (state.vetoActions.some((a) => a.mapId === mapId)) return;
        const step = seq[state.vetoActions.length];
        state.vetoActions.push({ mapId, actor: step.actor, action: step.action });
        renderAll();
        break;
      }
      case "open-player-role":
        state.rolePreviewPlayerId = target.dataset.playerId;
        if (state.playerId !== "all") {
          state.playerId = target.dataset.playerId;
          writeStore(STORAGE_KEYS.player, state.playerId);
        }
        setWorkspace("role");
        break;
      case "select-cfg":
        state.cfgId = target.dataset.cfgId;
        renderAll();
        break;
      case "copy-cfg": {
        const cfg = CONFIG_FILES.find((c) => c.id === target.dataset.cfgId);
        if (cfg) copyToClipboard(cfg.content, cfg.filename);
        break;
      }
      case "copy-cfg-prac": {
        const cfg = CONFIG_FILES.find((c) => c.id === "prac");
        if (cfg) copyToClipboard(cfg.content, cfg.filename);
        break;
      }
      case "copy-cfg-bots": {
        const cfg = CONFIG_FILES.find((c) => c.id === "bots");
        if (cfg) copyToClipboard(cfg.content, cfg.filename);
        break;
      }
      case "copy-cfg-bots-live": {
        const cfg = CONFIG_FILES.find((c) => c.id === "bots_live");
        if (cfg) copyToClipboard(cfg.content, cfg.filename);
        break;
      }
      case "copy-cfg-bots-live-t": {
        const cfg = CONFIG_FILES.find((c) => c.id === "bots_live_t");
        if (cfg) copyToClipboard(cfg.content, cfg.filename);
        break;
      }
      case "jump-role-nades":
        setWorkspace("role");
        break;
      case "jump-match-mode":
        setWorkspace("match");
        break;
      case "jump-veto":
        state.prepTab = "veto";
        writeStore(STORAGE_KEYS.prepTab, "veto");
        renderAll();
        break;
      case "reset-prac-checks":
        writeJsonStore(STORAGE_KEYS.pracChecks, {});
        renderAll();
        showToast("Practice checklist reset");
        break;
      default:
        break;
    }
  }

  function handleDelegatedChange(evt) {
    const pracBox = evt.target.closest('input[data-action="toggle-prac-block"]');
    if (pracBox) {
      const id = pracBox.dataset.blockId;
      const checks = readJsonStore(STORAGE_KEYS.pracChecks, {});
      checks[id] = !!pracBox.checked;
      writeJsonStore(STORAGE_KEYS.pracChecks, checks);
      renderAll();
      return;
    }
    const input = evt.target.closest('input[data-action="toggle-nade"]');
    if (!input) return;
    const mapId = input.dataset.mapId;
    const nadeKey = input.dataset.nadeKey;
    const map = ALL_MAPS.find((m) => m.id === mapId);
    if (!map) return;
    const nade = (map.keyNades || []).find((n) => getNadeKey(map.id, n) === nadeKey);
    if (!nade) return;
    toggleNadeMastered(map.id, nade);
    renderAll();
  }

  function handleKeydown(evt) {
    if (!state.isUnlocked || !state.hasPickedSeat) return;

    if (evt.key === "Escape") {
      if (state.drawer.open) {
        closeNadeDrawer();
        return;
      }
      if (state.shortcutsOpen) {
        setShortcutsOpen(false);
        return;
      }
    }

    const tag = (evt.target && evt.target.tagName) ? evt.target.tagName.toLowerCase() : "";
    if (tag === "input" || tag === "textarea" || tag === "select") return;
    if (evt.ctrlKey || evt.metaKey || evt.altKey) return;

    const key = evt.key.toLowerCase();

    // 1-7: Switch Map in priority order
    if (/^[1-7]$/.test(key)) {
      const idx = Number(key) - 1;
      if (ALL_MAPS[idx]) {
        setMap(ALL_MAPS[idx].id);
      }
      return;
    }

    // T / C: Side switch
    if (key === "t") {
      setSide("t");
      return;
    }
    if (key === "c") {
      setSide("ct");
      return;
    }

    // Q / W / E / R: Strats 1 to 4
    const stratKeys = { q: 0, w: 1, e: 2, r: 3 };
    if (Object.prototype.hasOwnProperty.call(stratKeys, key)) {
      if (state.workspace !== "match") setWorkspace("match");
      setStratIndex(stratKeys[key]);
      return;
    }

    // M: Toggle Focus Mode in Match Mode
    if (key === "m") {
      if (state.workspace !== "match") setWorkspace("match");
      toggleFocusMode();
    }
  }

  function init() {
    if (els.passcodeForm) {
      els.passcodeForm.addEventListener("submit", handleUnlockSubmit);
    }

    if (els.lockPortalBtn) {
      els.lockPortalBtn.addEventListener("click", lockPortal);
    }

    els.workspaceNavBtns.forEach((btn) => {
      btn.addEventListener("click", () => setWorkspace(btn.dataset.workspace));
    });

    if (els.playerSelect) {
      els.playerSelect.addEventListener("change", (evt) => setPlayer(evt.target.value));
    }

    if (els.shortcutsBtn) {
      els.shortcutsBtn.addEventListener("click", (evt) => {
        evt.stopPropagation();
        setShortcutsOpen(!state.shortcutsOpen);
      });
    }

    if (els.shortcutsClose) {
      els.shortcutsClose.addEventListener("click", () => setShortcutsOpen(false));
    }

    document.addEventListener("click", (evt) => {
      if (state.shortcutsOpen && els.shortcutsPopover && !els.shortcutsPopover.contains(evt.target) && evt.target !== els.shortcutsBtn) {
        setShortcutsOpen(false);
      }
    });

    if (els.drawerBackdrop) {
      els.drawerBackdrop.addEventListener("click", closeNadeDrawer);
    }

    if (els.drawerCloseBtn) {
      els.drawerCloseBtn.addEventListener("click", closeNadeDrawer);
    }

    document.addEventListener("click", handleDelegatedClick);
    document.addEventListener("change", handleDelegatedChange);
    document.addEventListener("keydown", handleKeydown);

    syncGate();
    renderAll();
  }

  init();
})();
