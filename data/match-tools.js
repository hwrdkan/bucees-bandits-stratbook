window.STRATBOOK_DATA = window.STRATBOOK_DATA || {};

window.STRATBOOK_DATA.matchTools = {
  economyMR12: {
    lossBonus: [
      { streak: "0 Losses (1st)", amount: "$1,400", note: "T plant adds +$800 each (even on loss)." },
      { streak: "1 Loss (2nd)", amount: "$1,900", note: "Classic Round 2 force-buy or full-save decision." },
      { streak: "2 Losses (3rd)", amount: "$2,400", note: "Full eco here guarantees a full buy next round." },
      { streak: "3 Losses (4th)", amount: "$2,900", note: "Good buy window; watch CT defuse kits." },
      { streak: "4+ Losses (Max)", amount: "$3,400", note: "Max loss bonus; avoid double-saving unless broke." }
    ],
    buyRules: [
      {
        title: "Full Buy Floor (MR12)",
        tRule: "T-Side: $3,900+ (AK $2,700 + Armor $650/$1,000 + Smoke/Flash)",
        ctRule: "CT-Side: $4,500+ (M4A1-S $2,900 + Armor $650 + Smoke/Kit/Flash)"
      },
      {
        title: "Round 2 After Losing Pistol",
        tRule: "T-Side WITH Plant: Full Eco (save to ~$4,200 for Round 3 AK full buy!). T-Side NO Plant: Force Mac-10/Tec-9 + Armor, then eco Round 3.",
        ctRule: "CT-Side: Force MP9/Five-SeveN/Deagle + Armor on Round 2, then full eco Round 3 so you have full M4 + util on Round 4."
      },
      {
        title: "Hero AK / Drop Discipline",
        tRule: "If 1 player has $4,000+ on a half-buy, buy 1 Hero AK for txm1ke or dL337 while others buy P250 + flash to trade.",
        ctRule: "Never force alone when 4 teammates are saving. Sync team money to the $2,000 floor so everyone buys together next round."
      },
      {
        title: "When to Save vs. Retake",
        tRule: "Post-plant: play time, never dry-peek 1v1 when bomb is ticking.",
        ctRule: "CT 2v4 or 1v3 with zero utility and bomb down: SAVE rifles immediately. Saving 2 M4s/AWP wins the next round."
      }
    ],
    pistolDefaults: [
      { player: "plactus", tBuy: "Smoke + 2 Flashes (or P250 + Smoke)", ctBuy: "Defuse Kit + Smoke + Flash" },
      { player: "tmike", tBuy: "Kevlar ($650)", ctBuy: "Kevlar ($650)" },
      { player: "mystic", tBuy: "Kevlar ($650) or P250 + Flash", ctBuy: "Kevlar ($650)" },
      { player: "dl337", tBuy: "Kevlar ($650) - First Contact", ctBuy: "Kevlar ($650) or HE + Flash" },
      { player: "slyme", tBuy: "Smoke + Flash + P250/Decoy", ctBuy: "Smoke + HE (or Kit + Flash)" }
    ]
  },
  ecosystemTools: [
    {
      name: "stratbook.pro (Live 5-Man Board)",
      category: "Tactics Board",
      url: "https://stratbook.pro/map",
      cost: "100% Free",
      why: "Real high-res CS2 radars + Create Room link so all 5 teammates can draw routes live during Discord calls."
    },
    {
      name: "csnades.gg (Lineups & Instant Smokes)",
      category: "Utility",
      url: "https://csnades.gg/guides",
      cost: "100% Free",
      why: "Fastest 5-second video lineups + Instant Spawn Smoke guides for all 7 ESEA Season 60 maps."
    },
    {
      name: "cs2.app (POVs, Tactics & Generators)",
      category: "Pro Study & Tools",
      url: "https://www.cs2.app/pov-directory",
      cost: "100% Free",
      why: "406+ Pro POVs, Tactic Directory, 899+ Pro Settings, plus Crosshair, Binds, and Sens Converters."
    },
    {
      name: "Leetify (Free Demo Analytics)",
      category: "Performance Audit",
      url: "https://leetify.com/",
      cost: "Free Tier",
      why: "Auto-parses FACEIT matches to grade Time-to-Damage, Crosshair Placement, Spray Control, and Trade %."
    },
    {
      name: "Scope.gg (3D Replays & Scouting)",
      category: "Demo & Scouting",
      url: "https://scope.gg/",
      cost: "Free Tier",
      why: "2D/3D match replays to see exactly why you died + prematch opponent FACEIT map-pool scouting."
    },
    {
      name: "CS2util.com (Quick Lineup Ref)",
      category: "Utility",
      url: "https://cs2util.com/",
      cost: "100% Free",
      why: "Fast backup lineup directory for tick-independent CS2 smokes, flashes, and molotovs."
    },
    {
      name: "CS Demo Manager (GitHub Open Source)",
      category: "Team Demo Review",
      url: "https://github.com/akiver/cs-demo-manager",
      cost: "100% Free",
      why: "Best free desktop app for 5-man ESEA demo review (2D radar replay, trade-kill audit, nade heatmaps)."
    }
  ],
  patchMeta2026: [
    {
      tag: "INFERNO (MAR 2026)",
      title: "Graveyard Closed + Extended Balcony",
      detail: "Valve closed off Graveyard and extended A Balcony, opened Church windows above Coffins, and fixed the Church-to-Dark molly exploit. Pit + Extended Balcony is now the primary A anchor pocket."
    },
    {
      tag: "DUST II (MID 2026)",
      title: "Uncovered Mid Xbox Solo Jump",
      detail: "Mid Xbox now allows a clean solo jump onto Catwalk without a boost. CT Cat (plactus) must respect faster early T Cat timings."
    },
    {
      tag: "CACHE (JUL 2026)",
      title: "Active Duty Return + No Outside A-Boost",
      detail: "Replaced Overpass in Premier S5. Outside A-site boost removed; late-2026 patches closed A ammo-crate pixel gaps and adjusted Mid blue-door geometry."
    },
    {
      tag: "ANUBIS (JAN 2026)",
      title: "CT-Side New Drop + Flipped Mid Doors",
      detail: "Old center bridge drop is blocked; new drop hole sits next to flipped Mid doors closer to CT side, plus Z-cave (A) and E-box (B) utility holes."
    },
    {
      tag: "ENGINE (MAR 2026)",
      title: "Reload Rework + Hold-R Silent Reload",
      detail: "Reloading discards leftover bullets in the old mag (stop habit-reloading after 3 shots). Holding R executes a slower, silent reload for 1v1 clutches."
    },
    {
      tag: "ENGINE (JUL 2026)",
      title: "Geometry-Baked C4 Explosion Damage",
      detail: "Bomb damage now uses map-geometry simulation instead of flat radial distance, making late-round rifle saves behind thick cover far more predictable."
    }
  ],
  retakeRules2026: [
    {
      num: "1",
      title: "Stop Trickling (Anchor Stays Alive)",
      detail: "Never dry-peek 1v3 on site. Stay alive deep in a pocket for 4-6s so rotators arrive and turn a chaotic 1v3 into a synced 3v3 pinch."
    },
    {
      num: "2",
      title: "Kit & Plant Call First",
      detail: "Before throwing a single nade, call two facts: who has the Defuse Kit and exact bomb spot (Default, Open, or Smoke-plant)."
    },
    {
      num: "3",
      title: "Molotov -> Flash -> Swing + HE Smoke-Break",
      detail: "Molly the post-plant power spot first, pop-flash as Ts run out, and swing from 2+ angles together. Use HE to blow open T smokes for mystic7's AWP, or micro-pause 4-6s for MOUZ smoke-fade timing."
    },
    {
      num: "4",
      title: "12-Second Save Clock",
      detail: "Defuse takes 5s with kit / 10s without. If <12s remain with no kit or you are 2v4 with zero utility, call SAVE immediately and protect rifles for next round."
    }
  ],
  practiceRegimen: {
    rule: "Pick ONE map per night. Never try to learn 2 new maps in the same session.",
    fourWeekPlan: [
      { week: "Week 1", maps: "Session A: Cache | Session B: Ancient", focus: "Lock Core 2 home maps + Buddy Rule (<1.5s trade)" },
      { week: "Week 2", maps: "Session A: Dust II | Session B: Cache Review", focus: "Finish Core 3 + run first live FACEIT 5-stack reps" },
      { week: "Week 3", maps: "Session A: Nuke (Sleeper) | Session B: Ancient/Dust II", focus: "Lock 4-map BO1 fortress (impossible to ban out!)" },
      { week: "Week 4", maps: "Session A: Mirage | Session B: Inferno", focus: "Rebuild weak maps + drill Banana & B-Apps utility" }
    ],
    blocks: [
      {
        id: "b1",
        time: "0:00 - 0:15 (15m)",
        title: "Block 1: Utility Lock-In (All 5 on T Side -> exec prac)",
        steps: [
          "Host invites all 4 -> Play -> Practice -> Competitive -> load tonight's map -> type exec prac in console.",
          "Everyone opens My Role & Nades -> throws their 2-3 assigned smokes/mollies 3 times in a row until zero misses.",
          "Tap any utility pill in Match Mode to open csnades.gg if anyone forgets a pixel."
        ],
        ctaLabel: "Copy prac.cfg",
        ctaAction: "copy-cfg-prac"
      },
      {
        id: "b2",
        time: "0:15 - 0:30 (15m)",
        title: "Block 2: T-Side Executes vs. Live Camping CT Bots (exec bots_live)",
        steps: [
          "Host types exec bots_live -> wait 10 seconds for the CT bots to spread onto A, Mid, and B -> tap \\ (Backslash) to freeze them camping on site while still shooting!",
          "Everyone opens Match Mode with their own name selected (3-step YOUR PLAY card) and hits Play on the radar to see their route.",
          "Run 3 clean reps of Pistol, Default, A Exec, and B Split. Tap O to reset round, tap \\ to unfreeze bots for 10s, then \\ to lock them camping again."
        ],
        ctaLabel: "Copy bots_live.cfg",
        ctaAction: "copy-cfg-bots-live"
      },
      {
        id: "b3",
        time: "0:30 - 0:45 (15m)",
        title: "Block 3: CT Holds (exec bots_live_t) & 3v2 Half-Map Retakes (exec dryrun)",
        steps: [
          "CT Hold Warmup: Type exec bots_live_t (10 live T bots attacking your CT positions) to drill your locked-in CT crossfires and stall utility.",
          "3v2 Half-Map Splits: Type exec dryrun -> put 2 CTs in their real site spots vs. 3 teammates executing at them with real smokes/flashes, then swap sites.",
          "Final 5 min: 2 Ts defend post-plant vs. 3 CTs drilling A/B Retakes (Kit call + Molotov -> Flash -> 3-man swing)."
        ],
        ctaLabel: "Copy bots_live_t.cfg",
        ctaAction: "copy-cfg-bots-live-t"
      },
      {
        id: "b4",
        time: "0:45 - 1:30 (45m)",
        title: "Block 4: Live FACEIT 5-Stack / Free Executes Server + 5m Debrief",
        steps: [
          "Queue 1-2 FACEIT matches / Pracc.com scrims on tonight's map, OR join an empty NA Executes/Retakes server on xplay.gg or cybershoke.net.",
          "Only 2 rules during scrims: (1) Plactusss calls 1 of the 4 Portal strats every T gun round; (2) dl337 NEVER dry-peeks without tmike within 1.5s + flash.",
          "5-min post-game debrief (zero blame): Name 1 thing that worked and 1 leak to fix next session."
        ],
        ctaLabel: "Open Map Veto",
        ctaAction: "jump-veto"
      }
    ],
    hostGuide: [
      {
        step: "1. Save the Config Files Once (2 Min)",
        detail: "Open 'Quick Practice Configs' below and save prac.cfg, bots_live.cfg, bots_live_t.cfg, and dryrun.cfg inside: C:\\Program Files (x86)\\Steam\\steamapps\\common\\Counter-Strike Global Offensive\\game\\csgo\\cfg\\ (Make sure Windows does NOT add .txt at the end!)."
      },
      {
        step: "2. Launch Built-In Practice Competitive (10 Sec)",
        detail: "Invite all 4 teammates to your normal CS2 lobby -> Play -> Practice -> Competitive -> pick tonight's map -> GO. No dedicated server, no port forwarding, and 100% VAC-safe."
      },
      {
        step: "3. Load ONE Config at a Time (Never All at Once!)",
        detail: "Open console (~): 'exec prac' for infinite nades | 'exec bots_live' for 10 active CT bots defending sites | 'exec bots_live_t' for 10 active T bots attacking your CT setup | 'exec dryrun' for real 1:55 timed executes & 3v2 holds."
      },
      {
        step: "4. Camp-Freeze Trick (Keep CT Bots From Rushing)",
        detail: "After typing 'exec bots_live', wait ~10 seconds for CT bots to reach A, Mid, and B, then press \\ (Backslash) to freeze them camping on site while still shooting! Press \\ again next round so they run back out, or press O to reset round."
      },
      {
        step: "5. Manual Bot Placement & Practice Hotkeys",
        detail: "In 'exec prac' / 'exec bots': N = Fly (noclip, tap N again to stop flying) | L = Rethrow last nade | K = Clear smokes/fire | P = Drop bot at crosshair | [ = Toggle shooting | ] = Toggle crouch | O = Reset round."
      },
      {
        step: "6. Free Public Executes & Retakes Servers (Zero Setup)",
        detail: "If nobody wants to host, open xplay.gg or cybershoke.net (free tier), pick a low-pop NA 'Executes' or 'Retakes' server, and have all 5 join together."
      }
    ],
    corePhilosophies: [
      { num: "1", title: "Trade Everything (1.5s Buddy Rule)", detail: "Never take a dry 1v1 when a teammate is 5s away. When dl337 swings, tmike is glued within 1.5s to refrag immediately. Trading 1-for-1 on T side is always a win." },
      { num: "2", title: "Utility Creates Easy Kills (No Dry Swings)", detail: "Never dry-peek a held angle with a flash or molly in your pocket. Force CTs to move, turn away, or give up space before swinging." },
      { num: "3", title: "CT Anchors Stay Alive, Not Heroic", detail: "An anchor's #1 job (slyme5, dl337, Plactusss) is buying 12-15 seconds for rotators. Get 1 pick or throw delay utility, fall back alive, and retake together." },
      { num: "4", title: "Never Rotate on Utility Alone", detail: "Do not leave your site because of one smoke or flash. Rotate only when bomb is spotted or 3+ players are confirmed with footsteps/utility." },
      { num: "5", title: "Respect Your Role's Win Condition", detail: "Entry (dl337) = space & trades, not K/D. AWP (mystic7) = 1 pick and fall back. IGL (Plactusss) = stay alive past 1:15 to call pivots. Lurk (slyme5) = activate ONLY on pack contact." },
      { num: "6", title: "Sync Economy (Buy & Save Together)", detail: "Never force alone when 4 teammates save. Respect MR12 floors ($3,900+ T / $4,500+ CT) and save rifles on unwinnable 2v4 retakes with zero utility." },
      { num: "7", title: "Short Comms (Name -> Location -> Action)", detail: "Call what you see and need in 3-5 words ('2 Ramp, flashing Short in 2'), then stay quiet for footsteps. Save fixes for the 5-min post-game debrief." }
    ]
  }
};
