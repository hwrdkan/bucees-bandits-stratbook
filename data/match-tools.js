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
  ]
};
