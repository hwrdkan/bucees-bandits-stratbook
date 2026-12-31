window.STRATBOOK_DATA = window.STRATBOOK_DATA || {};

window.STRATBOOK_DATA.mapsCore = [
  // =========================================================================
  // 1. MIRAGE (Core Week 1)
  // =========================================================================
  {
    id: "mirage",
    name: "Mirage",
    shortcut: "1",
    priority: "Core Week 1",
    metaNote2026: "Late-2026 A scaffolding/balcony and bullet-penetration fixes cleaned up A-site angles. T meta relies on instant T-spawn Window+Con smokes, while CTs run retake-oriented 3 A-Con crossfires (CT/Jungle/Stairs) with dl337 anchoring B solo.",
    csnadesUrl: "https://csnades.gg/mirage",
    cs2appUrl: "https://www.cs2.app/nade-directory?map=Mirage",
    instantGuideUrl: "https://csnades.gg/guides/mirage-instant-window-smokes",
    workshopPrefire: "setpos.gg Mirage Prefire + Yprac Mirage",
    positions: {
      ctDefaultName: "3 A-Con / 1 Mid-Cat / 1 B",
      ct: {
        dl337: {
          spot: "B Site Anchor (Van / Bench)",
          role: "Solo B Anchor (stalls B Apps 12-15s)",
          job: "Stall B Apps 12-15s with deep molly + smoke + HE before taking a fight.",
          fallback: "Play Pillar/Bench for multi-kill or stay alive in Market for retake."
        },
        mystic: {
          spot: "Mid Window / Catwalk AWP",
          role: "Mid/Cat AWPer",
          job: "Contest Top Mid off spawn, spot Short/Underpass, and call early Mid-to-B splits for dl337.",
          fallback: "Drop to Market Window or Jungle for retake line."
        },
        tmike: {
          spot: "Connector / A Rotator",
          role: "Mid-A Star Rifler",
          job: "Trade Mid/Con duels with mystic, punish Underpass pushes, and flex A Site on execs.",
          fallback: "Fall to Jungle or Stairs to crossfire with plactus."
        },
        slyme: {
          spot: "A Site Anchor (Ticket / Default)",
          role: "A Anchor & Retake Utility",
          job: "Hold Ramp/Palace crossfire from Ticket/Default; preserve smoke/molly for A-site stall or retake.",
          fallback: "Play CT Spawn or Ticket for retake utility and defuse."
        },
        plactus: {
          spot: "A Site / Jungle-Stairs (IGL)",
          role: "A Crossfire & Mid-Round Caller",
          job: "Anchor Jungle/Stairs crossfire with slyme and tmike, call mid-round rotates, throw anti-exec util.",
          fallback: "Drop to Jungle or CT Spawn to coordinate A retake."
        }
      },
      tDefaultName: "1-3-1 Mid Control Default",
      t: {
        plactus: {
          spot: "Top Mid / Underpass",
          role: "Pack Controller (IGL)",
          job: "Throw Con/Short support flashes, track CT rotates, call A or B split pivot."
        },
        tmike: {
          spot: "Top Mid (2nd-In)",
          role: "Trade Fragger",
          job: "Stay glued to dl337 down Mid or Ramp; instant refrag on Con/Short swings."
        },
        mystic: {
          spot: "Top Mid Boxes / AWP",
          role: "Opening Pick AWP",
          job: "Post on Window/Con gap after Window smoke; hold CT flanks post-plant."
        },
        dl337: {
          spot: "Top Mid / Ramp Entry",
          role: "First-In Entry",
          job: "Gun out first behind Mid boxes or Ramp; clear close angles to open Con/Short."
        },
        slyme: {
          spot: "B Apts / T Spawn Util",
          role: "Extremity Lurk & Util",
          job: "Throw Insta-Window smoke from spawn, hold B push, lurk Apts only on pack contact."
        }
      },
      ctPins: [
        { player: "dl337", x: 23, y: 22, label: "B Anchor (Van/Bench)" },
        { player: "mystic", x: 40, y: 45, label: "Mid Window/Cat AWP" },
        { player: "tmike", x: 50, y: 54, label: "Connector / A Rotator" },
        { player: "plactus", x: 48, y: 63, label: "Jungle / Stairs (IGL)" },
        { player: "slyme", x: 52, y: 76, label: "A Ticket / Default" }
      ],
      tPins: [
        { player: "slyme", x: 64, y: 18, label: "B Apts Lurk" },
        { player: "dl337", x: 74, y: 46, label: "Top Mid Entry" },
        { player: "tmike", x: 78, y: 50, label: "Top Mid Trade" },
        { player: "plactus", x: 72, y: 56, label: "Mid Pack IGL" },
        { player: "mystic", x: 84, y: 48, label: "Mid AWP" }
      ],
      zones: [
        { label: "B SITE", x: 22, y: 24 },
        { label: "MID", x: 54, y: 46 },
        { label: "A SITE", x: 54, y: 76 },
        { label: "CT SPAWN", x: 24, y: 68 },
        { label: "T SPAWN", x: 88, y: 52 }
      ]
    },
    tStrats: [
      {
        id: "mirage-t-pistol",
        name: "Fast B Apts Swarm",
        category: "Pistol",
        buy: "4x Armor + 1x Util (plactus: Smoke + 2x Flash)",
        triggerWord: "SWARM",
        callShorthand: "B-RUSH",
        goal: "Overwhelm solo B anchor before Short rotator arrives; plant safe for Apts/Site crossfire.",
        timeline: [
          { time: "1:55", action: "All 5 sprint TV -> Underpass -> B Apts (no footstep hesitation)." },
          { time: "1:42", action: "plactus throws Market Window smoke + pop-flash over Apts balcony." },
          { time: "1:39", action: "dl337 jumps out Apts toward Bench/Site; tmike jumps right behind for instant trade." },
          { time: "1:32", action: "slyme plants default for Apts; mystic holds Catwalk rush." }
        ],
        ifThen: [
          "IF CT mollies deep Apts early -> plactus smokes fire instantly and full-commit through smoke on flash.",
          "IF B is stacked (3+ CTs spotted) -> plactus calls instant drop to Underpass -> Mid -> A."
        ],
        assignments: {
          dl337: { util: "Armor + Glock", task: "First out Apts window; clear Van and sprint straight to Bench." },
          tmike: { util: "Armor + Glock", task: "Second out Apts; trade dl337 on Van/Site and clear Back-site." },
          plactus: { util: "Smoke + 2x Flash", task: "Smoke Market Window, throw 2 site pop-flashes, call plant and post-plant." },
          mystic: { util: "Armor + P250/Glock", task: "Third out Apts; clear Catwalk/Arches immediately and hold Short retake." },
          slyme: { util: "Armor + Bomb", task: "Fourth out with bomb; plant safe for Apts and play Kitchen/Apts clutch." }
        }
      },
      {
        id: "mirage-t-default",
        name: "1-3-1 Mid Control Default",
        category: "Default",
        buy: "Full Rifle + AWP + Full Util",
        triggerWord: "MID-LOCK",
        callShorthand: "MID-DEFAULT",
        goal: "Take Window + Connector control by 1:20, force CT util burn, then pivot into A or B split.",
        timeline: [
          { time: "1:50", action: "slyme throws Insta-Window smoke; plactus smokes Top Mid cross if needed." },
          { time: "1:40", action: "dl337 + tmike take Mid Boxes off plactus flash; mystic holds Con/Short gap." },
          { time: "1:25", action: "plactus runs IGL 4-Check: call A-Con Split or B-Short Split based on picks." }
        ],
        ifThen: [
          "IF CT breaks Window smoke with HE -> mystic holds re-peek with AWP while dl337/tmike drop Underpass.",
          "IF slyme hears early B rotate -> slyme takes silent Apts control and calls fast B-Short crunch."
        ],
        assignments: {
          dl337: { util: "Flash + Molly", task: "Lead Mid push behind Top Mid boxes; molly Con on plactus cue." },
          tmike: { util: "HE + Flash", task: "Glue to dl337 in Mid; HE Connector or trade Short swing immediately." },
          plactus: { util: "Smoke + 2x Flash", task: "Flash Mid entry, hold Underpass/Con info, call the 1:15 site pivot." },
          mystic: { util: "AWP + Smoke", task: "Hold Window/Con angle from Top Mid; drop back to cover Mid flank post-pivot." },
          slyme: { util: "Smoke + Molly + Flash", task: "Throw Insta-Window smoke from spawn, hold B Apts push, activate on Mid contact." }
        }
      },
      {
        id: "mirage-t-a-exec",
        name: "A-Site Triple Smoke Execute",
        category: "Execute",
        buy: "Full Buy (3 Smokes + 2 Mollies + 3 Flashes)",
        triggerWord: "DROP-A",
        callShorthand: "A-EXEC",
        goal: "Cut off CT, Jungle, and Stairs simultaneously so dl337 and tmike clear Tetris/Site cleanly.",
        timeline: [
          { time: "1:25", action: "Pack stages Ramp/Tetris; slyme stages Palace quietly." },
          { time: "1:15", action: "slyme (Jungle), plactus (Stairs), mystic (CT) throw smokes on 'DROP-A' count." },
          { time: "1:10", action: "plactus throws lamp pop-flash; dl337 swings Tetris -> Firebox, tmike trades Default/Under." },
          { time: "1:02", action: "Plant for Ramp/Palace; slyme exits Palace to pinch CT/Triple." }
        ],
        ifThen: [
          "IF CT smokes Ramp early -> hold 15s, slyme makes Palace noise to pull rotators, then re-exec.",
          "IF CT pushes through Stairs smoke -> mystic holds AWP on Stairs gap from Ramp while pack clears Site."
        ],
        assignments: {
          dl337: { util: "Molly + Flash", task: "Gun out first out Ramp; molly Under-Balcony on swing, clear Firebox/Default." },
          tmike: { util: "HE + Flash", task: "Swing 1 second behind dl337; trade Site/Ticket and take Sandwich control." },
          plactus: { util: "Smoke + 2x Flash + Bomb", task: "Throw Stairs smoke + 2 Ramp pop-flashes, carry bomb for Default/Triple plant." },
          mystic: { util: "AWP + Smoke", task: "Throw CT Ticket smoke from Ramp, then post AWP on Stairs/Jungle gap." },
          slyme: { util: "Smoke + Molly", task: "Throw Jungle smoke (or Palace lurk if mystic/plactus cover 2nd), swing Palace on Ramp contact." }
        }
      },
      {
        id: "mirage-t-b-split",
        name: "Vitality B-Exec + Cat Lurk",
        category: "Execute",
        buy: "Full Buy (Market + Short smokes + Van/Bench mollies)",
        triggerWord: "VITALITY-B",
        callShorthand: "B-EXEC-CAT",
        goal: "Flood B Apts with Market + Short smokes and Van/Bench mollies while slyme walks Mid/Cat to shoot B defenders in the side/back.",
        timeline: [
          { time: "1:35", action: "4-man stages B Apts quietly; slyme walks Underpass -> Mid/Cat to time flank." },
          { time: "1:18", action: "plactus smokes Market Window; mystic smokes Short/Arches from Back Alley." },
          { time: "1:13", action: "tmike mollies Bench/Jail, plactus mollies Van + throws 2 Apts pop-flashes." },
          { time: "1:09", action: "dl337 + tmike jump Apts onto Site as slyme walks Cat Arches to shoot B anchors in the back." }
        ],
        ifThen: [
          "IF CT spots slyme walking Mid early -> slyme fights Cat/Con and 4-man bursts B Apts immediately.",
          "IF CT mollies deep Apts on exec -> plactus waits 5s or smokes fire while slyme holds Cat timing."
        ],
        assignments: {
          dl337: { util: "Flash + HE", task: "Gun-first out Apts window on flash; clear Van/Site and sprint Bench." },
          tmike: { util: "Molly (Bench) + Flash", task: "Molly Bench/Jail, then jump 2nd glued to dl337 to trade Site/Back-site." },
          plactus: { util: "Smoke (Market) + Molly (Van) + Flash + Bomb", task: "Smoke Market Window, molly Van, flash Apts, carry bomb for safe plant." },
          mystic: { util: "AWP + Smoke (Short)", task: "Throw Short/Arches smoke from Alley, take flashed AWP pick and hold Market retake." },
          slyme: { util: "Smoke + Flash", task: "Walk Mid/Cat silently; swing Cat Arches on Apts contact to shoot B defenders in the back." }
        }
      }
    ],
    ctSetups: [
      {
        id: "mirage-ct-default",
        name: "Standard 3 A-Con / 1 Mid-Cat / 1 B",
        category: "Default",
        triggerWord: "HOLD-311",
        callShorthand: "DEFAULT",
        goal: "Run retake-oriented A crossfires (Ticket/Jungle/Stairs), contest Mid with AWP + Con, and let dl337 stall B solo.",
        timeline: [
          { time: "1:55", action: "slyme smokes/mollies Ramp; mystic peeks Window/Cat; tmike holds Connector." },
          { time: "1:35", action: "plactus plays Jungle/Stairs crossfire with slyme; dl337 holds deep B with full anti-rush util." },
          { time: "1:10", action: "mystic calls early Mid-to-B splits for dl337; tmike/plactus flex fast through CT/Jungle." }
        ],
        ifThen: [
          "IF T throws instant Window + Con smokes -> mystic shifts Cat/Market, tmike holds Stairs/Con edge, plactus plays Jungle.",
          "IF T fakes A with 1 smoke -> slyme stays alive at Ticket/CT until bomb or 3+ Ts are confirmed."
        ],
        assignments: {
          dl337: { util: "Smoke + Molly + HE", task: "Solo B Anchor (Van/Bench); layer molly -> smoke -> HE in Apps to stall 12-15s." },
          mystic: { util: "AWP + Flash", task: "Hold Mid Window/Catwalk; call early Mid-to-B splits for dl337 and never die blind." },
          tmike: { util: "Smoke + HE + Flash", task: "Anchor Connector; trade Mid duels, punish Underpass, rotate A on execs." },
          slyme: { util: "Smoke + Molly + Flash", task: "Anchor A Ticket/Default; throw early Ramp util and save retake kit/smoke." },
          plactus: { util: "Smoke + Molly + Flash", task: "Play Jungle/Stairs crossfire with slyme; drop anti-exec molly and call rotates." }
        }
      },
      {
        id: "mirage-ct-aggro",
        name: "Fast Mid + Connector Crunch",
        category: "Aggression",
        triggerWord: "MID-NOW",
        callShorthand: "MID-CRUNCH",
        goal: "Punish greedy T Mid defaults by breaking Window smoke and flashing Connector + Catwalk together.",
        timeline: [
          { time: "1:52", action: "plactus flashes Top Mid from Stairs/Con; mystic HEs Window smoke if it lands." },
          { time: "1:48", action: "tmike swings Connector onto Mid Boxes while mystic holds Window/Cat crossfire." },
          { time: "1:38", action: "Grab 1 pick or clear Top Mid, then immediately fall back to 3 A-Con / 1 Mid / 1 B." }
        ],
        ifThen: [
          "IF 3+ Ts are spotted Top Mid -> tmike throws return smoke and falls back to Stairs without over-peeking.",
          "IF Mid is completely empty -> tmike takes Underpass info while slyme holds Ramp passive."
        ],
        assignments: {
          dl337: { util: "Smoke + Molly", task: "Hold B passive from Van/Bench; do not push Apps solo during Mid fight." },
          mystic: { util: "AWP + HE", task: "HE Window smoke to clear vision and pick Top Mid riflers from Window/Cat." },
          tmike: { util: "HE + Flash", task: "Swing Connector onto Mid Boxes off plactus flash; trade and retreat." },
          slyme: { util: "Smoke + Molly", task: "Solo anchor A Ticket/Default defensively during Mid fight; stay alive." },
          plactus: { util: "2x Flash + Smoke", task: "Pop-flash Top Mid over Con from Stairs, support tmike, and call reset." }
        }
      },
      {
        id: "mirage-ct-a-retake",
        name: "A-Site 3-Lane Retake",
        category: "Retake",
        triggerWord: "RETAKE-A",
        callShorthand: "A-RETAKE",
        goal: "Pinch A-site simultaneously from CT Spawn, Jungle, and Connector with Firebox/Tetris flushed.",
        timeline: [
          { time: "0:32", action: "Group up: slyme + dl337 CT Spawn, plactus + tmike + mystic Jungle/Con." },
          { time: "0:25", action: "plactus mollies Default/Firebox; slyme flashes over Ticket for simultaneous swing." },
          { time: "0:18", action: "tmike + dl337 clear Tetris/Ramp while slyme smokes bomb and sticks defuse." }
        ],
        ifThen: [
          "IF bomb is planted for Palace -> mystic holds Palace angle from Jungle/CT while tmike swings Sandwich/Under.",
          "IF CT has no kit -> start retake 5 seconds earlier and smoke bomb immediately on clear."
        ],
        assignments: {
          plactus: { util: "Molly + Flash", task: "Molly Firebox/Default from Jungle/Stairs and call the 3-2-1 swing." },
          tmike: { util: "Flash + Rifle", task: "Swing first from Connector/Jungle to clear Tetris and Ramp crossfires." },
          mystic: { util: "AWP", task: "Hold Palace/Ramp post-plant peeks from Jungle or CT Spawn." },
          dl337: { util: "Rifle", task: "Fast-rotate from B to CT Spawn; swing Ticket first to draw crosshairs." },
          slyme: { util: "Smoke + Kit", task: "Stay alive CT/Ticket, pop-flash over Ticket, smoke bomb, and stick defuse." }
        }
      },
      {
        id: "mirage-ct-b-retake",
        name: "B-Site Market + Cat Retake",
        category: "Retake",
        triggerWord: "RETAKE-B",
        callShorthand: "B-RETAKE",
        goal: "Clear Bench and Apps simultaneously from Catwalk and Market Door/Window.",
        timeline: [
          { time: "0:32", action: "tmike + plactus stage Catwalk; mystic + slyme + dl337 stage Market." },
          { time: "0:25", action: "plactus mollies Bench from Cat; mystic breaks Market Window smoke or holds Door." },
          { time: "0:18", action: "Simultaneous swing from Cat Arches + Market Door; slyme smokes bomb and defuses." }
        ],
        ifThen: [
          "IF T holds Catwalk hard -> fake Cat util and flood 4-man through Market Window + Door on double flash.",
          "IF bomb is planted for Apps -> tmike clears Apps balcony from Cat before slyme sticks defuse."
        ],
        assignments: {
          plactus: { util: "Molly + Flash", task: "Molly Bench from Catwalk and throw deep site flash on 'RETAKE-B'." },
          tmike: { util: "Rifle + Flash", task: "Swing Cat Arches to clear Apps Balcony and Forehead." },
          mystic: { util: "AWP", task: "Hold Market Door/Window angle onto Van and Back-site." },
          dl337: { util: "Rifle + HE", task: "Alive B anchor baiting from Market/Door, or first through Market Door." },
          slyme: { util: "Smoke + Kit", task: "Throw bomb smoke from Market/Site and stick defuse under cover." }
        }
      }
    ],
    keyNades: [
      {
        name: "T-Spawn Insta-Window Smoke",
        side: "T",
        type: "Smoke",
        player: "slyme",
        throwType: "Jumpthrow (spawn-based W+D)",
        from: "T Spawn",
        usedIn: "1-3-1 Mid Default & B-Split",
        tip: "Learn all 5 spawn lineups in MatchZy .tspawn so Mid is smoked before CT AWP arrives."
      },
      {
        name: "A-Site Stairs Smoke",
        side: "T",
        type: "Smoke",
        player: "plactus",
        throwType: "Left-click standing",
        from: "A Ramp / Tetris Ledge",
        usedIn: "A-Site Triple Smoke Execute",
        tip: "Must land cleanly on top of Stairs with zero gap toward Sandwich."
      },
      {
        name: "A-Site Jungle / Connector Smoke",
        side: "T",
        type: "Smoke",
        player: "slyme",
        throwType: "Left-click standing",
        from: "T Roof / Mid Ledge",
        usedIn: "A-Site Triple Smoke Execute",
        tip: "Lands deep between Jungle and Con so CT AWP cannot peek Stairs gap."
      },
      {
        name: "A-Site CT Ticket Smoke",
        side: "T",
        type: "Smoke",
        player: "mystic",
        throwType: "Jumpthrow",
        from: "A Ramp Back Wall",
        usedIn: "A-Site Triple Smoke Execute",
        tip: "Throw high off Ticket wall so it lands on top of box and denies Ticket boost."
      },
      {
        name: "Market Window Smoke (from B Apts)",
        side: "T",
        type: "Smoke",
        player: "slyme",
        throwType: "Jumpthrow",
        from: "B Apts / Back Alley",
        usedIn: "B-Split & Pistol B Rush",
        tip: "Blocks Market AWP completely so dl337 can jump out Apts safely."
      },
      {
        name: "Deep B Apts Anti-Rush Molly",
        side: "CT",
        type: "Molly",
        player: "dl337",
        throwType: "Running left-click",
        from: "B Van / Bench",
        usedIn: "CT Default",
        tip: "Bounce off Apts ceiling frame at 1:47 to burn T rush timing and buy 7 seconds."
      },
      {
        name: "Window Smoke Break HE",
        side: "CT",
        type: "HE",
        player: "mystic",
        throwType: "Left-click standing",
        from: "Window Right Wall",
        usedIn: "CT Mid Crunch",
        tip: "Blows open T Window smoke for 2 seconds to catch Mid pushers off-guard."
      }
    ]
  },

  // =========================================================================
  // 2. INFERNO (Core Week 1)
  // =========================================================================
  {
    id: "inferno",
    name: "Inferno",
    shortcut: "2",
    priority: "Core Week 1",
    metaNote2026: "March 2026 overhaul sealed off the old A-site back corner, EXTENDED Balcony, opened Church windows above Coffins, and patched the Church-to-Dark molly exploit. Banana control still dictates Inferno economy, while A-site holds now revolve around Pit and Extended Balcony.",
    csnadesUrl: "https://csnades.gg/inferno",
    cs2appUrl: "https://www.cs2.app/nade-directory?map=Inferno",
    instantGuideUrl: "https://csnades.gg/guides/inferno-ct-instant-bottom-mid-smokes",
    workshopPrefire: "setpos.gg Inferno Prefire + Yprac Inferno",
    positions: {
      ctDefaultName: "3 A / 2 B (Arch AWP Flex)",
      ct: {
        dl337: {
          spot: "B / Banana Aggro (Car / Halfwall)",
          role: "Early Banana Control & Utility",
          job: "Contest Banana early with HE/molly + flash, take first contact, trade with slyme.",
          fallback: "Fall to Sandbags or First Oranges once early util is spent."
        },
        slyme: {
          spot: "B Site Anchor (Coffins / Newbox)",
          role: "B Stall Anchor",
          job: "Flash dl337 in Banana, then anchor deep B and stall 12-15s with smoke/molly.",
          fallback: "Play Newbox/Dark to guarantee 1-2 kills or survive in CT for retake."
        },
        mystic: {
          spot: "Mid / Arch AWP",
          role: "Arch / Long AWPer & B Rotator",
          job: "Hold Top Mid/Boiler early; rotate fast to B CT/Coffins if Banana is lost.",
          fallback: "Fall to Library for A retake or CT Spawn for B support."
        },
        plactus: {
          spot: "A Lane / Short (IGL)",
          role: "Short / Porch Caller",
          job: "Hold Brackets/Mid cross, call Banana vs A-Short rotates, support Pit with flashes.",
          fallback: "Drop to Site/Pit or Moto to crossfire with tmike."
        },
        tmike: {
          spot: "Apts / Pit (Extended Balcony)",
          role: "A Star Rifler (Pit + Extended Balcony)",
          job: "Own Apts/Extended Balcony and Pit multi-kill angles; stay alive to anchor late A hits.",
          fallback: "Play Mini-Pit or Extended Balcony/Site to stall bomb plant."
        }
      },
      tDefaultName: "Banana Control + 2nd Mid Default",
      t: {
        plactus: {
          spot: "Mid / Banana Pack",
          role: "Pack Controller (IGL)",
          job: "Throw Banana support flashes, read CT utility spend, call B Exec or A Wrap."
        },
        tmike: {
          spot: "Banana (2nd-In)",
          role: "Trade Fragger",
          job: "Stay attached to dl337 up Banana; refrag Car/Sandbags or pivot fast to Brackets."
        },
        mystic: {
          spot: "Top Mid / Banana AWP",
          role: "Opening Pick AWP",
          job: "Punish CT re-peeks at Car or Boiler; lock down CT/Arch flanks post-plant."
        },
        dl337: {
          spot: "Banana Entry",
          role: "First-In Entry",
          job: "Take Car/Halfwall control off plactus flashes; lead first-in on B or Short."
        },
        slyme: {
          spot: "2nd Mid / Apts Lurk",
          role: "Extremity Lurk & Util",
          job: "Hold Apts push, throw deep CT/Arch smokes, lurk Boiler/Apts on B contact."
        }
      },
      ctPins: [
        { player: "slyme", x: 53, y: 18, label: "B Coffins / Newbox" },
        { player: "dl337", x: 47, y: 42, label: "Banana (Car/Halfwall)" },
        { player: "mystic", x: 74, y: 42, label: "Mid / Arch AWP" },
        { player: "plactus", x: 70, y: 58, label: "A Lane / Short (IGL)" },
        { player: "tmike", x: 87, y: 73, label: "Apts / Pit (Balcony)" }
      ],
      tPins: [
        { player: "dl337", x: 36, y: 54, label: "Banana Entry" },
        { player: "tmike", x: 32, y: 60, label: "Banana Trade" },
        { player: "plactus", x: 44, y: 64, label: "Mid/Banana IGL" },
        { player: "mystic", x: 48, y: 70, label: "Mid AWP" },
        { player: "slyme", x: 64, y: 76, label: "2nd Mid/Apts" }
      ],
      zones: [
        { label: "B SITE", x: 42, y: 18 },
        { label: "BANANA", x: 38, y: 46 },
        { label: "MID", x: 58, y: 58 },
        { label: "A SITE", x: 78, y: 60 },
        { label: "T SPAWN", x: 18, y: 72 }
      ]
    },
    tStrats: [
      {
        id: "inferno-t-pistol",
        name: "Fast A-Short + Apts Crunch",
        category: "Pistol",
        buy: "4x Armor + 1x Util (plactus: Smoke + 2x Flash)",
        triggerWord: "BOILER-GO",
        callShorthand: "A-SHORT",
        goal: "Overrun Short/Porch before B rotators arrive, with slyme pinching Pit from Balcony.",
        timeline: [
          { time: "1:55", action: "4-man sprints Mid -> Brackets; slyme sprints 2nd Mid -> Apts." },
          { time: "1:42", action: "plactus smokes Long/Arch cross and throws 2 pop-flashes over Boiler." },
          { time: "1:38", action: "dl337 + tmike sprint up Short to clear Porch/Site; slyme swings Balcony onto Pit." },
          { time: "1:30", action: "Plant safe for Short/Pit; mystic holds Long flank." }
        ],
        ifThen: [
          "IF CT stacks 3 on Short -> plactus calls instant drop through Boiler to 2nd Mid -> Banana -> B.",
          "IF Pit player survives -> dl337/tmike plant Default and let slyme pinch Pit from Balcony."
        ],
        assignments: {
          dl337: { util: "Armor + Glock", task: "First up Short; sprint past Porch onto Site to break crosshairs." },
          tmike: { util: "Armor + Glock", task: "Second up Short; trade Porch/Site and clear Pit/Extended Balcony." },
          plactus: { util: "Smoke + 2x Flash", task: "Smoke Arch/Long cross, throw Boiler pop-flashes, call plant spot." },
          mystic: { util: "Armor + P250/Glock", task: "Third up Short; clear Moto/Library and hold Long retake." },
          slyme: { util: "Armor + Bomb", task: "Fast Apts lurk; swing Balcony on 'BOILER-GO' to kill Pit player." }
        }
      },
      {
        id: "inferno-t-default",
        name: "Banana Control Default",
        category: "Default",
        buy: "Full Rifle + AWP + Full Util",
        triggerWord: "OWN-BANANA",
        callShorthand: "BANANA-DEFAULT",
        goal: "Win Banana cleanly by 1:25, force CT B smokes, then either hit B late or 4-man wrap A.",
        timeline: [
          { time: "1:50", action: "dl337 + tmike + plactus throw anti-aggro molly/HE at Car and take Halfwall." },
          { time: "1:35", action: "mystic holds Top Mid/Boiler AWP; slyme quietly takes 2nd Mid/Apts." },
          { time: "1:15", action: "plactus runs IGL 4-Check: leave slyme/mystic fake or commit full B/A exec." }
        ],
        ifThen: [
          "IF CT double-nades Banana early -> wait 6s behind T-Ramp, re-molly Car, then take Halfwall.",
          "IF CT burns both B smokes before 1:00 -> hold Banana until 0:45 then execute B on dry site."
        ],
        assignments: {
          dl337: { util: "Molly + Flash", task: "Molly Car on entry, take Halfwall contact off plactus flash." },
          tmike: { util: "HE + Flash", task: "HE Car/Sandbags with dl337; instant trade on any CT Banana peek." },
          plactus: { util: "Smoke + 2x Flash", task: "Flash Banana fight, hold Halfwall info, call 1:10 pivot." },
          mystic: { util: "AWP + Smoke", task: "Hold Mid/Boiler pick early; rotate to Banana or Long based on call." },
          slyme: { util: "Smoke + Molly", task: "Own 2nd Mid/Apts quietly; activate Boiler/Balcony only on pack contact." }
        }
      },
      {
        id: "inferno-t-a-exec",
        name: "NAVI Apps + Arch A-Split",
        category: "Execute",
        buy: "Full Buy (Library + Extended Balcony/Pit smokes from 2nd Mid)",
        triggerWord: "NAVI-A-SPLIT",
        callShorthand: "A-APPS-ARCH",
        goal: "Throw Library and Extended Balcony/Pit smokes from 2nd Mid, then pinch A from Boiler/Arch and Apps simultaneously.",
        timeline: [
          { time: "1:26", action: "Pack stages Mid/Boiler; slyme + plactus set Library and Extended Balcony/Pit smokes from 2nd Mid." },
          { time: "1:16", action: "slyme smokes Library, plactus smokes Extended Balcony/Pit from 2nd Mid/Brackets." },
          { time: "1:10", action: "plactus pops Boiler/Short flashes; dl337 + tmike burst Boiler/Arch as slyme swings Apps Balcony." },
          { time: "1:00", action: "Plant Default for Short/Apps; mystic locks Arch/Library crossfire with AWP." }
        ],
        ifThen: [
          "IF CT smokes Brackets early -> 3-man walks Apps with slyme while mystic holds Mid flank.",
          "IF Pit CT pushes through Extended Balcony smoke -> tmike + slyme double-swing Pit from Balcony and Short."
        ],
        assignments: {
          dl337: { util: "Flash + HE", task: "Gun-first out Boiler/Short on flash; clear Porch/Site and break crosshairs." },
          tmike: { util: "Molly (Pit) + Flash", task: "2nd-in behind dl337 from Boiler; trade Site and molly Pit/Mini-Pit." },
          plactus: { util: "Smoke (Balcony/Pit) + 2x Flash + Bomb", task: "Smoke Extended Balcony/Pit from 2nd Mid, flash Short, plant Default." },
          mystic: { util: "AWP + Flash", task: "Take first flashed AWP pick on Arch/Long, then lock Library/Moto post-plant." },
          slyme: { util: "Smoke (Library) + Molly", task: "Throw Library smoke from 2nd Mid, clear Apps, swing Balcony on Boiler contact." }
        }
      },
      {
        id: "inferno-t-b-exec",
        name: "B-Site Coffins + CT Execute",
        category: "Execute",
        buy: "Full Buy (CT + Coffins smokes + Newbox/Dark mollies)",
        triggerWord: "SEND-B",
        callShorthand: "B-EXEC",
        goal: "Isolate the B Anchor by smoking CT and Coffins, mollying Newbox/Dark, and flooding Site.",
        timeline: [
          { time: "1:15", action: "Hold Banana cleanly after CT early util fades; slyme lurks Mid/Arch." },
          { time: "1:00", action: "plactus (CT) + mystic (Coffins) throw smokes on 'SEND-B'." },
          { time: "0:55", action: "tmike mollies Newbox/Dark; plactus flashes over B wall; dl337 entries First/Second Oranges." },
          { time: "0:48", action: "Plant for Banana; slyme cuts off CT rotators from Arch/Mid." }
        ],
        ifThen: [
          "IF CT throws late Banana smoke at 0:50 -> wait 5s, have mystic/tmike HE smoke open, and flash through.",
          "IF 3 CTs are spotted B -> slyme calls empty A; pack drops Banana to Mid/Apts immediately."
        ],
        assignments: {
          dl337: { util: "Flash + HE", task: "First-in onto B Site; clear Pool/First Oranges and draw anchor fire." },
          tmike: { util: "Molly + Flash", task: "Molly Newbox/Dark, then immediately swing behind dl337 to trade Site." },
          plactus: { util: "Smoke + 2x Flash + Bomb", task: "Throw CT Spawn smoke + 2 God-flashes, plant safe for Banana." },
          mystic: { util: "AWP + Smoke", task: "Throw Coffins smoke from Car, then post AWP on CT/Coffins boost." },
          slyme: { util: "Smoke + Molly", task: "Lurk Mid/Arch; shoot rotating CTs in the back only after B contact starts." }
        }
      }
    ],
    ctSetups: [
      {
        id: "inferno-ct-default",
        name: "Standard 3 A / 2 B Default",
        category: "Default",
        triggerWord: "HOLD-32",
        callShorthand: "DEFAULT",
        goal: "Burn T Banana utility early, own Pit + Extended Balcony, and pivot Arch AWP to whichever side gets hit.",
        timeline: [
          { time: "1:53", action: "dl337 + slyme throw Car molly + HE; plactus checks Mid from A Lane/Short." },
          { time: "1:35", action: "dl337 falls to Sandbags/Site; slyme anchors Coffins/Newbox." },
          { time: "1:15", action: "mystic holds Mid/Arch and rotates to CT/B if T commits 3+ Banana." }
        ],
        ifThen: [
          "IF T takes Banana fast with 4 -> slyme smokes B choke at 1:35 and mystic immediately rotates CT.",
          "IF T hits Apts/Short early -> dl337 fast-rotates through CT/Library while slyme holds B solo."
        ],
        assignments: {
          plactus: { util: "Smoke + Molly + Flash", task: "Hold A Lane/Short; molly Boiler/Short on exec and call rotates." },
          tmike: { util: "Smoke + Molly + Flash", task: "Anchor Apts/Pit (Extended Balcony); hold Apts push and play for 2+ kills." },
          mystic: { util: "AWP + Flash", task: "Play Mid/Arch AWP; flex fast to B CT if Banana pressure spikes." },
          dl337: { util: "Molly + HE + Flash", task: "Early Banana contest with slyme; play Car/Halfwall first contact." },
          slyme: { util: "Smoke + Molly + Flash", task: "Deep B Anchor (Coffins/Newbox); flash dl337 early, then stall B choke 12-15s." }
        }
      },
      {
        id: "inferno-ct-aggro",
        name: "Double-Nade Banana Take",
        category: "Aggression",
        triggerWord: "TAKE-BANANA",
        callShorthand: "BANANA-TAKE",
        goal: "Win full Banana control by 1:40 so 4 CTs can stack Mid/A with zero B pressure.",
        timeline: [
          { time: "1:52", action: "dl337 + slyme double-HE Halfwall while mystic flashes over B wall." },
          { time: "1:47", action: "dl337 swings Car -> T-Ramp with slyme trading right behind." },
          { time: "1:38", action: "Once Banana is clear, slyme holds solo Car while dl337 rotates to A/Arch." }
        ],
        ifThen: [
          "IF 3+ Ts counter-flash Banana -> fall back behind deep smoke and revert to standard 2B.",
          "IF dl337 gets an opening pick -> keep 1 deep Car for info and stack 4 on A/Mid."
        ],
        assignments: {
          plactus: { util: "Smoke + Molly", task: "Hold Mid/Short defensively while B duo takes Banana." },
          tmike: { util: "Smoke + Flash", task: "Anchor A Pit/Apts solo; play passive until dl337 rotates back." },
          mystic: { util: "AWP + Flash", task: "Throw early Banana pop-flash from CT/B, then sprint to Arch." },
          dl337: { util: "HE + Molly", task: "Throw Halfwall HE, swing Car/T-Ramp first off mystic flash." },
          slyme: { util: "HE + Smoke", task: "Double-HE Halfwall with dl337, trade, then anchor Banana solo." }
        }
      },
      {
        id: "inferno-ct-a-retake",
        name: "A-Site Arch + Library Retake",
        category: "Retake",
        triggerWord: "RETAKE-A",
        callShorthand: "A-RETAKE",
        goal: "Clear Pit and Site simultaneously using Moto/Arch flashes and Library crossfire.",
        timeline: [
          { time: "0:32", action: "mystic + slyme stage Library/Moto; plactus + tmike + dl337 stage Arch/Long." },
          { time: "0:24", action: "plactus mollies Pit/Extended Balcony; slyme flashes over Moto roof." },,
          { time: "0:18", action: "dl337 + tmike swing Moto/Site together; slyme smokes bomb and sticks." }
        ],
        ifThen: [
          "IF Pit is occupied by 2 Ts -> smoke Pit off completely, clear Site/Short, and stick defuse inside smoke.",
          "IF bomb is planted for Short -> mystic posts AWP on Short from Library while pack clears Site."
        ],
        assignments: {
          plactus: { util: "Molly + Flash", task: "Molly Pit/Extended Balcony from Arch and call the synchronized swing." },
          tmike: { util: "Rifle + Flash", task: "Swing Moto/Long to trade dl337 and clear Short/Balcony." },
          mystic: { util: "AWP", task: "Hold Library/Arch angle onto Short and Boiler." },
          dl337: { util: "Rifle + HE", task: "First-in onto A Site from Moto to break crossfires." },
          slyme: { util: "Smoke + Kit", task: "Throw Moto pop-flash, smoke bomb, and stick defuse." }
        }
      },
      {
        id: "inferno-ct-b-retake",
        name: "B-Site CT + Ruins Retake",
        category: "Retake",
        triggerWord: "RETAKE-B",
        callShorthand: "B-RETAKE",
        goal: "Break CT smoke or wait fade, flush Newbox/Dark, and swing CT + Construction together.",
        timeline: [
          { time: "0:32", action: "Group 4-5 in CT/Ruins; hold Banana flank info." },
          { time: "0:24", action: "plactus mollies Newbox/First; tmike HEs CT smoke or flashes over Ruins." },
          { time: "0:18", action: "dl337 swings CT first, tmike swings Ruins/Coffins; slyme smokes bomb." }
        ],
        ifThen: [
          "IF T holds Banana post-plant -> mystic holds Banana cross from Coffins/CT while slyme defuses.",
          "IF CT has 3v5 disadvantage -> save rifles immediately on plactus call."
        ],
        assignments: {
          plactus: { util: "Molly + Flash", task: "Molly Newbox from CT/Ruins and throw site pop-flash." },
          tmike: { util: "HE + Rifle", task: "Swing Coffins/Ruins on flash to clear Oranges and Banana." },
          mystic: { util: "AWP", task: "Post CT Spawn/Boost to punish Banana post-plant peekers." },
          dl337: { util: "Rifle", task: "First-in through CT/Garden to clear Dark and Pool." },
          slyme: { util: "Smoke + Kit", task: "Smoke bomb on site entry and stick defuse with kit." }
        }
      }
    ],
    keyNades: [
      {
        name: "B-Site CT Spawn Smoke",
        side: "T",
        type: "Smoke",
        player: "plactus",
        throwType: "Left-click standing",
        from: "Banana Halfwall / Logs",
        usedIn: "B-Site Execute",
        tip: "Must land deep in CT arch so CTs cannot boost over without exposing to Car."
      },
      {
        name: "B-Site Coffins Smoke",
        side: "T",
        type: "Smoke",
        player: "mystic",
        throwType: "Jumpthrow",
        from: "Banana Car / Wall",
        usedIn: "B-Site Execute",
        tip: "Lands flush on Coffins steps to shut down slyme-style anchor AWP/rifle holds."
      },
      {
        name: "Newbox / Dark Flush Molly",
        side: "T",
        type: "Molly",
        player: "tmike",
        throwType: "Running left-click",
        from: "Banana Car",
        usedIn: "B-Site Execute",
        tip: "Forces B anchor out into dl337's crosshair right as pop-flashes detonate."
      },
      {
        name: "A-Site Moto Smoke",
        side: "T",
        type: "Smoke",
        player: "plactus",
        throwType: "Jumpthrow",
        from: "Mid / Brackets",
        usedIn: "A-Site Wrap",
        tip: "Blocks Library and Moto rotators so pack only fights Short and Pit."
      },
      {
        name: "A-Site Arch / Long Smoke",
        side: "T",
        type: "Smoke",
        player: "slyme",
        throwType: "Left-click standing",
        from: "Mid Ramp",
        usedIn: "Pistol A-Short & A-Wrap",
        tip: "Cuts off Arch AWP completely so dl337/tmike can sprint up Short safely."
      },
      {
        name: "CT Anti-Rush Banana Car Molly",
        side: "CT",
        type: "Molly",
        player: "dl337",
        throwType: "Running left-click",
        from: "B Choke / Sandbags",
        usedIn: "CT Default & Banana Take",
        tip: "Throw on spawn timing at 1:52 to stop T Banana rush cold."
      },
      {
        name: "CT B-Site God Flash (Over Wall)",
        side: "CT",
        type: "Flash",
        player: "slyme",
        throwType: "Jumpthrow",
        from: "Coffins / CT",
        usedIn: "CT Default & Banana Take",
        tip: "Pops behind dl337's head to full-blind Ts pushing Halfwall."
      }
    ]
  },

  // =========================================================================
  // 3. ANCIENT (Core Week 1)
  // =========================================================================
  {
    id: "ancient",
    name: "Ancient",
    shortcut: "3",
    priority: "Core Week 1",
    metaNote2026: "2026 Long A Hall and Jaguar grenade-clip fixes cleaned up utility bounces. Tier 1 meta (Vitality/Spirit/MOUZ) runs 2-man Mid/Donut pressure with disciplined B Cave/Lane crossfires and a solo A Temple anchor.",
    csnadesUrl: "https://csnades.gg/ancient",
    cs2appUrl: "https://www.cs2.app/nade-directory?map=Ancient",
    instantGuideUrl: "https://csnades.gg/guides/ancient-instant-t-top-mid-smokes",
    workshopPrefire: "setpos.gg Ancient Prefire + Yprac Ancient",
    positions: {
      ctDefaultName: "1 A / 2 Mid-Donut / 2 B",
      ct: {
        slyme: {
          spot: "A Site Anchor (Temple / Site)",
          role: "Solo A Anchor (stalls 12-15s)",
          job: "Solo A anchor; stall A Main 12-15s with smoke + molly + flash before taking a duel.",
          fallback: "Stay alive in Temple/CT for multi-kill or 5v5 retake."
        },
        dl337: {
          spot: "Donut (A / Mid Connector)",
          role: "Donut Info & Trade Support",
          job: "Hold Donut info, trade Mid/Redroom fights with tmike, and swing fast to help slyme on A.",
          fallback: "Drop to A Site or CT Spawn to set up crossfire."
        },
        tmike: {
          spot: "Mid (Redroom / House)",
          role: "Mid Star Rifler",
          job: "Throw early Elbow/Mid HE, contest Redroom/House off spawn, and pinch Cave or A.",
          fallback: "Fall to Donut or CT Lane to crossfire with dl337."
        },
        mystic: {
          spot: "B Site AWP (Lane / Site)",
          role: "B Anchor / Lane AWPer",
          job: "Hold B Lane/Site crossfire with plactus; shut down Ramp and Cave splits with AWP.",
          fallback: "Reposition to Long-B or CT Spawn for retake line."
        },
        plactus: {
          spot: "B Site (Cave / Ramp IGL)",
          role: "B Cave & Ramp Caller",
          job: "Throw early B Ramp molly, control Cave/Ramp info, and call Mid/Donut rotations.",
          fallback: "Fall to Pillar or Short-B to crossfire with mystic."
        }
      },
      tDefaultName: "Mid + Cave Control Default",
      t: {
        plactus: {
          spot: "Mid / Yard Pack",
          role: "Pack Controller (IGL)",
          job: "Flash Elbow/Mid fight, smoke Donut or House, call A-Donut or B-Cave split."
        },
        tmike: {
          spot: "Mid / Elbow (2nd-In)",
          role: "Trade Fragger",
          job: "Glue to dl337 through Elbow/Mid; instant refrag on House/Cave swings."
        },
        mystic: {
          spot: "Mid / T-Yard AWP",
          role: "Opening Pick AWP",
          job: "Hold Redroom/Donut gap off Insta-smoke; watch B-Ramp or A-Main flanks."
        },
        dl337: {
          spot: "Elbow / Mid Entry",
          role: "First-In Entry",
          job: "First out Elbow off team flashes; clear Redroom/House to open Cave."
        },
        slyme: {
          spot: "A Main / T Spawn Util",
          role: "Extremity Lurk & Util",
          job: "Throw Insta-Redroom smoke, hold A Main push, lurk A Main only on pack contact."
        }
      },
      ctPins: [
        { player: "slyme", x: 25, y: 27, label: "A Anchor (Temple/Site)" },
        { player: "dl337", x: 31, y: 45, label: "Donut (Info/Trade)" },
        { player: "tmike", x: 48, y: 34, label: "Mid (Redroom/House)" },
        { player: "plactus", x: 66, y: 49, label: "B Cave / Ramp (IGL)" },
        { player: "mystic", x: 75, y: 40, label: "B Site AWP (Lane)" }
      ],
      tPins: [
        { player: "slyme", x: 26, y: 66, label: "A Main Lurk" },
        { player: "dl337", x: 48, y: 62, label: "Elbow Entry" },
        { player: "tmike", x: 52, y: 66, label: "Elbow Trade" },
        { player: "plactus", x: 56, y: 70, label: "Mid Pack IGL" },
        { player: "mystic", x: 44, y: 72, label: "Mid AWP" }
      ],
      zones: [
        { label: "A SITE", x: 24, y: 28 },
        { label: "MID", x: 50, y: 48 },
        { label: "CAVE", x: 66, y: 48 },
        { label: "B SITE", x: 78, y: 34 },
        { label: "T SPAWN", x: 50, y: 86 }
      ]
    },
    tStrats: [
      {
        id: "ancient-t-pistol",
        name: "Fast B-Ramp + Lane Swarm",
        category: "Pistol",
        buy: "4x Armor + 1x Util (plactus: Smoke + 2x Flash)",
        triggerWord: "B-SWARM",
        callShorthand: "B-SWARM",
        goal: "Flood B Ramp and Door before Donut/A rotators arrive; overwhelm Cave/Lane duo.",
        timeline: [
          { time: "1:55", action: "All 5 sprint T-Ramp -> B Ramp/Door (no stopping at Water)." },
          { time: "1:43", action: "plactus smokes Cave exit and throws 2 high flashes over B Wall." },
          { time: "1:39", action: "dl337 bursts up Ramp -> Pillar; tmike trades Lane/Site; mystic clears Long-B." },
          { time: "1:32", action: "slyme plants default for Ramp/Lane; hold Cave and Long crossfires." }
        ],
        ifThen: [
          "IF CT mollies B Ramp -> plactus puts smoke on fire and all 5 swing through on flash.",
          "IF 3+ CTs are spotted B -> slyme holds bomb back while plactus calls fast Water -> Mid -> A."
        ],
        assignments: {
          dl337: { util: "Armor + Glock", task: "First up B Ramp; clear close Lane and sprint past Pillar." },
          tmike: { util: "Armor + Glock", task: "Second up Ramp; trade dl337 on Pillar/Site and clear Dark." },
          plactus: { util: "Smoke + 2x Flash", task: "Smoke Cave, throw 2 high B flashes, call plant and hold Cave." },
          mystic: { util: "Armor + P250/Glock", task: "Third up Ramp; clear Long-B/CT Lane immediately." },
          slyme: { util: "Armor + Bomb", task: "Fourth up Ramp with bomb; plant safe for Ramp and clutch post-plant." }
        }
      },
      {
        id: "ancient-t-default",
        name: "Mid + Cave Control Default",
        category: "Default",
        buy: "Full Rifle + AWP + Full Util",
        triggerWord: "MID-CAVE",
        callShorthand: "MID-DEFAULT",
        goal: "Win Mid off Insta-Redroom smoke, clear Cave/House, then split A or B at 1:05.",
        timeline: [
          { time: "1:52", action: "slyme throws Insta-Redroom smoke from T Spawn; plactus flashes Elbow." },
          { time: "1:44", action: "dl337 + tmike take Mid + House; mystic holds Donut/Redroom gap." },
          { time: "1:20", action: "plactus runs IGL 4-Check: call Cave-to-B split or Donut-to-A split." }
        ],
        ifThen: [
          "IF CT double-HEs Mid/Elbow -> wait 4s in Elbow, re-flash, then take Mid after CT util fades.",
          "IF CT pushes A Main early -> slyme wins duel or falls T-Yard and calls fast A-Main punisher."
        ],
        assignments: {
          dl337: { util: "Molly + Flash", task: "First out Elbow; molly Cave/House and take Mid space." },
          tmike: { util: "HE + Flash", task: "2nd-in Elbow; trade dl337 and take House/Cave control." },
          plactus: { util: "Smoke + 2x Flash", task: "Flash Mid take, smoke Donut if needed, call mid-round pivot." },
          mystic: { util: "AWP + Smoke", task: "Hold Redroom/Donut line from Mid; lock CT flank post-pivot." },
          slyme: { util: "Smoke + Molly", task: "Throw Insta-Redroom smoke, hold A Main, lurk A on B contact." }
        }
      },
      {
        id: "ancient-t-a-exec",
        name: "NAVI Fake-B -> A-Ruins Pivot",
        category: "Execute",
        buy: "Full Buy (Red/House + CT smokes + high-arched Ruins flashes)",
        triggerWord: "PIVOT-RUINS",
        callShorthand: "FAKE-B-A",
        goal: "Apply slow B-Short/Cave utility pressure to pull CT anchors, then pivot cleanly back to A with Red/House + CT smokes and high-arched Ruins flashes.",
        timeline: [
          { time: "1:38", action: "slyme throws Red/House smoke; pack applies slow B-Short/Cave util pressure to pull CT anchors." },
          { time: "1:18", action: "dl337 + tmike + plactus + mystic pivot cleanly through T-Spawn/Yard to A-Ruins." },
          { time: "1:06", action: "slyme holds B/Mid lurk; plactus smokes CT, tmike preps high-arched Ruins flashes." },
          { time: "1:00", action: "dl337 + tmike burst A-Ruins on high flashes; plant Default as slyme cuts Donut/Mid rotates." }
        ],
        ifThen: [
          "IF CT A-anchor stays solo Temple -> plactus mollies Temple/Boost while dl337 + tmike trade Site.",
          "IF CTs ignore B fake and stack A -> slyme calls empty B; pack snaps back through Water to B."
        ],
        assignments: {
          dl337: { util: "Molly + Flash", task: "Show brief B-Ramp noise, pivot A-Ruins, gun-first onto Site on high flash." },
          tmike: { util: "HE + 2x Flash", task: "Throw high-arched Ruins flash, swing 2nd behind dl337 to trade Site/Temple." },
          plactus: { util: "Smoke (CT) + Molly + Flash + Bomb", task: "Call B-fake timing, throw CT smoke from Ruins, plant safe for A-Main." },
          mystic: { util: "AWP + Flash", task: "Take first flashed AWP pick on Temple/Donut from Ruins, hold post-plant." },
          slyme: { util: "Smoke (Red/House) + Molly", task: "Throw Red/House smoke + B-Short/Cave fake util, lurk Mid/Donut on A contact." }
        }
      },
      {
        id: "ancient-t-b-exec",
        name: "MOUZ 5-Man B Utility Dump",
        category: "Execute",
        buy: "Full Buy (Cave/Short/Long smokes + Close Left/Right mollies + layered flashes)",
        triggerWord: "MOUZ-B-DUMP",
        callShorthand: "5MAN-B-DUMP",
        goal: "Synchronize all 5 players on Cave/Short smokes, Close Left/Right mollies, and flashes to overwhelm B before rotators arrive.",
        timeline: [
          { time: "1:32", action: "All 5 group Water/B-Ramp silently with full utility intact." },
          { time: "1:16", action: "On 'MOUZ-B-DUMP': slyme smokes Cave, plactus smokes Short/CT, mystic smokes Long-B." },
          { time: "1:12", action: "tmike mollies Close Right/Pillar, plactus mollies Close Left; slyme + mystic layer high B flashes." },
          { time: "1:08", action: "dl337 + tmike burst Ramp into blinded site; 5-man flood overwhelms B before Donut/A arrives." }
        ],
        ifThen: [
          "IF CT mollies B-Ramp early -> slyme drops backup smoke on fire and all 5 burst through on layered flashes.",
          "IF CT breaks Cave or Short smoke with HE -> mystic posts AWP on lane gap while pack trades Site."
        ],
        assignments: {
          dl337: { util: "HE + Flash", task: "Gun-first up B-Ramp on layered flashes; clear Pillar/Site and sprint Dark." },
          tmike: { util: "Molly (Close Right) + Flash", task: "Molly Close Right/Pillar, then swing 2nd glued to dl337 to trade Site." },
          plactus: { util: "Smoke (Short) + Molly (Close Left) + Bomb", task: "Smoke Short/CT, molly Close Left, push 3rd with bomb to plant." },
          mystic: { util: "AWP + Smoke (Long) + Flash", task: "Smoke Long-B, throw high B flash, post AWP on Long/Cave post-plant." },
          slyme: { util: "Smoke (Cave) + 2x Flash", task: "Smoke Cave, layer 2 high B flashes, watch Ramp/Water flank on entry." }
        }
      }
    ],
    ctSetups: [
      {
        id: "ancient-ct-default",
        name: "Standard 1 A / 2 Mid-Donut / 2 B",
        category: "Default",
        triggerWord: "HOLD-122",
        callShorthand: "DEFAULT",
        goal: "Run 2-man Mid/Donut pressure with tmike + dl337, lock B Cave/Lane with plactus + mystic, and let slyme solo stall A.",
        timeline: [
          { time: "1:53", action: "tmike + dl337 throw Mid/Elbow HE + flash; plactus mollies B Ramp." },
          { time: "1:35", action: "plactus holds Cave/Ramp with mystic AWP on Lane; slyme anchors A Temple with full util." },
          { time: "1:15", action: "plactus calls B/Cave info while tmike + dl337 flex fast to whichever site gets hit." }
        ],
        ifThen: [
          "IF T takes Mid fast -> tmike falls Redroom/CT, dl337 holds Donut/A crossfire, plactus locks Cave.",
          "IF T hits A Main early -> slyme smokes A Main + mollies Site; dl337 + tmike fast-rotate Donut/Temple."
        ],
        assignments: {
          slyme: { util: "Smoke + Molly + Flash", task: "Solo A Anchor; stall A Main 12-15s with smoke/molly, stay alive in Temple." },
          dl337: { util: "Smoke + Flash + HE", task: "Hold Donut (A/Mid); trade tmike in Mid and reinforce slyme on A execs." },
          tmike: { util: "HE + Smoke + Flash", task: "Contest Mid (Redroom/House) off spawn; trade Elbow duels and flex A/B." },
          mystic: { util: "AWP + Flash", task: "Anchor B Site/Lane with AWP; hold Ramp/Cave crossfire with plactus." },
          plactus: { util: "Molly + Smoke + Flash", task: "Throw early B Ramp molly, control Cave/Ramp info, and call rotations." }
        }
      },
      {
        id: "ancient-ct-aggro",
        name: "Fast Mid + Cave Pinch",
        category: "Aggression",
        triggerWord: "PINCH-MID",
        callShorthand: "MID-PINCH",
        goal: "Catch T Mid pack off-guard by flashing Redroom/Donut and pinching from Cave simultaneously at 1:44.",
        timeline: [
          { time: "1:50", action: "plactus creeps Cave -> House; dl337 stages Donut with flash for tmike." },
          { time: "1:44", action: "dl337 pops Mid flash; tmike swings Redroom while plactus pinches out House." },
          { time: "1:36", action: "Take 1-2 picks, throw return smoke in Mid, and reset to 1-2-2." }
        ],
        ifThen: [
          "IF T rushes B Ramp during pinch -> mystic holds Lane/Pillar with AWP while plactus sprints back Cave.",
          "IF Mid is empty -> tmike clears Water/Yard info and plactus calls 3-stack on A or B."
        ],
        assignments: {
          slyme: { util: "Smoke + Molly", task: "Hold A passive from Temple; stay alive during Mid pinch." },
          dl337: { util: "2x Flash + Smoke", task: "Pop-flash Mid from Donut, trade tmike, and hold Donut crossfire." },
          tmike: { util: "HE + Flash", task: "Swing Redroom into Mid on dl337 flash; take first duel and reset." },
          mystic: { util: "AWP + Smoke", task: "Anchor B Lane/Site solo for 15s while plactus pinches House." },
          plactus: { util: "Molly + Flash", task: "Pinch out Cave/House on dl337 flash, then immediately reset B Cave." }
        }
      },
      {
        id: "ancient-ct-a-retake",
        name: "A-Site CT + Donut Retake",
        category: "Retake",
        triggerWord: "RETAKE-A",
        callShorthand: "A-RETAKE",
        goal: "Flush Default/Platform and swing CT, Temple, and Donut simultaneously.",
        timeline: [
          { time: "0:32", action: "dl337 + tmike stage Donut; mystic + plactus + slyme stage CT/Temple." },
          { time: "0:24", action: "plactus mollies Default/Triple from CT; slyme flashes over Temple." },
          { time: "0:18", action: "Simultaneous swing Donut + Temple + CT; slyme smokes bomb and defuses." }
        ],
        ifThen: [
          "IF T holds Donut hard -> fake Donut util and 4-man swing CT/Temple on double flash.",
          "IF bomb is planted for A Main -> mystic locks A Main from Temple while tmike + dl337 clear Site."
        ],
        assignments: {
          slyme: { util: "Smoke + Kit", task: "Stay alive Temple/CT, pop-flash Temple, smoke bomb, and stick defuse." },
          dl337: { util: "Rifle + Flash", task: "First out Donut to clear Site/Triple and draw A Main crosshairs." },
          tmike: { util: "Rifle + Flash", task: "Swing Donut 2nd behind dl337 to trade Site and clear Platform." },
          mystic: { util: "AWP", task: "Hold A Main/Platform post-plant angles from CT/Temple." },
          plactus: { util: "Molly + Flash", task: "Molly Default from CT/Temple and call the 3-2-1 retake swing." }
        }
      },
      {
        id: "ancient-ct-b-retake",
        name: "B-Site Cave + Long/Short Retake",
        category: "Retake",
        triggerWord: "RETAKE-B",
        callShorthand: "B-RETAKE",
        goal: "Pinch B Site from Cave and CT Lanes while flushing Pillar/Dark.",
        timeline: [
          { time: "0:32", action: "tmike + dl337 take Cave; mystic + plactus + slyme group Long/Short CT." },
          { time: "0:24", action: "plactus mollies Pillar/Ramp from Short; dl337 flashes out Cave." },
          { time: "0:18", action: "Cave + Short + Long swing together; slyme smokes bomb and sticks." }
        ],
        ifThen: [
          "IF Cave is smoked/watched -> mystic holds Long AWP while 3 CTs double-flash Short/Lane.",
          "IF bomb is planted for Ramp -> tmike clears Ramp from Cave before slyme sticks."
        ],
        assignments: {
          slyme: { util: "Smoke + Kit", task: "Smoke bomb on entry and stick defuse with kit." },
          dl337: { util: "Flash + Rifle", task: "Flash Cave exit, swing Cave 1st to break crosshairs." },
          tmike: { util: "Rifle + Flash", task: "Swing Cave 2nd behind dl337 to clear Site/Ramp and trade." },
          mystic: { util: "AWP", task: "Hold Long-B lane onto Pillar and Ramp peekers." },
          plactus: { util: "Molly + Smoke", task: "Molly Pillar/Back-site, swing Short lane, and call retake timing." }
        }
      }
    ],
    keyNades: [
      {
        name: "T-Spawn Insta-Redroom Smoke",
        side: "T",
        type: "Smoke",
        player: "slyme",
        throwType: "Jumpthrow (spawn-based)",
        from: "T Spawn",
        usedIn: "Mid Default & Splits",
        tip: "Mandatory Ancient smoke; blocks CT Mid AWP before Elbow contact."
      },
      {
        name: "A-Site CT Smoke",
        side: "T",
        type: "Smoke",
        player: "mystic",
        throwType: "Jumpthrow",
        from: "A Main Yard",
        usedIn: "A-Site Donut Split",
        tip: "Lands deep in CT entrance so rotators must push blind."
      },
      {
        name: "A-Site Temple Smoke",
        side: "T",
        type: "Smoke",
        player: "slyme",
        throwType: "Jumpthrow",
        from: "A Main Yard",
        usedIn: "A-Site Donut Split",
        tip: "Cuts off Temple anchor completely during Donut pinch."
      },
      {
        name: "B-Site Long Lane Smoke",
        side: "T",
        type: "Smoke",
        player: "plactus",
        throwType: "Jumpthrow",
        from: "B Ramp / Water",
        usedIn: "B-Site Execute",
        tip: "Lands deep in Long-B so CT AWP cannot hold Site cross."
      },
      {
        name: "B-Site Short / CT Smoke",
        side: "T",
        type: "Smoke",
        player: "mystic",
        throwType: "Jumpthrow",
        from: "B Ramp / Water",
        usedIn: "B-Site Execute",
        tip: "Pairs with Long smoke to completely seal off CT side of B."
      },
      {
        name: "CT Anti-Rush Mid/Elbow HE",
        side: "CT",
        type: "HE",
        player: "tmike",
        throwType: "Running left-click",
        from: "Mid / Redroom",
        usedIn: "CT Default",
        tip: "Tags T Mid entry for 40-50 damage at 1:48 every round."
      },
      {
        name: "CT B-Ramp Anti-Rush Molly",
        side: "CT",
        type: "Molly",
        player: "plactus",
        throwType: "Running left-click",
        from: "B Site / Cave",
        usedIn: "CT Default",
        tip: "Stops fast B-Swarm cold and protects mystic's B Lane AWP."
      }
    ]
  },

  // =========================================================================
  // 4. DUST II (Expand Week 3)
  // =========================================================================
  {
    id: "dust2",
    name: "Dust II",
    shortcut: "4",
    priority: "Expand Week 3",
    metaNote2026: "Mid-2026 uncovered Mid Xbox (enabling faster solo T Cat jumps without a boost) and fixed Tunnels pixel-gaps. 2026 pro meta relies on fast Long utility battles, respecting early Cat timings, and A-fake to B splits.",
    csnadesUrl: "https://csnades.gg/dust2",
    cs2appUrl: "https://www.cs2.app/nade-directory?map=Dust2",
    instantGuideUrl: "https://csnades.gg/guides/dust2",
    workshopPrefire: "setpos.gg Dust2 Prefire + Yprac Dust2",
    positions: {
      ctDefaultName: "2 Long / 1 Cat / 1 Mid / 1 B",
      ct: {
        dl337: {
          spot: "A Long (Pit / Aggro)",
          role: "Long First Contact",
          job: "Take early Long Doors fight off tmike flash; hold Pit/Corner first contact.",
          fallback: "Play Blue/Car for trade with tmike."
        },
        tmike: {
          spot: "A Long (Corner / Car)",
          role: "Long Star Rifler / Trade",
          job: "Flash dl337 at Long Doors, trade Long fights, or anchor A Ramp/Car.",
          fallback: "Fall to A Site/Elevator to hold Long + Cat crossfire."
        },
        plactus: {
          spot: "Cat / Short (IGL)",
          role: "A-Mid Rotator",
          job: "Hold Catwalk/Mid info (respect faster 2026 solo Xbox jump timings!), flash Long, or rotate B.",
          fallback: "Drop to A Site/Goose or CT Spawn to crossfire with mystic."
        },
        mystic: {
          spot: "Mid Doors / CT AWP",
          role: "Dynamic Mid/B AWPer",
          job: "Spot Mid cross/Xbox, punish Mid-to-B splits, or flex to A Ramp/Long.",
          fallback: "Fall to B Window or CT A-Ramp depending on T pack."
        },
        slyme: {
          spot: "B Site Anchor (Site / Window)",
          role: "Solo B Anchor",
          job: "Solo B anchor; stall Upper Tuns 12-15s with molly + smoke + HE.",
          fallback: "Play Back-plat/Car for 2+ kills or stay alive Window/Doors for retake."
        }
      },
      tDefaultName: "Long Control + Xbox Mid Default",
      t: {
        plactus: {
          spot: "Mid / Lower Tuns",
          role: "Pack Controller (IGL)",
          job: "Smoke Xbox, pressure Cat/Lower, call A-Split or Mid-to-B based on CT setup."
        },
        tmike: {
          spot: "Long Doors (2nd-In)",
          role: "Trade Fragger",
          job: "Stay attached to dl337 out Long Doors or up Catwalk; instant trade."
        },
        mystic: {
          spot: "T Spawn / Suicide AWP",
          role: "Opening Pick AWP",
          job: "Suppress Mid Doors/Cross early, then hold Long flank or post Cat AWP."
        },
        dl337: {
          spot: "Long Doors Entry",
          role: "First-In Entry",
          job: "First out Long Doors off team pop-flashes; clear Pit/Corner cleanly."
        },
        slyme: {
          spot: "Upper Tuns / Long Util",
          role: "Extremity Lurk & Util",
          job: "Throw Long/Xbox support util, hold B push in Tuns, lurk B on A contact."
        }
      },
      ctPins: [
        { player: "slyme", x: 21, y: 15, label: "B Anchor (Site/Win)" },
        { player: "mystic", x: 47, y: 28, label: "Mid Doors / CT AWP" },
        { player: "plactus", x: 63, y: 32, label: "Cat / Short (IGL)" },
        { player: "tmike", x: 86, y: 36, label: "A Long (Corner/Car)" },
        { player: "dl337", x: 86, y: 54, label: "A Long (Pit/Aggro)" }
      ],
      tPins: [
        { player: "slyme", x: 24, y: 52, label: "Upper Tuns Lurk" },
        { player: "mystic", x: 48, y: 78, label: "T-Spawn Mid AWP" },
        { player: "plactus", x: 46, y: 62, label: "Mid / Xbox IGL" },
        { player: "dl337", x: 74, y: 66, label: "Long Doors Entry" },
        { player: "tmike", x: 70, y: 70, label: "Long Trade" }
      ],
      zones: [
        { label: "B SITE", x: 18, y: 22 },
        { label: "MID", x: 48, y: 44 },
        { label: "A SITE", x: 80, y: 20 },
        { label: "LONG", x: 84, y: 54 },
        { label: "T SPAWN", x: 44, y: 86 }
      ]
    },
    tStrats: [
      {
        id: "dust2-t-pistol",
        name: "Fast Catwalk Swarm",
        category: "Pistol",
        buy: "4x Armor + 1x Util (plactus: Smoke + 2x Flash)",
        triggerWord: "CAT-GO",
        callShorthand: "CAT-FAST",
        goal: "Beat Long CT rotators onto A Site by flooding Short off an Xbox smoke and Cat pop-flashes.",
        timeline: [
          { time: "1:55", action: "plactus throws T-Spawn Xbox smoke; all 5 sprint Top Mid -> Catwalk." },
          { time: "1:43", action: "plactus throws 2 pop-flashes over Short stairs." },
          { time: "1:39", action: "dl337 + tmike sprint onto A Site/Goose; mystic clears Ramp/CT." },
          { time: "1:32", action: "slyme plants safe for Catwalk; hold Ramp and Long push." }
        ],
        ifThen: [
          "IF CT stacks 3 on Short -> plactus calls instant drop to Lower Tuns -> Upper -> B.",
          "IF CT pushes Mid Doors -> mystic holds rear guard from Top Mid before joining Cat."
        ],
        assignments: {
          dl337: { util: "Armor + Glock", task: "First up Catwalk; sprint past Stairs onto Site/Goose." },
          tmike: { util: "Armor + Glock", task: "Second up Cat; trade dl337 on Site/Boxes and clear Ramp." },
          plactus: { util: "Smoke + 2x Flash", task: "Smoke Xbox from spawn, flash Short stairs, call plant spot." },
          mystic: { util: "Armor + P250/Glock", task: "Third up Cat; clear Elevator/CT and watch Mid flank." },
          slyme: { util: "Armor + Bomb", task: "Fourth up Cat with bomb; plant for Short and play post-plant." }
        }
      },
      {
        id: "dust2-t-default",
        name: "Long Control + Xbox Default",
        category: "Default",
        buy: "Full Rifle + AWP + Full Util",
        triggerWord: "TAKE-LONG",
        callShorthand: "LONG-DEFAULT",
        goal: "Win Long Doors cleanly for map control, then split A via Cat or pivot Mid-to-B.",
        timeline: [
          { time: "1:52", action: "plactus flashes Long Doors from Outside; dl337 + tmike swing Corner/Pit." },
          { time: "1:40", action: "slyme smokes Xbox + holds Upper Tuns; mystic suppresses Mid Doors." },
          { time: "1:20", action: "plactus runs IGL 4-Check: call A-Split (Long + Cat) or Mid-to-B." }
        ],
        ifThen: [
          "IF CT mollies + double-flashes Long Doors -> hold 6s behind Doors, re-flash, or pivot 4-man Cat.",
          "IF Long is taken with zero kills -> leave mystic/dl337 Long and pull 3 to Mid for Cat/B split."
        ],
        assignments: {
          dl337: { util: "Molly + Flash", task: "First out Long Doors on plactus flash; clear Corner and take Pit." },
          tmike: { util: "HE + Flash", task: "Glue to dl337 out Long Doors; trade Corner/Car immediately." },
          plactus: { util: "Smoke + 2x Flash", task: "Throw Long Doors entry flashes, then rotate Mid to call pivot." },
          mystic: { util: "AWP + Smoke", task: "Hold Mid Doors early, then lock Long Doors flank or Cat AWP." },
          slyme: { util: "Smoke + Molly", task: "Smoke Xbox, hold Upper Tuns anti-push, lurk B on A contact." }
        }
      },
      {
        id: "dust2-t-a-exec",
        name: "A-Site Long + Cat Split",
        category: "Split",
        buy: "Full Buy (CT Cross + Xbox smokes + Car/Goose mollies)",
        triggerWord: "SPLIT-A",
        callShorthand: "A-SPLIT",
        goal: "Pinch A Site from Long and Catwalk simultaneously with CT Cross smoked off.",
        timeline: [
          { time: "1:30", action: "Secure Long (dl337 + tmike) and Catwalk (plactus + mystic)." },
          { time: "1:15", action: "tmike smokes CT Cross from Long; plactus flashes over Cat Stairs." },
          { time: "1:10", action: "dl337 + tmike push up A Ramp while plactus + mystic swing Short together." },
          { time: "1:02", action: "Plant for Long/Cat; slyme lurks Mid/CT to catch B rotators." }
        ],
        ifThen: [
          "IF CT smokes A Ramp/Cross early -> plactus + mystic take Site from Cat while Long duo holds Pit.",
          "IF Car player survives -> dl337 mollies Car before pushing Ramp so tmike trades cleanly."
        ],
        assignments: {
          dl337: { util: "Molly + Flash", task: "Molly Car, lead Long Ramp push onto Site/Elevator." },
          tmike: { util: "Smoke + Flash", task: "Throw CT Cross smoke from Long, trade dl337 on Ramp/Site." },
          plactus: { util: "Smoke + 2x Flash + Bomb", task: "Smoke Xbox, flash Short stairs, carry bomb up Cat for plant." },
          mystic: { util: "AWP + Flash", task: "Walk up Cat with plactus; clear Goose/Site and lock CT post-plant." },
          slyme: { util: "Smoke + Molly", task: "Lurk Mid/Lower; punish B rotators through Mid Doors on A contact." }
        }
      },
      {
        id: "dust2-t-b-exec",
        name: "NAVI / Vitality Long-Fake -> B-Tunnels Exec",
        category: "Execute",
        buy: "Full Buy (Long fake util + B-Doors smoke + Window molly + layered flashes)",
        triggerWord: "FAKE-LONG-B",
        callShorthand: "LONG-FAKE-B",
        goal: "Show heavy Long presence and utility to pull CT Cat/Mid rotates, then snap through T-Spawn into B-Tunnels with Doors smoke, Window molly, and layered flashes.",
        timeline: [
          { time: "1:48", action: "slyme + plactus + dl337 show heavy Long presence and utility to pull CT Cat/Mid rotates." },
          { time: "1:28", action: "4-man snaps silently through T-Spawn into B-Tunnels; slyme holds late Long/Mid noise." },
          { time: "1:14", action: "mystic throws B-Doors smoke from Tuns; plactus throws Window molly + layered Tuns flashes." },
          { time: "1:09", action: "dl337 + tmike burst Upper Tuns onto solo B anchor; plant Default as mystic locks Doors/Window." }
        ],
        ifThen: [
          "IF CT B-anchor mollies Upper Tuns -> wait 4s, re-flash high over Site, and burst before A rotates arrive.",
          "IF CTs ignore Long fake and stack B -> slyme walks up empty Long/Cat for instant A wrap."
        ],
        assignments: {
          dl337: { util: "Flash + HE", task: "Show early Long fight, snap to Upper Tuns, gun-first out Tuns to clear Car/Back-plat." },
          tmike: { util: "Molly (Car) + Flash", task: "2nd out Upper Tuns glued to dl337; trade Close/Site and clear Big Box." },
          plactus: { util: "Molly (Window) + 2x Flash + Bomb", task: "Call Long-to-Tuns snap, molly Window, throw layered Tuns flashes, plant." },
          mystic: { util: "AWP + Smoke (B-Doors)", task: "Throw B-Doors smoke from Upper Tuns, take flashed AWP pick on Back-plat/Window." },
          slyme: { util: "Smoke + Flash", task: "Throw Long fake util, lurk Mid/Lower to shoot rotating CTs in the back on B contact." }
        }
      }
    ],
    ctSetups: [
      {
        id: "dust2-ct-default",
        name: "Standard 2 Long / 1 Cat / 1 Mid / 1 B",
        category: "Default",
        triggerWord: "HOLD-STD",
        callShorthand: "DEFAULT",
        goal: "Contest Long Doors early, respect faster 2026 solo Xbox Cat jumps, and let slyme solo anchor B.",
        timeline: [
          { time: "1:54", action: "tmike flashes Long Doors for dl337; mystic spots Mid cross from CT." },
          { time: "1:35", action: "plactus holds Catwalk (respecting solo Xbox jumps); slyme anchors B Site with full util." },
          { time: "1:15", action: "If Long is quiet, tmike rotates A Site/Short while dl337 holds Pit." }
        ],
        ifThen: [
          "IF T smokes Xbox and rushes Cat -> plactus mollies Short Stairs, tmike swings Site, mystic holds Mid/CT.",
          "IF T takes Long Doors -> dl337 falls Car/Site and tmike smokes Cross to delay."
        ],
        assignments: {
          plactus: { util: "Smoke + Molly + Flash", task: "Hold Catwalk/Short; molly Stairs on push and call rotates." },
          tmike: { util: "Smoke + 2x Flash", task: "Flash dl337 at Long Doors, trade Corner, rotate A Site if quiet." },
          mystic: { util: "AWP + Smoke", task: "Hold Mid Doors/Cat cross; rotate fast to B Window or A Ramp." },
          dl337: { util: "Molly + HE + Flash", task: "Take Long Doors spawn fight, play Pit/Corner first contact." },
          slyme: { util: "Smoke + Molly + HE", task: "Solo B Anchor; layer molly + smoke + HE in Tuns to stall 12-15s." }
        }
      },
      {
        id: "dust2-ct-aggro",
        name: "Fast Long Doors Take",
        category: "Aggression",
        triggerWord: "LONG-NOW",
        callShorthand: "LONG-TAKE",
        goal: "Flush T Long pack back into Bedroom/T-Spawn so CT owns Pit for the entire round.",
        timeline: [
          { time: "1:53", action: "dl337 sprints Long Corner; tmike throws deep Long pop-flash + molly." },
          { time: "1:48", action: "plactus throws support flash from A Site; dl337 + tmike double-swing Doors." },
          { time: "1:38", action: "Lock Pit with dl337; tmike rotates A/Mid to stack 4 across Mid/B." }
        ],
        ifThen: [
          "IF 4 Ts counter-flash Long -> smoke Long Doors and fall back to Car/Site immediately.",
          "IF Long is empty -> dl337 clears Bedroom info and calls 4-stack on Mid/B."
        ],
        assignments: {
          plactus: { util: "Flash + Smoke", task: "Throw A-Site support flash for Long, then hold Catwalk." },
          tmike: { util: "Molly + 2x Flash", task: "Pop-flash Long Doors, molly Bedroom, swing to trade dl337." },
          mystic: { util: "AWP + Smoke", task: "Hold Mid Doors/Lower Tuns solo while Long duo fights." },
          dl337: { util: "HE + Rifle", task: "Best spawn sprint to Long Corner; swing first off tmike flash." },
          slyme: { util: "Smoke + Molly", task: "Hold B passive from Back-plat/Window; stay alive." }
        }
      },
      {
        id: "dust2-ct-a-retake",
        name: "A-Site CT + Cat Retake",
        category: "Retake",
        triggerWord: "RETAKE-A",
        callShorthand: "A-RETAKE",
        goal: "Flush Goose/Site and pinch simultaneously from Catwalk and CT/Ramp.",
        timeline: [
          { time: "0:32", action: "tmike + plactus wrap Catwalk; mystic + dl337 + slyme stage CT/Elevator." },
          { time: "0:24", action: "plactus mollies Goose/Site; slyme flashes over A Ramp." },
          { time: "0:18", action: "Cat + Ramp swing together; slyme smokes bomb and sticks defuse." }
        ],
        ifThen: [
          "IF T holds Pit with AWP -> smoke Ramp/Long edge completely and clear Site/Short first.",
          "IF Catwalk is blocked -> mystic holds Short from CT while 3 CTs double-flash up Ramp."
        ],
        assignments: {
          plactus: { util: "Molly + Flash", task: "Molly Goose from Catwalk and call synchronized swing." },
          tmike: { util: "Rifle + Flash", task: "Swing Catwalk first to clear Site/Boxes and Ramp." },
          mystic: { util: "AWP", task: "Hold Long/Pit post-plant angles from CT/Elevator." },
          dl337: { util: "Rifle", task: "First-in up A Ramp/Elevator to break crosshairs." },
          slyme: { util: "Smoke + Kit", task: "Pop-flash A Ramp, smoke bomb, and stick defuse." }
        }
      },
      {
        id: "dust2-ct-b-retake",
        name: "B-Site Window + Doors Retake",
        category: "Retake",
        triggerWord: "RETAKE-B",
        callShorthand: "B-RETAKE",
        goal: "Break B Site crossfires by flushing Car/Back-plat and swinging Window + Doors together.",
        timeline: [
          { time: "0:32", action: "Group outside B: plactus + tmike Doors, dl337 + slyme Window, mystic Mid/Doors." },
          { time: "0:24", action: "plactus mollies Back-plat/Car; slyme throws high B flash over Window." },
          { time: "0:18", action: "dl337 drops Window as tmike swings Doors; slyme smokes bomb and sticks." }
        ],
        ifThen: [
          "IF T holds Upper Tuns post-plant -> mystic holds Tuns cross from Doors/Window while slyme sticks.",
          "IF CT is down 2v4 -> save immediately on plactus call (B retake is brutally hard down bodies)."
        ],
        assignments: {
          plactus: { util: "Molly + Flash", task: "Molly Car/Back-plat through Doors and call 3-2-1 swing." },
          tmike: { util: "Rifle + Flash", task: "Swing B Doors first to clear Close-Right and Big Box." },
          mystic: { util: "AWP", task: "Hold B Doors/Window angle onto Tuns and Back-plat." },
          dl337: { util: "Rifle + HE", task: "Drop Window on flash to pull crosshairs off Doors." },
          slyme: { util: "Smoke + Kit", task: "Flash over Window, drop smoke on bomb, stick defuse." }
        }
      }
    ],
    keyNades: [
      {
        name: "T-Spawn Xbox Smoke",
        side: "T",
        type: "Smoke",
        player: "plactus",
        throwType: "Jumpthrow",
        from: "T Spawn / Top Mid",
        usedIn: "Pistol Cat-Fast & Defaults",
        tip: "Blocks CT Mid AWP completely so pack can cross to Catwalk safely."
      },
      {
        name: "A-Long CT Cross Smoke",
        side: "T",
        type: "Smoke",
        player: "tmike",
        throwType: "Left-click standing",
        from: "Long Corner / Blue",
        usedIn: "A-Site Split",
        tip: "Lands flush between Ramp and CT so Ts cross Long without getting AWPed."
      },
      {
        name: "Mid-to-B CT Spawn Smoke",
        side: "T",
        type: "Smoke",
        player: "mystic",
        throwType: "Running left-click",
        from: "Mid / Xbox",
        usedIn: "Mid-to-B Split",
        tip: "Must land deep enough to cover CT boost box."
      },
      {
        name: "Long Doors Entry Pop-Flash",
        side: "T",
        type: "Flash",
        player: "plactus",
        throwType: "Jumpthrow",
        from: "Outside Long Doors",
        usedIn: "Long Control Default",
        tip: "Pops high behind dl337 so he exits Long Doors unblinded while CTs are full white."
      },
      {
        name: "CT Long Doors Anti-Take Flash",
        side: "CT",
        type: "Flash",
        player: "tmike",
        throwType: "Running left-click",
        from: "Long Car / Corner",
        usedIn: "CT Default & Long Take",
        tip: "Bounce off Long wall at 1:52 so dl337 wins the opening Long Doors duel."
      },
      {
        name: "CT Upper Tuns Anti-Rush Molly",
        side: "CT",
        type: "Molly",
        player: "slyme",
        throwType: "Running left-click",
        from: "B Site / Car",
        usedIn: "CT Default",
        tip: "Throws deep into Upper Tuns choke at 1:50 to stop B rushes before they exit."
      }
    ]
  }
];
