// ============================================================
// data.js — ALL the fake data for your prototype lives here.
//
// There is no database. Everything below is made up, and that is
// on purpose: never put real people's names, emails, phone numbers
// or addresses in this file.
//
// To change what appears on the Explore page, edit LISTINGS.
// Each item is one card. Keep the same fields (id, name, category,
// description) or ask Copilot to add new ones everywhere they're needed.
// ============================================================

const STARTUP = {
  name: "NorthLine OL",
  tagline: "Pro-level offensive line development for U SPORTS athletes.",
  pitch: "NorthLine OL gives Canadian university offensive linemen the focused coaching, measurable testing, and competitive reps they need to perform at the CFL combine."
};

const LISTINGS = [
  { id: 1, name: "Combine Readiness Assessment", category: "Testing", description: "Baseline measurements for strength, speed, agility, and position-specific movement." },
  { id: 2, name: "Pass Protection Lab", category: "Technique", description: "Repetition-based coaching for hand placement, leverage, footwork, and recovery." },
  { id: 3, name: "Run Blocking School", category: "Technique", description: "Drive blocks, reach steps, double teams, and zone concepts taught at game speed." },
  { id: 4, name: "CFL Combine Drill Prep", category: "Combine", description: "Practice for the 40-yard dash, 3-cone, short shuttle, bench, and position drills." },
  { id: 5, name: "Live OL Competition", category: "Competition", description: "Controlled one-on-one and team periods that build confidence under pressure." },
  { id: 6, name: "Film Review Session", category: "Film", description: "Individual video analysis with actionable adjustments for technique and decision-making." },
  { id: 7, name: "Eight-Week Combine Camp", category: "Training Camp", description: "A progressive training camp combining strength, speed, technique, testing, and recovery." },
  { id: 8, name: "Private Lineman Session", category: "Coaching", description: "One-on-one coaching tailored to a player's technique, combine goals, and evaluation targets." }
];

const NETWORK_EFFECTS = [
  {
    users: "10 users",
    drills: "24 shared drills",
    coaches: "3 coaches",
    competitions: "1 local session",
    description: "A small group can access basic drills, but has limited competition and review variety."
  },
  {
    users: "10,000 users",
    drills: "240 shared drills",
    coaches: "120 coaches",
    competitions: "50 sessions across Canada",
    description: "A large community creates more drills, stronger peer competition, more film comparisons, and broader access to coaches."
  }
];

const TRAINING_RECOMMENDATIONS = {
  "combine": {
    title: "CFL Combine Preparation Plan",
    drills: ["CFL combine drill practice", "40-yard dash mechanics", "Short shuttle and 3-cone work", "Position-specific testing"],
    description: "Focus on measurable combine performance with consistent testing and recovery."
  },
  "pass-protection": {
    title: "Pass Protection Plan",
    drills: ["Set fundamentals", "Mirror and redirect drill", "Punch timing and hand placement", "Live pass-rush competition"],
    description: "Build repeatable sets, balance, and the ability to reset under pressure."
  },
  "run-blocking": {
    title: "Run Blocking Plan",
    drills: ["First-step and drive work", "Double-team coordination", "Reach and pull technique", "Film study"],
    description: "Improve power, angles, communication, and finishing at the block."
  },
  "general": {
    title: "Complete Offensive Line Plan",
    drills: ["Movement assessment", "Pass protection fundamentals", "Run blocking fundamentals", "Live competition"],
    description: "Develop a balanced technical base before specializing for combine preparation."
  }
};
