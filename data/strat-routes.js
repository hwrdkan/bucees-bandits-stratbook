window.STRATBOOK_DATA = window.STRATBOOK_DATA || {};
window.STRATBOOK_DATA.stratRoutes = {
  // =========================================================================
  // MIRAGE (8 Strats: 4 T + 4 CT)
  // =========================================================================
  "mirage-t-pistol": {
    phases: [
      {
        label: "1. Start",
        note: "All 5 sprint TV into B Apts with zero hesitation; plactus preps Market smoke.",
        pins: {
          dl337:   { x: 54, y: 18, tag: "Apts 1st" },
          tmike:   { x: 60, y: 18, tag: "Apts 2nd" },
          mystic:  { x: 66, y: 19, tag: "Apts 3rd" },
          slyme:   { x: 71, y: 20, tag: "Bomb Carrier" },
          plactus: { x: 62, y: 24, tag: "Market Smoke" }
        }
      },
      {
        label: "2. Execute",
        note: "plactus smokes Market Window + double pop-flashes; dl337 and tmike flood Van/Bench.",
        pins: {
          dl337:   { x: 18, y: 20, tag: "Sprint Bench" },
          tmike:   { x: 24, y: 24, tag: "Trade Van" },
          mystic:  { x: 34, y: 28, tag: "Clear Cat" },
          slyme:   { x: 28, y: 22, tag: "Jump Site" },
          plactus: { x: 38, y: 18, tag: "Apts Flashes" }
        }
      },
      {
        label: "3. Post-Plant",
        note: "slyme plants default for Apts; mystic holds Catwalk while dl337/tmike anchor Site.",
        pins: {
          dl337:   { x: 16, y: 22, tag: "Hold Bench" },
          tmike:   { x: 22, y: 18, tag: "Back Site" },
          mystic:  { x: 36, y: 29, tag: "Hold Short" },
          slyme:   { x: 34, y: 18, tag: "Apts Clutch" },
          plactus: { x: 26, y: 31, tag: "Watch Market" }
        }
      }
    ]
  },
  "mirage-t-default": {
    phases: [
      {
        label: "1. Start",
        note: "slyme throws Insta-Window smoke from spawn; Mid pack stages Top Mid behind boxes.",
        pins: {
          dl337:   { x: 74, y: 46, tag: "Top Mid 1st" },
          tmike:   { x: 78, y: 50, tag: "Top Mid 2nd" },
          plactus: { x: 72, y: 55, tag: "Mid Util" },
          mystic:  { x: 84, y: 48, tag: "Top Mid AWP" },
          slyme:   { x: 86, y: 42, tag: "Window Smoke" }
        }
      },
      {
        label: "2. Mid-Round",
        note: "dl337 + tmike take Mid Boxes off plactus flash; slyme holds B Apts push.",
        pins: {
          dl337:   { x: 58, y: 46, tag: "Mid Boxes" },
          tmike:   { x: 61, y: 50, tag: "HE Con" },
          plactus: { x: 66, y: 42, tag: "Flash Mid" },
          mystic:  { x: 76, y: 46, tag: "Hold Con/Win" },
          slyme:   { x: 56, y: 18, tag: "B Apts Hold" }
        }
      },
      {
        label: "3. Pivot / Split",
        note: "plactus calls A-Con or B-Short split off 4-Check; mystic locks Mid flank.",
        pins: {
          dl337:   { x: 50, y: 54, tag: "Crunch Con" },
          tmike:   { x: 46, y: 44, tag: "Trade Mid" },
          plactus: { x: 56, y: 36, tag: "Call Pivot" },
          mystic:  { x: 68, y: 46, tag: "Lock Flank" },
          slyme:   { x: 40, y: 18, tag: "Activate B" }
        }
      }
    ]
  },
  "mirage-t-a-exec": {
    phases: [
      {
        label: "1. Start",
        note: "Pack stages A Ramp silently; slyme creeps Palace and preps Jungle smoke.",
        pins: {
          dl337:   { x: 70, y: 76, tag: "Ramp 1st" },
          tmike:   { x: 73, y: 79, tag: "Ramp 2nd" },
          plactus: { x: 76, y: 75, tag: "Stairs Smoke" },
          mystic:  { x: 78, y: 79, tag: "CT Smoke" },
          slyme:   { x: 66, y: 86, tag: "Palace Stage" }
        }
      },
      {
        label: "2. Execute",
        note: "Triple smokes land (Jungle, Stairs, CT); dl337/tmike burst Tetris off lamp flash.",
        pins: {
          dl337:   { x: 56, y: 74, tag: "Firebox Entry" },
          tmike:   { x: 58, y: 79, tag: "Take Sandwich" },
          plactus: { x: 66, y: 76, tag: "Lamp Flash" },
          mystic:  { x: 68, y: 73, tag: "Post Stairs" },
          slyme:   { x: 57, y: 84, tag: "Swing Palace" }
        }
      },
      {
        label: "3. Post-Plant",
        note: "plactus plants Default/Triple; mystic holds Stairs/Jungle AWP while slyme pinches CT.",
        pins: {
          dl337:   { x: 54, y: 72, tag: "Hold Firebox" },
          tmike:   { x: 58, y: 77, tag: "Hold Sandwich" },
          plactus: { x: 52, y: 76, tag: "Plant Default" },
          mystic:  { x: 64, y: 75, tag: "AWP Stairs" },
          slyme:   { x: 48, y: 82, tag: "Pinch CT" }
        }
      }
    ]
  },
  "mirage-t-b-split": {
    phases: [
      {
        label: "1. Start",
        note: "4-man groups B Apts quietly; slyme walks Underpass toward Mid/Cat for lurk timing.",
        pins: {
          dl337:   { x: 48, y: 18, tag: "Apts 1st" },
          tmike:   { x: 54, y: 18, tag: "Bench Molly" },
          plactus: { x: 60, y: 18, tag: "Market Smoke" },
          mystic:  { x: 66, y: 20, tag: "Short Smoke" },
          slyme:   { x: 60, y: 36, tag: "Underpass" }
        }
      },
      {
        label: "2. Execute",
        note: "Market + Short smokes and Bench/Van mollies hit; slyme walks Cat Arches on contact.",
        pins: {
          dl337:   { x: 20, y: 20, tag: "Entry Bench" },
          tmike:   { x: 25, y: 23, tag: "Trade Site" },
          plactus: { x: 34, y: 19, tag: "Flash + Bomb" },
          mystic:  { x: 42, y: 20, tag: "Apts AWP" },
          slyme:   { x: 38, y: 31, tag: "Cat Arches" }
        }
      },
      {
        label: "3. Post-Plant",
        note: "plactus plants safe; mystic locks Market retake while slyme holds Short flank.",
        pins: {
          dl337:   { x: 16, y: 21, tag: "Hold Bench" },
          tmike:   { x: 22, y: 17, tag: "Back Site" },
          plactus: { x: 24, y: 25, tag: "Safe Plant" },
          mystic:  { x: 32, y: 22, tag: "AWP Market" },
          slyme:   { x: 36, y: 33, tag: "Hold Cat" }
        }
      }
    ]
  },
  "mirage-ct-default": {
    phases: [
      {
        label: "1. Start",
        note: "Standard 3 A-Con / 1 Mid-Cat / 1 B; slyme throws early Ramp util, mystic peeks Window.",
        pins: {
          dl337:   { x: 23, y: 22, tag: "B Van/Bench" },
          mystic:  { x: 40, y: 46, tag: "Window AWP" },
          tmike:   { x: 50, y: 54, tag: "Connector" },
          plactus: { x: 48, y: 63, tag: "Jungle/Stairs" },
          slyme:   { x: 52, y: 76, tag: "A Ticket" }
        }
      },
      {
        label: "2. Early Play",
        note: "dl337 layers Apps stall util; mystic spots Short/Underpass; tmike trades Mid/Con.",
        pins: {
          dl337:   { x: 26, y: 20, tag: "Stall Apps" },
          mystic:  { x: 42, y: 38, tag: "Spot Short" },
          tmike:   { x: 52, y: 52, tag: "Trade Con" },
          plactus: { x: 50, y: 64, tag: "Stairs Cross" },
          slyme:   { x: 44, y: 76, tag: "Hold Ramp" }
        }
      },
      {
        label: "3. Fallback / Rotate",
        note: "On execs, dl337 falls Market, mystic drops Jungle/Market, plactus/tmike anchor retake.",
        pins: {
          dl337:   { x: 24, y: 38, tag: "Market Fall" },
          mystic:  { x: 36, y: 56, tag: "Jungle Flex" },
          tmike:   { x: 46, y: 62, tag: "Jungle Cross" },
          plactus: { x: 40, y: 68, tag: "CT Rotate" },
          slyme:   { x: 38, y: 76, tag: "Ticket Live" }
        }
      }
    ]
  },
  "mirage-ct-aggro": {
    phases: [
      {
        label: "1. Start",
        note: "tmike stages top Connector, plactus lines up Stairs flash, mystic preps Window HE.",
        pins: {
          dl337:   { x: 22, y: 22, tag: "B Passive" },
          mystic:  { x: 40, y: 46, tag: "HE Window" },
          tmike:   { x: 50, y: 54, tag: "Stage Con" },
          plactus: { x: 50, y: 64, tag: "Stairs Flash" },
          slyme:   { x: 44, y: 76, tag: "Solo A Hold" }
        }
      },
      {
        label: "2. Early Play",
        note: "plactus flashes Top Mid; mystic HEs Window smoke while tmike swings Mid Boxes.",
        pins: {
          dl337:   { x: 20, y: 20, tag: "Bench Safe" },
          mystic:  { x: 42, y: 45, tag: "Pick Top Mid" },
          tmike:   { x: 56, y: 48, tag: "Swing Boxes" },
          plactus: { x: 50, y: 59, tag: "Support Con" },
          slyme:   { x: 42, y: 76, tag: "Stay Alive" }
        }
      },
      {
        label: "3. Fallback / Rotate",
        note: "Grab 1 pick and immediately reset to standard 3 A-Con / 1 Mid / 1 B.",
        pins: {
          dl337:   { x: 23, y: 22, tag: "B Anchor" },
          mystic:  { x: 40, y: 46, tag: "Reset Win" },
          tmike:   { x: 50, y: 55, tag: "Reset Con" },
          plactus: { x: 48, y: 64, tag: "Reset Stairs" },
          slyme:   { x: 46, y: 76, tag: "A Default" }
        }
      }
    ]
  },
  "mirage-ct-a-retake": {
    phases: [
      {
        label: "1. Hold / Sync",
        note: "slyme lives deep CT/Ticket and calls Kit/Plant; wait 4-5s for Jungle + CT sync.",
        pins: {
          slyme:   { x: 34, y: 74, tag: "CT Live/Kit" },
          dl337:   { x: 28, y: 68, tag: "Rotate CT" },
          mystic:  { x: 32, y: 71, tag: "CT AWP" },
          plactus: { x: 44, y: 62, tag: "Jungle Hold" },
          tmike:   { x: 48, y: 56, tag: "Con Sync" }
        }
      },
      {
        label: "2. Util & Pinch",
        note: "slyme smokes Palace, plactus mollies Default/Sandwich, dl337 HEs CT smoke; double flash.",
        pins: {
          slyme:   { x: 38, y: 76, tag: "Palace Smoke" },
          dl337:   { x: 42, y: 74, tag: "HE + Swing" },
          mystic:  { x: 36, y: 75, tag: "Lock Ramp" },
          plactus: { x: 49, y: 65, tag: "Molly/Flash" },
          tmike:   { x: 52, y: 62, tag: "Pinch Con" }
        }
      },
      {
        label: "3. Defuse & Trade",
        note: "tmike/plactus clear Sandwich/Tetris synced with dl337 CT; slyme sticks defuse.",
        pins: {
          slyme:   { x: 53, y: 76, tag: "Kit Defuse" },
          dl337:   { x: 56, y: 74, tag: "Clear Site" },
          mystic:  { x: 40, y: 76, tag: "Hold Palace" },
          plactus: { x: 52, y: 68, tag: "Trade Stairs" },
          tmike:   { x: 60, y: 76, tag: "Lock Ramp" }
        }
      }
    ]
  },
  "mirage-ct-b-retake": {
    phases: [
      {
        label: "1. Hold / Sync",
        note: "dl337 lives deep Market and calls Kit/Plant; wait 4-5s for Catwalk + Market sync.",
        pins: {
          dl337:   { x: 24, y: 42, tag: "Market Live" },
          slyme:   { x: 26, y: 48, tag: "Rotate Market" },
          plactus: { x: 42, y: 36, tag: "Rotate Cat" },
          tmike:   { x: 40, y: 33, tag: "Stage Cat" },
          mystic:  { x: 38, y: 36, tag: "Cat AWP" }
        }
      },
      {
        label: "2. Util & Pinch",
        note: "slyme smokes B-Apps, plactus mollies Bench + flashes Site; dl337 HEs Window smoke.",
        pins: {
          dl337:   { x: 22, y: 36, tag: "Swing Door" },
          slyme:   { x: 26, y: 39, tag: "Apps Smoke" },
          plactus: { x: 36, y: 30, tag: "Molly/Flash" },
          tmike:   { x: 33, y: 27, tag: "Pinch Arches" },
          mystic:  { x: 27, y: 37, tag: "Market Win" }
        }
      },
      {
        label: "3. Defuse & Trade",
        note: "tmike/mystic pinch Cat/Window with dl337 Door; slyme smokes bomb and sticks defuse.",
        pins: {
          dl337:   { x: 18, y: 22, tag: "Clear Bench" },
          slyme:   { x: 23, y: 24, tag: "Kit Defuse" },
          plactus: { x: 30, y: 24, tag: "Trade Site" },
          tmike:   { x: 28, y: 20, tag: "Hold Apps" },
          mystic:  { x: 26, y: 35, tag: "AWP Van" }
        }
      }
    ]
  },

  // =========================================================================
  // INFERNO (8 Strats: 4 T + 4 CT)
  // =========================================================================
  "inferno-t-pistol": {
    phases: [
      {
        label: "1. Start",
        note: "4-man sprints Mid to Brackets; slyme sprints 2nd Mid into Apts with bomb.",
        pins: {
          dl337:   { x: 58, y: 60, tag: "Mid 1st" },
          tmike:   { x: 54, y: 62, tag: "Mid 2nd" },
          plactus: { x: 50, y: 64, tag: "Arch Smoke" },
          mystic:  { x: 46, y: 66, tag: "Mid 3rd" },
          slyme:   { x: 64, y: 76, tag: "Fast Apts" }
        }
      },
      {
        label: "2. Execute",
        note: "plactus smokes Arch + pops Boiler flashes; dl337/tmike swarm Short as slyme swings Balcony.",
        pins: {
          dl337:   { x: 76, y: 60, tag: "Sprint Site" },
          tmike:   { x: 73, y: 62, tag: "Clear Pit" },
          plactus: { x: 66, y: 62, tag: "Boiler Flash" },
          mystic:  { x: 74, y: 52, tag: "Clear Moto" },
          slyme:   { x: 83, y: 70, tag: "Swing Balc" }
        }
      },
      {
        label: "3. Post-Plant",
        note: "slyme plants safe for Short/Pit; mystic holds Arch/Long flank.",
        pins: {
          dl337:   { x: 79, y: 64, tag: "Hold Site" },
          tmike:   { x: 86, y: 68, tag: "Hold Pit" },
          plactus: { x: 72, y: 60, tag: "Hold Short" },
          mystic:  { x: 76, y: 46, tag: "Hold Long" },
          slyme:   { x: 78, y: 61, tag: "Plant Safe" }
        }
      }
    ]
  },
  "inferno-t-default": {
    phases: [
      {
        label: "1. Start",
        note: "dl337/tmike/plactus contest Banana with Car molly + HE; mystic posts Mid, slyme takes 2nd Mid.",
        pins: {
          dl337:   { x: 36, y: 54, tag: "Banana 1st" },
          tmike:   { x: 32, y: 60, tag: "Banana HE" },
          plactus: { x: 38, y: 62, tag: "Flash Banana" },
          mystic:  { x: 48, y: 68, tag: "Mid AWP" },
          slyme:   { x: 62, y: 76, tag: "2nd Mid" }
        }
      },
      {
        label: "2. Mid-Round",
        note: "Pack owns Halfwall/Car cleanly; slyme quietly clears Apts while mystic holds Boiler.",
        pins: {
          dl337:   { x: 43, y: 42, tag: "Take Car" },
          tmike:   { x: 40, y: 48, tag: "Halfwall" },
          plactus: { x: 38, y: 53, tag: "Banana Info" },
          mystic:  { x: 58, y: 60, tag: "Mid/Boiler" },
          slyme:   { x: 72, y: 76, tag: "Own Apts" }
        }
      },
      {
        label: "3. Pivot / Split",
        note: "plactus runs 4-Check at 1:15 to commit full B exec or pivot A via Boiler/Apts.",
        pins: {
          dl337:   { x: 46, y: 34, tag: "Pressure B" },
          tmike:   { x: 44, y: 40, tag: "Ready Trade" },
          plactus: { x: 44, y: 52, tag: "Call Pivot" },
          mystic:  { x: 66, y: 56, tag: "Hold Arch" },
          slyme:   { x: 78, y: 74, tag: "Apts Lurk" }
        }
      }
    ]
  },
  "inferno-t-a-exec": {
    phases: [
      {
        label: "1. Start",
        note: "Pack stages Mid/Boiler; slyme and plactus set Library and Balcony/Pit smokes from 2nd Mid.",
        pins: {
          dl337:   { x: 64, y: 62, tag: "Boiler 1st" },
          tmike:   { x: 62, y: 65, tag: "Boiler 2nd" },
          plactus: { x: 60, y: 72, tag: "Pit Smoke" },
          mystic:  { x: 60, y: 57, tag: "Mid AWP" },
          slyme:   { x: 68, y: 76, tag: "Lib Smoke" }
        }
      },
      {
        label: "2. Execute",
        note: "Smokes land; plactus pops Short flashes, dl337/tmike burst Boiler/Short as slyme swings Balcony.",
        pins: {
          dl337:   { x: 76, y: 58, tag: "Entry Porch" },
          tmike:   { x: 74, y: 63, tag: "Molly Pit" },
          plactus: { x: 68, y: 62, tag: "Short Flash" },
          mystic:  { x: 72, y: 48, tag: "Pick Arch" },
          slyme:   { x: 82, y: 72, tag: "Swing Balc" }
        }
      },
      {
        label: "3. Post-Plant",
        note: "plactus plants Default; mystic locks Arch/Library AWP while tmike/slyme hold Pit/Apts.",
        pins: {
          dl337:   { x: 79, y: 61, tag: "Site Cross" },
          tmike:   { x: 85, y: 68, tag: "Hold Pit" },
          plactus: { x: 76, y: 61, tag: "Plant Default" },
          mystic:  { x: 75, y: 48, tag: "AWP Library" },
          slyme:   { x: 80, y: 74, tag: "Apps Cross" }
        }
      }
    ]
  },
  "inferno-t-b-exec": {
    phases: [
      {
        label: "1. Start",
        note: "Pack owns Banana patiently after CT util fades; slyme lurks Mid/Arch for late flank.",
        pins: {
          dl337:   { x: 45, y: 38, tag: "Car 1st" },
          tmike:   { x: 43, y: 43, tag: "Newbox Molly" },
          plactus: { x: 40, y: 47, tag: "CT Smoke" },
          mystic:  { x: 38, y: 52, tag: "Coffins Smoke" },
          slyme:   { x: 60, y: 58, tag: "Mid Lurk" }
        }
      },
      {
        label: "2. Execute",
        note: "CT + Coffins smokes and Newbox molly land; dl337/tmike flood Oranges off God-flashes.",
        pins: {
          dl337:   { x: 46, y: 18, tag: "Entry Oranges" },
          tmike:   { x: 49, y: 22, tag: "Trade Site" },
          plactus: { x: 46, y: 32, tag: "God Flashes" },
          mystic:  { x: 44, y: 36, tag: "Post CT AWP" },
          slyme:   { x: 70, y: 44, tag: "Cut Arch" }
        }
      },
      {
        label: "3. Post-Plant",
        note: "plactus plants safe for Banana; mystic posts CT/Coffins AWP while slyme backstabs Arch.",
        pins: {
          dl337:   { x: 44, y: 15, tag: "Hold Dark" },
          tmike:   { x: 50, y: 15, tag: "Newbox Hold" },
          plactus: { x: 47, y: 20, tag: "Plant Banana" },
          mystic:  { x: 47, y: 28, tag: "AWP CT" },
          slyme:   { x: 66, y: 32, tag: "Flank CT" }
        }
      }
    ]
  },
  "inferno-ct-default": {
    phases: [
      {
        label: "1. Start",
        note: "Standard 3 A / 2 B; dl337 + slyme contest Banana with Car molly + HE, plactus checks Mid.",
        pins: {
          slyme:   { x: 53, y: 18, tag: "B Coffins" },
          dl337:   { x: 47, y: 38, tag: "Banana Car" },
          mystic:  { x: 74, y: 42, tag: "Mid/Arch AWP" },
          plactus: { x: 70, y: 58, tag: "A Lane/Short" },
          tmike:   { x: 87, y: 72, tag: "Pit/Balcony" }
        }
      },
      {
        label: "2. Early Play",
        note: "dl337 falls Sandbags/Site, slyme anchors Coffins; mystic holds Arch/Mid cross.",
        pins: {
          slyme:   { x: 52, y: 16, tag: "Coffins Stall" },
          dl337:   { x: 47, y: 29, tag: "Sandbags" },
          mystic:  { x: 72, y: 45, tag: "Hold Arch" },
          plactus: { x: 72, y: 58, tag: "Boiler Molly" },
          tmike:   { x: 86, y: 70, tag: "Hold Apts" }
        }
      },
      {
        label: "3. Fallback / Rotate",
        note: "mystic flexes CT/B on Banana pressure; A/B anchors stay alive for synced retakes.",
        pins: {
          slyme:   { x: 57, y: 22, tag: "CT Live" },
          dl337:   { x: 48, y: 19, tag: "Site Anchor" },
          mystic:  { x: 64, y: 30, tag: "Flex B/CT" },
          plactus: { x: 76, y: 54, tag: "Moto Rotate" },
          tmike:   { x: 84, y: 66, tag: "Pit Multi" }
        }
      }
    ]
  },
  "inferno-ct-aggro": {
    phases: [
      {
        label: "1. Start",
        note: "dl337 + slyme prep double-HE Halfwall while mystic lines up Banana pop-flash from CT/B.",
        pins: {
          dl337:   { x: 46, y: 38, tag: "HE Halfwall" },
          slyme:   { x: 48, y: 32, tag: "2nd HE" },
          mystic:  { x: 55, y: 24, tag: "B Wall Flash" },
          plactus: { x: 70, y: 56, tag: "Mid Safe" },
          tmike:   { x: 86, y: 70, tag: "Solo Pit" }
        }
      },
      {
        label: "2. Early Play",
        note: "Double-HE explodes; dl337 swings Car to T-Ramp with slyme trading off mystic flash.",
        pins: {
          dl337:   { x: 36, y: 54, tag: "Swing Ramp" },
          slyme:   { x: 42, y: 46, tag: "Trade Car" },
          mystic:  { x: 68, y: 38, tag: "Sprint Arch" },
          plactus: { x: 71, y: 58, tag: "Hold Short" },
          tmike:   { x: 86, y: 71, tag: "Pit Passive" }
        }
      },
      {
        label: "3. Fallback / Rotate",
        note: "Banana owned; slyme anchors solo Car while dl337 rotates to reinforce A/Arch.",
        pins: {
          dl337:   { x: 68, y: 42, tag: "Rotate A" },
          slyme:   { x: 44, y: 38, tag: "Solo Car" },
          mystic:  { x: 74, y: 42, tag: "Arch AWP" },
          plactus: { x: 72, y: 58, tag: "A Short" },
          tmike:   { x: 86, y: 70, tag: "A Pit" }
        }
      }
    ]
  },
  "inferno-ct-a-retake": {
    phases: [
      {
        label: "1. Hold / Sync",
        note: "tmike/plactus live deep Library/Short and call Kit/Plant; wait 4-5s for CT + Short sync.",
        pins: {
          tmike:   { x: 82, y: 44, tag: "Lib Live" },
          mystic:  { x: 80, y: 40, tag: "Arch/Lib AWP" },
          slyme:   { x: 76, y: 40, tag: "Rotate Lib" },
          dl337:   { x: 78, y: 48, tag: "Stage Moto" },
          plactus: { x: 68, y: 58, tag: "Short Sync" }
        }
      },
      {
        label: "2. Util & Pinch",
        note: "plactus mollies Pit, tmike HEs Moto smoke, slyme throws Moto roof flash; pinch Short + Moto.",
        pins: {
          tmike:   { x: 81, y: 52, tag: "HE Moto" },
          mystic:  { x: 81, y: 45, tag: "AWP Short" },
          slyme:   { x: 80, y: 50, tag: "Roof Flash" },
          dl337:   { x: 80, y: 56, tag: "Swing Moto" },
          plactus: { x: 72, y: 59, tag: "Molly Pit" }
        }
      },
      {
        label: "3. Defuse & Trade",
        note: "dl337/tmike clear Site synced with plactus Short; slyme smokes bomb and sticks defuse.",
        pins: {
          tmike:   { x: 84, y: 66, tag: "Clear Pit" },
          mystic:  { x: 78, y: 48, tag: "Lock Boiler" },
          slyme:   { x: 78, y: 60, tag: "Kit Defuse" },
          dl337:   { x: 82, y: 62, tag: "Pull Pit" },
          plactus: { x: 74, y: 62, tag: "Hold Apps" }
        }
      }
    ]
  },
  "inferno-ct-b-retake": {
    phases: [
      {
        label: "1. Hold / Sync",
        note: "slyme lives deep CT/Church and calls Kit/Plant; wait 4-5s for CT + Ruins sync.",
        pins: {
          slyme:   { x: 58, y: 24, tag: "CT Live/Kit" },
          plactus: { x: 62, y: 24, tag: "Ruins Sync" },
          tmike:   { x: 60, y: 18, tag: "Church Stage" },
          dl337:   { x: 62, y: 28, tag: "CT Ramp" },
          mystic:  { x: 65, y: 26, tag: "CT Boost AWP" }
        }
      },
      {
        label: "2. Util & Pinch",
        note: "slyme smokes Banana, plactus mollies Dark/Newbox, dl337 HEs CT smoke; synced CT flashes.",
        pins: {
          slyme:   { x: 56, y: 24, tag: "Banana Smoke" },
          plactus: { x: 57, y: 18, tag: "Molly/Flash" },
          tmike:   { x: 55, y: 15, tag: "Ruins Flash" },
          dl337:   { x: 54, y: 23, tag: "HE + Swing" },
          mystic:  { x: 60, y: 25, tag: "Lock Banana" }
        }
      },
      {
        label: "3. Defuse & Trade",
        note: "dl337/tmike clear Pool/Oranges synced; mystic locks Banana while slyme sticks defuse.",
        pins: {
          slyme:   { x: 48, y: 18, tag: "Kit Defuse" },
          plactus: { x: 52, y: 16, tag: "Trade Ruins" },
          tmike:   { x: 46, y: 14, tag: "Clear Oranges" },
          dl337:   { x: 45, y: 20, tag: "Clear Dark" },
          mystic:  { x: 56, y: 24, tag: "AWP Banana" }
        }
      }
    ]
  },

  // =========================================================================
  // ANCIENT (8 Strats: 4 T + 4 CT)
  // =========================================================================
  "ancient-t-pistol": {
    phases: [
      {
        label: "1. Start",
        note: "All 5 sprint T-Ramp to B Ramp/Door without stopping at Water; plactus preps Cave smoke.",
        pins: {
          dl337:   { x: 70, y: 62, tag: "B Ramp 1st" },
          tmike:   { x: 68, y: 66, tag: "B Ramp 2nd" },
          mystic:  { x: 66, y: 70, tag: "B Ramp 3rd" },
          slyme:   { x: 64, y: 74, tag: "Bomb Carrier" },
          plactus: { x: 62, y: 68, tag: "Cave Smoke" }
        }
      },
      {
        label: "2. Execute",
        note: "plactus smokes Cave + pops 2 high B flashes; dl337 bursts Pillar, tmike trades, mystic clears Long.",
        pins: {
          dl337:   { x: 75, y: 36, tag: "Sprint Pillar" },
          tmike:   { x: 77, y: 40, tag: "Trade Site" },
          mystic:  { x: 83, y: 38, tag: "Clear Long-B" },
          slyme:   { x: 74, y: 44, tag: "Push Site" },
          plactus: { x: 70, y: 52, tag: "High Flashes" }
        }
      },
      {
        label: "3. Post-Plant",
        note: "slyme plants default for Ramp/Lane; plactus holds Cave and mystic locks Long-B.",
        pins: {
          dl337:   { x: 74, y: 32, tag: "Hold Dark" },
          tmike:   { x: 78, y: 34, tag: "Site Cross" },
          mystic:  { x: 84, y: 34, tag: "Hold Long" },
          slyme:   { x: 76, y: 40, tag: "Plant Safe" },
          plactus: { x: 68, y: 46, tag: "Hold Cave" }
        }
      }
    ]
  },
  "ancient-t-default": {
    phases: [
      {
        label: "1. Start",
        note: "slyme throws Insta-Redroom smoke from spawn; Mid pack stages Elbow off plactus flash.",
        pins: {
          dl337:   { x: 48, y: 62, tag: "Elbow 1st" },
          tmike:   { x: 52, y: 66, tag: "Elbow 2nd" },
          plactus: { x: 55, y: 70, tag: "Mid Flash" },
          mystic:  { x: 44, y: 72, tag: "Mid AWP" },
          slyme:   { x: 46, y: 82, tag: "Red Smoke" }
        }
      },
      {
        label: "2. Mid-Round",
        note: "dl337/tmike take Mid + House; mystic holds Donut/Red gap while slyme owns A Main.",
        pins: {
          dl337:   { x: 52, y: 46, tag: "Take Mid" },
          tmike:   { x: 58, y: 44, tag: "Take House" },
          plactus: { x: 50, y: 55, tag: "Mid Control" },
          mystic:  { x: 46, y: 58, tag: "Hold Donut" },
          slyme:   { x: 26, y: 64, tag: "A Main Lurk" }
        }
      },
      {
        label: "3. Pivot / Split",
        note: "plactus calls Cave-to-B or Donut-to-A split off 4-Check; slyme activates A Main.",
        pins: {
          dl337:   { x: 64, y: 48, tag: "Crunch Cave" },
          tmike:   { x: 60, y: 46, tag: "Trade Cave" },
          plactus: { x: 54, y: 48, tag: "Call Split" },
          mystic:  { x: 48, y: 52, tag: "Lock Flank" },
          slyme:   { x: 25, y: 50, tag: "A Pressure" }
        }
      }
    ]
  },
  "ancient-t-a-exec": {
    phases: [
      {
        label: "1. Start",
        note: "slyme throws Red smoke + B-Short/Cave fake util; pack shows brief B-Ramp noise.",
        pins: {
          dl337:   { x: 68, y: 64, tag: "B-Ramp Fake" },
          tmike:   { x: 64, y: 68, tag: "Fake Util" },
          plactus: { x: 58, y: 74, tag: "Call Pivot" },
          mystic:  { x: 52, y: 76, tag: "Yard Pivot" },
          slyme:   { x: 62, y: 54, tag: "Cave Fake" }
        }
      },
      {
        label: "2. Execute",
        note: "4-man pivots cleanly to A-Ruins; plactus smokes CT, tmike throws high Ruins flashes, dl337 entries.",
        pins: {
          dl337:   { x: 24, y: 34, tag: "Entry A Site" },
          tmike:   { x: 26, y: 46, tag: "Ruins Flash" },
          plactus: { x: 28, y: 54, tag: "CT Smoke" },
          mystic:  { x: 26, y: 58, tag: "Pick Temple" },
          slyme:   { x: 48, y: 48, tag: "Mid Lurk" }
        }
      },
      {
        label: "3. Post-Plant",
        note: "plactus plants Default for A-Main; mystic locks Temple/Donut while slyme cuts Mid rotates.",
        pins: {
          dl337:   { x: 21, y: 26, tag: "Hold Temple" },
          tmike:   { x: 28, y: 30, tag: "Hold Donut" },
          plactus: { x: 24, y: 29, tag: "Plant Default" },
          mystic:  { x: 26, y: 44, tag: "AWP Main" },
          slyme:   { x: 36, y: 45, tag: "Cut Donut" }
        }
      }
    ]
  },
  "ancient-t-b-exec": {
    phases: [
      {
        label: "1. Start",
        note: "All 5 group Water/B-Ramp silently with full util intact for MOUZ 5-man B dump.",
        pins: {
          dl337:   { x: 72, y: 60, tag: "B-Ramp 1st" },
          tmike:   { x: 70, y: 64, tag: "Right Molly" },
          plactus: { x: 67, y: 68, tag: "Short Smoke" },
          mystic:  { x: 64, y: 71, tag: "Long Smoke" },
          slyme:   { x: 62, y: 74, tag: "Cave Smoke" }
        }
      },
      {
        label: "2. Execute",
        note: "Cave, Short, Long smokes + both close mollies land; slyme/mystic layer high flashes as dl337/tmike burst.",
        pins: {
          dl337:   { x: 76, y: 34, tag: "Sprint Dark" },
          tmike:   { x: 78, y: 39, tag: "Trade Pillar" },
          plactus: { x: 74, y: 46, tag: "Push w/ Bomb" },
          mystic:  { x: 74, y: 52, tag: "High Flash" },
          slyme:   { x: 70, y: 56, tag: "Watch Water" }
        }
      },
      {
        label: "3. Post-Plant",
        note: "plactus plants safe; mystic posts AWP on Long/Cave while dl337/tmike lock Dark and Pillar.",
        pins: {
          dl337:   { x: 74, y: 30, tag: "Hold Dark" },
          tmike:   { x: 78, y: 36, tag: "Hold Pillar" },
          plactus: { x: 76, y: 38, tag: "Plant Site" },
          mystic:  { x: 82, y: 42, tag: "AWP Long" },
          slyme:   { x: 72, y: 54, tag: "Watch Flank" }
        }
      }
    ]
  },
  "ancient-ct-default": {
    phases: [
      {
        label: "1. Start",
        note: "Standard 1 A / 2 Mid-Donut / 2 B; tmike/dl337 HE Elbow, plactus mollies B Ramp.",
        pins: {
          slyme:   { x: 25, y: 27, tag: "A Temple" },
          dl337:   { x: 32, y: 45, tag: "Donut Trade" },
          tmike:   { x: 48, y: 34, tag: "Mid Redroom" },
          plactus: { x: 66, y: 48, tag: "B Cave/Ramp" },
          mystic:  { x: 76, y: 38, tag: "B Lane AWP" }
        }
      },
      {
        label: "2. Early Play",
        note: "slyme stalls A Main solo; plactus/mystic hold Cave/Lane crossfire; tmike/dl337 own Mid.",
        pins: {
          slyme:   { x: 22, y: 28, tag: "Stall A-Main" },
          dl337:   { x: 34, y: 44, tag: "Hold Donut" },
          tmike:   { x: 50, y: 38, tag: "Contest Mid" },
          plactus: { x: 67, y: 46, tag: "Cave Info" },
          mystic:  { x: 80, y: 38, tag: "Lane Cross" }
        }
      },
      {
        label: "3. Fallback / Rotate",
        note: "tmike/dl337 flex fast to hit site; slyme/mystic stay alive in Temple or Long-B for retake.",
        pins: {
          slyme:   { x: 20, y: 22, tag: "Temple Live" },
          dl337:   { x: 36, y: 34, tag: "CT Flex" },
          tmike:   { x: 50, y: 28, tag: "Mid Rotate" },
          plactus: { x: 70, y: 36, tag: "Short Fall" },
          mystic:  { x: 83, y: 34, tag: "Long-B Live" }
        }
      }
    ]
  },
  "ancient-ct-aggro": {
    phases: [
      {
        label: "1. Start",
        note: "plactus creeps Cave to House, dl337 stages Donut with flash, tmike preps Redroom swing.",
        pins: {
          slyme:   { x: 22, y: 24, tag: "A Passive" },
          dl337:   { x: 33, y: 45, tag: "Donut Flash" },
          tmike:   { x: 48, y: 35, tag: "Stage Red" },
          plactus: { x: 62, y: 46, tag: "Creep House" },
          mystic:  { x: 77, y: 38, tag: "Solo B AWP" }
        }
      },
      {
        label: "2. Early Play",
        note: "dl337 pops Mid flash; tmike swings Redroom while plactus pinches out House onto Mid.",
        pins: {
          slyme:   { x: 20, y: 22, tag: "Temple Safe" },
          dl337:   { x: 38, y: 46, tag: "Trade Donut" },
          tmike:   { x: 50, y: 46, tag: "Swing Mid" },
          plactus: { x: 57, y: 48, tag: "Pinch House" },
          mystic:  { x: 79, y: 36, tag: "Hold B Solo" }
        }
      },
      {
        label: "3. Fallback / Rotate",
        note: "Take 1-2 picks, throw return Mid smoke, and reset cleanly to 1-2-2.",
        pins: {
          slyme:   { x: 24, y: 27, tag: "A Anchor" },
          dl337:   { x: 32, y: 45, tag: "Reset Donut" },
          tmike:   { x: 48, y: 34, tag: "Reset Red" },
          plactus: { x: 66, y: 48, tag: "Reset Cave" },
          mystic:  { x: 76, y: 38, tag: "B Lane AWP" }
        }
      }
    ]
  },
  "ancient-ct-a-retake": {
    phases: [
      {
        label: "1. Hold / Sync",
        note: "slyme lives deep Temple/CT and calls Kit/Plant; wait 4-5s for CT + Short sync.",
        pins: {
          slyme:   { x: 24, y: 18, tag: "CT Live/Kit" },
          plactus: { x: 38, y: 20, tag: "CT Sync" },
          dl337:   { x: 32, y: 20, tag: "Stage CT" },
          tmike:   { x: 36, y: 24, tag: "Ruins Flash" },
          mystic:  { x: 42, y: 18, tag: "CT AWP" }
        }
      },
      {
        label: "2. Util & Pinch",
        note: "Dual CT smokes on A-Main + Donut; plactus mollies Boost, tmike flashes Ruins, dl337 HEs smoke.",
        pins: {
          slyme:   { x: 22, y: 22, tag: "A-Main Smoke" },
          plactus: { x: 34, y: 32, tag: "Donut Smoke" },
          dl337:   { x: 26, y: 24, tag: "HE + Swing" },
          tmike:   { x: 29, y: 24, tag: "Swing 2nd" },
          mystic:  { x: 28, y: 20, tag: "Temple AWP" }
        }
      },
      {
        label: "3. Defuse & Trade",
        note: "dl337/tmike clear Site synced with plactus Short/Donut; slyme sticks defuse with kit.",
        pins: {
          slyme:   { x: 24, y: 28, tag: "Kit Defuse" },
          plactus: { x: 31, y: 38, tag: "Hold Donut" },
          dl337:   { x: 25, y: 36, tag: "Clear Main" },
          tmike:   { x: 22, y: 32, tag: "Clear Boost" },
          mystic:  { x: 20, y: 22, tag: "AWP Main" }
        }
      }
    ]
  },
  "ancient-ct-b-retake": {
    phases: [
      {
        label: "1. Hold / Sync",
        note: "mystic/plactus live deep Long/Short CT and call Kit/Plant; wait 4-5s for Cave + Lane sync.",
        pins: {
          mystic:  { x: 84, y: 26, tag: "Long-B Live" },
          plactus: { x: 72, y: 24, tag: "Short Live" },
          slyme:   { x: 64, y: 22, tag: "Rotate CT" },
          dl337:   { x: 66, y: 40, tag: "Stage Cave" },
          tmike:   { x: 70, y: 30, tag: "Stage Short" }
        }
      },
      {
        label: "2. Util & Pinch",
        note: "slyme smokes B-Main, plactus mollies Dark/Default, tmike HEs smoke, dl337 flashes Lane.",
        pins: {
          mystic:  { x: 84, y: 34, tag: "AWP Ramp" },
          plactus: { x: 72, y: 30, tag: "Molly Dark" },
          slyme:   { x: 70, y: 26, tag: "B-Main Smoke" },
          dl337:   { x: 70, y: 42, tag: "Flash + Cave" },
          tmike:   { x: 74, y: 32, tag: "HE + Clear" }
        }
      },
      {
        label: "3. Defuse & Trade",
        note: "tmike/dl337 clear Dark first synced with mystic Long-B; slyme sticks defuse once Dark is clear.",
        pins: {
          mystic:  { x: 83, y: 38, tag: "Lock Ramp" },
          plactus: { x: 74, y: 34, tag: "Trade Site" },
          slyme:   { x: 76, y: 36, tag: "Kit Defuse" },
          dl337:   { x: 72, y: 38, tag: "Clear Pillar" },
          tmike:   { x: 75, y: 30, tag: "Clear Dark" }
        }
      }
    ]
  },

  // =========================================================================
  // DUST II (8 Strats: 4 T + 4 CT)
  // =========================================================================
  "dust2-t-pistol": {
    phases: [
      {
        label: "1. Start",
        note: "plactus throws T-Spawn Xbox smoke; all 5 sprint Top Mid toward Catwalk.",
        pins: {
          plactus: { x: 46, y: 80, tag: "Xbox Smoke" },
          dl337:   { x: 49, y: 66, tag: "Top Mid 1st" },
          tmike:   { x: 47, y: 71, tag: "Top Mid 2nd" },
          mystic:  { x: 45, y: 75, tag: "Top Mid 3rd" },
          slyme:   { x: 43, y: 80, tag: "Bomb Carrier" }
        }
      },
      {
        label: "2. Execute",
        note: "plactus pop-flashes Short stairs; dl337 + tmike flood Cat onto A Site/Goose.",
        pins: {
          plactus: { x: 58, y: 38, tag: "Short Flashes" },
          dl337:   { x: 78, y: 18, tag: "Sprint Goose" },
          tmike:   { x: 74, y: 24, tag: "Trade Site" },
          mystic:  { x: 66, y: 30, tag: "Clear CT" },
          slyme:   { x: 62, y: 34, tag: "Carry Bomb" }
        }
      },
      {
        label: "3. Post-Plant",
        note: "slyme plants safe for Catwalk; 2 hold Short/Stairs while dl337/tmike hold Goose/Ramp.",
        pins: {
          plactus: { x: 64, y: 32, tag: "Hold Cat" },
          dl337:   { x: 77, y: 16, tag: "Hold Goose" },
          tmike:   { x: 82, y: 26, tag: "Hold Ramp" },
          mystic:  { x: 68, y: 28, tag: "Watch CT" },
          slyme:   { x: 76, y: 21, tag: "Plant Cat" }
        }
      }
    ]
  },
  "dust2-t-default": {
    phases: [
      {
        label: "1. Start",
        note: "plactus flashes Long Doors for dl337/tmike; slyme smokes Xbox + holds Tuns, mystic posts Mid.",
        pins: {
          dl337:   { x: 74, y: 66, tag: "Long 1st" },
          tmike:   { x: 70, y: 70, tag: "Long 2nd" },
          plactus: { x: 66, y: 72, tag: "Long Flash" },
          mystic:  { x: 48, y: 78, tag: "Mid AWP" },
          slyme:   { x: 34, y: 66, tag: "Xbox Smoke" }
        }
      },
      {
        label: "2. Mid-Round",
        note: "dl337/tmike own Pit/Corner; plactus rotates Mid to call pivot while slyme holds Upper Tuns.",
        pins: {
          dl337:   { x: 86, y: 56, tag: "Take Pit" },
          tmike:   { x: 82, y: 52, tag: "Trade Corner" },
          plactus: { x: 48, y: 58, tag: "Mid Info" },
          mystic:  { x: 50, y: 64, tag: "Hold Doors" },
          slyme:   { x: 24, y: 52, tag: "Upper Tuns" }
        }
      },
      {
        label: "3. Pivot / Split",
        note: "plactus runs 4-Check at 1:20 to call A-Split (Long + Cat) or Mid-to-B.",
        pins: {
          dl337:   { x: 84, y: 42, tag: "Pressure A" },
          tmike:   { x: 84, y: 48, tag: "Hold Long" },
          plactus: { x: 54, y: 42, tag: "Take Cat" },
          mystic:  { x: 52, y: 48, tag: "Cat AWP" },
          slyme:   { x: 24, y: 44, tag: "B Lurk" }
        }
      }
    ]
  },
  "dust2-t-a-exec": {
    phases: [
      {
        label: "1. Start",
        note: "dl337/tmike secure Long; plactus/mystic take Catwalk; slyme lurks Mid/Lower.",
        pins: {
          dl337:   { x: 84, y: 52, tag: "Long 1st" },
          tmike:   { x: 84, y: 58, tag: "Cross Smoke" },
          plactus: { x: 56, y: 38, tag: "Cat Util" },
          mystic:  { x: 52, y: 42, tag: "Cat AWP" },
          slyme:   { x: 38, y: 46, tag: "Lower Lurk" }
        }
      },
      {
        label: "2. Execute",
        note: "tmike smokes CT Cross, dl337 mollies Car + pushes Ramp synced with plactus/mystic Short swing.",
        pins: {
          dl337:   { x: 82, y: 30, tag: "Push Ramp" },
          tmike:   { x: 84, y: 36, tag: "Trade Ramp" },
          plactus: { x: 66, y: 30, tag: "Flash Short" },
          mystic:  { x: 70, y: 26, tag: "Clear Goose" },
          slyme:   { x: 46, y: 36, tag: "Mid Doors" }
        }
      },
      {
        label: "3. Post-Plant",
        note: "plactus plants for Long/Cat; mystic locks CT, dl337/tmike hold Long, slyme cuts B rotators.",
        pins: {
          dl337:   { x: 82, y: 24, tag: "Hold Site" },
          tmike:   { x: 85, y: 46, tag: "Hold Pit" },
          plactus: { x: 78, y: 20, tag: "Plant Safe" },
          mystic:  { x: 66, y: 28, tag: "AWP CT" },
          slyme:   { x: 46, y: 26, tag: "Cut CT Mid" }
        }
      }
    ]
  },
  "dust2-t-b-exec": {
    phases: [
      {
        label: "1. Start",
        note: "slyme/plactus/dl337 show heavy Long noise and util to pull CT Cat/Mid rotates.",
        pins: {
          dl337:   { x: 74, y: 64, tag: "Long Fake" },
          tmike:   { x: 52, y: 74, tag: "Mid Stage" },
          plactus: { x: 68, y: 70, tag: "Call Snap" },
          mystic:  { x: 44, y: 78, tag: "T-Spawn" },
          slyme:   { x: 72, y: 68, tag: "Fake Util" }
        }
      },
      {
        label: "2. Execute",
        note: "4-man snaps into Upper Tuns; mystic smokes B-Doors, plactus mollies Window + flashes, dl337/tmike burst.",
        pins: {
          dl337:   { x: 18, y: 24, tag: "Entry Car" },
          tmike:   { x: 20, y: 29, tag: "Trade Site" },
          plactus: { x: 24, y: 44, tag: "Win Molly" },
          mystic:  { x: 24, y: 50, tag: "Doors Smoke" },
          slyme:   { x: 44, y: 44, tag: "Mid Lurk" }
        }
      },
      {
        label: "3. Post-Plant",
        note: "plactus plants Default; mystic locks Doors/Window AWP while slyme backstabs Mid/CT.",
        pins: {
          dl337:   { x: 14, y: 18, tag: "Back-Plat" },
          tmike:   { x: 20, y: 20, tag: "Big Box" },
          plactus: { x: 18, y: 23, tag: "Plant Default" },
          mystic:  { x: 24, y: 36, tag: "AWP Doors" },
          slyme:   { x: 44, y: 30, tag: "Cut Rotates" }
        }
      }
    ]
  },
  "dust2-ct-default": {
    phases: [
      {
        label: "1. Start",
        note: "Standard 2 Long / 1 Cat / 1 Mid / 1 B; tmike flashes Long Doors for dl337, mystic spots Mid.",
        pins: {
          slyme:   { x: 20, y: 18, tag: "B Anchor" },
          mystic:  { x: 47, y: 28, tag: "Mid AWP" },
          plactus: { x: 63, y: 32, tag: "Cat/Short" },
          tmike:   { x: 85, y: 38, tag: "Flash Long" },
          dl337:   { x: 86, y: 54, tag: "Long Fight" }
        }
      },
      {
        label: "2. Early Play",
        note: "dl337 holds Pit/Corner, plactus respects solo Xbox jumps on Cat, slyme stalls Tuns solo.",
        pins: {
          slyme:   { x: 22, y: 22, tag: "Stall Tuns" },
          mystic:  { x: 46, y: 26, tag: "Spot Cross" },
          plactus: { x: 62, y: 33, tag: "Molly Stairs" },
          tmike:   { x: 84, y: 44, tag: "Trade Corner" },
          dl337:   { x: 87, y: 56, tag: "Hold Pit" }
        }
      },
      {
        label: "3. Fallback / Rotate",
        note: "If Long is quiet, tmike rotates A Site/Short; mystic flexes fast B Window or A Ramp.",
        pins: {
          slyme:   { x: 26, y: 20, tag: "Window Live" },
          mystic:  { x: 56, y: 24, tag: "Fast Flex" },
          plactus: { x: 68, y: 26, tag: "A Cross" },
          tmike:   { x: 78, y: 22, tag: "Rotate Site" },
          dl337:   { x: 86, y: 58, tag: "Lock Pit" }
        }
      }
    ]
  },
  "dust2-ct-aggro": {
    phases: [
      {
        label: "1. Start",
        note: "dl337 sprints Long Corner, tmike throws deep pop-flash + Bedroom molly, plactus flashes from A.",
        pins: {
          slyme:   { x: 20, y: 18, tag: "B Passive" },
          mystic:  { x: 47, y: 28, tag: "Solo Mid" },
          plactus: { x: 76, y: 24, tag: "A Flash" },
          tmike:   { x: 84, y: 42, tag: "Pop-Flash" },
          dl337:   { x: 85, y: 54, tag: "Sprint Corner" }
        }
      },
      {
        label: "2. Early Play",
        note: "dl337 + tmike double-swing Long Doors off layered flashes to flush Ts into Bedroom.",
        pins: {
          slyme:   { x: 18, y: 17, tag: "Back-Plat" },
          mystic:  { x: 46, y: 30, tag: "Hold Doors" },
          plactus: { x: 63, y: 32, tag: "Hold Cat" },
          tmike:   { x: 82, y: 54, tag: "Trade Doors" },
          dl337:   { x: 78, y: 60, tag: "Swing Doors" }
        }
      },
      {
        label: "3. Fallback / Rotate",
        note: "dl337 locks Pit solo; tmike rotates A/Mid to stack 4 across Mid and B.",
        pins: {
          slyme:   { x: 21, y: 18, tag: "B Anchor" },
          mystic:  { x: 46, y: 26, tag: "Mid AWP" },
          plactus: { x: 62, y: 32, tag: "Cat Hold" },
          tmike:   { x: 66, y: 26, tag: "Stack Mid/A" },
          dl337:   { x: 88, y: 58, tag: "Solo Pit" }
        }
      }
    ]
  },
  "dust2-ct-a-retake": {
    phases: [
      {
        label: "1. Hold / Sync",
        note: "tmike/plactus live deep CT/Cat and call Kit/Plant; wait 4-5s for Ramp + Cat sync.",
        pins: {
          plactus: { x: 60, y: 34, tag: "Cat Sync" },
          tmike:   { x: 66, y: 24, tag: "CT Live" },
          mystic:  { x: 62, y: 24, tag: "CT AWP" },
          dl337:   { x: 64, y: 28, tag: "Stage Ramp" },
          slyme:   { x: 54, y: 24, tag: "Rotate CT" }
        }
      },
      {
        label: "2. Util & Pinch",
        note: "slyme smokes Long Doors, plactus mollies Default, dl337 mollies Car/HEs Cross; tmike high-flashes.",
        pins: {
          plactus: { x: 66, y: 30, tag: "Molly/Swing" },
          tmike:   { x: 70, y: 26, tag: "High Flash" },
          mystic:  { x: 68, y: 24, tag: "Lock Pit" },
          dl337:   { x: 74, y: 26, tag: "HE + Ramp" },
          slyme:   { x: 66, y: 26, tag: "Long Smoke" }
        }
      },
      {
        label: "3. Defuse & Trade",
        note: "plactus swings Cat synced with dl337/tmike CT Ramp; mystic holds Long while slyme sticks defuse.",
        pins: {
          plactus: { x: 74, y: 22, tag: "Clear Goose" },
          tmike:   { x: 78, y: 26, tag: "Trade Ramp" },
          mystic:  { x: 72, y: 24, tag: "AWP Long" },
          dl337:   { x: 82, y: 30, tag: "Clear Car" },
          slyme:   { x: 80, y: 20, tag: "Kit Defuse" }
        }
      }
    ]
  },
  "dust2-ct-b-retake": {
    phases: [
      {
        label: "1. Hold / Sync",
        note: "slyme lives deep Window/Doors and calls Kit/Plant; wait 4-5s for Window + Doors sync.",
        pins: {
          slyme:   { x: 32, y: 24, tag: "Doors Live" },
          plactus: { x: 36, y: 28, tag: "Rotate Mid" },
          tmike:   { x: 34, y: 30, tag: "Stage Doors" },
          dl337:   { x: 34, y: 20, tag: "Stage Win" },
          mystic:  { x: 38, y: 22, tag: "Win/Door AWP" }
        }
      },
      {
        label: "2. Util & Pinch",
        note: "slyme smokes Tuns, plactus mollies Back-Plat + flashes frame, tmike mollies Car, dl337 HEs Door smoke.",
        pins: {
          slyme:   { x: 31, y: 26, tag: "Tuns Smoke" },
          plactus: { x: 34, y: 28, tag: "Molly/Flash" },
          tmike:   { x: 29, y: 28, tag: "Molly Car" },
          dl337:   { x: 30, y: 22, tag: "HE + Win" },
          mystic:  { x: 34, y: 24, tag: "AWP Tuns" }
        }
      },
      {
        label: "3. Defuse & Trade",
        note: "dl337 drops Window synced with tmike B Doors; mystic locks Tuns while slyme sticks defuse.",
        pins: {
          slyme:   { x: 18, y: 22, tag: "Kit Defuse" },
          plactus: { x: 26, y: 26, tag: "Trade Doors" },
          tmike:   { x: 21, y: 26, tag: "Clear Car" },
          dl337:   { x: 16, y: 18, tag: "Clear Plat" },
          mystic:  { x: 28, y: 22, tag: "Hold Tuns" }
        }
      }
    ]
  },

  // =========================================================================
  // ANUBIS (8 Strats: 4 T + 4 CT)
  // =========================================================================
  "anubis-t-pistol": {
    phases: [
      {
        label: "1. Start",
        note: "plactus smokes New Drop from Bridge; 3 drop Water while slyme + mystic stage B Main.",
        pins: {
          plactus: { x: 46, y: 62, tag: "Drop Smoke" },
          dl337:   { x: 44, y: 54, tag: "Water 1st" },
          tmike:   { x: 46, y: 58, tag: "E-Box Flash" },
          slyme:   { x: 24, y: 56, tag: "B Main 1st" },
          mystic:  { x: 26, y: 62, tag: "B Main 2nd" }
        }
      },
      {
        label: "2. Execute",
        note: "tmike flashes E-box; dl337/tmike/plactus burst Con synced with slyme/mystic B Main swing.",
        pins: {
          plactus: { x: 35, y: 42, tag: "Con w/ Bomb" },
          dl337:   { x: 28, y: 34, tag: "Clear Pillar" },
          tmike:   { x: 32, y: 38, tag: "Trade Con" },
          slyme:   { x: 22, y: 36, tag: "Flash + Swing" },
          mystic:  { x: 24, y: 42, tag: "Trade Main" }
        }
      },
      {
        label: "3. Post-Plant",
        note: "plactus plants default B; mystic locks Street cross while dl337/tmike hold Back Pillar/Con.",
        pins: {
          plactus: { x: 22, y: 30, tag: "Plant Default" },
          dl337:   { x: 17, y: 26, tag: "Back Pillar" },
          tmike:   { x: 34, y: 40, tag: "Hold Con" },
          slyme:   { x: 24, y: 40, tag: "Hold Main" },
          mystic:  { x: 28, y: 24, tag: "Hold Street" }
        }
      }
    ]
  },
  "anubis-t-default": {
    phases: [
      {
        label: "1. Start",
        note: "plactus smokes New Drop, tmike flashes Mid Doors for dl337, mystic holds Mid cross, slyme lurks A.",
        pins: {
          plactus: { x: 48, y: 62, tag: "Drop Smoke" },
          dl337:   { x: 52, y: 54, tag: "Mid 1st" },
          tmike:   { x: 55, y: 58, tag: "Mid Flash" },
          mystic:  { x: 44, y: 68, tag: "Mid AWP" },
          slyme:   { x: 80, y: 60, tag: "A Main Lurk" }
        }
      },
      {
        label: "2. Mid-Round",
        note: "dl337 + tmike take Mid/House and Water edge; slyme pressures A Main for CT info.",
        pins: {
          plactus: { x: 44, y: 54, tag: "Water Pack" },
          dl337:   { x: 48, y: 44, tag: "Clear House" },
          tmike:   { x: 44, y: 48, tag: "Trade Water" },
          mystic:  { x: 36, y: 60, tag: "Lock Flank" },
          slyme:   { x: 80, y: 48, tag: "A Pressure" }
        }
      },
      {
        label: "3. Pivot / Split",
        note: "plactus calls 0:48 branch: A Split (Mid + Main) or B Split (Con + B Main).",
        pins: {
          plactus: { x: 40, y: 50, tag: "Call Branch" },
          dl337:   { x: 38, y: 44, tag: "Edge Con" },
          tmike:   { x: 54, y: 38, tag: "Mid Split" },
          mystic:  { x: 26, y: 56, tag: "B Main AWP" },
          slyme:   { x: 79, y: 42, tag: "A Activate" }
        }
      }
    ]
  },
  "anubis-t-a-exec": {
    phases: [
      {
        label: "1. Start",
        note: "Pack stages outside A Main; slyme preps Heaven smoke, plactus preps Camera smoke, mystic holds Bridge.",
        pins: {
          plactus: { x: 78, y: 56, tag: "Cam Smoke" },
          dl337:   { x: 80, y: 48, tag: "A Main 1st" },
          tmike:   { x: 82, y: 52, tag: "A Flashes" },
          slyme:   { x: 74, y: 58, tag: "Heaven Smoke" },
          mystic:  { x: 54, y: 64, tag: "Bridge Flank" }
        }
      },
      {
        label: "2. Execute",
        note: "Heaven + Camera smokes and Plat molly hit; dl337/tmike burst Site off flash as slyme lurks Mid/Water.",
        pins: {
          plactus: { x: 80, y: 44, tag: "Molly + Bomb" },
          dl337:   { x: 76, y: 28, tag: "Push Camera" },
          tmike:   { x: 79, y: 34, tag: "Clear Pillar" },
          slyme:   { x: 56, y: 48, tag: "Mid Lurk" },
          mystic:  { x: 78, y: 48, tag: "Post Heaven" }
        }
      },
      {
        label: "3. Post-Plant",
        note: "plactus plants safe for A Main; mystic locks Heaven AWP while slyme cuts Mid/Camera rotates.",
        pins: {
          plactus: { x: 78, y: 32, tag: "Plant Main" },
          dl337:   { x: 70, y: 24, tag: "Hold Camera" },
          tmike:   { x: 82, y: 30, tag: "Hold Site" },
          slyme:   { x: 60, y: 36, tag: "Cut Fountain" },
          mystic:  { x: 80, y: 46, tag: "AWP Heaven" }
        }
      }
    ]
  },
  "anubis-t-b-split": {
    phases: [
      {
        label: "1. Start",
        note: "plactus smokes New Drop; 3 take Water while slyme + mystic set Temple smoke outside B Main.",
        pins: {
          plactus: { x: 44, y: 54, tag: "Drop Smoke" },
          dl337:   { x: 40, y: 48, tag: "Water 1st" },
          tmike:   { x: 42, y: 52, tag: "E-Box Flash" },
          slyme:   { x: 24, y: 54, tag: "Temple Smoke" },
          mystic:  { x: 26, y: 60, tag: "B Main AWP" }
        }
      },
      {
        label: "2. Execute",
        note: "Temple + Street smokes and Back Pillar molly hit; 3 Con + 2 B Main crunch B Site together.",
        pins: {
          plactus: { x: 35, y: 42, tag: "Pillar Molly" },
          dl337:   { x: 24, y: 28, tag: "Clear Ninja" },
          tmike:   { x: 30, y: 36, tag: "Trade Con" },
          slyme:   { x: 22, y: 36, tag: "Swing Main" },
          mystic:  { x: 24, y: 44, tag: "Pick Temple" }
        }
      },
      {
        label: "3. Post-Plant",
        note: "plactus plants for B Main; mystic locks Temple/Street AWP while dl337/tmike hold Pillar/Con.",
        pins: {
          plactus: { x: 22, y: 31, tag: "Plant Main" },
          dl337:   { x: 18, y: 25, tag: "Hold Pillar" },
          tmike:   { x: 34, y: 42, tag: "Hold Water" },
          slyme:   { x: 24, y: 40, tag: "Main Cross" },
          mystic:  { x: 26, y: 34, tag: "AWP Street" }
        }
      }
    ]
  },
  "anubis-ct-default": {
    phases: [
      {
        label: "1. Start",
        note: "1-2-2 Water-Contest; mystic posts Mid Doors, tmike drops Water, dl337 jiggles A Main, slyme holds B.",
        pins: {
          slyme:   { x: 22, y: 32, tag: "B Pillar" },
          tmike:   { x: 42, y: 48, tag: "Water Info" },
          mystic:  { x: 52, y: 34, tag: "Mid Doors" },
          plactus: { x: 70, y: 25, tag: "A Heaven" },
          dl337:   { x: 80, y: 42, tag: "Jiggle A-Main" }
        }
      },
      {
        label: "2. Early Play",
        note: "tmike contests Canal/E-box; slyme stalls B Main solo; plactus/dl337 hold A Pillar/Heaven crossfire.",
        pins: {
          slyme:   { x: 24, y: 34, tag: "Stall B-Main" },
          tmike:   { x: 38, y: 46, tag: "E-Box Hold" },
          mystic:  { x: 52, y: 32, tag: "Hold Drop" },
          plactus: { x: 72, y: 24, tag: "Z-Cave Util" },
          dl337:   { x: 78, y: 34, tag: "Pillar Cross" }
        }
      },
      {
        label: "3. Fallback / Rotate",
        note: "mystic falls Camera if smoked; tmike flexes A or B; anchors live in CT lane/Heaven for retake.",
        pins: {
          slyme:   { x: 32, y: 20, tag: "CT Lane Live" },
          tmike:   { x: 48, y: 26, tag: "Fast Flex" },
          mystic:  { x: 64, y: 22, tag: "Camera Fall" },
          plactus: { x: 68, y: 22, tag: "Heaven Live" },
          dl337:   { x: 74, y: 26, tag: "CT Fallback" }
        }
      }
    ]
  },
  "anubis-ct-aggro": {
    phases: [
      {
        label: "1. Start",
        note: "tmike + dl337 sprint to New Drop, mystic posts Mid Doors, plactus lines up Mid/Drop flash.",
        pins: {
          slyme:   { x: 22, y: 32, tag: "B Passive" },
          tmike:   { x: 50, y: 42, tag: "Drop 1st" },
          dl337:   { x: 54, y: 42, tag: "Drop 2nd" },
          mystic:  { x: 52, y: 32, tag: "Mid AWP" },
          plactus: { x: 66, y: 26, tag: "Drop Flash" }
        }
      },
      {
        label: "2. Early Play",
        note: "plactus flashes over Mid/Drop at 1:43; tmike + dl337 drop and clear Canal/Bridge together.",
        pins: {
          slyme:   { x: 20, y: 30, tag: "Hold B Solo" },
          tmike:   { x: 43, y: 54, tag: "Clear Canal" },
          dl337:   { x: 47, y: 52, tag: "Trade Water" },
          mystic:  { x: 52, y: 34, tag: "Lock Bridge" },
          plactus: { x: 72, y: 26, tag: "Solo Heaven" }
        }
      },
      {
        label: "3. Fallback / Rotate",
        note: "Canal clear; tmike holds E-box while dl337 resets back to A Site Pillar.",
        pins: {
          slyme:   { x: 22, y: 32, tag: "B Anchor" },
          tmike:   { x: 37, y: 44, tag: "Hold E-Box" },
          dl337:   { x: 78, y: 38, tag: "Reset A" },
          mystic:  { x: 52, y: 34, tag: "Mid Doors" },
          plactus: { x: 70, y: 25, tag: "A Heaven" }
        }
      }
    ]
  },
  "anubis-ct-a-retake": {
    phases: [
      {
        label: "1. Hold / Sync",
        note: "plactus/dl337 live deep Heaven/CT and call Kit/Plant; wait 4-5s for Mid + CT sync.",
        pins: {
          plactus: { x: 68, y: 22, tag: "Heaven Live" },
          dl337:   { x: 62, y: 20, tag: "Stage Cam" },
          mystic:  { x: 66, y: 18, tag: "CT AWP" },
          tmike:   { x: 54, y: 34, tag: "Mid Skyline" },
          slyme:   { x: 52, y: 18, tag: "Rotate CT" }
        }
      },
      {
        label: "2. Util & Pinch",
        note: "slyme smokes Fountain, plactus mollies Pyramids, dl337 HEs Heaven smoke, tmike loops skyline flash.",
        pins: {
          plactus: { x: 71, y: 25, tag: "Molly Z-Cave" },
          dl337:   { x: 66, y: 24, tag: "HE + Swing" },
          mystic:  { x: 69, y: 22, tag: "AWP Boat" },
          tmike:   { x: 60, y: 30, tag: "Skyline Flash" },
          slyme:   { x: 64, y: 22, tag: "Fountain Smk" }
        }
      },
      {
        label: "3. Defuse & Trade",
        note: "dl337/tmike pinch Camera synced with plactus/mystic Heaven; slyme sticks defuse with kit.",
        pins: {
          plactus: { x: 75, y: 28, tag: "Pinch Heaven" },
          dl337:   { x: 80, y: 34, tag: "Clear Boat" },
          mystic:  { x: 72, y: 24, tag: "Lock A-Main" },
          tmike:   { x: 74, y: 34, tag: "Trade Site" },
          slyme:   { x: 78, y: 30, tag: "Kit Defuse" }
        }
      }
    ]
  },
  "anubis-ct-b-retake": {
    phases: [
      {
        label: "1. Hold / Sync",
        note: "slyme lives deep Street/CT lane and calls Kit/Plant; wait 4-5s for Water + CT sync.",
        pins: {
          slyme:   { x: 34, y: 20, tag: "CT Live/Kit" },
          plactus: { x: 40, y: 18, tag: "Rotate CT" },
          dl337:   { x: 38, y: 22, tag: "Stage Lane" },
          mystic:  { x: 42, y: 20, tag: "Street AWP" },
          tmike:   { x: 40, y: 48, tag: "Water Flank" }
        }
      },
      {
        label: "2. Util & Pinch",
        note: "slyme smokes B-Main, plactus mollies Pillar + flashes Temple, dl337 HEs Temple smoke; tmike times Con.",
        pins: {
          slyme:   { x: 32, y: 22, tag: "B-Main Smoke" },
          plactus: { x: 36, y: 24, tag: "Molly/Flash" },
          dl337:   { x: 30, y: 24, tag: "HE + Swing" },
          mystic:  { x: 35, y: 21, tag: "AWP Main" },
          tmike:   { x: 34, y: 42, tag: "Burst E-Box" }
        }
      },
      {
        label: "3. Defuse & Trade",
        note: "tmike pinches Con synced with dl337/plactus CT lane; mystic locks B-Main while slyme defuses.",
        pins: {
          slyme:   { x: 22, y: 30, tag: "Kit Defuse" },
          plactus: { x: 26, y: 26, tag: "Trade Site" },
          dl337:   { x: 18, y: 26, tag: "Clear Back-B" },
          mystic:  { x: 32, y: 22, tag: "Lock B-Main" },
          tmike:   { x: 26, y: 36, tag: "Clear Con" }
        }
      }
    ]
  },

  // =========================================================================
  // CACHE (8 Strats: 4 T + 4 CT - real assets/radars/cache.png orientation!)
  // A Site top-left (28,24), Hwy (40,33), Z (42,52), B Site (36,78), Garage (58,52), T Spawn (84,50)
  // =========================================================================
  "cache-t-pistol": {
    phases: [
      {
        label: "1. Start",
        note: "Pack sprints B Halls; plactus preps Heaven smoke, tmike preps Checkers flash, slyme lurks Garage.",
        pins: {
          dl337:   { x: 52, y: 74, tag: "Checkers 1st" },
          tmike:   { x: 56, y: 74, tag: "Checkers 2nd" },
          plactus: { x: 56, y: 80, tag: "Heaven Smoke" },
          mystic:  { x: 62, y: 80, tag: "B Main 2nd" },
          slyme:   { x: 58, y: 54, tag: "Mid Lurk" }
        }
      },
      {
        label: "2. Execute",
        note: "Heaven smoke + Checkers flash hit; dl337/tmike burst Checkers synced with plactus/mystic B Main.",
        pins: {
          dl337:   { x: 36, y: 74, tag: "Clear Back" },
          tmike:   { x: 42, y: 74, tag: "Trade Site" },
          plactus: { x: 44, y: 80, tag: "Lead B Main" },
          mystic:  { x: 48, y: 81, tag: "Trade Main" },
          slyme:   { x: 48, y: 56, tag: "Break Vent" }
        }
      },
      {
        label: "3. Post-Plant",
        note: "plactus plants safe for B Main; mystic holds Tree/Heaven while slyme cuts Z rotators.",
        pins: {
          dl337:   { x: 30, y: 82, tag: "Headshot" },
          tmike:   { x: 36, y: 76, tag: "Site Cross" },
          plactus: { x: 38, y: 80, tag: "Plant Main" },
          mystic:  { x: 42, y: 82, tag: "Hold Heaven" },
          slyme:   { x: 40, y: 56, tag: "Cut Z/Tree" }
        }
      }
    ]
  },
  "cache-t-default": {
    phases: [
      {
        label: "1. Start",
        note: "slyme throws Z smoke, plactus mollies Whitebox + smokes Hwy, tmike mollies Sandbags + flashes roof.",
        pins: {
          dl337:   { x: 56, y: 50, tag: "Garage 1st" },
          tmike:   { x: 60, y: 48, tag: "Roof Flash" },
          plactus: { x: 62, y: 54, tag: "Hwy Smoke" },
          mystic:  { x: 66, y: 50, tag: "Garage AWP" },
          slyme:   { x: 60, y: 72, tag: "Z Smoke" }
        }
      },
      {
        label: "2. Mid-Round",
        note: "dl337/tmike take Mid and break Vent; mystic posts flashed AWP on Hwy/Z; slyme owns B Main.",
        pins: {
          dl337:   { x: 48, y: 54, tag: "Break Vent" },
          tmike:   { x: 49, y: 48, tag: "Trade Mid" },
          plactus: { x: 54, y: 52, tag: "Mid Pack" },
          mystic:  { x: 58, y: 50, tag: "Pick Hwy/Z" },
          slyme:   { x: 52, y: 78, tag: "Checkers/B" }
        }
      },
      {
        label: "3. Pivot / Split",
        note: "plactus calls 0:52 split: Highway A-split or Vent-to-B crunch off Mid control.",
        pins: {
          dl337:   { x: 46, y: 64, tag: "Vent Drop" },
          tmike:   { x: 44, y: 42, tag: "Hwy Pressure" },
          plactus: { x: 48, y: 50, tag: "Call Split" },
          mystic:  { x: 52, y: 50, tag: "Lock Flank" },
          slyme:   { x: 48, y: 76, tag: "Lurk B" }
        }
      }
    ]
  },
  "cache-t-a-exec": {
    phases: [
      {
        label: "1. Start",
        note: "Pack sets A Main/Squeaky; slyme throws Cross smoke from Mid/Main, plactus preps Quad/Fork molly.",
        pins: {
          dl337:   { x: 50, y: 31, tag: "Squeaky 1st" },
          tmike:   { x: 52, y: 22, tag: "Roof Flash" },
          plactus: { x: 56, y: 22, tag: "Quad Molly" },
          mystic:  { x: 62, y: 24, tag: "A Main AWP" },
          slyme:   { x: 54, y: 44, tag: "Cross Smoke" }
        }
      },
      {
        label: "2. Execute",
        note: "Cross smoke + Quad/Fork molly hit; dl337 bursts Squeaky synced with tmike/plactus A Main swing.",
        pins: {
          dl337:   { x: 34, y: 28, tag: "Clear NBK" },
          tmike:   { x: 38, y: 22, tag: "Swing Main" },
          plactus: { x: 44, y: 22, tag: "Push w/ Bomb" },
          mystic:  { x: 50, y: 22, tag: "Post Truck" },
          slyme:   { x: 44, y: 40, tag: "Lurk Hwy" }
        }
      },
      {
        label: "3. Post-Plant",
        note: "plactus plants safe for A Main; mystic holds Truck/Highway AWP while slyme cuts Mid rotators.",
        pins: {
          dl337:   { x: 26, y: 22, tag: "Hold Quad" },
          tmike:   { x: 34, y: 26, tag: "Hold Fork" },
          plactus: { x: 30, y: 24, tag: "Plant Main" },
          mystic:  { x: 46, y: 22, tag: "AWP Hwy" },
          slyme:   { x: 42, y: 36, tag: "Cut Hwy" }
        }
      }
    ]
  },
  "cache-t-b-split": {
    phases: [
      {
        label: "1. Start",
        note: "slyme + mystic throw A-Main/Squeaky Boost+Quad fake util; Mid trio stages Garage.",
        pins: {
          slyme:   { x: 54, y: 24, tag: "Quad Fake" },
          mystic:  { x: 52, y: 30, tag: "Squeaky Fake" },
          plactus: { x: 58, y: 52, tag: "Z Smoke" },
          dl337:   { x: 54, y: 50, tag: "Vent 1st" },
          tmike:   { x: 56, y: 54, tag: "Vent 2nd" }
        }
      },
      {
        label: "2. Execute",
        note: "plactus smokes Z, trio sprints Vent to Checkers; slyme smokes Heaven as mystic arrives B Main.",
        pins: {
          slyme:   { x: 52, y: 80, tag: "Heaven Smoke" },
          mystic:  { x: 56, y: 78, tag: "Sprint B" },
          plactus: { x: 46, y: 68, tag: "Headshot Mol" },
          dl337:   { x: 40, y: 74, tag: "Out Checkers" },
          tmike:   { x: 44, y: 72, tag: "Flash Check" }
        }
      },
      {
        label: "3. Post-Plant",
        note: "3 Checkers + 2 B Main own Site; plactus plants for B Main while mystic locks Heaven/Tree.",
        pins: {
          slyme:   { x: 44, y: 80, tag: "Hold Main" },
          mystic:  { x: 48, y: 81, tag: "AWP Heaven" },
          plactus: { x: 36, y: 80, tag: "Plant Main" },
          dl337:   { x: 30, y: 82, tag: "Back Site" },
          tmike:   { x: 34, y: 74, tag: "Watch Tree" }
        }
      }
    ]
  },
  "cache-ct-default": {
    phases: [
      {
        label: "1. Start",
        note: "2 A / 1 Mid / 2 B; mystic posts Z/Hwy AWP, tmike smokes Garage/holds Fork, dl337 contests Checkers.",
        pins: {
          plactus: { x: 28, y: 24, tag: "A Quad/Truck" },
          tmike:   { x: 38, y: 31, tag: "Forklift/NBK" },
          mystic:  { x: 40, y: 52, tag: "Mid Z AWP" },
          dl337:   { x: 46, y: 73, tag: "Checkers" },
          slyme:   { x: 33, y: 82, tag: "B Headshot" }
        }
      },
      {
        label: "2. Early Play",
        note: "If Z is smoked, tmike flexes Highway/Whitebox while dl337 watches Vent/Heaven; slyme stalls B.",
        pins: {
          plactus: { x: 26, y: 26, tag: "Mid Flash" },
          tmike:   { x: 42, y: 38, tag: "Flex Hwy" },
          mystic:  { x: 38, y: 50, tag: "Hold Z/Hwy" },
          dl337:   { x: 44, y: 70, tag: "Watch Vent" },
          slyme:   { x: 34, y: 80, tag: "Stall B-Main" }
        }
      },
      {
        label: "3. Fallback / Rotate",
        note: "mystic flexes Truck or B Heaven; anchors stay alive in Truck/Tree for synced retakes.",
        pins: {
          plactus: { x: 20, y: 30, tag: "Truck Live" },
          tmike:   { x: 36, y: 34, tag: "Hwy Cross" },
          mystic:  { x: 26, y: 66, tag: "Flex B/A" },
          dl337:   { x: 26, y: 74, tag: "Heaven Flex" },
          slyme:   { x: 28, y: 70, tag: "Tree Live" }
        }
      }
    ]
  },
  "cache-ct-aggro": {
    phases: [
      {
        label: "1. Start",
        note: "tmike stages Highway, dl337 creeps Checkers to Vent, mystic holds Z, plactus preps Hwy flash.",
        pins: {
          plactus: { x: 32, y: 28, tag: "Hwy Flash" },
          tmike:   { x: 42, y: 38, tag: "Stage Hwy" },
          mystic:  { x: 38, y: 52, tag: "Post Z AWP" },
          dl337:   { x: 46, y: 66, tag: "Creep Vent" },
          slyme:   { x: 33, y: 82, tag: "Solo B Safe" }
        }
      },
      {
        label: "2. Early Play",
        note: "plactus flashes Mid at 1:44; tmike swings Highway/Whitebox while dl337 pinches Vent.",
        pins: {
          plactus: { x: 28, y: 24, tag: "Solo Quad" },
          tmike:   { x: 48, y: 46, tag: "Swing Mid" },
          mystic:  { x: 40, y: 52, tag: "Trade Z" },
          dl337:   { x: 48, y: 58, tag: "Pinch Vent" },
          slyme:   { x: 32, y: 81, tag: "Hold Headshot" }
        }
      },
      {
        label: "3. Fallback / Rotate",
        note: "Take 1 pick or confirm empty Garage; tmike resets Forklift and dl337 resets Checkers.",
        pins: {
          plactus: { x: 28, y: 24, tag: "A Quad" },
          tmike:   { x: 38, y: 32, tag: "Reset Fork" },
          mystic:  { x: 39, y: 52, tag: "Z AWP" },
          dl337:   { x: 46, y: 73, tag: "Reset Check" },
          slyme:   { x: 33, y: 82, tag: "B Anchor" }
        }
      }
    ]
  },
  "cache-ct-a-retake": {
    phases: [
      {
        label: "1. Hold / Sync",
        note: "plactus/tmike live deep Truck/Highway and call Kit/Plant; wait 4-5s for Hwy + Truck sync.",
        pins: {
          plactus: { x: 20, y: 30, tag: "Truck Live" },
          dl337:   { x: 18, y: 36, tag: "Rotate Truck" },
          slyme:   { x: 22, y: 40, tag: "Rotate CT" },
          tmike:   { x: 40, y: 38, tag: "Stage Hwy" },
          mystic:  { x: 42, y: 44, tag: "Hwy AWP" }
        }
      },
      {
        label: "2. Util & Pinch",
        note: "slyme smokes A-Main, plactus mollies Quad + wall flash, tmike mollies Forklift, dl337 HEs Cross.",
        pins: {
          plactus: { x: 22, y: 26, tag: "Molly/Flash" },
          dl337:   { x: 24, y: 30, tag: "HE + Swing" },
          slyme:   { x: 20, y: 34, tag: "Main Smoke" },
          tmike:   { x: 38, y: 34, tag: "Molly Fork" },
          mystic:  { x: 40, y: 38, tag: "AWP Main" }
        }
      },
      {
        label: "3. Defuse & Trade",
        note: "mystic/tmike pinch Highway synced with plactus/dl337 Truck; slyme smokes bomb and defuses.",
        pins: {
          plactus: { x: 26, y: 20, tag: "Clear Quad" },
          dl337:   { x: 32, y: 24, tag: "Clear NBK" },
          slyme:   { x: 28, y: 24, tag: "Kit Defuse" },
          tmike:   { x: 35, y: 30, tag: "Trade Fork" },
          mystic:  { x: 38, y: 34, tag: "Lock Squeaky" }
        }
      }
    ]
  },
  "cache-ct-b-retake": {
    phases: [
      {
        label: "1. Hold / Sync",
        note: "slyme/dl337 live deep Tree/Heaven and call Kit/Plant; wait 4-5s for 3-lane sync.",
        pins: {
          slyme:   { x: 26, y: 66, tag: "Tree Live" },
          plactus: { x: 30, y: 64, tag: "Rotate Tree" },
          dl337:   { x: 42, y: 66, tag: "Stage Check" },
          tmike:   { x: 20, y: 72, tag: "Stage Heaven" },
          mystic:  { x: 22, y: 76, tag: "Heaven AWP" }
        }
      },
      {
        label: "2. Util & Pinch",
        note: "slyme smokes B-Main, tmike mollies Headshot, plactus mollies Default + flash, dl337 HEs Heaven.",
        pins: {
          slyme:   { x: 28, y: 70, tag: "B-Main Smoke" },
          plactus: { x: 30, y: 68, tag: "Molly/Flash" },
          dl337:   { x: 42, y: 72, tag: "HE + Check" },
          tmike:   { x: 24, y: 76, tag: "Molly HS" },
          mystic:  { x: 22, y: 74, tag: "Railing AWP" }
        }
      },
      {
        label: "3. Defuse & Trade",
        note: "mystic/tmike drop Heaven synced with plactus/slyme Tree and dl337 Checkers; slyme sticks defuse.",
        pins: {
          slyme:   { x: 34, y: 79, tag: "Kit Defuse" },
          plactus: { x: 32, y: 74, tag: "Trade Tree" },
          dl337:   { x: 40, y: 76, tag: "Pinch Check" },
          tmike:   { x: 29, y: 82, tag: "Clear HS" },
          mystic:  { x: 24, y: 75, tag: "Lock B-Main" }
        }
      }
    ]
  },

  // =========================================================================
  // NUKE (8 Strats: 4 T + 4 CT)
  // =========================================================================
  "nuke-t-pistol": {
    phases: [
      {
        label: "1. Start",
        note: "All 5 sprint Lobby to Radio; tmike primes Trophy pop-flash for dl337 Ramp entry.",
        pins: {
          dl337:   { x: 46, y: 34, tag: "Radio 1st" },
          tmike:   { x: 42, y: 36, tag: "Trophy Flash" },
          plactus: { x: 38, y: 38, tag: "Bomb Carrier" },
          mystic:  { x: 34, y: 40, tag: "Radio 4th" },
          slyme:   { x: 30, y: 44, tag: "Watch Flank" }
        }
      },
      {
        label: "2. Execute",
        note: "dl337 + tmike burst Ramp off flash to clear Headshot/Big Box; pack drops down to B.",
        pins: {
          dl337:   { x: 58, y: 30, tag: "Clear Ramp" },
          tmike:   { x: 54, y: 32, tag: "Trade HS" },
          plactus: { x: 52, y: 34, tag: "Drop B" },
          mystic:  { x: 48, y: 34, tag: "Follow Tight" },
          slyme:   { x: 44, y: 36, tag: "Double Smoke" }
        }
      },
      {
        label: "3. Post-Plant",
        note: "slyme smokes Double Doors, plactus plants behind Silo; mystic holds Ramp/Control Room.",
        pins: {
          dl337:   { x: 52, y: 40, tag: "Hold Dark" },
          tmike:   { x: 58, y: 42, tag: "Hold Single" },
          plactus: { x: 54, y: 44, tag: "Plant Silo" },
          mystic:  { x: 57, y: 33, tag: "Hold Ramp" },
          slyme:   { x: 62, y: 46, tag: "Smoke Double" }
        }
      }
    ]
  },
  "nuke-t-default": {
    phases: [
      {
        label: "1. Start",
        note: "slyme + plactus throw Outside Cross Smoke 1 and 2 from T-Spawn/Roof; mystic posts Silo/T-Red.",
        pins: {
          slyme:   { x: 26, y: 54, tag: "Cross Smoke 1" },
          plactus: { x: 32, y: 56, tag: "Cross Smoke 2" },
          mystic:  { x: 40, y: 72, tag: "T-Red AWP" },
          dl337:   { x: 48, y: 74, tag: "Yard 1st" },
          tmike:   { x: 44, y: 76, tag: "Garage Flash" }
        }
      },
      {
        label: "2. Mid-Round",
        note: "dl337 + tmike cross smoke wall into Secret; slyme lurks Lobby/Ramp while plactus reads rotates.",
        pins: {
          slyme:   { x: 36, y: 38, tag: "Lobby Lurk" },
          plactus: { x: 38, y: 48, tag: "Hut/Lobby" },
          mystic:  { x: 44, y: 72, tag: "Lock Yard" },
          dl337:   { x: 72, y: 66, tag: "Clear Secret" },
          tmike:   { x: 68, y: 68, tag: "Trade Secret" }
        }
      },
      {
        label: "3. Pivot / Split",
        note: "plactus calls 0:48 branch: B Split (Secret + Ramp) or fast Vent pop up to A.",
        pins: {
          slyme:   { x: 46, y: 34, tag: "Ramp Split" },
          plactus: { x: 44, y: 46, tag: "Call Branch" },
          mystic:  { x: 52, y: 72, tag: "Hold Outside" },
          dl337:   { x: 64, y: 54, tag: "Vents / B" },
          tmike:   { x: 68, y: 58, tag: "Trade Lower" }
        }
      }
    ]
  },
  "nuke-t-a-exec": {
    phases: [
      {
        label: "1. Start",
        note: "slyme + plactus throw Outside smoke wall; mystic pressures Yard/Main while dl337/tmike cross Secret.",
        pins: {
          slyme:   { x: 28, y: 52, tag: "Wall Smoke 1" },
          plactus: { x: 34, y: 50, tag: "Wall Smoke 2" },
          mystic:  { x: 44, y: 72, tag: "Yard Press" },
          dl337:   { x: 56, y: 74, tag: "Cross Secret" },
          tmike:   { x: 52, y: 75, tag: "Secret 2nd" }
        }
      },
      {
        label: "2. Execute",
        note: "slyme smokes Main/Heaven, plactus flashes Skylight + bursts Hut synced with dl337/tmike Vent pop.",
        pins: {
          slyme:   { x: 40, y: 42, tag: "Main Smoke" },
          plactus: { x: 48, y: 48, tag: "Burst Hut" },
          mystic:  { x: 58, y: 66, tag: "Pinch Main" },
          dl337:   { x: 56, y: 50, tag: "Pop Vent 1st" },
          tmike:   { x: 58, y: 52, tag: "Trade Heaven" }
        }
      },
      {
        label: "3. Post-Plant",
        note: "plactus plants A; mystic punishes Main/Heaven rotators while slyme watches Lobby/Ramp flank.",
        pins: {
          slyme:   { x: 42, y: 38, tag: "Watch Ramp" },
          plactus: { x: 52, y: 48, tag: "Plant A" },
          mystic:  { x: 60, y: 60, tag: "AWP Main" },
          dl337:   { x: 54, y: 44, tag: "Hold Hut" },
          tmike:   { x: 60, y: 48, tag: "Hold Heaven" }
        }
      }
    ]
  },
  "nuke-t-b-split": {
    phases: [
      {
        label: "1. Start",
        note: "slyme + plactus throw Outside Red-Wall smokes; mystic fires Yard spam to pull Heaven/Vent CTs.",
        pins: {
          slyme:   { x: 28, y: 54, tag: "Red Wall 1" },
          plactus: { x: 34, y: 52, tag: "Red Wall 2" },
          mystic:  { x: 44, y: 72, tag: "Sell Yard" },
          dl337:   { x: 36, y: 42, tag: "Walk Lobby" },
          tmike:   { x: 32, y: 44, tag: "Lobby 2nd" }
        }
      },
      {
        label: "2. Execute",
        note: "4-man walks silently Radio to Ramp; plactus flashes Trophy, dl337/tmike clear solo Ramp anchor.",
        pins: {
          slyme:   { x: 44, y: 36, tag: "Follow Ramp" },
          plactus: { x: 48, y: 34, tag: "Trophy Flash" },
          mystic:  { x: 56, y: 70, tag: "Yard Lurk" },
          dl337:   { x: 58, y: 30, tag: "Clear Ramp" },
          tmike:   { x: 54, y: 32, tag: "Trade HS" }
        }
      },
      {
        label: "3. Post-Plant",
        note: "Pack drops Lower B; tmike mollies Dark, slyme smokes Double, plactus plants Silo, mystic locks Secret.",
        pins: {
          slyme:   { x: 62, y: 46, tag: "Double Smoke" },
          plactus: { x: 54, y: 44, tag: "Plant Silo" },
          mystic:  { x: 68, y: 66, tag: "Secret Flank" },
          dl337:   { x: 52, y: 38, tag: "Hold Window" },
          tmike:   { x: 56, y: 40, tag: "Molly Dark" }
        }
      }
    ]
  },
  "nuke-ct-default": {
    phases: [
      {
        label: "1. Start",
        note: "2 Outside / 2 A / 1 Ramp; mystic posts Garage AWP, dl337 supports Yard, slyme mollies Ramp.",
        pins: {
          slyme:   { x: 57, y: 32, tag: "Ramp Anchor" },
          plactus: { x: 65, y: 47, tag: "A Heaven" },
          tmike:   { x: 55, y: 49, tag: "A Site/Hut" },
          dl337:   { x: 63, y: 68, tag: "Outside Sup" },
          mystic:  { x: 72, y: 66, tag: "Garage AWP" }
        }
      },
      {
        label: "2. Early Play",
        note: "slyme stalls Ramp solo; plactus supports Yard with flash; tmike preps fast Vent drop.",
        pins: {
          slyme:   { x: 58, y: 30, tag: "Stall Ramp" },
          plactus: { x: 64, y: 48, tag: "Yard Flash" },
          tmike:   { x: 56, y: 50, tag: "Ready Vent" },
          dl337:   { x: 60, y: 64, tag: "Main/Mini" },
          mystic:  { x: 72, y: 64, tag: "Hold Yard" }
        }
      },
      {
        label: "3. Fallback / Rotate",
        note: "If Outside wall lands, mystic drops Secret, dl337 falls Mini/Main, tmike drops Vent to B.",
        pins: {
          slyme:   { x: 60, y: 34, tag: "Ramp Live" },
          plactus: { x: 65, y: 46, tag: "Heaven Live" },
          tmike:   { x: 58, y: 46, tag: "Vent Drop" },
          dl337:   { x: 60, y: 58, tag: "Fall Main" },
          mystic:  { x: 70, y: 62, tag: "Drop Secret" }
        }
      }
    ]
  },
  "nuke-ct-aggro": {
    phases: [
      {
        label: "1. Start",
        note: "dl337 creeps Outside/Secret edge, mystic posts Garage AWP, plactus lines up Heaven Yard flash.",
        pins: {
          slyme:   { x: 57, y: 31, tag: "Ramp Passive" },
          plactus: { x: 65, y: 48, tag: "Yard Flash" },
          tmike:   { x: 54, y: 48, tag: "Solo A Hold" },
          dl337:   { x: 64, y: 68, tag: "Stage Yard" },
          mystic:  { x: 72, y: 66, tag: "Garage AWP" }
        }
      },
      {
        label: "2. Early Play",
        note: "plactus flashes Yard at 1:44; dl337 swings Red Box while mystic holds Silo/T-Red trade angle.",
        pins: {
          slyme:   { x: 58, y: 30, tag: "Listen Radio" },
          plactus: { x: 64, y: 47, tag: "Anchor Upper" },
          tmike:   { x: 55, y: 49, tag: "Watch Hut" },
          dl337:   { x: 56, y: 70, tag: "Swing Red" },
          mystic:  { x: 70, y: 68, tag: "Trade Silo" }
        }
      },
      {
        label: "3. Fallback / Rotate",
        note: "Grab 1 pick or confirm empty Yard; dl337 falls cleanly back to Main/Mini.",
        pins: {
          slyme:   { x: 57, y: 32, tag: "Ramp Anchor" },
          plactus: { x: 65, y: 47, tag: "A Heaven" },
          tmike:   { x: 56, y: 50, tag: "A Site/Vent" },
          dl337:   { x: 60, y: 58, tag: "Fall Mini" },
          mystic:  { x: 72, y: 66, tag: "Garage AWP" }
        }
      }
    ]
  },
  "nuke-ct-a-retake": {
    phases: [
      {
        label: "1. Hold / Sync",
        note: "plactus lives deep Heaven/Locker and calls Kit/Plant; wait 4-5s for Main + Heaven sync.",
        pins: {
          plactus: { x: 66, y: 46, tag: "Heaven Live" },
          tmike:   { x: 64, y: 42, tag: "Stage Hell" },
          slyme:   { x: 60, y: 40, tag: "Rotate Hell" },
          dl337:   { x: 62, y: 60, tag: "Stage Main" },
          mystic:  { x: 66, y: 62, tag: "Main AWP" }
        }
      },
      {
        label: "2. Util & Pinch",
        note: "slyme smokes Hut, tmike mollies Squeaky, plactus mollies Default + skybox flash, dl337 HEs Main.",
        pins: {
          plactus: { x: 63, y: 47, tag: "Skybox Flash" },
          tmike:   { x: 60, y: 44, tag: "Molly Squeak" },
          slyme:   { x: 59, y: 54, tag: "Hut Smoke" },
          dl337:   { x: 58, y: 56, tag: "HE + Main" },
          mystic:  { x: 62, y: 58, tag: "AWP Hut" }
        }
      },
      {
        label: "3. Defuse & Trade",
        note: "plactus drops Heaven synced with dl337/mystic Main and tmike Hell; slyme sticks defuse.",
        pins: {
          plactus: { x: 58, y: 47, tag: "Drop Heaven" },
          tmike:   { x: 52, y: 45, tag: "Clear Squeak" },
          slyme:   { x: 54, y: 48, tag: "Kit Defuse" },
          dl337:   { x: 50, y: 50, tag: "Clear Hut" },
          mystic:  { x: 59, y: 56, tag: "Lock Doors" }
        }
      }
    ]
  },
  "nuke-ct-b-retake": {
    phases: [
      {
        label: "1. Hold / Sync",
        note: "slyme lives deep Ramp/Hell and calls Kit/Plant (instant save if down 2+); sync Vent + Ramp.",
        pins: {
          slyme:   { x: 60, y: 30, tag: "Ramp Live" },
          plactus: { x: 62, y: 34, tag: "Kit / Smoke" },
          dl337:   { x: 60, y: 36, tag: "Stage Single" },
          tmike:   { x: 58, y: 48, tag: "Stage Vent" },
          mystic:  { x: 68, y: 54, tag: "Secret AWP" }
        }
      },
      {
        label: "2. Util & Pinch",
        note: "plactus seals Ramp/Single, tmike mollies Dark, dl337 mollies Default + HEs Double; slyme flashes Ramp.",
        pins: {
          slyme:   { x: 58, y: 32, tag: "Ramp Flash" },
          plactus: { x: 59, y: 36, tag: "Seal Smoke" },
          dl337:   { x: 58, y: 39, tag: "HE + Swing" },
          tmike:   { x: 56, y: 46, tag: "Drop Vent" },
          mystic:  { x: 64, y: 49, tag: "AWP Double" }
        }
      },
      {
        label: "3. Defuse & Trade",
        note: "tmike drops Vent synced with slyme/dl337 Single and mystic Double; plactus sticks defuse.",
        pins: {
          slyme:   { x: 54, y: 38, tag: "Clear Window" },
          plactus: { x: 54, y: 44, tag: "Kit Defuse" },
          dl337:   { x: 50, y: 42, tag: "Clear Tuns" },
          tmike:   { x: 52, y: 46, tag: "Clear Dark" },
          mystic:  { x: 62, y: 48, tag: "Lock Decon" }
        }
      }
    ]
  }
};
