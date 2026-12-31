export const DOMAINS = [
  "Economics","Resource Management","Culture","Authority","Nation",
  "Foreign Policy","Technology","Social Control","Territorial Organization",
  "Philosophical Values","Ethical Values","Praxis","Metaphysical Outlook",
  "Political Economy","Individualism vs Communitarianism","Equality and Hierarchy",
  "Governance and Democracy","Historical Outlook","Environmental Philosophy","Political Change"
];

/* The seven positions on every domain scale, lowest first. */
export const SCALE_POSITIONS = [-5, -2.5, -1.2, 0, 1.2, 2.5, 5];

/* One label per position, per domain. */
export const DOMAIN_SCALE_LABELS = {
  "Economics": [
    "Collective / state ownership", "Broad public ownership", "Public services in a mixed economy", "Mixed organisation", "Market economy with public services", "Lightly regulated markets", "Private-market organisation"
  ],
  "Resource Management": [
    "Common / public stewardship", "Strong public stewardship", "Leaning to public stewardship", "Shared governance", "Leaning to market allocation", "Strong market allocation orientation", "Market allocation"
  ],
  "Culture": [
    "Pluralist / change-oriented", "Strongly open to cultural change", "Moderately open to cultural change", "Mixed cultural outlook", "Moderately traditional", "Strongly traditional", "Traditional / continuity-oriented"
  ],
  "Authority": [
    "Anti-authoritarian", "Strongly limited authority", "Moderately limited authority", "Distributed authority", "Moderately strong central authority", "Strong central authority", "Centralised authority"
  ],
  "Nation": [
    "Cosmopolitan", "Strongly internationalist", "Moderately internationalist", "Civic / mixed national outlook", "Moderate national priority", "Firm national priority", "Strong national priority"
  ],
  "Foreign Policy": [
    "Non-interventionist", "Strong preference for restraint", "Cautious / restraint-leaning", "Selective engagement", "Active engagement", "Strongly assertive", "Assertive / interventionist"
  ],
  "Technology": [
    "Technological restraint", "Strong technological caution", "Moderate technological caution", "Conditional adoption", "Moderately technology-positive", "Strongly technology-positive", "Acceleration / techno-optimism"
  ],
  "Social Control": [
    "Maximum personal liberty", "Strong civil-libertarian leaning", "Moderate civil-libertarian leaning", "Balanced regulation", "Moderate social regulation", "Firm social regulation", "Strong social regulation"
  ],
  "Territorial Organization": [
    "Local autonomy", "Strong decentralisation", "Moderate decentralisation", "Federal / shared powers", "Moderate centralisation", "Strong centralisation", "Centralised state"
  ],
  "Philosophical Values": [
    "Sceptical of universal reason", "Strongly sceptical of rationalism", "Moderately sceptical of rationalism", "Mixed philosophical outlook", "Moderately rationalist", "Strongly rationalist", "Rationalist"
  ],
  "Ethical Values": [
    "Self-interest / ends justify means", "Strongly self-regarding or ends-focused", "Somewhat self-regarding or ends-focused", "Mixed ethical priorities", "Moderate equal moral concern", "Strong equal moral concern", "Altruistic / equal moral concern"
  ],
  "Praxis": [
    "Decentralised / extra-institutional", "Strong preference for action outside institutions", "Leaning to action outside institutions", "Mixed methods", "Leaning to organised institutional action", "Strong preference for institutional action", "Institutional / organised action"
  ],
  "Metaphysical Outlook": [
    "Materialist / secular", "Strongly secular", "Moderately secular", "Plural / mixed foundations", "Moderately spiritual foundations", "Strongly spiritual foundations", "Spiritual / transcendent foundations"
  ],
  "Political Economy": [
    "Anti-capitalist / social ownership", "Strongly critical of private capital", "Moderately critical of private capital", "Mixed political economy", "Moderately favourable to private capital", "Strongly market-oriented", "Market-centred / private capital"
  ],
  "Individualism vs Communitarianism": [
    "Individualist", "Strongly individualist-leaning", "Moderately individualist-leaning", "Balanced", "Moderately communitarian-leaning", "Strongly communitarian-leaning", "Communitarian"
  ],
  "Equality and Hierarchy": [
    "Egalitarian", "Strongly egalitarian-leaning", "Moderately egalitarian-leaning", "Mixed / qualified hierarchy", "Moderate acceptance of hierarchy", "Strong acceptance of hierarchy", "Hierarchical"
  ],
  "Governance and Democracy": [
    "Autocratic / elite rule", "Strong preference for elite rule", "Leaning to elite or guided rule", "Mixed governance", "Leaning to popular rule", "Strongly democratic", "Democratic / popular rule"
  ],
  "Historical Outlook": [
    "Restorative / cyclical", "Strongly restorative or cyclical", "Somewhat restorative or cyclical", "Contingent / mixed", "Cautiously progressive", "Strongly progressive", "Progressive view of history"
  ],
  "Environmental Philosophy": [
    "Ecocentric / limits-focused", "Strongly limits-focused", "Moderately limits-focused", "Sustainability / balance", "Moderately human-centred", "Strongly growth-oriented", "Growth / human-centred"
  ],
  "Political Change": [
    "Revolutionary transformation", "Radical structural change", "Reforming / change-leaning", "Gradual / mixed change", "Cautious / continuity-leaning", "Strong defence of continuity", "Preservation / restoration"
  ]
};

/* Label of the position nearest to a score. An exact halfway score takes the
   position closer to zero. Only the label uses this: scores are never changed. */
export function scaleLabel(domain, score) {
  const distances = SCALE_POSITIONS.map(p => Math.abs(score - p));
  const nearest = Math.min(...distances);
  const tied = SCALE_POSITIONS.map((p, i) => i)
    .filter(i => distances[i] - nearest < 1e-9)
    .sort((a, b) => Math.abs(SCALE_POSITIONS[a]) - Math.abs(SCALE_POSITIONS[b]));
  return DOMAIN_SCALE_LABELS[domain][tied[0]];
}

/* "+1.80", "-4.20", "0.00" */
export function formatScore(score) {
  const text = score.toFixed(2);
  if (text === "-0.00") return "0.00";
  return score > 0 && text !== "0.00" ? `+${text}` : text;
}

export const PERIOD_YEARS = {enlightenment:[1680,1789],industrial:[1760,1840],revolutions:[1789,1871],empires:[1871,1914],interwar:[1914,1939],ww2:[1939,1945],coldwar:[1947,1991],contemporary:[1991,9999]};

export const OTHER_LABEL = "Other Ideologies and Political Movements";

/* HISTORICAL PERIODS */
export const periods = [
  {key:"enlightenment", name:"The Enlightenment (≈ 1680–1789)"},
  {key:"industrial", name:"Industrial Revolution (≈ 1760–1840)"},
  {key:"revolutions", name:"Age of Revolutions (≈ 1789–1871)"},
  {key:"empires", name:"Age of Empires (1871–1914)"},
  {key:"interwar", name:"World War I & Interwar Period (1914–1939)"},
  {key:"ww2", name:"World War II (1939–1945)"},
  {key:"coldwar", name:"Cold War (1947–1991)"},
  {key:"contemporary", name:"Contemporary Age (1991–present)"}
];
