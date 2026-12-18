// All deck content lives here: slide order, steps, narrator lines, speech
// bubbles, on-slide text and the speaker notes shown with the N key.

export type Speaker = "BLUE" | "TEAL" | "HAEMO" | "CO";
export type Tail = "bl" | "br" | "tl" | "tr";

export interface Bubble {
  /** Step on which the bubble is shown; it hides again on the next step. */
  step: number;
  who: Speaker;
  text: string;
  /** Top-left corner on the 1920x1080 stage. */
  left: number;
  top: number;
  tail: Tail;
  /** Fixed width, for bubbles that must wrap. */
  width?: number;
}

export type TransitionType =
  | "fadeBlack"
  | "iris"
  | "morph"
  | "pushRight"
  | "flip"
  | "bloodCells"
  | "dissolveUp"
  | "zoomThrough"
  | "pushBottom"
  | "glitch"
  | "curtain"
  | "morphRays"
  | "morphShift"
  | "slowFade";

export interface SlideData {
  title: string;
  act: 1 | 2 | 3 | 4;
  /** Number of key-press steps after the automatic first step. */
  steps: number;
  transition: TransitionType;
  narrator: string;
  source: string | null;
  /** Position on the route map: 0 Lungs, 1 Blood, 2 Cells, 3 Back to Lungs. */
  routePos: number | null;
  bubbles: Bubble[];
  notes: string;
}

export const ACTS = [
  { act: 1, roman: "I", name: "Meet the Travellers", firstSlide: 0 },
  { act: 2, roman: "II", name: "The Journey", firstSlide: 6 },
  { act: 3, roman: "III", name: "When the Journey Breaks", firstSlide: 10 },
  { act: 4, roman: "IV", name: "Rescue", firstSlide: 12 },
] as const;

export const ACT_BY_FIRST_SLIDE: Record<number, number> = { 0: 1, 6: 2, 10: 3, 12: 4 };

export const ROUTE_STAGES = ["Lungs", "Blood", "Cells", "Back to Lungs"] as const;

export const DECK_TITLE = "The Great Exchange";
export const DECK_SUBTITLE = "Two Travellers, One Breath";
export const DECK_TOPIC =
  "Chemical Properties and Medical Significance of Oxygen and Carbon Dioxide";

export const SLIDES: SlideData[] = [
  {
    title: "The Great Exchange",
    act: 1,
    steps: 2,
    transition: "fadeBlack",
    narrator:
      "Every second of your life, two travellers are crossing your body in opposite directions.",
    source: null,
    routePos: null,
    bubbles: [],
    notes:
      "Good morning everyone. My presentation is called The Great Exchange, and it is about the chemical properties and medical significance of oxygen and carbon dioxide. Instead of a list of facts, I am going to tell it as a story about two travellers. One is oxygen, who I will call Blue, and the other is carbon dioxide, who I will call Teal. Every second, these two cross your body in opposite directions, and today we will follow them.",
  },
  {
    title: "Take a Breath",
    act: 1,
    steps: 4,
    transition: "iris",
    narrator: "It began with a single breath. Nobody noticed. But two travellers did.",
    source: "NCERT Class 11 Biology",
    routePos: 0,
    bubbles: [
      { step: 2, who: "BLUE", text: "She just pulled me in!", left: 560, top: 215, tail: "bl" },
      { step: 3, who: "TEAL", text: "...and sent me out.", left: 1470, top: 215, tail: "bl" },
    ],
    notes:
      "Before we start, please take one slow breath in and out. In that single breath, oxygen was pulled into your lungs and carbon dioxide was sent out. We do this all day without noticing it. For the two gases, though, it is the start and the end of a long journey. So let's follow them: from the lungs, into the blood, to the cells, and back to the lungs.",
  },
  {
    title: "Passenger Blue: Oxygen",
    act: 1,
    steps: 6,
    transition: "morph",
    narrator: "Meet Passenger Blue. Born in the air, ready to react with anything.",
    source: "J.D. Lee",
    routePos: 0.12,
    bubbles: [
      { step: 6, who: "BLUE", text: "Don't underestimate me.", left: 400, top: 185, tail: "bl" },
    ],
    notes:
      "First, meet Passenger Blue, which is oxygen. Oxygen is a diatomic molecule, O2, with the two atoms joined by a double bond. It is a colourless, odourless and tasteless gas, and it is only slightly soluble in water. It boils at minus 183 degrees Celsius, so at room temperature it is a gas. It is also paramagnetic, which means it is attracted by a magnet. Blue looks simple, but it is very reactive.",
  },
  {
    title: "Blue's Superpower",
    act: 1,
    steps: 5,
    transition: "pushRight",
    narrator:
      "Wherever Blue goes, things burn, rust and change. But Blue itself never catches fire.",
    source: "J.D. Lee",
    routePos: 0.24,
    bubbles: [],
    notes:
      "Oxygen's superpower is that it reacts with almost everything. Magnesium burns in oxygen with a bright white flash to give magnesium oxide. Carbon burns to give carbon dioxide, and sulfur burns to give sulfur dioxide. Iron reacts slowly with oxygen and water to form rust, which is hydrated iron oxide. The key point is that oxygen supports combustion, but it does not burn itself.",
  },
  {
    title: "Passenger Teal: Carbon Dioxide",
    act: 1,
    steps: 6,
    transition: "morph",
    narrator:
      "Meet Passenger Teal. The one everyone ignores, and the one the body can't live without.",
    source: "J.D. Lee",
    routePos: 0.36,
    bubbles: [
      {
        step: 6,
        who: "TEAL",
        text: "Cool, calm and a little bit sour.",
        left: 300,
        top: 200,
        tail: "bl",
      },
    ],
    notes:
      "Now meet Passenger Teal, which is carbon dioxide. It is a linear, non-polar molecule, with carbon in the middle double-bonded to an oxygen on each side. Like oxygen it is a colourless, odourless gas, but it is about one and a half times denser than air. Solid carbon dioxide is called dry ice, and it sublimes at minus 78.5 degrees Celsius, going straight from solid to gas. It also dissolves in water, and that is where its chemistry gets interesting.",
  },
  {
    title: "Teal's Secret Personality",
    act: 1,
    steps: 5,
    transition: "flip",
    narrator: "Teal looks harmless. Add lime water and a secret personality appears.",
    source: "J.D. Lee",
    routePos: 0.48,
    bubbles: [
      {
        step: 2,
        who: "TEAL",
        text: "My secret: I turn water cloudy.",
        left: 1000,
        top: 185,
        tail: "tr",
      },
    ],
    notes:
      "Carbon dioxide is an acidic oxide. When it dissolves in water it forms carbonic acid, which gives hydrogen ions and bicarbonate ions, so the solution becomes acidic. If we pass it into lime water, which is calcium hydroxide, it forms calcium carbonate and the clear liquid turns milky. With more carbon dioxide, the calcium carbonate changes into calcium hydrogencarbonate and the milkiness clears again. It also reacts with sodium hydroxide to give sodium carbonate and water. I can show this live by blowing gently through a straw into lime water.",
  },
  {
    title: "The Boarding Gate",
    act: 2,
    steps: 5,
    transition: "bloodCells",
    narrator: "At the lungs, the two travellers swap places. One boards. One gets off.",
    source: "Guyton and Hall",
    routePos: 0.55,
    bubbles: [
      {
        step: 1,
        who: "BLUE",
        text: "Gate 1: Alveolus. Everybody off!",
        left: 300,
        top: 250,
        tail: "br",
      },
    ],
    notes:
      "Act two is the journey. In the lungs, the air sac, called the alveolus, and the blood capillary are separated by only a thin wall. Oxygen crosses that wall into the blood, and carbon dioxide crosses the other way into the air sac. Nothing pumps them across: gases simply move from high partial pressure to low partial pressure by diffusion. Carbon dioxide actually diffuses faster than oxygen. So at this gate, one traveller boards and the other gets off.",
  },
  {
    title: "The Smart Taxi",
    act: 2,
    steps: 4,
    transition: "dissolveUp",
    narrator:
      "The taxi is clever: it holds on tightly in the lungs, and lets go where the oxygen is needed.",
    source: "StatPearls",
    routePos: 1,
    bubbles: [
      {
        step: 4,
        who: "HAEMO",
        text: "Tissues in need? I'll let go more easily.",
        left: 300,
        top: 165,
        tail: "br",
      },
    ],
    notes:
      "In the blood, oxygen needs a taxi, and that taxi is haemoglobin. Each haemoglobin can bind four oxygen molecules. About 98.5 percent of the oxygen is carried on haemoglobin, and only about 1.5 percent is dissolved. This S-shaped graph is the oxyhaemoglobin dissociation curve, which shows saturation against the partial pressure of oxygen. When there is more carbon dioxide, more acid or a higher temperature, the curve shifts to the right. This is the Bohr effect, and it means oxygen is released more easily to the tissues that need it.",
  },
  {
    title: "Destination: The Cell",
    act: 2,
    steps: 5,
    transition: "zoomThrough",
    narrator:
      "Blue's journey ends here, in the powerhouse of the cell. And in the same place, Teal is born.",
    source: "Guyton and Hall",
    routePos: 2,
    bubbles: [
      { step: 3, who: "BLUE", text: "My final stop.", left: 600, top: 290, tail: "bl" },
      {
        step: 4,
        who: "TEAL",
        text: "And this is where I was born.",
        left: 560,
        top: 140,
        tail: "br",
      },
    ],
    notes:
      "Blue's destination is the cell, and inside it the mitochondrion, the powerhouse of the cell. Here oxygen is the final electron acceptor, and it becomes water. In the same place, the Krebs cycle produces carbon dioxide, so this is where Teal is born. The overall equation of respiration is glucose plus six oxygen giving six carbon dioxide, six water and energy as ATP. So one traveller's journey ends exactly where the other one begins.",
  },
  {
    title: "The Return Ticket",
    act: 2,
    steps: 5,
    transition: "pushBottom",
    narrator: "Teal doesn't have its own taxi. It uses three different tickets to get home.",
    source: "StatPearls",
    routePos: 2.7,
    bubbles: [
      {
        step: 5,
        who: "TEAL",
        text: "The less oxygen the taxi carries, the more room I get.",
        left: 1310,
        top: 200,
        tail: "br",
      },
    ],
    notes:
      "Carbon dioxide does not have its own taxi, so it goes home in three ways. About 70 percent travels as bicarbonate, which is formed by the enzyme carbonic anhydrase in red blood cells. About 20 to 23 percent is carried as carbaminohaemoglobin. About 7 to 10 percent is simply dissolved in the plasma. There is also the Haldane effect: deoxygenated blood carries more carbon dioxide. So as the taxi drops off oxygen, it makes more room for Teal.",
  },
  {
    title: "The Hijacker",
    act: 3,
    steps: 5,
    transition: "glitch",
    narrator:
      "Not every traveller is friendly. One thief takes the seats and the body suffocates, while the monitor says everything is fine.",
    source: "Guyton and Hall",
    routePos: 1,
    bubbles: [
      {
        step: 1,
        who: "CO",
        text: "Nice seats. I'll take them.",
        left: 420,
        top: 150,
        tail: "br",
      },
    ],
    notes:
      "Act three is when the journey breaks. Carbon monoxide is the hijacker in our story. It binds haemoglobin about 200 to 300 times more strongly than oxygen, so it takes the seats that oxygen needs. The dangerous part is that a standard pulse oximeter can read normal, because it cannot tell carboxyhaemoglobin from oxyhaemoglobin. The treatment is the highest concentration of oxygen possible, and hyperbaric oxygen in selected cases.",
  },
  {
    title: "The Balance Breaks",
    act: 3,
    steps: 5,
    transition: "curtain",
    narrator:
      "When the exchange breaks, the body feels it quickly. Too little, too much: both are dangerous.",
    source: "Guyton and Hall",
    routePos: 2,
    bubbles: [],
    notes:
      "The exchange can also break in four other ways. Hypoxia means not enough oxygen is reaching the tissues, for example because of low inspired oxygen, anaemia, poor blood flow or carbon monoxide poisoning. Too much oxygen is also harmful: it produces free radicals and may damage the lungs, and the eyes of premature babies. Hypercapnia is high carbon dioxide, with an arterial PaCO2 above 45 millimetres of mercury, and it causes respiratory acidosis. Hypocapnia is low carbon dioxide, below 35, and it causes respiratory alkalosis, for example from hyperventilation. Normal values are a PaO2 of about 75 to 100 and a PaCO2 of 35 to 45 millimetres of mercury.",
  },
  {
    title: "Blue to the Rescue",
    act: 4,
    steps: 5,
    transition: "morphRays",
    narrator:
      "In a hospital, Blue becomes a hero, but only when it's given in the right dose.",
    source: "BTS guideline 2017",
    routePos: 0,
    bubbles: [],
    notes:
      "In act four, Blue becomes the hero. Oxygen therapy is used for hypoxaemia, with a target saturation of 94 to 98 percent for most acutely ill adults. For patients at risk of carbon dioxide retention, such as some COPD patients, the target is lower, 88 to 92 percent. Oxygen is also used at the highest concentration for carbon monoxide poisoning, in hyperbaric oxygen therapy, and as a carrier gas with anaesthetic agents. The message to remember is that oxygen is a drug: prescribe a target range and monitor.",
  },
  {
    title: "Teal's Second Career",
    act: 4,
    steps: 4,
    transition: "morphShift",
    narrator:
      "Teal never wanted attention, but in an operating theatre it quietly makes surgery possible.",
    source: "Guyton and Hall",
    routePos: 3,
    bubbles: [],
    notes:
      "Teal has a medical career too. In laparoscopic surgery, the abdomen is inflated with carbon dioxide to create working space for the surgeon. Carbon dioxide lasers are used for surgery and skin resurfacing. In cryotherapy, solid carbon dioxide, or carbon dioxide snow, freezes skin lesions. And in capnography, we measure exhaled carbon dioxide to monitor breathing, anaesthesia and CPR. So the gas we usually call waste is quietly useful in the operating theatre.",
  },
  {
    title: "Exhale",
    act: 4,
    steps: 11,
    transition: "slowFade",
    narrator: "And with a single breath out, the exchange is complete. Until the next one.",
    source: null,
    routePos: null,
    bubbles: [],
    notes:
      "Let me bring the two travellers together. Oxygen is a diatomic molecule that supports combustion, acts as the final electron acceptor in the cell, and is used as oxygen therapy. Carbon dioxide is a linear molecule and an acidic oxide, it is produced in the cell, and it is used in surgery and monitoring. Now three quick questions to check what we remember. Every breath in and every breath out is one round trip of this exchange. Thank you for listening, and I am happy to take questions.",
  },
];

// ---------------------------------------------------------------------------
// On-slide content
// ---------------------------------------------------------------------------

export const S2 = {
  question: "What did you just do?",
  follow: "Let's follow them.",
};

export const S3 = {
  header: "PASSPORT - OXYGEN - O2",
  stamp: "O2",
  lines: [
    "Diatomic molecule O2 (O=O)",
    "Colourless, odourless, tasteless gas",
    "Slightly soluble in water",
    "Boiling point -183 °C",
    "Paramagnetic",
  ],
};

export const S4 = {
  heading: "It reacts with almost everything.",
  equations: [
    { eq: "2Mg + O2 -> 2MgO", label: "burning" },
    { eq: "C + O2 -> CO2", label: "combustion" },
    { eq: "4Fe + 3O2 + 2xH2O -> 2Fe2O3.xH2O", label: "rusting" },
    { eq: "S + O2 -> SO2", label: "" },
  ],
  punchline: "Oxygen supports combustion but does not burn itself.",
};

export const S5 = {
  header: "PASSPORT - CARBON DIOXIDE - CO2",
  stamp: "CO2",
  lines: [
    "Linear, non-polar molecule O=C=O",
    "Colourless, odourless gas",
    "About 1.5 times denser than air",
    "Sublimes at -78.5 °C (dry ice)",
    "Dissolves in water",
  ],
};

export const S6 = {
  heading: "CO2 is an acidic oxide.",
  equations: [
    "CO2 + H2O <-> H2CO3 <-> H+ + HCO3-",
    "CO2 + Ca(OH)2 -> CaCO3 + H2O",
    "CaCO3 + CO2 + H2O -> Ca(HCO3)2",
    "CO2 + 2NaOH -> Na2CO3 + H2O",
  ],
  demo: "LIVE DEMO: blow gently through a straw into lime water",
  glassLabel: "Lime water",
};

export const S7 = {
  labels: { alveolus: "Alveolus (air sac)", wall: "Thin wall", capillary: "Capillary" },
  lines: [
    "Gases move from high partial pressure to low partial pressure by diffusion.",
    "CO2 diffuses faster than O2.",
  ],
};

export const S8 = {
  caption: "Haemoglobin is the taxi. Each haemoglobin can bind four O2 molecules.",
  stats: [
    { value: "98.5%", label: "on haemoglobin" },
    { value: "1.5%", label: "dissolved" },
  ],
  xAxis: "PO2 (mmHg)",
  yAxis: "% saturation",
  bohr: "Bohr effect: more CO2, more acid, higher temperature = oxygen released more easily to the tissues",
};

export const S9 = {
  cell: "Cell",
  mito: "Mitochondrion",
  krebs: "Krebs cycle",
  water: "O2 is the final electron acceptor and becomes water.",
  equation: "C6H12O6 + 6O2 -> 6CO2 + 6H2O + energy (ATP)",
};

export const S10 = {
  lanes: [
    {
      share: "About 70%",
      text: "as bicarbonate (HCO3-), formed by carbonic anhydrase in red blood cells",
    },
    { share: "About 20-23%", text: "as carbaminohaemoglobin" },
    { share: "About 7-10%", text: "dissolved in plasma" },
  ],
  haldane: "Haldane effect: deoxygenated blood carries more CO2.",
  lungs: "Lungs",
};

export const S11 = {
  badge: "CO binds haemoglobin about 200-300 times more strongly than O2",
  oximeter: "98%",
  warning:
    "A standard pulse oximeter can read normal in CO poisoning because it cannot tell carboxyhaemoglobin from oxyhaemoglobin.",
  treatment:
    "Treatment: highest-concentration oxygen possible (hyperbaric oxygen in selected cases).",
};

export const S12 = {
  doors: [
    {
      title: "Hypoxia",
      text: "Not enough O2 reaching the tissues (causes: low inspired O2, anaemia, poor blood flow, CO poisoning)",
    },
    {
      title: "O2 toxicity",
      text: "Too much O2 produces free radicals; may damage the lungs (and the eyes of premature babies)",
    },
    {
      title: "Hypercapnia",
      text: "High CO2 (arterial PaCO2 above 45 mmHg), causes respiratory acidosis",
    },
    {
      title: "Hypocapnia",
      text: "Low CO2 (PaCO2 below 35 mmHg), causes respiratory alkalosis (for example from hyperventilation)",
    },
  ],
  normalLabel: "Normal values",
  normals: ["PaO2 about 75-100 mmHg", "PaCO2 35-45 mmHg"],
};

export const S13 = {
  items: [
    {
      title: "Oxygen therapy for hypoxaemia",
      text: "Target SpO2 94-98% for most acutely ill adults; 88-92% for patients at risk of CO2 retention such as some COPD patients",
    },
    { title: "Carbon monoxide poisoning", text: "Highest-concentration oxygen" },
    { title: "Hyperbaric oxygen therapy", text: "Oxygen given inside a pressure chamber" },
    { title: "Anaesthesia", text: "Carrier gas with anaesthetic agents" },
  ],
  ribbon: "Oxygen is a drug. Prescribe a target range and monitor.",
};

export const S14 = {
  items: [
    {
      title: "Laparoscopic surgery",
      text: "The abdomen is inflated with CO2 to create working space",
    },
    { title: "CO2 laser", text: "Surgery and skin resurfacing" },
    { title: "Cryotherapy", text: "Solid CO2 or CO2 snow freezes skin lesions" },
    {
      title: "Capnography",
      text: "Measuring exhaled CO2 to monitor breathing, anaesthesia and CPR",
    },
  ],
};

export const S15 = {
  columns: ["O2", "CO2"],
  rows: [
    { label: "Structure", o2: "Diatomic, O=O", co2: "Linear, non-polar, O=C=O" },
    {
      label: "Key chemical behaviour",
      o2: "Supports combustion; reacts with almost everything",
      co2: "Acidic oxide; turns lime water milky",
    },
    {
      label: "Role in the body",
      o2: "Final electron acceptor; becomes water",
      co2: "Born in the cell; travels home mostly as bicarbonate",
    },
    {
      label: "Main medical use",
      o2: "Oxygen therapy for hypoxaemia",
      co2: "Laparoscopic surgery and capnography",
    },
  ],
  quiz: [
    { q: "Which gas turns lime water milky?", a: "CO2" },
    { q: "Which protein carries most of the O2 in blood?", a: "Haemoglobin" },
    {
      q: "Why can CO poisoning have a normal oximeter reading?",
      a: "The oximeter cannot tell carboxyhaemoglobin from oxyhaemoglobin",
    },
  ],
  closing: "Every breath is a round trip.",
  end: "THE END",
  thanks: "Thank you",
};

export const REFERENCES = [
  "J.D. Lee, Concise Inorganic Chemistry",
  "Hall JE, Guyton and Hall Textbook of Medical Physiology",
  'NCERT Class 11 Biology, "Breathing and Exchange of Gases"',
  "StatPearls: Physiology, Oxygen Transport; Physiology, Carbon Dioxide Transport; Physiology, Oxyhemoglobin Dissociation Curve",
  "O'Driscoll BR et al., BTS guideline for oxygen use in adults in healthcare and emergency settings, Thorax 2017;72(Suppl 1):ii1-ii90",
];

export const HELP_KEYS: [string, string][] = [
  ["→ / Space / Enter / click", "Next step"],
  ["←", "Previous step"],
  ["Swipe left / right", "Next / previous on touch screens"],
  ["F", "Full screen"],
  ["N", "Speaker notes"],
  ["G", "Grid of all slides"],
  ["R", "References"],
  ["H", "This help"],
  ["Esc", "Close overlays"],
];
