window.STRATBOOK_DATA = window.STRATBOOK_DATA || {};

window.STRATBOOK_DATA.mapsExpanded = [
  {
    id: "anubis",
    name: "Anubis",
    shortcut: "5",
    priority: "Permaban Candidate",
    metaNote2026: "Jan 2026 Premier S4 overhaul: old center bridge drop into Canals is BLOCKED. New drop hole sits next to flipped Mid double doors closer to CT side, letting CTs contest Water aggressively. Z-cave nade hole added on A and E-box utility hole added on B. T-sides must smoke Mid/Drop deliberately before taking Water.",
    csnadesUrl: "https://csnades.gg/anubis",
    cs2appUrl: "https://www.cs2.app/nade-directory?map=Anubis",
    instantGuideUrl: "https://csnades.gg/guides/anubis-t-instant-mid-smokes",
    workshopPrefire: "setpos.gg Anubis / Yprac Anubis Prefire",
    positions: {
      ctDefaultName: "1-2-2 Water-Contest Hybrid",
      ct: {
        plactus: {
          spot: "A Heaven / Camera",
          role: "IGL / A Rotator",
          job: "Support A Main and Mid doors, call Water reactions, use Z-cave nade hole vs A lurks.",
          fallback: "A Heaven or CT Spawn for retake"
        },
        tmike: {
          spot: "Connector / Water",
          role: "Star Rotator",
          job: "Contest Water via new CT-side drop and E-box utility hole; fast-rotate A or B.",
          fallback: "B Pillar or Temple"
        },
        mystic: {
          spot: "Mid / House AWP",
          role: "AWPer",
          job: "Hold flipped Mid double doors and new Drop lane; swing A Heaven on calls.",
          fallback: "Camera or A Heaven"
        },
        dl337: {
          spot: "A Main / Pillar",
          role: "A Info / Anchor Support",
          job: "Take early info in A Main/Rug or hold close Pillar crossfire with plactus.",
          fallback: "A Site Plat or Fountain"
        },
        slyme: {
          spot: "B Site Back Pillar",
          role: "Small-Site Anchor",
          job: "Solo-anchor B Main and E-box; stall executes 12-15s with smoke and molly.",
          fallback: "Street or CT B-lane for retake"
        }
      },
      tDefaultName: "1-3-1 Mid-Drop & Water Control",
      t: {
        plactus: {
          spot: "Canal / Bridge Pack",
          role: "IGL / Pack Controller",
          job: "Throw mandatory New Drop smoke and E-box utility; call A or B split off CT reaction."
        },
        tmike: {
          spot: "Mid / Bridge (2nd-in)",
          role: "Trade Rifler",
          job: "Attached to dl337; flash Mid doors and immediately trade House or Connector."
        },
        mystic: {
          spot: "Mid / B-Main AWP",
          role: "AWPer",
          job: "Punish CT aggression at New Drop and Mid doors; post Connector or B Main mid-round."
        },
        dl337: {
          spot: "Mid / Bridge (1st-in)",
          role: "Entry",
          job: "First into Mid once New Drop smoke blooms; clear House/Doors and claim Water."
        },
        slyme: {
          spot: "A Main Extremity",
          role: "Lurk / Main Util",
          job: "Hold A Main push, throw A-side lurk util, activate only on Mid or B pack contact."
        }
      },
      ctPins: [
        { player: "slyme", x: 22, y: 34, label: "B Pillar" },
        { player: "tmike", x: 40, y: 46, label: "Con / Water" },
        { player: "mystic", x: 52, y: 36, label: "Mid / House" },
        { player: "plactus", x: 70, y: 26, label: "A Heaven" },
        { player: "dl337", x: 80, y: 44, label: "A Main" }
      ],
      tPins: [
        { player: "mystic", x: 34, y: 66, label: "B / Mid AWP" },
        { player: "plactus", x: 46, y: 62, label: "Bridge Util" },
        { player: "dl337", x: 52, y: 56, label: "Mid 1st" },
        { player: "tmike", x: 56, y: 60, label: "Mid 2nd" },
        { player: "slyme", x: 80, y: 62, label: "A Lurk" }
      ],
      zones: [
        { label: "B SITE", x: 22, y: 30 },
        { label: "NEW DROP / MID", x: 52, y: 42 },
        { label: "WATER / CON", x: 42, y: 54 },
        { label: "A SITE", x: 78, y: 30 },
        { label: "CT SPAWN", x: 50, y: 14 }
      ]
    },
    tStrats: [
      {
        id: "anubis-t-pistol",
        name: "Fast B Split via E-Box",
        category: "Pistol",
        buy: "Pistol (Armor + 1 Smoke / 2 Flashes)",
        triggerWord: "WATER-B",
        callShorthand: "Drop smoke -> 3 Water/Con + 2 B Main crunch",
        goal: "Deny CT New Drop peek with one smoke and overwhelm solo B anchor from E-box and B Main.",
        timeline: [
          { time: "1:50", action: "plactus smokes New Drop from Bridge; pack drops into Water." },
          { time: "1:38", action: "tmike flashes E-box; dl337 + tmike + plactus burst Connector." },
          { time: "1:32", action: "mystic + slyme swing B Main synced with Con contact; plant default B." }
        ],
        ifThen: [
          "IF CTs spam Water early through Drop smoke -> hard-pivot 5-man B Main immediately.",
          "IF B is stacked 3+ -> dl337 clears Temple, pack wraps Mid to A."
        ],
        assignments: {
          plactus: { util: "Smoke (New Drop)", task: "Throw New Drop smoke fast, then 3rd into E-box with bomb." },
          tmike: { util: "Flash", task: "Flash E-box for dl337, swing 2nd to trade Connector." },
          mystic: { util: "Armor + Glock", task: "2nd out B Main behind slyme; hold Street cross post-plant." },
          dl337: { util: "Armor + Glock", task: "1st into Connector/E-box; clear Back Pillar and create space." },
          slyme: { util: "Flash", task: "Flash B Main entrance, lead B Main contact on Con gunfire." }
        }
      },
      {
        id: "anubis-t-default",
        name: "1-3-1 Mid-Drop Default",
        category: "Default",
        buy: "Full Buy / Gun Round",
        triggerWord: "DROP-DEFAULT",
        callShorthand: "Smoke New Drop -> claim Mid/Water -> split A or B at 0:50",
        goal: "Neutralize 2026 CT Water aggression with a deliberate Drop smoke and force CT rotates before splitting.",
        timeline: [
          { time: "1:48", action: "plactus smokes New Drop; mystic holds Mid doors cross." },
          { time: "1:35", action: "dl337 + tmike take Mid and push into Water/Connector edge." },
          { time: "1:05", action: "slyme pressures A Main for info; plactus reads CT rotation." },
          { time: "0:48", action: "Branch: call A Split (Mid + Main) or B Split (Con + B Main)." }
        ],
        ifThen: [
          "IF CTs fight Water with 2+ -> call fast A Execute with slyme leading Main.",
          "IF Mid is quiet and A has 2 CTs -> drop into E-box for B Split."
        ],
        assignments: {
          plactus: { util: "Smoke (New Drop), Molly", task: "Smoke New Drop, hold Bridge/Water pack, call 0:50 branch." },
          tmike: { util: "2x Flash", task: "Flash Mid doors for dl337; trade House and Connector." },
          mystic: { util: "AWP, Smoke", task: "Hold Mid/Drop cross early, then lock B Main or Mid flank." },
          dl337: { util: "HE, Flash", task: "1st into Mid after smoke blooms; clear House and Water." },
          slyme: { util: "Smoke, Molly", task: "Lurk A Main, deny CT push, save util for A exec or late flank." }
        }
      },
      {
        id: "anubis-t-a-exec",
        name: "A-Site Z-Cave Execute",
        category: "Execute",
        buy: "Full Buy",
        triggerWord: "A-EXEC",
        callShorthand: "Heaven + Camera smokes -> Z-cave flash/molly -> A Main burst",
        goal: "Isolate A Site anchors with Heaven/Camera smokes and clear close angles using Z-cave utility.",
        timeline: [
          { time: "1:20", action: "slyme + plactus set outside A Main; mystic holds Mid/Bridge flank." },
          { time: "1:08", action: "slyme smokes Heaven, plactus smokes Camera and mollies Plat/Default." },
          { time: "1:02", action: "tmike flashes over A Main; dl337 + tmike burst site and clear Pillar/Boat." },
          { time: "0:50", action: "Plant safe for A Main; slyme cuts Mid/Camera rotation." }
        ],
        ifThen: [
          "IF CT mollies A Main early -> wait 4s, re-flash Z-cave, then burst.",
          "IF Heaven smoke gaps -> mystic holds Heaven angle from A Main ramp."
        ],
        assignments: {
          plactus: { util: "Smoke (Camera), Molly", task: "Smoke Camera, molly Plat/Site, carry bomb for safe A Main plant." },
          tmike: { util: "2x Flash", task: "Pop-flash A Main entry for dl337, swing 2nd to clear Pillar/Heaven." },
          mystic: { util: "AWP, Smoke", task: "Watch Bridge/Mid flank, then post A Main watching Heaven." },
          dl337: { util: "HE", task: "1st out A Main on flash; clear Boat/Pillar and push toward Camera." },
          slyme: { util: "Smoke (Heaven), Flash", task: "Throw Heaven smoke, then lurk Mid/Water to catch CT rotators." }
        }
      },
      {
        id: "anubis-t-b-split",
        name: "B-Site Con + Main Split",
        category: "Split",
        buy: "Full Buy",
        triggerWord: "B-SPLIT",
        callShorthand: "Drop smoke -> Temple + Street smokes -> 3 Con + 2 B Main pinch",
        goal: "Pinch B Site simultaneously from E-box/Connector and B Main while cutting CT Temple and Street sightlines.",
        timeline: [
          { time: "1:45", action: "plactus smokes New Drop; dl337 + tmike + plactus take Water." },
          { time: "1:15", action: "slyme smokes Temple, plactus smokes Street from B Main/Water." },
          { time: "1:08", action: "tmike flashes E-box; 3 Con + 2 B Main crunch Back Pillar together." },
          { time: "0:55", action: "Plant for B Main; mystic holds Palace/Temple cross." }
        ],
        ifThen: [
          "IF CTs smoke E-box -> flash through E-box hole and burst B Main heavy.",
          "IF Temple CT pushes smoke -> mystic trades from B Main lane."
        ],
        assignments: {
          plactus: { util: "Smoke (Drop/Street), Molly", task: "Smoke New Drop early, molly Back Pillar on hit, plant bomb." },
          tmike: { util: "2x Flash", task: "Flash E-box for dl337, trade Connector into B Site." },
          mystic: { util: "AWP, Smoke", task: "Swing B Main 2nd behind slyme; lock Temple and Street." },
          dl337: { util: "HE", task: "1st out E-box; clear Ninja/Back Pillar and claim site space." },
          slyme: { util: "Smoke (Temple), Flash", task: "Smoke Temple from B Main, lead B Main swing on Con contact." }
        }
      }
    ],
    ctSetups: [
      {
        id: "anubis-ct-default",
        name: "1-2-2 Water-Contest Default",
        category: "Default",
        triggerWord: "DEFAULT",
        callShorthand: "slyme B | tmike Con/Water | mystic Mid | plactus + dl337 A",
        goal: "Use the 2026 CT-side drop to threaten Water while keeping A and B anchored against fast splits.",
        timeline: [
          { time: "1:50", action: "mystic posts Mid doors; tmike drops into Water/Con for early info." },
          { time: "1:35", action: "slyme holds B Main smoke ready; dl337 jiggles A Main with plactus Heaven." },
          { time: "1:10", action: "Rotate tmike based on Water presence; preserve util for late execs." }
        ],
        ifThen: [
          "IF Ts smoke New Drop instantly -> tmike plays E-box utility hole and calls Mid/Water pressure.",
          "IF A Main is silent past 1:15 -> dl337 shifts Camera to help Mid/B fast."
        ],
        assignments: {
          plactus: { util: "Smoke, Molly (Z-cave)", task: "Hold A Heaven/Camera, call rotates, use Z-cave hole vs A Main." },
          tmike: { util: "HE, Flash", task: "Contest Water via New Drop or E-box hole; rotate fast A or B." },
          mystic: { util: "AWP, Flash", task: "Hold Mid double doors and Drop lane; fall back to Camera if smoked." },
          dl337: { util: "Smoke, Flash", task: "Take early A Main info, play Pillar crossfire with plactus." },
          slyme: { util: "Smoke, Molly", task: "Solo B anchor; smoke/molly B Main to stall 12-15s for rotates." }
        }
      },
      {
        id: "anubis-ct-aggro",
        name: "New Drop Water Crunch",
        category: "Aggression",
        triggerWord: "DROP-CRUNCH",
        callShorthand: "tmike + dl337 drop Water on plactus flash | mystic holds Mid",
        goal: "Punish lazy T Canal defaults using the 2026 CT-side drop hole for an early 5v4 advantage.",
        timeline: [
          { time: "1:50", action: "tmike + dl337 sprint to New Drop; mystic posts Mid doors." },
          { time: "1:43", action: "plactus flashes over Mid/Drop; tmike + dl337 drop and clear Water/Bridge." },
          { time: "1:35", action: "If clear, leave tmike in E-box and reset dl337 back to A Site." }
        ],
        ifThen: [
          "IF Ts smoke Drop before 1:45 -> abort crunch, HE Water blind and reset default.",
          "IF you get a pick -> fall back immediately to 5v4 passive setup."
        ],
        assignments: {
          plactus: { util: "2x Flash", task: "Throw Mid/Drop pop-flash at 1:43, then anchor A Heaven solo." },
          tmike: { util: "HE, Molly", task: "1st down New Drop with dl337; clear Canal and fall into E-box." },
          mystic: { util: "AWP, Smoke", task: "Hold Mid doors cross so Ts cannot trade from Bridge." },
          dl337: { util: "Flash", task: "2nd down New Drop to trade tmike; rotate back A once clear." },
          slyme: { util: "Smoke, Molly", task: "Hold B Main solo passively; listen for B Main rush." }
        }
      },
      {
        id: "anubis-ct-a-retake",
        name: "A-Site Pro Sync Retake (Fountain Smoke + Skyline Pinch)",
        category: "Retake",
        triggerWord: "RETAKE-A",
        callShorthand: "Smoke Fountain/Con -> molly Default/Pyramids -> skyline flash -> pinch CT + Z-cave/Heaven",
        goal: "Stop trickling, smoke Fountain/Connector, molly Default/Pyramids, loop skyline flash from Mid/B-Con, and pinch CT + Z-cave/Heaven together.",
        timeline: [
          { time: "0:34", action: "plactus/dl337 stay alive deep Heaven/CT, call Kit + Bomb spot; wait 4-5s for Mid/CT sync." },
          { time: "0:28", action: "slyme smokes Fountain/Connector; plactus mollies Default/Pyramids via Z-cave; dl337 HEs Heaven smoke for mystic." },
          { time: "0:23", action: "tmike throws looping skyline flash from Mid/B-Con as Default/Pyramid Ts run from fire." },
          { time: "0:19", action: "dl337 + tmike pinch CT/Camera synced with plactus + mystic Z-cave/Heaven; slyme sticks defuse." }
        ],
        ifThen: [
          "IF 2v4 with zero util or <12s with no kit -> SAVE rifles immediately on plactus call.",
          "IF Ts hold Camera/Mid -> tmike + dl337 clear Camera off flash before looping skyline flash and pinching Heaven."
        ],
        assignments: {
          plactus: { util: "Molly (Z-cave), Flash", task: "Alive A Heaven anchor; call Kit/Plant, molly Default/Pyramids, pinch Heaven/Z-cave." },
          tmike: { util: "2x Flash", task: "Loop skyline flash from Mid/B-Con, then swing CT/Camera synced with Heaven." },
          mystic: { util: "AWP", task: "Post Heaven/Camera off dl337 HE smoke-break; punish A-Main and Boat peeks." },
          dl337: { util: "HE, Rifle", task: "HE Heaven/Camera post-plant smoke for mystic, swing CT/Camera 1st on skyline flash." },
          slyme: { util: "Smoke (Fountain/Con), Kit", task: "Rotate from B, smoke Fountain/Connector (or bomb), stick defuse with kit." }
        }
      },
      {
        id: "anubis-ct-b-retake",
        name: "B-Site Pro Sync Retake (B-Main Smoke + Water Sandwich)",
        category: "Retake",
        triggerWord: "RETAKE-B",
        callShorthand: "Smoke B-Main exit -> molly Pillar/Back-B -> sandwich Water/Con + CT lane",
        goal: "Smoke B-Main tunnel exit, flush Pillar/Back-B with fire, and sandwich B Site from Water/Connector and CT lane together.",
        timeline: [
          { time: "0:34", action: "slyme stays alive deep Street/CT lane, calls Kit + Bomb spot; wait 4-5s for Water + CT sync." },
          { time: "0:28", action: "slyme smokes B-Main tunnel exit; plactus mollies Pillar/Back-B; dl337 HEs Temple/CT smoke (or wait 4s fade)." },
          { time: "0:23", action: "plactus flashes over Temple/CT lane right as Pillar/Back-B Ts run from fire." },
          { time: "0:19", action: "tmike pinches out Water/Connector synced with dl337 + plactus CT lane; mystic locks B-Main while slyme defuses." }
        ],
        ifThen: [
          "IF 2v4 with zero util or <12s with no kit -> SAVE rifles immediately; never dry-peek Temple smoke alone.",
          "IF Ts hold E-box/Connector -> tmike fights Water/Con on flash while dl337 + plactus double-swing CT lane."
        ],
        assignments: {
          plactus: { util: "Molly, Flash", task: "Rotate CT lane, molly Pillar/Back-B, pop-flash Temple/CT, call 3-2-1 sandwich." },
          tmike: { util: "Flash, Rifle", task: "Hold Water/Connector flank; burst E-box/Con synced with CT lane swing." },
          mystic: { util: "AWP", task: "Post Street/CT lane off dl337 HE smoke-break; punish B-Main post-plant peeks." },
          dl337: { util: "HE, Rifle", task: "HE Temple/CT smoke for mystic, swing CT lane 1st to break site crosshairs." },
          slyme: { util: "Smoke (B-Main), Kit", task: "Alive B anchor deep CT lane; call Kit/Plant, smoke B-Main exit, stick defuse." }
        }
      }
    ],
    keyNades: [
      {
        name: "New Drop Smoke",
        side: "T",
        type: "Smoke",
        player: "plactus",
        throwType: "Jumpthrow",
        from: "T Bridge / Mid Entrance",
        usedIn: "Default / B Split / Pistol",
        tip: "Mandatory in 2026 Anubis. Blocks CT sightline from the new Drop hole into Water."
      },
      {
        name: "A Heaven Smoke",
        side: "T",
        type: "Smoke",
        player: "slyme",
        throwType: "Jumpthrow",
        from: "A Main Rugs",
        usedIn: "A-Site Z-Cave Execute",
        tip: "Lands flush inside Heaven window with zero gap on the right ledge."
      },
      {
        name: "A Camera Smoke",
        side: "T",
        type: "Smoke",
        player: "plactus",
        throwType: "Stand",
        from: "A Main Outside",
        usedIn: "A-Site Z-Cave Execute",
        tip: "Cuts off Mid/Camera rotators so entry pair only fights Site and Pillar."
      },
      {
        name: "B Temple Smoke",
        side: "T",
        type: "Smoke",
        player: "slyme",
        throwType: "Jumpthrow",
        from: "B Main Stairs",
        usedIn: "B-Site Con + Main Split",
        tip: "Deep Temple smoke denies CT AWP angles during B Main swing."
      },
      {
        name: "B Street Smoke",
        side: "T",
        type: "Smoke",
        player: "plactus",
        throwType: "Stand",
        from: "B Main / Water Edge",
        usedIn: "B-Site Con + Main Split",
        tip: "Blocks Street/Palace rotators so Ts can plant safely for B Main."
      },
      {
        name: "Z-Cave Hole Default Molly",
        side: "CT",
        type: "Molly",
        player: "plactus",
        throwType: "Stand",
        from: "CT A Connector / Z-Cave",
        usedIn: "A-Site Retake / Default",
        tip: "Uses the Jan 2026 Z-cave nade hole to burn default planters without peeking A Main."
      },
      {
        name: "E-Box Hole Canal Flash",
        side: "CT",
        type: "Flash",
        player: "tmike",
        throwType: "Stand",
        from: "B Connector / E-Box",
        usedIn: "CT Default / Water Contest",
        tip: "Uses the Jan 2026 E-box utility hole to pop-flash Ts pushing Water."
      }
    ]
  },
  {
    id: "cache",
    name: "Cache",
    shortcut: "6",
    priority: "Expand Week 3",
    metaNote2026: "Returned July 2026 (Premier S5) with the outside A-boost removed and late-2026 A ammo crate and Mid blue-door fixes. 2026 Tier 1 meta (NAVI/MOUZ) fights hard for Mid/Whitebox/Highway control with a disciplined 2 A / 1 Mid / 2 B spacing.",
    csnadesUrl: "https://csnades.gg/cache",
    cs2appUrl: "https://www.cs2.app/nade-directory?map=Cache",
    instantGuideUrl: "https://csnades.gg/guides/cache-ct-instant-garage-smokes",
    workshopPrefire: "setpos.gg Cache / Yprac Cache Prefire",
    positions: {
      ctDefaultName: "2 A / 1 Mid / 2 B",
      ct: {
        plactus: {
          spot: "A Site (Quad / Truck)",
          role: "IGL / A Anchor & Rotator",
          job: "Hold A Main/Squeaky crossfire with tmike, throw Highway Mid-support flashes, call rotates.",
          fallback: "Truck or Car for A retake"
        },
        tmike: {
          spot: "A Site (Forklift / NBK / Highway Flex)",
          role: "A Star Rifler (flexes Highway if Mid Z is smoked)",
          job: "Play Forklift/NBK crossfire with plactus; flex immediately to Highway/Whitebox if Mid Z is smoked.",
          fallback: "Highway or A Site Quad"
        },
        mystic: {
          spot: "Mid / Highway AWP",
          role: "Mid Z / Highway AWPer",
          job: "Hold Garage/Mid lane from Z or Highway; flex to B Heaven or A Truck mid-round.",
          fallback: "Highway, Z, or B Heaven"
        },
        dl337: {
          spot: "B Site (Checkers / Heaven)",
          role: "B Aggro / Rotator",
          job: "Contest Checkers/Vent early, trade B Main fights with slyme, fast-rotate Mid/A from Heaven.",
          fallback: "Heaven or Tree for B retake"
        },
        slyme: {
          spot: "B Site Anchor (Headshot / Back)",
          role: "B Small-Site Anchor",
          job: "Anchor Headshot/Back-site; stall B Main executes 12-15s with smoke and molly.",
          fallback: "Back-site or Tree for retake"
        }
      },
      tDefaultName: "1-3-1 Mid-Garage Default",
      t: {
        plactus: {
          spot: "Mid Garage / Boost",
          role: "IGL / Pack Controller",
          job: "Throw Z smoke and Mid util; call Highway A-split or Vent-to-B split."
        },
        tmike: {
          spot: "Mid Garage (2nd-in)",
          role: "Trade Rifler",
          job: "Attached to dl337; flash over Garage roof and trade Whitebox/Highway."
        },
        mystic: {
          spot: "Mid Garage AWP",
          role: "AWPer",
          job: "Punish CT Whitebox/Z peeks early, then lock A Main or Mid flank."
        },
        dl337: {
          spot: "Mid Garage (1st-in)",
          role: "Entry",
          job: "First out Garage after Z smoke blooms; clear Sandbags/Whitebox and break Vent."
        },
        slyme: {
          spot: "B Main / Checkers",
          role: "Extremity Lurk / Util",
          job: "Hold B Main/Checkers control, deny CT push, activate on Mid/A contact."
        }
      },
      ctPins: [
        { player: "plactus", x: 28, y: 24, label: "A Quad / Truck (IGL)" },
        { player: "tmike", x: 40, y: 33, label: "A Forklift / Hwy Flex" },
        { player: "mystic", x: 39, y: 55, label: "Mid Z / Hwy AWP" },
        { player: "dl337", x: 47, y: 73, label: "B Checkers / Heaven" },
        { player: "slyme", x: 33, y: 82, label: "B Anchor (Headshot)" }
      ],
      tPins: [
        { player: "mystic", x: 34, y: 48, label: "Garage AWP" },
        { player: "plactus", x: 38, y: 52, label: "Garage Util" },
        { player: "dl337", x: 44, y: 48, label: "Mid 1st" },
        { player: "tmike", x: 40, y: 44, label: "Mid 2nd" },
        { player: "slyme", x: 42, y: 74, label: "B Lurk" }
      ],
      zones: [
        { label: "A SITE", x: 68, y: 22 },
        { label: "MID / GARAGE", x: 48, y: 48 },
        { label: "Z / CONNECTOR", x: 68, y: 48 },
        { label: "B SITE", x: 74, y: 74 },
        { label: "T SPAWN", x: 16, y: 50 }
      ]
    },
    tStrats: [
      {
        id: "cache-t-pistol",
        name: "Fast B Main + Checkers Crunch",
        category: "Pistol",
        buy: "Pistol (Armor + 1 Smoke / 2 Flashes)",
        triggerWord: "B-CRUNCH",
        callShorthand: "Heaven smoke -> 2 Checkers + 2 B Main burst | slyme lurks Mid",
        goal: "Overwhelm solo B anchor from two angles before CT Mid rotators can drop Heaven or Tree.",
        timeline: [
          { time: "1:50", action: "Pack sprints B Halls; plactus smokes Heaven from B Main." },
          { time: "1:40", action: "tmike flashes Checkers; dl337 + tmike burst Checkers, plactus + mystic swing B Main." },
          { time: "1:30", action: "Plant safe for B Main; slyme cuts Z/Tree rotation from Mid." }
        ],
        ifThen: [
          "IF B Main is mollied early -> all 4 crunch through Checkers on flash.",
          "IF 3+ CTs are on B -> slyme calls empty A, pack wraps through Mid/Vent."
        ],
        assignments: {
          plactus: { util: "Smoke (Heaven)", task: "Throw Heaven smoke, lead B Main swing with bomb, plant safe." },
          tmike: { util: "Flash", task: "Flash Checkers for dl337, swing 2nd to trade Site/Headshot." },
          mystic: { util: "Armor + Glock", task: "2nd out B Main behind plactus; hold Tree/Heaven post-plant." },
          dl337: { util: "Armor + Glock", task: "1st out Checkers; clear Close Left/Headshot and take Back Site." },
          slyme: { util: "Flash", task: "Lurk Mid/Garage, break Vent on contact, catch CT Z rotators." }
        }
      },
      {
        id: "cache-t-default",
        name: "NAVI / MOUZ Mid Take Default",
        category: "Default",
        buy: "Full Buy / Gun Round",
        triggerWord: "MID-COMBO",
        callShorthand: "Z smoke + Whitebox molly -> Hwy smoke + Sandbags molly + Garage flash",
        goal: "Run the 2026 NAVI/MOUZ Mid Take Combo to clear Whitebox and Sandbags cleanly, break Vent, and split A or B.",
        timeline: [
          { time: "1:48", action: "slyme throws Z smoke; plactus mollies Whitebox to push CT Mid off early." },
          { time: "1:38", action: "plactus smokes Highway; tmike mollies Sandbags + flashes over Garage roof." },
          { time: "1:34", action: "dl337 + tmike burst Mid to break Vent; mystic posts flashed AWP on Highway/Z gap." },
          { time: "0:52", action: "slyme pressures Checkers/B Main; plactus calls Highway A-split or Vent-B pivot." }
        ],
        ifThen: [
          "IF CTs fight Mid heavy (2+ Highway/Z) -> fast-drop Vent into B Split with slyme.",
          "IF Vent is uncontested and B rotates early -> push Highway into A Split."
        ],
        assignments: {
          plactus: { util: "Smoke (Hwy), Molly (Whitebox), Flash", task: "Molly Whitebox, smoke Highway, control Mid pack, call 0:52 split." },
          tmike: { util: "Molly (Sandbags), 2x Flash", task: "Molly Sandbags, flash over Garage roof, trade dl337 into Mid/Vent." },
          mystic: { util: "AWP, Smoke", task: "Take first flashed AWP pick on Z/Highway gap, then lock Mid flank." },
          dl337: { util: "HE, Flash", task: "Gun-first out Garage on flash; clear Mid/Close and break Vent." },
          slyme: { util: "Smoke (Z), Molly", task: "Throw deep Z smoke, hold B Main/Checkers, lurk on Mid contact." }
        }
      },
      {
        id: "cache-t-a-exec",
        name: "A-Site Squeaky + Main Execute",
        category: "Execute",
        buy: "Full Buy",
        triggerWord: "A-EXEC",
        callShorthand: "Cross smoke + Quad/Forklift molly -> Squeaky + Main burst",
        goal: "Cut off Truck/Highway crossfire and flood A Site from both Squeaky and A Main simultaneously.",
        timeline: [
          { time: "1:20", action: "Pack sets A Main/Squeaky; slyme holds Mid/Highway lurk." },
          { time: "1:10", action: "slyme smokes Cross (Truck) from A Main/Mid; plactus mollies Quad/Forklift." },
          { time: "1:04", action: "tmike flashes A Main roof; dl337 bursts Squeaky while tmike + plactus swing A Main." },
          { time: "0:52", action: "Plant safe for A Main; mystic holds Highway/Truck cross." }
        ],
        ifThen: [
          "IF CTs molly Squeaky door -> dl337 pivots to 1st out A Main on 2nd flash.",
          "IF Forklift CT survives molly -> tmike + plactus double-swing Forklift immediately."
        ],
        assignments: {
          plactus: { util: "Molly (Quad/Fork), Smoke", task: "Molly Quad/Forklift, 3rd out A Main with bomb, plant safe." },
          tmike: { util: "2x Flash", task: "Throw A Main roof flash, swing A Main 1st/2nd to trade dl337." },
          mystic: { util: "AWP, Flash", task: "Hold A Main flank then post A Main watching Truck and Highway." },
          dl337: { util: "HE", task: "Open Squeaky on flash, clear NBK/Quad and pull crosshairs off Main." },
          slyme: { util: "Smoke (Cross), Molly", task: "Throw Cross smoke, then lurk Mid/Highway to kill rotators." }
        }
      },
      {
        id: "cache-t-b-split",
        name: "MOUZ A-Fake -> Mid/Vent B-Split",
        category: "Split",
        buy: "Full Buy",
        triggerWord: "FAKE-A-VENT",
        callShorthand: "A-Main/Squeaky Boost+Quad fake -> fast Mid-Vent + B-Main pinch",
        goal: "Sell heavy A-Main/Squeaky Boost+Quad fake to pull B-Heaven/Mid rotates, then pinch B via Vent and B-Main before A-Heaven arrives.",
        timeline: [
          { time: "1:42", action: "slyme + mystic throw A-Main/Squeaky Boost+Quad fake util to draw CT rotates." },
          { time: "1:26", action: "plactus smokes Z; dl337 + tmike + plactus sprint Mid -> Vent -> Checkers." },
          { time: "1:14", action: "slyme smokes Heaven from B Main; tmike flashes Checkers as mystic arrives B Main." },
          { time: "1:06", action: "3 Checkers + 2 B Main crunch B Site before A-Heaven arrives; plant for B Main." }
        ],
        ifThen: [
          "IF CT anchors stay B and camp Vent -> plactus calls instant Highway pivot to empty A.",
          "IF Heaven CT drops through smoke early -> mystic holds Heaven cross from B Main with AWP."
        ],
        assignments: {
          plactus: { util: "Smoke (Z), Molly (Headshot)", task: "Smoke Z after fake, lead Mid->Vent pack with bomb, molly Headshot." },
          tmike: { util: "2x Flash", task: "2nd down Vent behind dl337; flash Checkers and trade Site/Tree." },
          mystic: { util: "AWP, Flash", task: "Sell Squeaky/A-Main fake noise, sprint B Main, lock Heaven/Tree post-plant." },
          dl337: { util: "HE, Flash", task: "Gun-first down Vent and out Checkers; clear Close and Back-site." },
          slyme: { util: "Smoke (Heaven), Molly (Quad)", task: "Throw Quad fake molly, pivot B Main, smoke Heaven on Vent contact." }
        }
      }
    ],
    ctSetups: [
      {
        id: "cache-ct-default",
        name: "2 A / 1 Mid / 2 B Standard",
        category: "Default",
        triggerWord: "DEFAULT",
        callShorthand: "plactus + tmike A (Hwy flex) | mystic Mid/Z AWP | dl337 + slyme B",
        goal: "Lock A with Quad + Forklift crossfire, contest Mid with Z/Highway AWP + tmike flex, and hold B Checkers/Headshot.",
        timeline: [
          { time: "1:50", action: "mystic posts Mid Z/Highway AWP; tmike smokes Garage or holds Forklift/NBK." },
          { time: "1:35", action: "plactus holds Quad/Truck; dl337 contests Checkers/Vent while slyme anchors Headshot." },
          { time: "1:10", action: "If Mid Z is smoked, tmike flexes Highway/Whitebox while dl337 watches Vent/Heaven." }
        ],
        ifThen: [
          "IF Ts smoke Z early -> mystic backs up to Highway/Tree and tmike flexes Highway to punish Mid push.",
          "IF A Main gets heavy util -> dl337 fast-rotates Heaven -> Z/Highway while slyme stalls B solo."
        ],
        assignments: {
          plactus: { util: "Smoke, Flash", task: "Anchor A Quad/Truck, throw Mid support flash on mystic/tmike call." },
          tmike: { util: "Smoke (Garage), HE", task: "Hold Forklift/NBK; flex Highway immediately if Mid Z is smoked." },
          mystic: { util: "AWP, Flash", task: "Hold Mid Z/Highway AWP; flex to A Truck or B Heaven mid-round." },
          dl337: { util: "Molly, Flash", task: "Contest B Checkers/Vent early, play Heaven rotator on Mid/A calls." },
          slyme: { util: "Smoke, Molly", task: "Anchor B Headshot/Back-site; smoke/molly B Main to stall 12-15s." }
        }
      },
      {
        id: "cache-ct-aggro",
        name: "Mid Highway + Vent Pinch",
        category: "Aggression",
        triggerWord: "MID-FLASH",
        callShorthand: "plactus flashes Mid from Highway -> tmike + dl337 pinch Garage/Vent",
        goal: "Seize early Mid/Whitebox control and punish T defaults setting up Z smokes.",
        timeline: [
          { time: "1:50", action: "tmike stages Highway/Whitebox; dl337 creeps Checkers -> Vent; mystic holds Z." },
          { time: "1:44", action: "plactus throws Highway pop-flash; tmike swings Mid while dl337 breaks/checks Vent." },
          { time: "1:36", action: "Take 1 pick or confirm empty Garage; tmike resets A Forklift and dl337 resets Checkers." }
        ],
        ifThen: [
          "IF Ts counter-flash Garage -> tmike tucks Whitebox/Highway and resets to 2 A / 1 Mid / 2 B.",
          "IF Garage is empty -> dl337 clears B Main info while tmike stacks A with plactus."
        ],
        assignments: {
          plactus: { util: "2x Flash", task: "Throw Highway-to-Mid pop-flash at 1:44, then anchor A Quad/Truck solo." },
          tmike: { util: "HE, Smoke", task: "1st swing Highway/Mid on flash; clear Whitebox and reset Forklift." },
          mystic: { util: "AWP", task: "Post Z holding Garage cross to trade any T counter-peek." },
          dl337: { util: "Flash", task: "Pinch Vent/Checkers synced with tmike; reset to B Heaven/Checkers." },
          slyme: { util: "Smoke, Molly", task: "Hold B Headshot passively solo; call any B Main rush fast." }
        }
      },
      {
        id: "cache-ct-a-retake",
        name: "A-Site Pro Sync Retake (A-Main Smoke + Hwy/Truck Pinch)",
        category: "Retake",
        triggerWord: "RETAKE-A",
        callShorthand: "Smoke A-Main/Squeaky -> molly Forklift & Quad/NBK -> upper wall flash -> Hwy + CT/Truck pinch",
        goal: "Smoke A-Main/Squeaky, flush Forklift and Quad/NBK, bounce upper site wall pop-flash, and pinch Highway + CT/Truck together.",
        timeline: [
          { time: "0:34", action: "plactus/tmike stay alive deep Truck/Highway, call Kit + Bomb spot; wait 4-5s for 3-man sync." },
          { time: "0:28", action: "slyme smokes A-Main/Squeaky; plactus mollies Quad/NBK, tmike mollies Forklift; dl337 HEs Cross smoke." },
          { time: "0:23", action: "plactus bounces pop-flash off upper A site wall right as Forklift/Quad Ts run from fire." },
          { time: "0:19", action: "mystic + tmike pinch Highway synced with plactus + dl337 CT/Truck; slyme smokes bomb and sticks defuse." }
        ],
        ifThen: [
          "IF 2v4 with zero util or <12s with no kit -> SAVE rifles immediately on plactus call.",
          "IF Cross smoke is fresh -> dl337 HEs Cross smoke for mystic Highway AWP (or pause 4-5s for smoke fade)."
        ],
        assignments: {
          plactus: { util: "Molly (Quad/NBK), Flash", task: "Alive A Truck anchor; molly Quad/NBK, bounce upper wall flash, pinch CT/Truck." },
          tmike: { util: "Molly (Forklift), Rifle", task: "Fall Forklift to Highway; molly Forklift, swing Highway synced with CT/Truck." },
          mystic: { util: "AWP", task: "Hold Highway/Mid line off dl337 HE smoke-break; punish A-Main and Squeaky peeks." },
          dl337: { util: "HE, Rifle", task: "Rotate from B Heaven to CT/Truck; HE Cross smoke, swing Truck 1st on wall flash." },
          slyme: { util: "Smoke (A-Main), Kit", task: "Rotate from B, smoke A-Main/Squeaky (or bomb), stick defuse with kit." }
        }
      },
      {
        id: "cache-ct-b-retake",
        name: "B-Site Pro Sync Retake (B-Main Smoke + 3-Lane Pinch)",
        category: "Retake",
        triggerWord: "RETAKE-B",
        callShorthand: "Smoke B-Main from Mid/Tree -> molly Back Site/Default & Headshot -> high flash -> Heaven + Tree + Checkers",
        goal: "Smoke B-Main from Mid/Tree, molly Back Site/Default and Headshot, pop high site flash, and pinch Heaven + Tree + Checkers.",
        timeline: [
          { time: "0:34", action: "slyme/dl337 stay alive deep Tree/Heaven, call Kit + Bomb spot; wait 4-5s for full 3-lane sync." },
          { time: "0:28", action: "slyme smokes B-Main from Mid/Tree; tmike mollies Headshot, plactus mollies Back Site/Default." },
          { time: "0:23", action: "plactus throws high B site pop-flash; dl337 HEs Heaven/Tree smoke for mystic AWP (or pause 4s fade)." },
          { time: "0:19", action: "mystic + tmike pinch Heaven synced with plactus + slyme Tree and dl337 Checkers; slyme sticks defuse." }
        ],
        ifThen: [
          "IF 2v4 with zero util or <12s with no kit -> SAVE rifles immediately; never trickle through Tree smoke.",
          "IF Ts lock Checkers -> dl337 shifts Tree to double-swing with plactus while mystic holds Heaven railing AWP."
        ],
        assignments: {
          plactus: { util: "Molly (Back/Default), Flash", task: "Rotate Tree, molly Back Site/Default, throw high site flash, call 3-2-1 pinch." },
          tmike: { util: "Molly (Headshot), Rifle", task: "Rotate Heaven, molly Headshot, drop Heaven synced with Tree and Checkers." },
          mystic: { util: "AWP", task: "Post B Heaven railing off dl337 HE smoke-break; lock B-Main and Checkers cross." },
          dl337: { util: "HE, Rifle", task: "Alive B rotator; HE Heaven/Tree smoke, pinch Checkers/Tree synced with Heaven." },
          slyme: { util: "Smoke (B-Main), Kit", task: "Alive B anchor deep Tree; call Kit/Plant, smoke B-Main from Tree, stick defuse." }
        }
      }
    ],
    keyNades: [
      {
        name: "Mid Z (Connector) Smoke",
        side: "T",
        type: "Smoke",
        player: "plactus",
        throwType: "Jumpthrow",
        from: "T Garage Entrance",
        usedIn: "Default / Vent B Split",
        tip: "Blocks CT AWP in Z so dl337 and tmike can take Mid and Vent safely."
      },
      {
        name: "A Cross (Truck) Smoke",
        side: "T",
        type: "Smoke",
        player: "slyme",
        throwType: "Stand",
        from: "A Main Outside",
        usedIn: "A-Site Squeaky + Main Execute",
        tip: "Cuts off Truck/Car and Highway sightlines during A Site entry."
      },
      {
        name: "A Quad / Forklift Molly",
        side: "T",
        type: "Molly",
        player: "plactus",
        throwType: "Run",
        from: "A Main Entrance",
        usedIn: "A-Site Squeaky + Main Execute",
        tip: "Forces Forklift/Quad anchor to swing into A Main crosshairs."
      },
      {
        name: "B Heaven Smoke",
        side: "T",
        type: "Smoke",
        player: "slyme",
        throwType: "Stand",
        from: "B Halls / Sunroom",
        usedIn: "B-Site Vent + Main Split / Pistol",
        tip: "Blooms cleanly inside Heaven window so CT AWPer cannot post railing."
      },
      {
        name: "B Headshot Molly",
        side: "T",
        type: "Molly",
        player: "plactus",
        throwType: "Stand",
        from: "Checkers / B Main",
        usedIn: "B-Site Vent + Main Split",
        tip: "Clears the strongest B anchor angle behind Headshot box."
      },
      {
        name: "Mid Garage Deep Smoke",
        side: "CT",
        type: "Smoke",
        player: "tmike",
        throwType: "Run",
        from: "Mid Highway / Whitebox",
        usedIn: "CT Default",
        tip: "Denies early T AWP info from Garage and lets mystic post freely."
      },
      {
        name: "B Main Stop Molly",
        side: "CT",
        type: "Molly",
        player: "slyme",
        throwType: "Stand",
        from: "B Site Headshot",
        usedIn: "CT Default",
        tip: "Throw on first B Halls footsteps to stall rushes 6-7s before smoking."
      }
    ]
  },
  {
    id: "nuke",
    name: "Nuke",
    shortcut: "7",
    priority: "Permaban Candidate",
    metaNote2026: "Standard 2026 Tier 1 2 Outside / 2 A / 1 Ramp spacing: Outside duo (mystic + dl337) stops Secret crosses while tmike drops Vent fast to B and slyme stalls Ramp solo 12-15s.",
    csnadesUrl: "https://csnades.gg/nuke",
    cs2appUrl: "https://www.cs2.app/nade-directory?map=Nuke",
    instantGuideUrl: "https://csnades.gg/nuke?recommended=true",
    workshopPrefire: "setpos.gg Nuke / Yprac Nuke Prefire",
    positions: {
      ctDefaultName: "2 Outside / 2 A / 1 Ramp",
      ct: {
        mystic: {
          spot: "Outside / Garage AWP",
          role: "Yard / Secret AWPer",
          job: "Hold Yard/Red/Silo angles from Garage; stop Outside smoke-wall crosses into Secret.",
          fallback: "Secret or Hell"
        },
        dl337: {
          spot: "Outside / Secret Support (Fallback Mini)",
          role: "Yard Aggro & Main/Mini Fallback",
          job: "Contest Yard/Secret crossfire with mystic; fall back to Main/Mini if Outside wall lands.",
          fallback: "Main/Mini or A Site"
        },
        plactus: {
          spot: "A Heaven / Locker (IGL)",
          role: "A-Outside Support & Macro Caller",
          job: "Control A Upper and Heaven, throw Yard support flashes, call vertical rotations.",
          fallback: "Heaven or Hell"
        },
        tmike: {
          spot: "A Site / Hut (Vent Rotator)",
          role: "A Rifler & Fast Vent-to-B Rotator",
          job: "Hold Hut/Squeaky crossfire with plactus; fastest vertical Vent drop to B on Secret or Ramp calls.",
          fallback: "Vent or B Single"
        },
        slyme: {
          spot: "Ramp Solo Anchor",
          role: "Ramp Delay Anchor (stalls 12-15s)",
          job: "Solo-anchor Ramp from Headshot/Big Box; stall 12-15s with smoke and molly.",
          fallback: "B Ramp or Hell"
        }
      },
      tDefaultName: "Outside Smoke-Wall Default",
      t: {
        plactus: {
          spot: "Lobby / T-Roof",
          role: "IGL / Pack Controller",
          job: "Throw 2nd Outside smoke, control Lobby/Hut timing, call Secret-B or Upper A."
        },
        tmike: {
          spot: "Outside (2nd-in)",
          role: "Trade Rifler",
          job: "Attached to dl337; flash Garage/Heaven and trade Secret cross."
        },
        mystic: {
          spot: "T-Red / Silo AWP",
          role: "AWPer",
          job: "Hold Yard/Main/Heaven picks from Silo or T-Red; lock CT rotations."
        },
        dl337: {
          spot: "Outside (1st-in)",
          role: "Entry",
          job: "First across Outside smoke wall into Secret or Garage."
        },
        slyme: {
          spot: "T-Roof -> Ramp Lurk",
          role: "Main Util / Lurk",
          job: "Throw 1st Outside smoke from T-Roof, then lurk Lobby/Ramp on pack contact."
        }
      },
      ctPins: [
        { player: "slyme", x: 57, y: 35, label: "Ramp Solo Anchor" },
        { player: "plactus", x: 65, y: 47, label: "A Heaven / Locker (IGL)" },
        { player: "tmike", x: 56, y: 50, label: "A Site / Hut (Vent)" },
        { player: "dl337", x: 63, y: 66, label: "Outside / Secret (Mini)" },
        { player: "mystic", x: 72, y: 68, label: "Outside / Garage AWP" }
      ],
      tPins: [
        { player: "slyme", x: 34, y: 38, label: "Lobby Lurk" },
        { player: "plactus", x: 38, y: 52, label: "Roof Util" },
        { player: "mystic", x: 42, y: 68, label: "T-Red AWP" },
        { player: "dl337", x: 50, y: 74, label: "Yard 1st" },
        { player: "tmike", x: 46, y: 76, label: "Yard 2nd" }
      ],
      zones: [
        { label: "RAMP", x: 56, y: 20 },
        { label: "A SITE / UPPER", x: 52, y: 44 },
        { label: "LOBBY", x: 32, y: 44 },
        { label: "OUTSIDE / YARD", x: 58, y: 76 },
        { label: "GARAGE / SECRET", x: 74, y: 64 }
      ]
    },
    tStrats: [
      {
        id: "nuke-t-pistol",
        name: "Fast Ramp to B Rush",
        category: "Pistol",
        buy: "Pistol (Armor + 2 Flashes + 1 Smoke)",
        triggerWord: "RAMP-RUSH",
        callShorthand: "Trophy flash -> 5-man sprint Ramp -> drop B and plant Silo",
        goal: "Overrun the solo Ramp anchor before CT A/Outside players can drop Vent or Secret.",
        timeline: [
          { time: "1:50", action: "All 5 sprint Lobby to Radio; tmike primes Trophy pop-flash." },
          { time: "1:42", action: "dl337 + tmike burst Ramp on flash; plactus + mystic + slyme follow tight." },
          { time: "1:32", action: "Drop B Ramp; slyme smokes Double Doors, plactus plants behind Silo." }
        ],
        ifThen: [
          "IF Ramp is mollied early -> hold 4s in Radio, re-flash and push together.",
          "IF CTs stack 3 Ramp -> cut back Lobby and burst Squeaky/Hut to A."
        ],
        assignments: {
          plactus: { util: "Flash", task: "3rd into Ramp with bomb, drop B, plant safe behind Silo." },
          tmike: { util: "Flash", task: "Throw Trophy flash for dl337, swing 2nd to trade Headshot." },
          mystic: { util: "Armor + Glock", task: "4th into Ramp; hold B Ramp/Control Room post-plant." },
          dl337: { util: "Armor + Glock", task: "1st into Ramp; clear Headshot/Big Box and sprint down to B." },
          slyme: { util: "Smoke (Double)", task: "5th into Ramp watching flank; smoke Double Doors on B." }
        }
      },
      {
        id: "nuke-t-default",
        name: "Outside Smoke-Wall Default",
        category: "Default",
        buy: "Full Buy / Gun Round",
        triggerWord: "YARD-WALL",
        callShorthand: "2 Outside smokes -> dl337 + tmike cross Secret -> branch B or Vent-A",
        goal: "Force CT Outside AWP off Yard, gain Secret control, and threaten both B and Vent-to-A.",
        timeline: [
          { time: "1:46", action: "slyme + plactus throw Outside Cross Smoke 1 and 2 from T-Spawn/Roof." },
          { time: "1:36", action: "dl337 + tmike cross smoke wall into Secret; mystic holds Silo/T-Red." },
          { time: "1:10", action: "slyme lurks Lobby/Ramp; plactus reads CT rotation." },
          { time: "0:48", action: "Branch: call B Split (Secret + Ramp) or Vent pop up to A." }
        ],
        ifThen: [
          "IF CTs spam smokes and push Garage -> mystic punishes from T-Red/Silo.",
          "IF B is anchored heavy -> dl337 + tmike climb Vent to pinch A Upper."
        ],
        assignments: {
          plactus: { util: "Smoke (Cross 2), Flash", task: "Throw Outside Smoke 2, control Lobby/Hut, call 0:48 branch." },
          tmike: { util: "2x Flash", task: "Flash Garage/Heaven, cross 2nd behind dl337 into Secret." },
          mystic: { util: "AWP, Smoke", task: "Hold Silo/T-Red vs Garage/Main push; lock Outside flank." },
          dl337: { util: "HE", task: "1st across smoke wall into Secret; clear Back-Secret/Vents." },
          slyme: { util: "Smoke (Cross 1), Molly", task: "Throw Outside Smoke 1, then lurk Lobby/Ramp on contact." }
        }
      },
      {
        id: "nuke-t-a-exec",
        name: "NAVI Secret + Hut Crunch",
        category: "Execute",
        buy: "Full Buy",
        triggerWord: "NAVI-A-CRUNCH",
        callShorthand: "Outside wall -> Secret/Vent pop + Hut + Outside simultaneous pinch on A",
        goal: "Apply simultaneous Hut, Vent, and Outside pressure so CT Heaven cannot isolate 1v1s.",
        timeline: [
          { time: "1:44", action: "slyme + plactus throw Outside smoke wall; mystic pressures Yard/Main from T-Red." },
          { time: "1:26", action: "dl337 + tmike cross Secret -> Vent; plactus stages Lobby/Hut with bomb." },
          { time: "1:12", action: "slyme smokes A Main/Heaven line; plactus flashes Skylight on 'NAVI-A-CRUNCH'." },
          { time: "1:06", action: "dl337 + tmike pop Vent, plactus bursts Hut, mystic pinches Outside/Main; plant A." }
        ],
        ifThen: [
          "IF CT stacks 3 A Upper -> dl337 + tmike drop straight to B via Vent while plactus rotates Ramp.",
          "IF Heaven CT stays posted -> mystic locks Heaven/Main cross from Outside while pack clears Site."
        ],
        assignments: {
          plactus: { util: "Smoke (Wall 2), 2x Flash", task: "Throw Outside Wall 2, flash Skylight, burst Hut with bomb on Vent pop." },
          tmike: { util: "HE, Flash", task: "2nd across Secret and up Vent behind dl337; trade Mustang/Heaven." },
          mystic: { util: "AWP, Flash", task: "Pressure Yard/Main from T-Red, punish Heaven/Main rotators post-plant." },
          dl337: { util: "Flash", task: "Gun-first across Secret and up Vent; break A crosshairs synced with Hut." },
          slyme: { util: "Smoke (Wall 1), Molly", task: "Throw Outside Wall 1, smoke/molly Main or lurk Lobby/Ramp on A contact." }
        }
      },
      {
        id: "nuke-t-b-split",
        name: "Vitality Outside Red-Wall Fake -> Ramp/Lower Crunch",
        category: "Split",
        buy: "Full Buy",
        triggerWord: "RED-FAKE-RAMP",
        callShorthand: "Outside Diagonal/Red smoke wall fake -> walk Ramp -> Lower B crunch",
        goal: "Throw Outside Diagonal/Red smoke wall to pull Heaven/Vent rotators toward Secret, then walk Ramp to Lower B cleanly.",
        timeline: [
          { time: "1:45", action: "slyme + plactus throw Outside Diagonal/Red smoke wall; mystic fires Yard/Red spam." },
          { time: "1:32", action: "CT Heaven/Vent rotators shift Secret/Lower; 4-man walks silently Lobby -> Radio -> Ramp." },
          { time: "1:16", action: "plactus flashes Trophy/Ramp; dl337 + tmike clear solo Ramp anchor cleanly." },
          { time: "1:04", action: "Pack walks Ramp -> Lower B; mystic lurks Outside/Secret flank, plant Silo." }
        ],
        ifThen: [
          "IF Ramp anchor mollies early -> hold 5s in Radio silently, re-flash Ramp, and crunch Lower.",
          "IF CTs ignore Red-Wall fake and stack Ramp -> mystic calls empty Yard/Secret for A-Main wrap."
        ],
        assignments: {
          plactus: { util: "Smoke (Red Wall 2), 2x Flash", task: "Throw Red-Wall Smoke 2, flash Trophy/Ramp, carry bomb to Lower B." },
          tmike: { util: "Molly (Dark), Flash", task: "2nd into Ramp behind dl337; trade Headshot and molly Dark on B." },
          mystic: { util: "AWP, Flash", task: "Sell Yard/Red spam to pull rotators, then hold Secret/Outside flank." },
          dl337: { util: "HE, Flash", task: "Gun-first into Ramp and down Lower B; clear Headshot and Window." },
          slyme: { util: "Smoke (Red Wall 1), Molly", task: "Throw Red-Wall Smoke 1, follow Ramp pack, smoke Double Doors on B." }
        }
      }
    ],
    ctSetups: [
      {
        id: "nuke-ct-default",
        name: "2 Outside / 2 A / 1 Ramp Standard",
        category: "Default",
        triggerWord: "DEFAULT",
        callShorthand: "mystic + dl337 Outside/Secret | tmike A/Vent | plactus Heaven | slyme Ramp",
        goal: "Stop Secret crosses with Outside duo, keep instant Vent drop to B, and stall Ramp solo 12-15s.",
        timeline: [
          { time: "1:50", action: "mystic posts Garage AWP; dl337 plays Outside/Secret support (fallback Main/Mini)." },
          { time: "1:38", action: "slyme mollies Ramp early; tmike plays A Site/Hut (Vent), plactus holds Heaven/Locker." },
          { time: "1:10", action: "If Outside wall lands, mystic drops Secret, dl337 falls Mini/Main, tmike preps Vent drop." }
        ],
        ifThen: [
          "IF Ts throw Outside smoke wall -> mystic drops Secret early, dl337 falls back Main/Mini to reinforce A.",
          "IF Squeaky breaks -> tmike mollies Hut/Squeaky while plactus flashes from Heaven."
        ],
        assignments: {
          mystic: { util: "AWP, Smoke", task: "Hold Garage/Yard; drop Secret immediately if wall smokes land." },
          dl337: { util: "Smoke, Flash", task: "Play Outside/Secret support with mystic; fall back Main/Mini if Yard is smoked." },
          plactus: { util: "2x Flash, Smoke", task: "Anchor A Heaven/Locker, throw Yard support flash, call vertical rotates." },
          tmike: { util: "Molly (Hut), HE", task: "Hold A Site/Hut; drop Vent fast to B on Secret or Ramp calls." },
          slyme: { util: "Molly (Ramp), Smoke", task: "Solo Ramp anchor; molly/smoke Ramp to stall 12-15s." }
        }
      },
      {
        id: "nuke-ct-aggro",
        name: "Outside Yard + Red Box Crunch",
        category: "Aggression",
        triggerWord: "YARD-POP",
        callShorthand: "plactus flashes Yard from Heaven -> dl337 + mystic clear Red/Outside",
        goal: "Punish slow T Outside smoke-wall setups by flashing Yard and taking early Red Box/Silo control.",
        timeline: [
          { time: "1:50", action: "dl337 creeps Outside/Secret edge; mystic posts Garage AWP; plactus sets Heaven." },
          { time: "1:44", action: "plactus throws Heaven Yard flash; dl337 swings Red Box while mystic holds Silo/T-Red." },
          { time: "1:36", action: "Take 1 pick or confirm Yard empty, then dl337 falls back Main/Mini." }
        ],
        ifThen: [
          "IF Ts counter-flash Outside -> dl337 tucks Mini/Main and resets to 2 Outside / 2 A / 1 Ramp.",
          "IF Yard is empty -> call fast A/Ramp stack immediately."
        ],
        assignments: {
          mystic: { util: "AWP", task: "Hold Garage/Silo angle to trade dl337 and punish T-Red peeks." },
          dl337: { util: "HE, Flash", task: "Swing Outside/Red Box on plactus flash; grab info and fall back Mini." },
          plactus: { util: "2x Flash", task: "Throw Heaven Yard support flash at 1:44, then anchor Upper with tmike." },
          tmike: { util: "Molly, Smoke", task: "Hold A Site/Hut solo passively during Yard pop; ready for Vent drop." },
          slyme: { util: "Smoke, Molly", task: "Hold Ramp passively; call if Ts run Radio early." }
        }
      },
      {
        id: "nuke-ct-a-retake",
        name: "A-Site Pro Sync Retake (Hut Smoke + Heaven/Main Drop)",
        category: "Retake",
        triggerWord: "RETAKE-A",
        callShorthand: "Smoke Hut doors -> molly Squeaky & Default/Red -> skybox flash -> drop Heaven + Main",
        goal: "Smoke Hut doors, molly Squeaky and Default/Red Box, throw skybox roof flash, and drop Heaven + swing Main together.",
        timeline: [
          { time: "0:34", action: "plactus stays alive deep Heaven/Locker, calls Kit + Bomb spot; wait 4-5s for Main + Heaven sync." },
          { time: "0:28", action: "slyme smokes Hut doors; tmike mollies Squeaky, plactus mollies Default/Red Box; dl337 HEs Main smoke." },
          { time: "0:23", action: "plactus throws skybox roof flash as Squeaky/Default Ts run from fire (or micro-pause 4s for Main smoke fade)." },
          { time: "0:19", action: "plactus drops Heaven synced with dl337 + mystic Main and tmike Hell/Locker; slyme sticks defuse." }
        ],
        ifThen: [
          "IF 2v4 with zero util or <12s with no kit -> SAVE rifles immediately on plactus call.",
          "IF Ts hold Heaven -> dl337 + plactus clear Heaven via Locker 2-man before dropping onto Site."
        ],
        assignments: {
          plactus: { util: "Molly (Default/Red), Flash", task: "Alive Heaven anchor; call Kit/Plant, molly Default/Red, skybox flash, drop Heaven synced." },
          tmike: { util: "Molly (Squeaky), Rifle", task: "Molly Squeaky, pinch Hell/Heaven or Main 2nd to trade dl337." },
          mystic: { util: "AWP", task: "Swing Main/Mini off dl337 HE smoke-break; lock Hut door and Squeaky post-plant." },
          dl337: { util: "HE, Rifle", task: "Outside fallback Main/Mini; HE Main smoke for mystic, swing Main 1st on skybox flash." },
          slyme: { util: "Smoke (Hut), Kit", task: "Rotate Ramp to Hell/Main, smoke Hut doors (or bomb), stick defuse with kit." }
        }
      },
      {
        id: "nuke-ct-b-retake",
        name: "B-Site Pro Sync Retake (Ramp Flash + Vent Drop)",
        category: "Retake",
        triggerWord: "RETAKE-B",
        callShorthand: "Molly Dark/Tuns & Default -> seal Ramp/Single -> Ramp flashes for Vent drop sync",
        goal: "Hardest CS2 retake: strict save if down 2+; otherwise molly Dark/Tunnels and Default, seal Ramp/Single, and sync Ramp flash with Vent drop.",
        timeline: [
          { time: "0:35", action: "slyme stays alive deep Ramp/Hell, calls Kit + Bomb spot; instant SAVE call if down 2+ bodies." },
          { time: "0:29", action: "plactus seals Ramp/Single Door smoke; tmike mollies Dark/Tunnels, dl337 mollies Default + HEs Double smoke." },
          { time: "0:24", action: "slyme throws Ramp pop-flash timed specifically for tmike Vent drop (zero solo trickling)." },
          { time: "0:20", action: "tmike drops Vent synced with slyme + dl337 Ramp/Single and mystic Secret/Double; plactus sticks defuse." }
        ],
        ifThen: [
          "IF down 2+ players (2v4/3v5) or <12s with no kit -> STRICT SAVE immediately (hardest retake in CS2).",
          "IF Vent is broken and hard-watched -> tmike joins Ramp/Control Room 4-man push off double flash instead."
        ],
        assignments: {
          plactus: { util: "Smoke (Ramp/Single), Kit", task: "Call immediate Save if down 2+; else seal Ramp/Single smoke and stick defuse." },
          tmike: { util: "Molly (Dark/Tuns), Rifle", task: "Fast Vent rotator; molly Dark/Tunnels, drop Vent strictly on slyme Ramp flash." },
          mystic: { util: "AWP", task: "Hold Secret/Double Doors cross off dl337 HE smoke-break; punish Decon peeks." },
          dl337: { util: "Molly (Default), HE", task: "Molly Default, HE Double/Single smoke for mystic, swing Ramp/Single 1st." },
          slyme: { util: "2x Flash, Rifle", task: "Alive Ramp anchor; call Kit/Plant, throw Ramp flash for tmike Vent drop, swing synced." }
        }
      }
    ],
    keyNades: [
      {
        name: "Outside Cross Smoke 1 (Front Red)",
        side: "T",
        type: "Smoke",
        player: "slyme",
        throwType: "Jumpthrow",
        from: "T Spawn Truck",
        usedIn: "Default / B Split",
        tip: "Pair with plactus Smoke 2 to form a gapless Outside wall into Secret."
      },
      {
        name: "Outside Cross Smoke 2 (Garage Side)",
        side: "T",
        type: "Smoke",
        player: "plactus",
        throwType: "Jumpthrow",
        from: "T Spawn / Roof Edge",
        usedIn: "Default / B Split",
        tip: "Lands deeper toward Secret to block Garage AWP sightlines completely."
      },
      {
        name: "A Main Smoke from Roof",
        side: "T",
        type: "Smoke",
        player: "slyme",
        throwType: "Stand",
        from: "T Roof Skylight",
        usedIn: "A-Site Squeaky + Hut Crunch",
        tip: "Drops straight in front of Mini/Main so Outside CTs cannot help A."
      },
      {
        name: "Squeaky Door Break HE",
        side: "T",
        type: "HE",
        player: "tmike",
        throwType: "Stand",
        from: "Lobby Squeaky",
        usedIn: "A-Site Squeaky + Hut Crunch",
        tip: "Blows door cleanly while damaging any CT holding close Squeaky."
      },
      {
        name: "Ramp Early Stop Molly",
        side: "CT",
        type: "Molly",
        player: "slyme",
        throwType: "Run",
        from: "Ramp Entrance",
        usedIn: "CT Default",
        tip: "Stalls fast T Radio/Ramp rushes 6-7s so Vent rotator can react."
      },
      {
        name: "Hut / Squeaky Delay Molly",
        side: "CT",
        type: "Molly",
        player: "tmike",
        throwType: "Stand",
        from: "A Site / Vent",
        usedIn: "CT Default",
        tip: "Throw on first Lobby glass break or Squeaky sound to split the T hit."
      },
      {
        name: "Outside Heaven Support Flash",
        side: "CT",
        type: "Flash",
        player: "plactus",
        throwType: "Stand",
        from: "Heaven Catwalk",
        usedIn: "CT Default / Aggro",
        tip: "Pops high over Silo/Yard to blind Ts crossing Red for mystic."
      }
    ]
  }
];
