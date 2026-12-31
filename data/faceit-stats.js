window.STRATBOOK_DATA = window.STRATBOOK_DATA || {};

window.STRATBOOK_DATA.faceitAudit = {
  teamName: "Bucees Bandits",
  division: "ESEA League Season 60 (Open 1-8)",
  auditDate: "2026-12-30",
  teamPageUrl: "https://www.faceit.com/en/team-home/62c8b679-a216-4703-9c7d-4d036685d81a/overview",
  biggestLeak: {
    title: "Team-Wide Deaths Traded: 13.0% to 17.8% (Target: 25%+)",
    summary: "Every player on the roster is taking isolated dry duels without a teammate within 1.5 seconds to swing for the refrag.",
    fix: "Enforce the Buddy Rule on every T-side round: dL337 NEVER enters a choke without txm1ke within 1.5s behind him, and mystic7 gets the first flashed opening AWP duel before the rifle pack commits."
  },
  vetoPlan: [
    {
      tier: "Core 3 Home Maps",
      badge: "PICK FIRST",
      color: "#22c55e",
      maps: ["Cache", "Ancient", "Dust II"],
      evidence: "Cache (40-57% across all 5), Ancient (50-60% for mystic7/txm1ke/dL337), Dust II (highest team reps, 50% slyme5).",
      action: "Lock your 4 T strats + 4 CT setups on these 3 maps first in Week 1-2."
    },
    {
      tier: "Sleeper Pick",
      badge: "WEEK 3",
      color: "#38bdf8",
      maps: ["Nuke"],
      evidence: "Plactusss 66.7%, slyme5 50%, dL337 52.6% all-time (86.9 ADR). Do NOT permaban Nuke!",
      action: "Turn Nuke into a surprise ESEA Open punisher map once Core 3 are locked."
    },
    {
      tier: "Rebuild Before Picking",
      badge: "DRILL FIRST",
      color: "#f59e0b",
      maps: ["Mirage", "Inferno"],
      evidence: "Inferno is 0-25% across all 5 in S10; Mirage is 25% for 3 players (0 games for slyme5).",
      action: "Ban Inferno in early Season 60 vetoes until Banana utility and A retakes are drilled."
    },
    {
      tier: "#1 Permaban",
      badge: "PERMABAN",
      color: "#ef4444",
      maps: ["Anubis"],
      evidence: "0-4 games each in S10 + brand-new Jan 2026 Mid/Drop overhaul.",
      action: "Permaban Anubis in Season 60 so the team focuses 100% on 6 maps instead of 7."
    }
  ],
  proServers: [
    { name: "Pracc.com (Multi-CFG FFA DM)", url: "https://play.pracc.com/", cost: "Free", bestFor: "Tier 1 pro standard Multi-CFG FFA Deathmatch (Pistols -> Rifles -> HS-Only)." },
    { name: "WarmupServer.net", url: "https://warmupserver.net/", cost: "Free", bestFor: "Zero-clutter Rifles Only, Pistols Only, and HS-Only FFA Deathmatch." },
    { name: "Xplay.gg", url: "https://xplay.gg/", cost: "Free Tier", bestFor: "NA Retakes, Executes, FFA DM, 1v1 Duels, and Surf/KZ movement." },
    { name: "Cybershoke", url: "https://cybershoke.net/", cost: "Free Tier", bestFor: "NA Retakes, Executes, and Multi-CFG Deathmatch servers." }
  ],
  players: {
    plactus: {
      handle: "Plactusss",
      profileUrl: "https://www.faceit.com/en/players/Plactusss/cs2/matchmaking",
      level: 8,
      elo: 1564,
      peakElo: 1892,
      matchesS10: 17,
      winRateS10: "35.3% (S7: 51%)",
      kd: "0.84 (S7: 0.95)",
      adr: "69.0",
      hs: "38% (S7: 47%)",
      openingPct: "38.5%",
      utilDmg: "4.6",
      tradedPct: "17.8%",
      clutches: "5 S10 (37 in S7)",
      strength: "Highest ELO ceiling on the roster (Level 8, former Level 9 / 1,892) and elite late-round clutch sense (37 clutches in S7).",
      leak: "Taking too many early opening duels in S10 (38.5% opening success), which hurts mid-round calling when dying first.",
      fix: "Play 2nd/3rd in the T pack and stay alive past 1:15 to read rotates and close 2v2s. Run 10 min Aim Botz daily to restore 47% HS.",
      dailyDrill: "10m Aim Botz (1-taps) -> 10m Pracc/WarmupServer FFA DM -> 5m review IGL 4-Check & trigger words."
    },
    mystic: {
      handle: "mystic7",
      profileUrl: "https://www.faceit.com/en/players/mystic7/cs2/matchmaking",
      level: 6,
      elo: 1288,
      peakElo: 1610,
      matchesS10: 50,
      winRateS10: "44.0%",
      kd: "0.93",
      adr: "75.0",
      hs: "17% (368 AWP K)",
      openingPct: "54.0%",
      utilDmg: "5.0",
      tradedPct: "16.0%",
      clutches: "18",
      strength: "54.0% opening kill success (118 FK) and 57.9% flash success (team-high!). Genuine opening weapon for ESEA Open.",
      leak: "Overall K/D (0.93) lags behind elite opening rate due to re-peeking after first pick and weaker rifle/eco rounds (17% HS).",
      fix: "Give mystic7 the first flashed AWP duel on T defaults, enforce '1 pick and fall back' on CT, and add 5m/day AK/M4 Recoil Master.",
      dailyDrill: "5m Recoil Master (AK/M4 for eco/force rounds) -> 10m Aim Botz AWP flicks + Deagle -> 10m FFA DM."
    },
    tmike: {
      handle: "txm1ke",
      profileUrl: "https://www.faceit.com/en/players/txm1ke/cs2/matchmaking",
      level: 5,
      elo: 1183,
      peakElo: 1451,
      matchesS10: 47,
      winRateS10: "42.6%",
      kd: "0.97 (L30: 0.98)",
      adr: "75.1",
      hs: "45%",
      openingPct: "47.4%",
      utilDmg: "5.9",
      tradedPct: "15.3%",
      clutches: "17",
      strength: "Most consistent rifler on the roster: team-high K/D (0.97 / 0.98 L30), team-high HS% (45%), and 5.9 util dmg/rd.",
      leak: "Only 15.3% deaths traded and 46% consistency across maps.",
      fix: "Stay glued within 1.5s of dL337 as dedicated 2nd-in trade fragger on T-side, and take high-action Mid/Connector rotator spots on CT.",
      dailyDrill: "5m Aim_Rush / Aim Botz -> 10m Multi-CFG FFA DM -> 5m setpos.gg Prefire on Core 3 maps."
    },
    dl337: {
      handle: "dL337",
      profileUrl: "https://www.faceit.com/en/players/dL337/cs2/matchmaking",
      level: 2,
      elo: 744,
      peakElo: 1125,
      matchesS10: 47,
      winRateS10: "38.3%",
      kd: "0.89 (L30: 0.93)",
      adr: "79.7 (L30: 82.4)",
      hs: "41% (L30: 44%)",
      openingPct: "34.5%",
      utilDmg: "8.2",
      tradedPct: "15.5%",
      clutches: "15",
      strength: "Team-high ADR (79.7 / 82.4 L30), team-high RWS (10.22), team-high K/R (0.74 L30), and team-high Util Dmg/Rd (8.2) in ~1,211 avg ELO lobbies.",
      leak: "34.5% opening kill success and 15.5% deaths traded from taking solo dry-peeks before flashes pop and before txm1ke is in trade range.",
      fix: "Ban dry-peeking: call 'txm1ke with me, Plactusss flash' before every swing. Leverage 8.2 util dmg/rd on CT HE/molly combos.",
      dailyDrill: "10m setpos.gg / 5E_Prac Prefire (push opening % to 45%+) -> 10m FFA DM -> 5m Recoil Master."
    },
    slyme: {
      handle: "slyme5",
      profileUrl: "https://www.faceit.com/en/players/slyme5/cs2/matchmaking",
      level: 2,
      elo: 674,
      peakElo: 1271,
      matchesS10: 24,
      winRateS10: "37.5%",
      kd: "0.93",
      adr: "67.7",
      hs: "39%",
      openingPct: "37.6%",
      utilDmg: "3.1",
      tradedPct: "13.0%",
      clutches: "13",
      strength: "Tied for 2nd-highest K/D (0.93) and 13 clutches won in just 24 matches in ~1,147 avg ELO lobbies. Calm anchor temperament.",
      leak: "3.1 util dmg/rd (lowest on team for a Utility role) and 13.0% deaths traded (classic passive lurk isolation).",
      fix: "Lock in 4 mandatory lineups per map on csnades.gg, throw active CT stall mollies/HEs, and activate T lurks ONLY on pack contact.",
      dailyDrill: "5m csnades.gg / exec prac (4 mandatory smokes/mollies) -> 10m Yprac Defense (anchor holds) -> 10m Retakes."
    }
  }
};
