/* The "Your values" card: ten values, each read from two domains. Every one of
   the 20 domains is used exactly once. A score is low (-1.25 or less), high
   (1.25 or more) or middle; the pair of bands picks one of nine outcomes.
   Nothing is averaged, so opposite scores cannot cancel out. */
export const THRESHOLD = 1.25;
export const bandOf = score => score <= -THRESHOLD ? 'low' : score >= THRESHOLD ? 'high' : 'middle';
export const BAND_NAMES = { low: 'Low', middle: 'Middle', high: 'High' };
export const NOT_ENOUGH = { id: 'not-enough', label: 'Not enough answers' };

export const VALUES = [
  { id: "representation", label: "Representation", domains: ["Governance and Democracy", "Praxis"], about: "Who you think should hold political power, and whether politics should work through organised institutions.", outcomes: [
    { id: "representation-insurgent-vanguard", label: "Insurgent Vanguard", when: { "Governance and Democracy": "low", "Praxis": "low" }, desc: "Power for a committed few, taken or used outside existing institutions." },
    { id: "representation-guided-rule", label: "Guided Rule", when: { "Governance and Democracy": "low", "Praxis": "middle" }, desc: "Guidance by a capable few, with no fixed view on how to get there." },
    { id: "representation-institutional-elitism", label: "Institutional Elitism", when: { "Governance and Democracy": "low", "Praxis": "high" }, desc: "Rule by a qualified few working through organised institutions." },
    { id: "representation-informal-politics", label: "Informal Politics", when: { "Governance and Democracy": "middle", "Praxis": "low" }, desc: "A mixed view of who should rule, with a preference for acting outside institutions." },
    { id: "representation-mixed-rule", label: "Mixed Rule", when: { "Governance and Democracy": "middle", "Praxis": "middle" }, desc: "A mixed view both of who should rule and of how to act." },
    { id: "representation-institutional-pragmatism", label: "Institutional Pragmatism", when: { "Governance and Democracy": "middle", "Praxis": "high" }, desc: "A mixed view of who should rule, pursued through organised institutions." },
    { id: "representation-direct-democracy", label: "Direct Democracy", when: { "Governance and Democracy": "high", "Praxis": "low" }, desc: "The people decide for themselves, through action outside formal institutions." },
    { id: "representation-popular-rule", label: "Popular Rule", when: { "Governance and Democracy": "high", "Praxis": "middle" }, desc: "Power to the people, without a fixed view on method." },
    { id: "representation-representative-democracy", label: "Representative Democracy", when: { "Governance and Democracy": "high", "Praxis": "high" }, desc: "The people govern through elections, parties and organised institutions." }
  ] },
  { id: "structure", label: "Structure", domains: ["Territorial Organization", "Resource Management"], about: "Where decisions should be made, and how resources should be held and shared out.", outcomes: [
    { id: "structure-local-commons", label: "Local Commons", when: { "Territorial Organization": "low", "Resource Management": "low" }, desc: "Local communities run their own affairs and look after resources in common." },
    { id: "structure-localist", label: "Localist", when: { "Territorial Organization": "low", "Resource Management": "middle" }, desc: "Local self-government, with a mixed view on resources." },
    { id: "structure-local-markets", label: "Local Markets", when: { "Territorial Organization": "low", "Resource Management": "high" }, desc: "Local self-government, with resources allocated through markets." },
    { id: "structure-shared-stewardship", label: "Shared Stewardship", when: { "Territorial Organization": "middle", "Resource Management": "low" }, desc: "Power shared between levels, with resources held in public or common care." },
    { id: "structure-federal-balance", label: "Federal Balance", when: { "Territorial Organization": "middle", "Resource Management": "middle" }, desc: "Power shared between levels and a balanced approach to resources." },
    { id: "structure-market-federalism", label: "Market Federalism", when: { "Territorial Organization": "middle", "Resource Management": "high" }, desc: "Power shared between levels, with markets allocating resources." },
    { id: "structure-central-stewardship", label: "Central Stewardship", when: { "Territorial Organization": "high", "Resource Management": "low" }, desc: "A strong centre that holds resources in public care." },
    { id: "structure-unitary-state", label: "Unitary State", when: { "Territorial Organization": "high", "Resource Management": "middle" }, desc: "A centralised state, with a mixed view on resources." },
    { id: "structure-central-market-state", label: "Central Market State", when: { "Territorial Organization": "high", "Resource Management": "high" }, desc: "A centralised state combined with market allocation of resources." }
  ] },
  { id: "control", label: "Control", domains: ["Authority", "Social Control"], about: "How concentrated authority should be, and how far society should regulate personal conduct.", outcomes: [
    { id: "control-libertarian", label: "Libertarian", when: { "Authority": "low", "Social Control": "low" }, desc: "Limited authority and wide personal freedom." },
    { id: "control-limited-government", label: "Limited Government", when: { "Authority": "low", "Social Control": "middle" }, desc: "Authority kept limited, with a balanced view on regulating conduct." },
    { id: "control-decentralised-order", label: "Decentralised Order", when: { "Authority": "low", "Social Control": "high" }, desc: "Power is spread out, but conduct is still firmly regulated." },
    { id: "control-personal-liberty", label: "Personal Liberty", when: { "Authority": "middle", "Social Control": "low" }, desc: "A mixed view on authority, with strong protection of personal liberty." },
    { id: "control-balanced-control", label: "Balanced Control", when: { "Authority": "middle", "Social Control": "middle" }, desc: "A middle position on both authority and social rules." },
    { id: "control-social-regulation", label: "Social Regulation", when: { "Authority": "middle", "Social Control": "high" }, desc: "A mixed view on authority, with support for firm social rules." },
    { id: "control-permissive-state", label: "Permissive State", when: { "Authority": "high", "Social Control": "low" }, desc: "Strong central authority that leaves private life largely alone." },
    { id: "control-strong-executive", label: "Strong Executive", when: { "Authority": "high", "Social Control": "middle" }, desc: "Strong central authority, with a balanced view on social rules." },
    { id: "control-strict-state", label: "Strict State", when: { "Authority": "high", "Social Control": "high" }, desc: "Strong central authority and firm regulation of conduct." }
  ] },
  { id: "geopolitics", label: "Geopolitics", domains: ["Foreign Policy", "Ethical Values"], about: "How actively your country should act abroad, and how much equal moral concern should guide politics.", outcomes: [
    { id: "geopolitics-realist-restraint", label: "Realist Restraint", when: { "Foreign Policy": "low", "Ethical Values": "low" }, desc: "Stay out of others' affairs, guided by self-interest and results." },
    { id: "geopolitics-restraint", label: "Restraint", when: { "Foreign Policy": "low", "Ethical Values": "middle" }, desc: "Prefer to stay out of others' affairs, with mixed ethical priorities." },
    { id: "geopolitics-principled-peace", label: "Principled Peace", when: { "Foreign Policy": "low", "Ethical Values": "high" }, desc: "Stay out of others' affairs, out of equal concern for all people." },
    { id: "geopolitics-hard-headed-diplomacy", label: "Hard-headed Diplomacy", when: { "Foreign Policy": "middle", "Ethical Values": "low" }, desc: "Engage selectively, judged mainly by interest and results." },
    { id: "geopolitics-selective-engagement", label: "Selective Engagement", when: { "Foreign Policy": "middle", "Ethical Values": "middle" }, desc: "A middle course on both engagement abroad and ethics." },
    { id: "geopolitics-humanitarian-diplomacy", label: "Humanitarian Diplomacy", when: { "Foreign Policy": "middle", "Ethical Values": "high" }, desc: "Engage selectively, with equal moral concern as a guide." },
    { id: "geopolitics-power-politics", label: "Power Politics", when: { "Foreign Policy": "high", "Ethical Values": "low" }, desc: "Act forcefully abroad in pursuit of interests and results." },
    { id: "geopolitics-assertive", label: "Assertive", when: { "Foreign Policy": "high", "Ethical Values": "middle" }, desc: "An active, forceful foreign policy with mixed ethical priorities." },
    { id: "geopolitics-moral-intervention", label: "Moral Intervention", when: { "Foreign Policy": "high", "Ethical Values": "high" }, desc: "Act abroad, including intervening, out of equal concern for others." }
  ] },
  { id: "nation", label: "Nation", domains: ["Nation", "Culture"], about: "How much priority the nation should have, and how you view cultural change and tradition.", outcomes: [
    { id: "nation-open-cosmopolitan", label: "Open Cosmopolitan", when: { "Nation": "low", "Culture": "low" }, desc: "International in outlook and open to cultural change." },
    { id: "nation-cosmopolitan", label: "Cosmopolitan", when: { "Nation": "low", "Culture": "middle" }, desc: "International in outlook, with a mixed view of culture." },
    { id: "nation-traditional-internationalist", label: "Traditional Internationalist", when: { "Nation": "low", "Culture": "high" }, desc: "International in outlook while valuing tradition and continuity." },
    { id: "nation-plural-civic", label: "Plural Civic", when: { "Nation": "middle", "Culture": "low" }, desc: "A civic, mixed view of nationhood that welcomes cultural change." },
    { id: "nation-civic-balance", label: "Civic Balance", when: { "Nation": "middle", "Culture": "middle" }, desc: "A middle position on both nation and culture." },
    { id: "nation-heritage-civic", label: "Heritage Civic", when: { "Nation": "middle", "Culture": "high" }, desc: "A civic, mixed view of nationhood that values inherited culture." },
    { id: "nation-progressive-patriot", label: "Progressive Patriot", when: { "Nation": "high", "Culture": "low" }, desc: "Puts the nation first and welcomes cultural change." },
    { id: "nation-patriot", label: "Patriot", when: { "Nation": "high", "Culture": "middle" }, desc: "Puts the nation first, with a mixed view of culture." },
    { id: "nation-traditional-nationalist", label: "Traditional Nationalist", when: { "Nation": "high", "Culture": "high" }, desc: "Puts the nation first and seeks to keep its traditions." }
  ] },
  { id: "economy", label: "Economy", domains: ["Economics", "Political Economy"], about: "Who should own and run the economy, and how you judge the role of private capital.", outcomes: [
    { id: "economy-socialist", label: "Socialist", when: { "Economics": "low", "Political Economy": "low" }, desc: "Public or collective ownership and opposition to capitalism." },
    { id: "economy-public-economy", label: "Public Economy", when: { "Economics": "low", "Political Economy": "middle" }, desc: "Favours public ownership, with a mixed view of private capital." },
    { id: "economy-state-capitalism", label: "State Capitalism", when: { "Economics": "low", "Political Economy": "high" }, desc: "Public ownership or direction that still works with private capital." },
    { id: "economy-capitalism-sceptic", label: "Capitalism Sceptic", when: { "Economics": "middle", "Political Economy": "low" }, desc: "A mixed system in practice, with deep doubts about private capital." },
    { id: "economy-mixed-economy", label: "Mixed Economy", when: { "Economics": "middle", "Political Economy": "middle" }, desc: "A middle position on ownership and on private capital." },
    { id: "economy-pro-business-mixed", label: "Pro-Business Mixed", when: { "Economics": "middle", "Political Economy": "high" }, desc: "A mixed system that looks favourably on private business." },
    { id: "economy-small-owner-markets", label: "Small-Owner Markets", when: { "Economics": "high", "Political Economy": "low" }, desc: "Private markets, but critical of large concentrations of capital." },
    { id: "economy-market-economy", label: "Market Economy", when: { "Economics": "high", "Political Economy": "middle" }, desc: "Private markets, with a mixed view of private capital." },
    { id: "economy-free-market", label: "Free Market", when: { "Economics": "high", "Political Economy": "high" }, desc: "Private ownership and markets, with capital at the centre." }
  ] },
  { id: "society", label: "Society", domains: ["Individualism vs Communitarianism", "Equality and Hierarchy"], about: "Whether the individual or the community comes first, and how you view equality and rank.", outcomes: [
    { id: "society-free-equals", label: "Free Equals", when: { "Individualism vs Communitarianism": "low", "Equality and Hierarchy": "low" }, desc: "Independent individuals standing as equals." },
    { id: "society-individualist", label: "Individualist", when: { "Individualism vs Communitarianism": "low", "Equality and Hierarchy": "middle" }, desc: "Individuals first, with a mixed view on hierarchy." },
    { id: "society-meritocrat", label: "Meritocrat", when: { "Individualism vs Communitarianism": "low", "Equality and Hierarchy": "high" }, desc: "Individuals first, accepting that unequal outcomes and ranks arise." },
    { id: "society-egalitarian", label: "Egalitarian", when: { "Individualism vs Communitarianism": "middle", "Equality and Hierarchy": "low" }, desc: "Strong on equality, balancing the individual and the community." },
    { id: "society-balanced-society", label: "Balanced Society", when: { "Individualism vs Communitarianism": "middle", "Equality and Hierarchy": "middle" }, desc: "A middle position on both questions." },
    { id: "society-ordered-society", label: "Ordered Society", when: { "Individualism vs Communitarianism": "middle", "Equality and Hierarchy": "high" }, desc: "Balances individual and community while accepting hierarchy." },
    { id: "society-solidarist", label: "Solidarist", when: { "Individualism vs Communitarianism": "high", "Equality and Hierarchy": "low" }, desc: "A close community of equals." },
    { id: "society-communitarian", label: "Communitarian", when: { "Individualism vs Communitarianism": "high", "Equality and Hierarchy": "middle" }, desc: "Community first, with a mixed view on hierarchy." },
    { id: "society-organic-hierarchy", label: "Organic Hierarchy", when: { "Individualism vs Communitarianism": "high", "Equality and Hierarchy": "high" }, desc: "Community first, with each person holding a place in a ranked order." }
  ] },
  { id: "technology", label: "Technology", domains: ["Technology", "Environmental Philosophy"], about: "How readily new technology should be adopted, and how far nature should limit human growth.", outcomes: [
    { id: "technology-deep-restraint", label: "Deep Restraint", when: { "Technology": "low", "Environmental Philosophy": "low" }, desc: "Caution about technology and firm ecological limits." },
    { id: "technology-tech-sceptic", label: "Tech Sceptic", when: { "Technology": "low", "Environmental Philosophy": "middle" }, desc: "Caution about technology, with a balanced view on the environment." },
    { id: "technology-cautious-developer", label: "Cautious Developer", when: { "Technology": "low", "Environmental Philosophy": "high" }, desc: "Caution about technology, while still putting human growth first." },
    { id: "technology-ecological-balance", label: "Ecological Balance", when: { "Technology": "middle", "Environmental Philosophy": "low" }, desc: "Adopts technology with conditions and respects ecological limits." },
    { id: "technology-conditional-adoption", label: "Conditional Adoption", when: { "Technology": "middle", "Environmental Philosophy": "middle" }, desc: "Weighs new technology and sustainability case by case." },
    { id: "technology-growth-pragmatist", label: "Growth Pragmatist", when: { "Technology": "middle", "Environmental Philosophy": "high" }, desc: "Adopts technology with conditions and favours growth for people." },
    { id: "technology-green-innovator", label: "Green Innovator", when: { "Technology": "high", "Environmental Philosophy": "low" }, desc: "Looks to new technology to live well within ecological limits." },
    { id: "technology-tech-optimist", label: "Tech Optimist", when: { "Technology": "high", "Environmental Philosophy": "middle" }, desc: "Enthusiastic about technology, with a balanced view on the environment." },
    { id: "technology-accelerationist", label: "Accelerationist", when: { "Technology": "high", "Environmental Philosophy": "high" }, desc: "Pushes for rapid technology and human-centred growth." }
  ] },
  { id: "worldview", label: "Worldview", domains: ["Philosophical Values", "Metaphysical Outlook"], about: "How far you trust universal reason, and whether your outlook rests on secular or spiritual foundations.", outcomes: [
    { id: "worldview-secular-sceptic", label: "Secular Sceptic", when: { "Philosophical Values": "low", "Metaphysical Outlook": "low" }, desc: "Doubts both universal reason and spiritual foundations." },
    { id: "worldview-sceptic", label: "Sceptic", when: { "Philosophical Values": "low", "Metaphysical Outlook": "middle" }, desc: "Sceptical of universal reason, with mixed views on foundations." },
    { id: "worldview-mystical-sceptic", label: "Mystical Sceptic", when: { "Philosophical Values": "low", "Metaphysical Outlook": "high" }, desc: "Doubts universal reason but holds to spiritual or transcendent foundations." },
    { id: "worldview-secularist", label: "Secularist", when: { "Philosophical Values": "middle", "Metaphysical Outlook": "low" }, desc: "A secular outlook with a mixed view of reason." },
    { id: "worldview-open-minded", label: "Open-Minded", when: { "Philosophical Values": "middle", "Metaphysical Outlook": "middle" }, desc: "An open position on both reason and ultimate foundations." },
    { id: "worldview-faith-informed", label: "Faith-Informed", when: { "Philosophical Values": "middle", "Metaphysical Outlook": "high" }, desc: "Spiritual foundations, with a mixed view of reason." },
    { id: "worldview-secular-rationalist", label: "Secular Rationalist", when: { "Philosophical Values": "high", "Metaphysical Outlook": "low" }, desc: "Trusts reason and takes a secular, materialist view." },
    { id: "worldview-rationalist", label: "Rationalist", when: { "Philosophical Values": "high", "Metaphysical Outlook": "middle" }, desc: "Trusts reason, with mixed views on foundations." },
    { id: "worldview-reasoned-faith", label: "Reasoned Faith", when: { "Philosophical Values": "high", "Metaphysical Outlook": "high" }, desc: "Holds that reason and spiritual foundations belong together." }
  ] },
  { id: "change", label: "Change", domains: ["Political Change", "Historical Outlook"], about: "How fast political change should be, and whether you think history moves forward.", outcomes: [
    { id: "change-radical-restorer", label: "Radical Restorer", when: { "Political Change": "low", "Historical Outlook": "low" }, desc: "Sweeping change to restore what has been lost or to renew a cycle." },
    { id: "change-radical-change", label: "Radical Change", when: { "Political Change": "low", "Historical Outlook": "middle" }, desc: "Sweeping change, with no settled view of where history goes." },
    { id: "change-progressive-revolutionary", label: "Progressive Revolutionary", when: { "Political Change": "low", "Historical Outlook": "high" }, desc: "Sweeping change in step with a belief in progress." },
    { id: "change-restorative-reformer", label: "Restorative Reformer", when: { "Political Change": "middle", "Historical Outlook": "low" }, desc: "Gradual reform that looks to the past for guidance." },
    { id: "change-gradualist", label: "Gradualist", when: { "Political Change": "middle", "Historical Outlook": "middle" }, desc: "Measured change and a mixed view of history." },
    { id: "change-progressive-reformer", label: "Progressive Reformer", when: { "Political Change": "middle", "Historical Outlook": "high" }, desc: "Gradual reform with a belief that things can get better." },
    { id: "change-traditional-preserver", label: "Traditional Preserver", when: { "Political Change": "high", "Historical Outlook": "low" }, desc: "Preserve or restore inherited arrangements, wary of the idea of progress." },
    { id: "change-conservator", label: "Conservator", when: { "Political Change": "high", "Historical Outlook": "middle" }, desc: "Protect continuity, with a mixed view of history." },
    { id: "change-cautious-optimist", label: "Cautious Optimist", when: { "Political Change": "high", "Historical Outlook": "high" }, desc: "Confident in progress, and careful not to upset it." }
  ] }
];
