export const DOMAINS = [
  "Economics","Resource Management","Culture","Authority","Nation",
  "Foreign Policy","Technology","Social Control","Territorial Organization",
  "Philosophical Values","Ethical Values","Praxis","Metaphysical Outlook",
  "Political Economy","Individualism vs Communitarianism","Equality and Hierarchy",
  "Governance and Democracy","Historical Outlook","Environmental Philosophy","Political Change"
];

export const DOMAIN_SCALE_LABELS = {
  "Economics": ["Collective / state ownership", "Mixed organisation", "Private-market orientation"],
  "Resource Management": ["Common / public stewardship", "Shared governance", "Market allocation"],
  "Culture": ["Pluralist / change-oriented", "Mixed cultural outlook", "Traditional / continuity-oriented"],
  "Authority": ["Anti-authoritarian", "Distributed authority", "Centralised authority"],
  "Nation": ["Cosmopolitan", "Civic / mixed national outlook", "Strong national priority"],
  "Foreign Policy": ["Non-interventionist", "Selective engagement", "Assertive / interventionist"],
  "Technology": ["Technological restraint", "Conditional adoption", "Acceleration / techno-optimism"],
  "Social Control": ["Maximum personal liberty", "Balanced regulation", "Strong social regulation"],
  "Territorial Organization": ["Local autonomy", "Federal / shared powers", "Centralised state"],
  "Philosophical Values": ["Sceptical of universal reason", "Mixed philosophical outlook", "Rationalist"],
  "Ethical Values": ["Self-interest / ends justify means", "Mixed ethical priorities", "Altruistic / equal moral concern"],
  "Praxis": ["Decentralised / extra-institutional", "Mixed methods", "Institutional / organised action"],
  "Metaphysical Outlook": ["Materialist / secular", "Plural / mixed foundations", "Spiritual / transcendent foundations"],
  "Political Economy": ["Anti-capitalist / social ownership", "Mixed political economy", "Market-centred / private capital"],
  "Individualism vs Communitarianism": ["Individualist", "Balanced", "Communitarian"],
  "Equality and Hierarchy": ["Egalitarian", "Mixed / qualified hierarchy", "Hierarchical"],
  "Governance and Democracy": ["Autocratic / elite rule", "Mixed governance", "Democratic / popular rule"],
  "Historical Outlook": ["Restorative / cyclical", "Contingent / mixed", "Progressive view of history"],
  "Environmental Philosophy": ["Ecocentric / limits-focused", "Sustainability / balance", "Growth / human-centred"],
  "Political Change": ["Revolutionary transformation", "Gradual / mixed change", "Preservation / restoration"]
};

export const PERIOD_YEARS = {enlightenment:[1680,1789],industrial:[1760,1840],revolutions:[1789,1871],interwar:[1914,1939],ww2:[1939,1945],coldwar:[1947,1991],contemporary:[1991,9999]};

export const OTHER_LABEL = "Other Ideologies and Political Movements";

/* HISTORICAL PERIODS */
export const periods = [
  {key:"enlightenment", name:"The Enlightenment (≈ 1680–1789)"},
  {key:"industrial", name:"Industrial Revolution (≈ 1760–1840)"},
  {key:"revolutions", name:"Age of Revolutions (≈ 1789–1871)"},
  {key:"interwar", name:"World War I & Interwar Period (1914–1939)"},
  {key:"ww2", name:"World War II (1939–1945)"},
  {key:"coldwar", name:"Cold War (1947–1991)"},
  {key:"contemporary", name:"Contemporary Age (1991–present)"}
];
