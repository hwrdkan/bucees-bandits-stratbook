window.STRATBOOK_DATA = window.STRATBOOK_DATA || {};

window.STRATBOOK_DATA.meta = {
  league: "Bucees Bandits | ESEA League Season 60 (Open 1-8)",
  updated: "2026-12-30",
  activeDutyPool: ["Ancient", "Anubis", "Cache", "Dust II", "Inferno", "Mirage", "Nuke"],
  recommendedPermaban: "Anubis (0-4 team reps + 2026 rework); avoid Inferno until Banana util is drilled",
  core3Start: ["Cache", "Ancient", "Dust II"],
  commsRule: "Name -> Location -> Action (e.g., 'dl337, Ramp, flashing in 2')",
  igl4Check: [
    "Info (where are CTs?)",
    "Readiness (util & trade spacing set?)",
    "Resources (guns/util left?)",
    "Flank (who watches backstab?)"
  ],
  tools: [
    {
      name: "stratbook.pro (Live Room)",
      url: "https://stratbook.pro/map",
      cost: "100% Free (Ko-fi supported)",
      bestUse: "Multiplayer real-time 2D tactics board with Create Room links and all 7 ESEA S60 maps",
      howWeUseIt: "Open a free room link during team meetings when all 5 players need to draw live together."
    },
    {
      name: "csnades.gg (Lineups & Instant Guides)",
      url: "https://csnades.gg/guides",
      cost: "100% Free",
      bestUse: "Sub-tick CS2 smokes, molotovs, flashes, solo combos, and Instant Spawn Smoke guides",
      howWeUseIt: "Every map in our Nade tab links straight to verified csnades.gg filters and instant smoke guides."
    },
    {
      name: "cs2.app (Nades, Tactics & POVs)",
      url: "https://www.cs2.app/nade-directory",
      cost: "100% Free",
      bestUse: "985+ lineups, 406+ pro POVs (/pov-directory), Tactic Directory (/tactic-directory), and 899+ Pro Settings",
      howWeUseIt: "Study 1-2 pro POVs per week matching your exact CT anchor/rotator spot."
    },
    {
      name: "cs2.app (Crosshair, Binds & Sens Tools)",
      url: "https://www.cs2.app/binds-generator",
      cost: "100% Free",
      bestUse: "Crosshair Generator (/crosshair-generator), Binds Generator (/binds-generator), Sens Converter (/sens-converter), Demo Viewer (/demo-viewer)",
      howWeUseIt: "Standardize team jump-throws, radar zoom, and sens/eDPI across all 5 players."
    }
  ],
  workshopMaps: [
    {
      name: "setpos.gg Prefire Series",
      replaces: "Paid Refrag Prefire",
      category: "Prefire & Clearing",
      dailyMins: 15,
      howToUse: "Run your map-of-the-week T entry paths (dl337 and tmike prioritize A/Mid angles; slyme clears lurk corners)."
    },
    {
      name: "Yprac Workshop Maps",
      replaces: "Paid Practice Arenas",
      category: "Angles, Peeks & Nades",
      dailyMins: 15,
      howToUse: "Use Peek Practice and Defense modes to drill CT anchor holds and common T swing timings."
    },
    {
      name: "5E_Prac Prefire",
      replaces: "Paid Crosshair Placement Trainers",
      category: "Prefire & Movement",
      dailyMins: 10,
      howToUse: "Speed-run site clears on Mirage, Inferno, and Ancient focusing on counter-strafe discipline."
    },
    {
      name: "Aim Botz",
      replaces: "Paid Aim Trainers",
      category: "Raw Aim Warmup",
      dailyMins: 10,
      howToUse: "200 one-taps, 200 3-bullet bursts, 100 spray transfers before every scrim or ESEA match."
    },
    {
      name: "Recoil Master",
      replaces: "Paid Spray Trainers",
      category: "Spray Control",
      dailyMins: 5,
      howToUse: "Lock in first 10 bullets of AK-47, M4A1-S, and M4A4 at medium range before queueing."
    },
    {
      name: "Mattiak Aim Trainer / CS2 Labs",
      replaces: "Paid Tracking & Flick Suites",
      category: "Micro-Adjustments & AWP Flicks",
      dailyMins: 10,
      howToUse: "mystic drills micro-flicks and zoom tracking; riflers drill horizontal head-level tracking."
    },
    {
      name: "Free Community Retake Servers (Xplay / Cybershoke)",
      replaces: "Paid Retake Hubs",
      category: "Post-Plant & Retake Reps",
      dailyMins: 20,
      howToUse: "Queue together as 2-3 stacks to practice retake crossfires, smoke defuses, and trade spacing."
    }
  ],
  weeklySchedule: [
    {
      day: "Day 1: Prep & Server Theory",
      focus: "Utility lock-in and map-of-the-week walk-through",
      duration: "60 mins",
      checklist: [
        "15m MatchZy .prac: drill the 6-7 mandatory nades for this week's map",
        "25m MatchZy .dryrun: walk through 4 T strats and 4 CT protocols at 100% comms",
        "20m Anti-strat / veto check: confirm permaban and opponent tendencies"
      ]
    },
    {
      day: "Day 2: Dry-Run + Scrim Block",
      focus: "Live execution under pressure",
      duration: "120 mins",
      checklist: [
        "15m rapid dry-run of pistol round and 1 execute per site",
        "Play 2 full BO1 scrims on our Core 3 maps",
        "10m immediate post-scrim note: fix 1 CT rotation leak and 1 T spacing issue"
      ]
    },
    {
      day: "Day 3: ESEA Match 1",
      focus: "Official league match execution",
      duration: "90 mins",
      checklist: [
        "20m individual warmup (Aim Botz + Prefire) before server join",
        "10m team server check: review pistol strats and comms rule",
        "Play ESEA League Match 1 with disciplined freeze-time calls only"
      ]
    },
    {
      day: "Day 4: Demo Review + Scrim",
      focus: "Fix real match mistakes fast",
      duration: "120 mins",
      checklist: [
        "30m focused demo review of Match 1 (only first 5 deaths, CT retakes, and eco losses)",
        "15m server fix for any missed util or anchor spacing",
        "Play 1-2 scrims applying the exact demo fixes"
      ]
    },
    {
      day: "Day 5: ESEA Match 2",
      focus: "Official league match execution",
      duration: "90 mins",
      checklist: [
        "20m individual warmup and nade refresher",
        "Confirm veto plan and fallback CT setups",
        "Play ESEA League Match 2 and log map win/loss notes"
      ]
    },
    {
      day: "Weekend: Individual Mechanics",
      focus: "Personal sharpness and retake reps",
      duration: "45 mins/day",
      checklist: [
        "15m setpos.gg / Yprac prefire on next week's map",
        "10m Aim Botz + Recoil Master",
        "20m Xplay/Cybershoke Retake servers or FACEIT pug reps"
      ]
    }
  ],
  matchZyCommands: [
    { cmd: ".prac", purpose: "Enter practice mode with infinite ammo, nade trajectory, and full buy anywhere." },
    { cmd: ".dryrun", purpose: "Run live-timer dry runs with real round freeze time and no bots to drill team timings." },
    { cmd: ".rethrow", purpose: "Re-throw your last grenade to test flashes against your own peeks or check smoke gaps." },
    { cmd: ".clear", purpose: "Instantly clear all active smokes, mollies, and decoys on the map." },
    { cmd: ".noflash", purpose: "Toggle flashbang immunity so players can test pop-flash timing and blind angles." },
    { cmd: ".tspawn <n>", purpose: "Teleport to a specific T spawn index to practice spawn-dependent timings and insta-smokes." },
    { cmd: ".ctspawn <n>", purpose: "Teleport to a specific CT spawn index to drill fast mid peeks and early utility." },
    { cmd: ".bot", purpose: "Place a stationary bot at your crosshair to test flash blind spots and wallbang angles." },
    { cmd: ".savenade <name>", purpose: "Save a team lineup on the server so teammates can load and practice it anytime." },
    { cmd: ".exitprac", purpose: "Exit practice mode and return the server to standard match settings." }
  ]
};

window.STRATBOOK_DATA.players = [
  {
    id: "plactus",
    name: "plactus",
    role: "IGL / Flex",
    color: "#38bdf8",
    shortTag: "IGL",
    ctArchetype: "Rotator / Big-Site Helper",
    tArchetype: "Pack Controller & Mid-Round Caller",
    coreDuties: [
      "Call clear freeze-time plan (buy + default or exec) within first 8 seconds.",
      "Run the IGL 4-Check before every mid-round pivot: Info, Readiness, Resources, Flank.",
      "On CT, play rotator spots (Con, Short, Donut) to funnel info and swing fast to help anchors.",
      "On T, throw support flashes for dl337/tmike and manage bomb timing."
    ],
    proStudyRefs: [
      "karrigan (mid-round tempo changes and low-buy calls)",
      "apEX (high-energy pack calling and rotator timings)",
      "chopper (structured defaults with simple late-round splits)"
    ]
  },
  {
    id: "tmike",
    name: "tmike",
    role: "Rifler",
    color: "#f59e0b",
    shortTag: "RFL",
    ctArchetype: "Star Rotator / Mid-Connector Rifler",
    tArchetype: "2nd-In Trade Fragger (Attached to dl337)",
    coreDuties: [
      "Stay within 2 seconds of dl337 on every T contact so zero entry deaths go untraded.",
      "Swing immediately on dl337's contact call: trade first, check utility second.",
      "On CT, own high-impact rotator lanes (Cat, Pit, Cave, Long) and take multi-kill duels.",
      "Step up as secondary mid-round voice when holding key mid map control."
    ],
    proStudyRefs: [
      "NiKo (spacing, micro-peeks, and CT rotator dominance)",
      "donk / XANTARES (decisive trade swings and crosshair discipline)",
      "Spinx (clean 2nd-in site clearing and post-plant positioning)"
    ]
  },
  {
    id: "mystic",
    name: "mystic",
    role: "AWPer",
    color: "#a855f7",
    shortTag: "AWP",
    ctArchetype: "Dynamic / Static AWP Lanes",
    tArchetype: "Opening Picks & Post-Plant Crossfires",
    coreDuties: [
      "Call your CT AWP spawn read in freeze time so plactus can set your flash/bait partner.",
      "Take one clean shot and fall off on CT: staying alive with the AWP beats greedy re-peeks.",
      "On T, punish CT aggression in Mid/Banana/Long, then lock down retake choke points post-plant.",
      "Drop rifles or call hero-AWP setups cleanly during low-buy rounds."
    ],
    proStudyRefs: [
      "m0NESY (dynamic CT AWP repositioning and fast mid picks)",
      "ZywOo (high-percentage post-plant angles and rifle-hybrid rounds)",
      "sh1ro (disciplined survival and clutch retake denial)"
    ]
  },
  {
    id: "dl337",
    name: "dl337",
    role: "Entry",
    color: "#ef4444",
    shortTag: "ENT",
    ctArchetype: "Aggressive Info / Anchor Support",
    tArchetype: "Space Creator & First-In Contact",
    coreDuties: [
      "Never throw deep back-line smokes during entry windows: keep gun out and path clear.",
      "Clear deep site corners on executes to pull CT crosshairs and create space for tmike.",
      "Call instant death info (exact count + spot) so tmike and plactus trade cleanly.",
      "On CT, take early info fights (Ramp, Banana, B Lane, Long) with utility backing."
    ],
    proStudyRefs: [
      "flameZ (fearless space creation and tight entry pathing)",
      "YEKINDAR (early round info gathering and aggressive CT timings)",
      "rain (disciplined site clears and anchor-support duos)"
    ]
  },
  {
    id: "slyme",
    name: "slyme",
    role: "Utility / Lurk",
    color: "#22c55e",
    shortTag: "LRK",
    ctArchetype: "Dedicated Small-Site Anchor (Stall 12-15s)",
    tArchetype: "Extremity Lurk & Main Utility Thrower",
    coreDuties: [
      "On CT, anchor small sites (Mirage B, Inferno B, Ancient A, Dust II B) and stall 12-15s before dying.",
      "Throw the team's mandatory deep smokes and insta-lineups cleanly on cue.",
      "On T, hold extremity map control and ONLY activate lurk timing once the 4-man pack makes contact.",
      "Punish early CT rotators and close out 1vX post-plant clutches."
    ],
    proStudyRefs: [
      "ropz (patient lurk activation and razor-sharp CT anchoring)",
      "jimpphat (unbreakable small-site stalls and utility layering)",
      "frozen (calm mid-round extremity pressure and late-round clutches)"
    ]
  }
];
