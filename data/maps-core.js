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
    metaNote2026: "CS2 volumetric smokes reward fast Mid-Con fights and HE smoke-breaks on Window. Win Mid early to unlock 4-man splits while slyme punishes B-Apts or Palace rotators.",
    csnadesUrl: "https://csnades.gg/mirage",
    cs2appUrl: "https://www.cs2.app/nade-directory?map=Mirage",
    instantGuideUrl: "https://csnades.gg/guides/mirage-instant-window-smokes",
    workshopPrefire: "setpos.gg Mirage Prefire + Yprac Mirage",
    positions: {
      ctDefaultName: "2-1-2 Dynamic Mid (Con + Short Flex)",
      ct: {
        plactus: {
          spot: "Connector / Stairs",
          role: "Mid-A Rotator (IGL)",
          job: "Support Window/Short, call Mid pressure, throw anti-A-exec molly/smoke.",
          fallback: "Drop to Jungle or CT Ticket if Mid is lost."
        },
        tmike: {
          spot: "Short / Catwalk",
          role: "Mid-B Star Rotator",
          job: "Jumpspot Top Mid/Underpass, trade Mid duels, swing B immediately on Apts contact.",
          fallback: "Fall to Market Arch or Jail to crossfire with slyme."
        },
        mystic: {
          spot: "Window / Jungle AWP",
          role: "Dynamic Mid/A AWP",
          job: "Contest Top Mid off spawn or post Jungle/Ticket to shut down Ramp/Con splits.",
          fallback: "Reposition to CT Spawn or Market Window for retake line."
        },
        dl337: {
          spot: "A Site / Ticket-Ramp",
          role: "A Aggro / First Contact",
          job: "Throw early Ramp smoke/molly, take info peeks Palace/Ramp, draw first contact.",
          fallback: "Play Triple or Firebox for trade with plactus."
        },
        slyme: {
          spot: "B Anchor (Van / Bench)",
          role: "Small-Site Anchor",
          job: "Stall B Apts 12-15s with deep molly + smoke + HE before taking a fight.",
          fallback: "Play Pillar/Bench for multi-kill or stay alive in Market for retake."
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
        { player: "slyme", x: 24, y: 20, label: "B Anchor (Bench)" },
        { player: "tmike", x: 46, y: 36, label: "Short / Cat" },
        { player: "mystic", x: 42, y: 50, label: "Window AWP" },
        { player: "plactus", x: 54, y: 58, label: "Connector" },
        { player: "dl337", x: 56, y: 78, label: "A Ticket/Ramp" }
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
        name: "B-Split via Short & Apts",
        category: "Split",
        buy: "Full Buy (Window + Con + Market smokes)",
        triggerWord: "CRUNCH-B",
        callShorthand: "B-SPLIT",
        goal: "Pinch B Anchor from Catwalk and Apts at the exact same second so crossfires cannot hold both.",
        timeline: [
          { time: "1:45", action: "Take Mid control with Window smoke; plactus smokes Connector." },
          { time: "1:20", action: "dl337 + tmike + plactus push up Catwalk; mystic holds Ladder/Con flank." },
          { time: "1:10", action: "slyme throws Market Window smoke from Apts; 'CRUNCH-B' flashes pop for simultaneous swing." }
        ],
        ifThen: [
          "IF Short rotator is posted at Arches -> dl337 + tmike double-swing Cat off plactus flash before slyme exits Apts.",
          "IF Market Window is smoked late -> mystic holds Market Door spam/angle from Cat Arches."
        ],
        assignments: {
          dl337: { util: "Flash + HE", task: "Lead Catwalk push; clear Ladder/Arches and drop onto Site/Bench." },
          tmike: { util: "Molly + Flash", task: "2nd-in Catwalk behind dl337; molly Bench/Jail and trade Arches." },
          plactus: { util: "Smoke + 2x Flash + Bomb", task: "Smoke Connector, flash Catwalk into Site, plant safe for Short/Apts." },
          mystic: { util: "AWP + Smoke", task: "Lock down Connector/Window flank from Mid, then move to Cat to hold Market retake." },
          slyme: { util: "Smoke + Flash", task: "Lurk B Apts; throw Market Window smoke and swing Balcony on Cat contact." }
        }
      }
    ],
    ctSetups: [
      {
        id: "mirage-ct-default",
        name: "Standard 2-1-2 Dynamic Mid",
        category: "Default",
        triggerWord: "HOLD-212",
        callShorthand: "DEFAULT",
        goal: "Deny free Mid control, trade util early, and keep 3 rotators ready for either site hit.",
        timeline: [
          { time: "1:55", action: "dl337 smokes/mollies Ramp; mystic peeks Window; tmike jumpspots Short." },
          { time: "1:35", action: "plactus plays Con/Stairs crossfire; slyme holds deep B with full anti-rush util." },
          { time: "1:10", action: "Mid duo calls T pack location; off-site player fast-rotates through CT/Market." }
        ],
        ifThen: [
          "IF T smokes Window + Con early -> mystic falls Jungle/Ticket, plactus plays Stairs, tmike holds Short/Ladder.",
          "IF T fakes A with 1 smoke -> dl337 stays alive at Ticket until bomb or 3+ Ts are confirmed."
        ],
        assignments: {
          plactus: { util: "Smoke + Molly + Flash", task: "Hold Con/Mid crossfire; drop Stairs molly if A exec starts." },
          tmike: { util: "Smoke + HE + Flash", task: "Spot Mid/Underpass from Short; rotate fast to B or Ladder." },
          mystic: { util: "AWP + Flash", task: "Take 1 Window pick then flex Jungle/Ticket; never die blind in Window." },
          dl337: { util: "Smoke + Molly + Flash", task: "Early Ramp smoke/molly, play anti-flash Ticket/Triple for first contact." },
          slyme: { util: "Smoke + Molly + HE", task: "Solo B Anchor; layer molly -> smoke -> HE in Apts to stall 12-15s." }
        }
      },
      {
        id: "mirage-ct-aggro",
        name: "Fast Mid + Underpass Crunch",
        category: "Aggression",
        triggerWord: "MID-NOW",
        callShorthand: "MID-CRUNCH",
        goal: "Punish greedy T Mid defaults by breaking Window smoke and flashing Con + Short together.",
        timeline: [
          { time: "1:52", action: "plactus flashes Mid over Con; mystic HEs Window smoke if it lands." },
          { time: "1:48", action: "dl337 swings Ramp info or stays A solo while tmike + plactus crunch Top Mid." },
          { time: "1:38", action: "Grab 1 pick or clear Top Mid, then immediately fall back to 2-1-2." }
        ],
        ifThen: [
          "IF 3+ Ts are spotted Top Mid -> throw return smoke and fall back without over-peeking.",
          "IF Mid is completely empty -> tmike takes Underpass info while plactus checks Ramp."
        ],
        assignments: {
          plactus: { util: "2x Flash + Smoke", task: "Pop-flash Top Mid from Con, swing with tmike to clear Mid Boxes." },
          tmike: { util: "HE + Flash", task: "Swing Short onto Mid Boxes off plactus flash; trade and retreat." },
          mystic: { util: "AWP + HE", task: "HE Window smoke to clear vision and pick Top Mid riflers." },
          dl337: { util: "Smoke + Molly", task: "Solo anchor A Ramp/Palace defensively during Mid fight; stay alive." },
          slyme: { util: "Smoke + Molly", task: "Hold B passive from Bench/Market; do not push Apts solo." }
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
          { time: "0:32", action: "Group up: mystic + slyme CT Spawn, plactus + tmike Jungle/Con." },
          { time: "0:25", action: "plactus mollies Default/Firebox; slyme flashes over Ticket for simultaneous swing." },
          { time: "0:18", action: "dl337/tmike clear Tetris/Ramp while slyme smokes bomb and sticks defuse." }
        ],
        ifThen: [
          "IF bomb is planted for Palace -> mystic holds Palace angle from CT while tmike swings Sandwich/Under.",
          "IF CT has no kit -> start retake 5 seconds earlier and smoke bomb immediately on clear."
        ],
        assignments: {
          plactus: { util: "Molly + Flash", task: "Molly Firebox/Default from Stairs/Jungle and call the 3-2-1 swing." },
          tmike: { util: "Flash + Rifle", task: "Swing first from Jungle/Con to clear Tetris and Ramp crossfires." },
          mystic: { util: "AWP", task: "Hold Palace/Ramp post-plant peeks from CT Spawn/Ticket." },
          dl337: { util: "Rifle", task: "First contact from CT/Ticket or alive anchor baiting for tmike trade." },
          slyme: { util: "Smoke + Kit", task: "Pop-flash over Ticket, smoke bomb, and tap/stick defuse." }
        }
      },
      {
        id: "mirage-ct-b-retake",
        name: "B-Site Market + Cat Retake",
        category: "Retake",
        triggerWord: "RETAKE-B",
        callShorthand: "B-RETAKE",
        goal: "Clear Bench and Apts simultaneously from Catwalk and Market Door/Window.",
        timeline: [
          { time: "0:32", action: "tmike + plactus stage Catwalk; mystic + dl337 + slyme stage Market." },
          { time: "0:25", action: "plactus mollies Bench from Cat; mystic breaks Market Window smoke or holds Door." },
          { time: "0:18", action: "Simultaneous swing from Cat Arches + Market Door; smoke bomb and defuse." }
        ],
        ifThen: [
          "IF T holds Catwalk hard -> fake Cat util and flood 4-man through Market Window + Door on double flash.",
          "IF bomb is planted for Apts -> tmike clears Apts balcony from Cat before slyme sticks defuse."
        ],
        assignments: {
          plactus: { util: "Molly + Flash", task: "Molly Bench from Catwalk and throw deep site flash on 'RETAKE-B'." },
          tmike: { util: "Rifle + Flash", task: "Swing Cat Arches to clear Apts Balcony and Forehead." },
          mystic: { util: "AWP", task: "Hold Market Door/Window angle onto Van and Back-site." },
          dl337: { util: "Rifle + HE", task: "First through Market Door/Window to clear Pillar and draw crosshairs." },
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
        player: "slyme",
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
    metaNote2026: "Banana control dictates the entire economy of Inferno. Win early Banana util trades with dl337 + slyme on CT and dl337 + tmike on T, then abuse late-round smoke fades.",
    csnadesUrl: "https://csnades.gg/inferno",
    cs2appUrl: "https://www.cs2.app/nade-directory?map=Inferno",
    instantGuideUrl: "https://csnades.gg/guides/inferno-ct-instant-bottom-mid-smokes",
    workshopPrefire: "setpos.gg Inferno Prefire + Yprac Inferno",
    positions: {
      ctDefaultName: "2B - 3A (Arch AWP Flex)",
      ct: {
        plactus: {
          spot: "Short / Porch",
          role: "A-Mid Rotator (IGL)",
          job: "Hold Brackets/Mid cross, call Banana vs A-Short rotates, support Pit with flashes.",
          fallback: "Drop to Site/Graveyard or Moto to crossfire with tmike."
        },
        tmike: {
          spot: "Pit / Apts",
          role: "A Star Rifler",
          job: "Own Apts/Balcony and Pit multi-kill angles; stay alive to anchor late A hits.",
          fallback: "Play Mini-Pit or Graveyard to stall bomb plant."
        },
        mystic: {
          spot: "Arch / Long AWP",
          role: "Dynamic Mid/B AWP",
          job: "Hold Top Mid/Boiler early; rotate fast to B CT/Coffins if Banana is lost.",
          fallback: "Fall to Library for A retake or CT Spawn for B support."
        },
        dl337: {
          spot: "Banana Aggro (Car / Halfwall)",
          role: "B Info / First Contact",
          job: "Contest Banana early with HE/molly + flash, take first contact, trade with slyme.",
          fallback: "Fall to Sandbags or First Oranges once early util is spent."
        },
        slyme: {
          spot: "B Anchor (Coffins / Newbox)",
          role: "Small-Site Anchor",
          job: "Flash dl337 in Banana, then anchor deep B and stall 12-15s with smoke/molly.",
          fallback: "Play Newbox/Dark to guarantee 1-2 kills or survive in CT for retake."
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
        { player: "slyme", x: 38, y: 18, label: "B Coffins/Site" },
        { player: "dl337", x: 42, y: 36, label: "Banana Car" },
        { player: "mystic", x: 64, y: 36, label: "Arch AWP" },
        { player: "plactus", x: 70, y: 54, label: "Short / Porch" },
        { player: "tmike", x: 84, y: 66, label: "Pit / Apts" }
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
          { time: "1:30", action: "Plant safe for Short/Graveyard; mystic holds Long flank." }
        ],
        ifThen: [
          "IF CT stacks 3 on Short -> plactus calls instant drop through Boiler to 2nd Mid -> Banana -> B.",
          "IF Pit player survives -> dl337/tmike plant Default and let slyme pinch Pit from Balcony."
        ],
        assignments: {
          dl337: { util: "Armor + Glock", task: "First up Short; sprint past Porch onto Site to break crosshairs." },
          tmike: { util: "Armor + Glock", task: "Second up Short; trade Porch/Graveyard and clear Pit." },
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
        name: "A-Site Moto + Library Wrap",
        category: "Execute",
        buy: "Full Buy (Moto + Library/Pit util)",
        triggerWord: "WRAP-A",
        callShorthand: "A-WRAP",
        goal: "Split A via Long/Arch and Short/Apts so Pit cannot hold both angles simultaneously.",
        timeline: [
          { time: "1:20", action: "plactus smokes Moto; slyme smokes Library from Brackets/Mid." },
          { time: "1:12", action: "dl337 + tmike swing Short/Long on plactus flash; mystic posts Long AWP." },
          { time: "1:06", action: "slyme mollies Pit from Balcony and drops Site on pack contact." },
          { time: "0:58", action: "Plant Default for Short/Long; hold Arch and Pit retake angles." }
        ],
        ifThen: [
          "IF CT smokes Brackets early -> walk through Apts with 3 players while mystic holds Mid flank.",
          "IF Arch AWPer kills dl337 -> tmike trades Arch immediately and plactus calls Arch-to-B wrap."
        ],
        assignments: {
          dl337: { util: "Flash + HE", task: "First up Short/Porch; clear Graveyard and push into Site." },
          tmike: { util: "Molly + Flash", task: "2nd-in behind dl337; trade Porch/Site and flush Pit/Mini-Pit." },
          plactus: { util: "Smoke + 2x Flash + Bomb", task: "Smoke Moto, throw Short pop-flashes, carry bomb for Default plant." },
          mystic: { util: "AWP + Smoke", task: "Hold Arch/Library crossfire with AWP; lock Moto post-plant." },
          slyme: { util: "Smoke + Molly", task: "Smoke Library (or Arch), clear Apts, molly Pit and swing Balcony on contact." }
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
        name: "Standard 2B - 3A Default",
        category: "Default",
        triggerWord: "HOLD-23",
        callShorthand: "DEFAULT",
        goal: "Burn T Banana utility early, keep Pit untouchable, and pivot Arch AWP to whichever side gets hit.",
        timeline: [
          { time: "1:53", action: "dl337 + slyme throw Car molly + HE; plactus checks Mid from Short." },
          { time: "1:35", action: "dl337 falls to Sandbags/Site; slyme anchors Coffins/Newbox." },
          { time: "1:15", action: "mystic holds Arch/Mid and rotates to CT/B if T commits 3+ Banana." }
        ],
        ifThen: [
          "IF T takes Banana fast with 4 -> slyme smokes B choke at 1:35 and mystic immediately rotates CT.",
          "IF T hits Apts/Short early -> dl337 fast-rotates through CT/Library while slyme holds B solo."
        ],
        assignments: {
          plactus: { util: "Smoke + Molly + Flash", task: "Hold Short/Porch; molly Boiler/Short on exec and call rotates." },
          tmike: { util: "Smoke + Molly + Flash", task: "Anchor Pit/Balcony; hold Apts push and play for 2+ kills on A hit." },
          mystic: { util: "AWP + Flash", task: "Play Arch/Long AWP; flex fast to B CT if Banana pressure spikes." },
          dl337: { util: "Molly + HE + Flash", task: "Early Banana contest with slyme; play Car/Sandbags first contact." },
          slyme: { util: "Smoke + Molly + Flash", task: "Deep B Anchor; flash dl337 early, then stall B choke 12-15s." }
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
          { time: "0:24", action: "plactus mollies Pit/Graveyard; slyme flashes over Moto roof." },
          { time: "0:18", action: "dl337 + tmike swing Moto/Site together; slyme smokes bomb and sticks." }
        ],
        ifThen: [
          "IF Pit is occupied by 2 Ts -> smoke Pit off completely, clear Site/Short, and stick defuse inside smoke.",
          "IF bomb is planted for Short -> mystic posts AWP on Short from Library while pack clears Site."
        ],
        assignments: {
          plactus: { util: "Molly + Flash", task: "Molly Graveyard/Pit from Arch and call the synchronized swing." },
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
    metaNote2026: "Ancient is won in Mid and Cave. Master the T-Spawn Insta-Redroom smoke (slyme) and CT early Mid HE/molly denial so your team controls Cave and Donut rotations.",
    csnadesUrl: "https://csnades.gg/ancient",
    cs2appUrl: "https://www.cs2.app/nade-directory?map=Ancient",
    instantGuideUrl: "https://csnades.gg/guides/ancient-instant-t-top-mid-smokes",
    workshopPrefire: "setpos.gg Ancient Prefire + Yprac Ancient",
    positions: {
      ctDefaultName: "1A - 2Mid - 2B (Donut + Cave Rotators)",
      ct: {
        plactus: {
          spot: "Donut / Mid Rotator",
          role: "Mid-A Rotator (IGL)",
          job: "Throw early Elbow/Mid util, support A solo anchor or collapse Cave with tmike.",
          fallback: "Fall to Temple or CT Spawn to set up A/B crossfires."
        },
        tmike: {
          spot: "Cave / Cheetah",
          role: "B-Mid Star Rotator",
          job: "Control Cave/House, trade B Lane info, fast-rotate Mid when Elbow is quiet.",
          fallback: "Drop to Site Pillar or Back-B to anchor with dl337."
        },
        mystic: {
          spot: "Redroom / Mid AWP",
          role: "Dynamic Mid/A AWP",
          job: "Contest Mid off spawn or flex Donut/A Main to shut down T splits.",
          fallback: "Reposition to CT Lane or Temple for retake angle."
        },
        dl337: {
          spot: "B Lane / Ramp Aggro",
          role: "B Info / First Contact",
          job: "Throw early B Ramp molly/HE, take info peek Door/Ramp, trade with tmike.",
          fallback: "Play Pillar or Short-B for crossfire."
        },
        slyme: {
          spot: "A Anchor (Temple / Site)",
          role: "Small-Site Anchor",
          job: "Solo A anchor; stall A Main 12-15s with smoke + molly + flash before fighting.",
          fallback: "Stay alive in Temple/CT for multi-kill or 5v5 retake."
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
        { player: "slyme", x: 24, y: 26, label: "A Anchor (Temple)" },
        { player: "plactus", x: 42, y: 38, label: "Donut / Mid" },
        { player: "mystic", x: 50, y: 30, label: "Redroom AWP" },
        { player: "tmike", x: 66, y: 42, label: "Cave / Cheetah" },
        { player: "dl337", x: 78, y: 44, label: "B Lane / Ramp" }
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
        name: "A-Site Donut Split",
        category: "Split",
        buy: "Full Buy (CT + Temple + Donut util)",
        triggerWord: "SPLIT-A",
        callShorthand: "A-SPLIT",
        goal: "Pinch solo A anchor from A Main and Donut simultaneously while CT/Temple are smoked.",
        timeline: [
          { time: "1:35", action: "Take Mid control; dl337 + tmike + plactus stage Donut." },
          { time: "1:18", action: "slyme (Temple) + mystic (CT) throw A smokes from A Main." },
          { time: "1:12", action: "plactus flashes out Donut; dl337 + tmike swing Donut while slyme + mystic swing A Main." }
        ],
        ifThen: [
          "IF CT smokes Donut -> plactus flashes through Donut smoke while slyme/mystic pull A anchor crosshair.",
          "IF Donut is stacked with 2 CTs -> leave Donut pressure and send pack back through Mid to B."
        ],
        assignments: {
          dl337: { util: "Flash + Molly", task: "First out Donut; clear Site/Triple and draw Temple/CT crosshairs." },
          tmike: { util: "HE + Flash", task: "2nd-in Donut behind dl337; trade Site and clear Platform." },
          plactus: { util: "Smoke + 2x Flash + Bomb", task: "Flash Donut exit, carry bomb for Donut/Main plant, hold Mid flank." },
          mystic: { util: "AWP + Smoke", task: "Throw CT smoke from A Main, swing A Main with AWP to clear Site." },
          slyme: { util: "Smoke + Molly", task: "Throw Temple smoke from A Main, molly Boost/Default, swing on Donut contact." }
        }
      },
      {
        id: "ancient-t-b-exec",
        name: "B-Site Cave + Ramp Execute",
        category: "Execute",
        buy: "Full Buy (Long + Short/CT smokes + Pillar molly)",
        triggerWord: "CRUSH-B",
        callShorthand: "B-EXEC",
        goal: "Cut off CT Long and Short lanes, flush Pillar, and flood B from Cave and Ramp together.",
        timeline: [
          { time: "1:20", action: "dl337 + tmike take Cave; plactus + mystic stage B Ramp/Water." },
          { time: "1:08", action: "plactus (Long) + mystic (Short/CT) throw smokes from B Ramp." },
          { time: "1:03", action: "tmike mollies Pillar from Cave; plactus flashes B; Cave + Ramp swing together." }
        ],
        ifThen: [
          "IF CT smokes Cave early -> dl337 + tmike hold 8s then flash out Cave as Ramp pack makes contact.",
          "IF CT pushes A Main during exec -> slyme kills flanker and holds A/Mid rotation."
        ],
        assignments: {
          dl337: { util: "Flash + HE", task: "First out Cave onto Site; clear First/Second lane and Pillar." },
          tmike: { util: "Molly + Flash", task: "Molly Pillar from Cave, swing 1s behind dl337 to trade Site." },
          plactus: { util: "Smoke + 2x Flash + Bomb", task: "Throw Long-B smoke + B pop-flashes, push Ramp with bomb to plant." },
          mystic: { util: "AWP + Smoke", task: "Throw Short/CT smoke from Ramp, post AWP on Long/Lane gap." },
          slyme: { util: "Smoke + Molly", task: "Lurk A Main/Mid; shoot rotating CTs through Donut/Redroom after B contact." }
        }
      }
    ],
    ctSetups: [
      {
        id: "ancient-ct-default",
        name: "Standard 1A - 2Mid - 2B",
        category: "Default",
        triggerWord: "HOLD-122",
        callShorthand: "DEFAULT",
        goal: "Punish T Mid/Elbow entry with early HE/molly, lock down Cave, and let slyme solo stall A.",
        timeline: [
          { time: "1:53", action: "mystic + plactus throw Mid HE/molly; dl337 mollies B Ramp." },
          { time: "1:35", action: "tmike holds Cave/House; slyme anchors A Site/Temple with full util." },
          { time: "1:15", action: "plactus calls Mid/Cave info and swings to reinforce whichever site gets hit." }
        ],
        ifThen: [
          "IF T takes Mid fast -> mystic falls Donut/CT, plactus holds Donut/A crossfire, tmike locks Cave.",
          "IF T hits A Main early -> slyme smokes A Main + mollies Site; plactus + mystic fast-rotate Temple/Donut."
        ],
        assignments: {
          plactus: { util: "Smoke + Molly + Flash", task: "Early Mid/Elbow util, play Donut rotator to help A or Mid." },
          tmike: { util: "Smoke + HE + Flash", task: "Own Cave/House; trade dl337 on B Lane or pinch Mid." },
          mystic: { util: "AWP + HE", task: "Throw Mid HE or take Redroom pick, then flex Donut/CT AWP." },
          dl337: { util: "Molly + HE + Flash", task: "Early B Ramp molly/info, play Pillar/Lane first contact." },
          slyme: { util: "Smoke + Molly + Flash", task: "Solo A Anchor; stall A Main 12-15s with smoke/molly, stay alive in Temple." }
        }
      },
      {
        id: "ancient-ct-aggro",
        name: "Fast Cave + Mid Pinch",
        category: "Aggression",
        triggerWord: "PINCH-MID",
        callShorthand: "CAVE-PINCH",
        goal: "Catch T Mid pack off-guard by flashing Cave + Redroom simultaneously at 1:44.",
        timeline: [
          { time: "1:50", action: "tmike sprints Cave -> House; plactus stages Donut/Redroom with flash." },
          { time: "1:44", action: "plactus pops Mid flash; tmike swings House while mystic/plactus peek Redroom." },
          { time: "1:36", action: "Take 1-2 picks, throw return smoke in Mid, and reset to 1-2-2." }
        ],
        ifThen: [
          "IF T rushes B Ramp during pinch -> dl337 stalls with molly/smoke and tmike immediately sprints back Cave.",
          "IF Mid is empty -> tmike clears Water/Yard info and calls 3-stack on A or B."
        ],
        assignments: {
          plactus: { util: "2x Flash + Smoke", task: "Pop-flash Mid from Redroom/Donut, swing with mystic to pinch." },
          tmike: { util: "HE + Flash", task: "Swing out House into Mid on plactus flash; trade and fall back Cave." },
          mystic: { util: "AWP + Smoke", task: "Hold Redroom/Mid crossfire on pinch, then reposition Donut." },
          dl337: { util: "Smoke + Molly", task: "Anchor B Ramp solo passively for 15s while tmike pinches Mid." },
          slyme: { util: "Smoke + Molly", task: "Hold A passive from Temple; stay alive." }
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
          { time: "0:32", action: "plactus + tmike stage Donut; mystic + dl337 + slyme stage CT/Temple." },
          { time: "0:24", action: "plactus mollies Default/Triple; slyme flashes over Temple." },
          { time: "0:18", action: "Simultaneous swing Donut + Temple + CT; slyme smokes bomb and defuses." }
        ],
        ifThen: [
          "IF T holds Donut hard -> fake Donut util and 4-man swing CT/Temple on double flash.",
          "IF bomb is planted for A Main -> mystic locks A Main from Temple while tmike clears Site."
        ],
        assignments: {
          plactus: { util: "Molly + Flash", task: "Molly Default from Donut and call the 3-2-1 retake swing." },
          tmike: { util: "Rifle + Flash", task: "Swing Donut first to clear Site and A Main crossfires." },
          mystic: { util: "AWP", task: "Hold A Main/Platform post-plant angles from CT/Temple." },
          dl337: { util: "Rifle", task: "First-in from Temple/CT to break crosshairs for tmike." },
          slyme: { util: "Smoke + Kit", task: "Pop-flash Temple, smoke bomb, and stick defuse." }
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
          { time: "0:32", action: "tmike + plactus take Cave; mystic + dl337 + slyme group Long/Short CT." },
          { time: "0:24", action: "plactus flashes out Cave; dl337 mollies Pillar/Ramp." },
          { time: "0:18", action: "Cave + Short + Long swing together; slyme smokes bomb and sticks." }
        ],
        ifThen: [
          "IF Cave is smoked/watched -> mystic holds Long AWP while 3 CTs double-flash Short/Lane.",
          "IF bomb is planted for Ramp -> tmike clears Ramp from Cave before slyme sticks."
        ],
        assignments: {
          plactus: { util: "Flash + Smoke", task: "Flash Cave exit and call synchronized B retake timing." },
          tmike: { util: "Rifle + Flash", task: "Swing Cave first to clear Site/Ramp and trade." },
          mystic: { util: "AWP", task: "Hold Long-B lane onto Pillar and Ramp peekers." },
          dl337: { util: "Molly + Rifle", task: "Molly Pillar/Back-site and swing Short lane first." },
          slyme: { util: "Smoke + Kit", task: "Smoke bomb on entry and stick defuse with kit." }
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
        player: "mystic",
        throwType: "Running left-click",
        from: "Mid / Redroom",
        usedIn: "CT Default",
        tip: "Tags T Mid entry for 40-50 damage at 1:48 every round."
      },
      {
        name: "CT B-Ramp Anti-Rush Molly",
        side: "CT",
        type: "Molly",
        player: "dl337",
        throwType: "Running left-click",
        from: "B Site / Lane",
        usedIn: "CT Default",
        tip: "Stops fast B-Swarm cold and buys time for Cave rotator."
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
    metaNote2026: "Dust II rewards crisp Long Doors utility duels and fast Mid-to-B splits. Use spawn-dependent Long aggression with dl337 + tmike, and let mystic dominate Mid/A AWP lanes.",
    csnadesUrl: "https://csnades.gg/dust2",
    cs2appUrl: "https://www.cs2.app/nade-directory?map=Dust2",
    instantGuideUrl: "https://csnades.gg/guides/dust2",
    workshopPrefire: "setpos.gg Dust2 Prefire + Yprac Dust2",
    positions: {
      ctDefaultName: "2 Long - 1 Short - 1 Mid AWP - 1 B",
      ct: {
        plactus: {
          spot: "Short / Catwalk",
          role: "A-Mid Rotator (IGL)",
          job: "Hold Catwalk/Mid info, flash Long or fast-rotate B on Mid-to-B calls.",
          fallback: "Drop to A Site/Goose or CT Spawn to crossfire with mystic."
        },
        tmike: {
          spot: "Long Corner / Car",
          role: "Long Star Rifler",
          job: "Flash dl337 at Long Doors, trade Long fights, or anchor A Ramp/Car.",
          fallback: "Fall to A Site/Elevator to hold Long + Cat crossfire."
        },
        mystic: {
          spot: "Mid Doors / CT AWP",
          role: "Dynamic Mid/B AWP",
          job: "Spot Mid cross/Xbox, punish Mid-to-B splits, or flex to A Ramp/Long.",
          fallback: "Fall to B Window or CT A-Ramp depending on T pack."
        },
        dl337: {
          spot: "Long Aggro / Pit",
          role: "Long Info / First Contact",
          job: "Take early Long Doors fight off tmike flash; hold Pit/Corner first contact.",
          fallback: "Play Blue/Car for trade with tmike."
        },
        slyme: {
          spot: "B Anchor (Site / Window)",
          role: "Small-Site Anchor",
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
        { player: "slyme", x: 18, y: 20, label: "B Anchor (Site)" },
        { player: "mystic", x: 44, y: 26, label: "Mid / CT AWP" },
        { player: "plactus", x: 64, y: 34, label: "Short / Cat" },
        { player: "tmike", x: 84, y: 34, label: "Long / Car" },
        { player: "dl337", x: 82, y: 50, label: "Long Corner" }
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
        name: "Mid-to-B Split",
        category: "Split",
        buy: "Full Buy (CT Spawn + Xbox smokes + B Door flashes)",
        triggerWord: "MID-TO-B",
        callShorthand: "MID-TO-B",
        goal: "Smoke CT Spawn from Mid, flood B Doors + Window while slyme pinches from Upper Tuns.",
        timeline: [
          { time: "1:35", action: "plactus smokes Xbox; 4-man groups Top Mid / Lower Tuns." },
          { time: "1:20", action: "mystic/plactus throw CT Spawn smoke; dl337 + tmike clear Mid Doors." },
          { time: "1:12", action: "plactus flashes B Doors/Window; dl337 + tmike swing Doors while slyme exits Upper Tuns." },
          { time: "1:04", action: "Plant safe for Doors/Tuns; mystic holds CT/Mid flank with AWP." }
        ],
        ifThen: [
          "IF CT AWPer plays behind CT smoke -> tmike HEs CT smoke or flashes high to push him off.",
          "IF CT stacks 3 on B -> slyme holds Tuns noise while pack pivots through CT Spawn -> A Ramp."
        ],
        assignments: {
          dl337: { util: "Flash + HE", task: "First through Mid Doors -> B Doors; clear Back-plat and Car." },
          tmike: { util: "Molly + Flash", task: "2nd-in behind dl337 through B Doors/Window; trade Site/Big Box." },
          plactus: { util: "Smoke + 2x Flash + Bomb", task: "Throw Xbox/CT smoke + B Doors flashes, carry bomb to plant." },
          mystic: { util: "AWP + Smoke", task: "Throw CT Spawn smoke, hold CT/Mid Doors flank with AWP." },
          slyme: { util: "Smoke + Molly", task: "Hold Upper Tuns; molly Car/Close and swing out Tuns on B-Door contact." }
        }
      }
    ],
    ctSetups: [
      {
        id: "dust2-ct-default",
        name: "Standard 2L - 1S - 1Mid - 1B",
        category: "Default",
        triggerWord: "HOLD-STD",
        callShorthand: "DEFAULT",
        goal: "Contest Long Doors early, spot Mid/Cat cleanly, and let slyme solo anchor B Tuns.",
        timeline: [
          { time: "1:54", action: "tmike flashes Long Doors for dl337; mystic spots Mid cross from CT." },
          { time: "1:35", action: "plactus holds Catwalk; slyme anchors B Site with full anti-rush util." },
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
