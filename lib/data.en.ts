// English copy. Same structure as data.ts (Korean).
// **bold** renders as bold, {text} renders in the accent color, \n is a line break.
import type { Project, ProfileRow } from "./data";

export const site = {
  name: "Baekbin Ko",
  tagline: "Baekbin Ko · Data-driven Planning · PM",
  email: "baekbin.k@gmail.com",
  linkedin: "https://www.linkedin.com/in/%EB%B0%B1%EB%B9%88-%EA%B3%A0-572580290",
};

export const hero = {
  titleLines: ["I turn ideas stuck as hypotheses", "into {businesses ready to launch}.", "I'm Baekbin Ko."],
  paragraphs: [
    [
      "I **designed a scoring model** that finds where to launch first from urban commercial-district and card-payment data,",
      "and turned a machine-learning model that classifies everyday sounds into a **multimodal AI service for people with hearing impairments**, which led to a patent application.",
      "I don't stop at listing analysis results — I build things like multi-scenario decision dashboards, **always asking whether the work will actually be used**.",
    ],
    [
      "Guided by the principle that real user context and a working business model matter more than novelty,",
      "I learned to prove with data and evidence **what to cut and where to start**, rather than piling on flashy ideas.",
      "I want to keep testing hypotheses with numbers and **designing the first step that can actually be executed**.",
    ],
  ],
  keywords: [
    { title: "Problem Definition · Service Planning", desc: "Pivots grounded in user context · Scope reduction · Figma prototyping" },
    { title: "Data Analysis · Decision-Making", desc: "Multi-domain data fusion · Min-Max normalization · Multi-scenario analysis" },
    { title: "Project Operations", desc: "Clearing bottlenecks by reassigning roles · Leading communication · End-to-end ownership" },
  ],
};

export const profile: ProfileRow[] = [
  {
    label: "Education",
    title: "Dongduk Women's University",
    lines: ["Business Administration / Data Science (Double Major)"],
    date: "2022.03 ~ 2027.02",
  },
  {
    label: "Training",
    title: "Comento Job Bootcamp",
    lines: ["Entry-level PM job experience: from first SQL queries to a finished proposal"],
    date: "2026.07 ~ 2026.08",
  },
  { label: "Certifications", title: "Computer Specialist in Spreadsheet & Database, Level 1", lines: ["Korea Chamber of Commerce and Industry"], date: "2023.12" },
  { title: "Advanced Data Analytics Semi-Professional (ADsP)", lines: ["Korea Data Agency"], date: "2024.03" },
  { title: "TOEIC Speaking", lines: ["YBM"], date: "" },
];

export const skills = {
  primary: ["Service Planning", "Data Analysis", "Market Sizing", "BM Design", "Desk Research", "IR Pitching"],
  tools: ["Python", "R", "Figma", "Notion"],
};

export const howIWork = [
  {
    title: "I test hypotheses and intuition with data to find the real problem.",
    body: [
      "Instead of getting attached to vague ideas, I cross-check user context against patents and data from multiple domains.",
      "When I spot a logical contradiction or a practical limit, I pivot the target decisively and redefine a problem that holds up in the real market.",
    ],
  },
  {
    title: "I add a business model so the plan can be executed end to end.",
    body: [
      "Rather than just listing analysis results, I design weighted models and scenario comparisons myself to set decision criteria, and check that conclusions don't depend on particular conditions. I then design B2B/B2C revenue structures and market size so that a good feature can work as a real business.",
    ],
  },
  {
    title: "When things get tough, I break through by focusing on what matters.",
    body: [
      "I don't shy away from moments when the team disagrees or work stalls right before a deadline. I cut vague add-on features, align the team around the core value, and deliver the project on time at the highest quality.",
    ],
  },
];

export const recognition = [
  { date: "2024.11", title: "Best Paper Award (Multimodal AI Service for People with Hearing Impairments)", sub: ["Korea Multimedia Society"] },
  {
    date: "2024.11",
    title: "Patent Application",
    note: "(Method, system and non-transitory computer-readable recording medium for providing a multimodal service for people with hearing impairments)",
    sub: ["10-2025-0008538"],
  },
  { date: "2024.06", title: "1st Place, IR Pitch — IP-Based Entrepreneurship Course (DIA)", sub: ["Judged by an external panel of investors and patent attorneys, out of 7 teams"] },
  { date: "2024.07", title: "Finalist, 12th Chungnam Public Data Startup Competition (DIA)", sub: ["Chungnam Center for Creative Economy & Innovation"] },
  { date: "2024.08", title: "Finalist, AI Idea Competition (Ttobaki)", sub: ["Future and Software Foundation, 21.8:1 competition rate"] },
];

export const projects: Project[] = [
  {
    slug: "comento",
    slideCount: 7,
    bandColor: "#BFD6FF",
    featured: true,
    card: {
      badge: "Individual project",
      title: "Selecting Seoul Districts for an E-Motorcycle Pilot Program",
      meta: "Comento PM Bootcamp · Mock bid for Seoul's Smart City Project · 2026.07–2026.08",
      oneliner: "Analyzed Seoul's population, spending and infrastructure data to pick the top 3 districts for switching deliveries to e-motorcycles",
      judge: "Built a 4-scenario dashboard that lets decision-makers change the weights and decide for themselves",
      role: "Planning & data analysis (Python data cleaning, district typing, scenario modeling, rider personas)",
      keyPoints: [
        { from: "Listing raw metrics", to: "4 decision scenarios", note: "Weight-change simulation" },
        { from: "One-size-fits-all analysis", to: "3 district types", note: "Business, residential and mixed, based on population" },
        { from: "Unit mismatch", to: "Min-Max normalization", note: "Consistent scales for sales, spending and store counts" },
      ],
    },
    nav: { name: "Comento PM Bootcamp", desc: "Priority districts for e-motorcycle adoption in Seoul" },
    eyebrow: "Comento PM Bootcamp · Individual project",
    headline: ["Beyond listing metrics, I designed a structure that lets decision-makers", "change the criteria and decide for themselves."],
    sub: "Priority districts for e-motorcycle adoption across Seoul's 25 districts, based on population, spending and infrastructure data, plus a B2B2C pricing plan",
    meta: [
      { label: "Period", value: "2026.07–2026.08" },
      { label: "Role", value: "Service planning & data analysis" },
      { label: "Tools", value: "Python, Google Sheets" },
    ],
    summary:
      "At first I merged population, restaurant, charging-station and air-quality data into one simple sum, and got the feedback that \"using all the data at once, without priorities, hides the business logic.\" I redesigned the approach from scratch: I grouped districts into three commercial types, built four decision scenarios with adjustable weights for sales, spending and restaurant density, and completed a business model tailored to riders.",
    background: {
      lead: "Assuming a bid for Seoul's Smart City Project, I had to select the top 3 pilot districts for converting gasoline delivery motorcycles to electric ones, and write the proposal.",
      note: "In week 1, I merged registered population, air pollution, EV charging stations and restaurant counts all at once to score each district. A working mentor pointed out that I was \"buried in the analysis, rushing to use every metric without priorities — real planning narrows down to a business conclusion by testing hypotheses one at a time.\" I rebuilt the analysis framework from the ground up.",
    },
    execution: [
      {
        title: "Three district types from activity population, and testing peak-time hypotheses",
        bullets: [
          "Registered population alone couldn't explain daytime delivery demand in office areas, so I cross-analyzed registered population with hourly living population and sorted the districts into three commercial types.",
        ],
        note: "My hypothesis — demand peaks at weekday lunch in business districts, on weekday evenings and weekends in residential districts, and throughout the day in mixed districts — was well received by the mentor.",
      },
      {
        title: "Cleaning delivery infrastructure (restaurant density) and spotting supply–demand gaps",
        bullets: [
          "On the hypothesis that \"restaurant density is the core of delivery infrastructure,\" I used Python to extract district names from the lot addresses in Seoul's restaurant and café license data and built a delivery-supply metric.",
        ],
        note: "The results showed an overwhelming concentration in Gangnam (about 16,000 restaurants), while Jongno and Jung had mid-range restaurant counts (about 8,400) but ranked 1st–2nd in Seoul for per-capita food spending (KRW 730–940K) — the profile of high-efficiency office districts.",
      },
      {
        title: "Four weighted scenarios with Min-Max normalization, and a rider business model",
        bullets: [
          "So executives could decide flexibly depending on business direction, I moved activity-population ratio (a redundant signal) to an interpretive metric, Min-Max-normalized three core metrics — sales, spending and restaurant count — and modeled four weight scenarios (equal, sales-, spending- and supply-focused).",
          "Reflecting Seoul's 2026 e-motorcycle subsidy guidelines (KRW 250K extra for 3kW+ charging; an extra 50% city subsidy for shared battery-swap stations), I split riders into full-time (worried about slow-charging waits and breakdowns) and part-time (worried about upfront costs and long contracts), and designed three pricing plans plus a 'mobile pit stop' promotion with free loaner bikes.",
        ],
      },
    ],
    extraCards: [
      {
        title: "From a failed hypothesis to the final Top 3, in four rounds",
        arrows: true,
        columns: [
          { label: "Week 1 (first hypothesis)", title: "Summed 5 datasets;\ntook the 'no priorities' feedback", tag: "25 districts" },
          { label: "Week 2 (district types)", title: "3 types from registered and living\npopulation; food spending in Python", tag: "Narrowed to 10" },
          { label: "Week 3 (infrastructure)", title: "Cleaned restaurant addresses;\nmarket-size bubble chart", tag: "5 districts tested" },
          { label: "Week 4 (scenario model)", title: "4 weighted simulations;\npolicy portfolio proposal", tag: "Final Top 3", highlight: true },
        ],
      },
      {
        title: "Targets that hold under any weighting",
        columns: [
          { label: "Scenario 01", title: "Equal sales/spending/supply 34:33:33", tag: "Gangnam · Jung · Songpa" },
          { label: "Scenario 02", title: "Sales-focused (60%)", tag: "Gangnam · Songpa · Jung" },
          { label: "Scenario 03", title: "Spending-focused (60%)", tag: "Gangnam · Jung · Yeongdeungpo" },
          { label: "Scenario 04", title: "Supply-focused (60%)", tag: "Gangnam · Jung · Songpa" },
        ],
      },
    ],
    results: [
      "Gangnam and Jung stayed in the Top 3 in every scenario regardless of weights; I proposed a final three including Songpa to represent the mixed district type.",
      "Completed three pricing plans tailored to rider personas (full purchase KRW 1.5M / battery subscription KRW 80–90K per month / rental KRW 150–200K per month) and a revenue structure that breaks even within 3–4 months.",
      "Received the top evaluation from a working PM mentor: \"The link between data structuring and business strategy is stronger than what's usually done in practice.\"",
    ],
    lessons: [
      {
        head: "Data planning is about designing the structure of a decision, not listing numbers.",
        body: "Week 1's trial and error showed me that four scenarios, which let people change the criteria based on what they value, persuade far better than pouring in all the data at once.",
      },
      {
        head: "I learned to read the structural bias built into metrics.",
        body: "Business districts kept scoring 3–5x higher however I changed the weights, which revealed that the chosen metrics themselves favored office areas. I proposed adding a mixed district (such as Songpa) as a policy choice to keep the selection representative.",
      },
      {
        head: "A business model works when you dig into domain constraints and the user's (rider's) real context.",
        body: "Research confirmed the legal constraints on chargers and full-time riders' fear of losing income when a breakdown cuts off orders. I addressed both with the subsidy guidelines (an extra 50% city subsidy for battery-swap stations) and a free mobile loaner service.",
      },
    ],
  },
  {
    slug: "capstone",
    slideCount: 4,
    bandColor: "#95B0B4",
    featured: true,
    card: {
      badge: "Best Paper Award",
      title: "Multimodal AI Alerts for Dangerous Sounds, for People with Hearing Impairments",
      meta: "Data Science Capstone · 2024.09–2024.12",
      oneliner: "A wearable service that delivers dangerous and everyday sounds as visuals and vibration",
      judge: "Identified the data-collection limits of the first idea (a hearing-dog training model) and pivoted to a multimodal service built on 44K audio samples",
      role: "Research, including securing 44,000+ training audio samples · UI design / co-planning & presentation",
      keyPoints: [
        { from: "Can't watch a screen constantly", to: "Visual + vibration multimodal UX", note: "3-level noise alert structure" },
        { from: "Environmental noise", to: "95.4% accuracy", note: "Noise filtering and a CNN-LSTM hybrid" },
        { to: "Best Paper Award, patent filed", note: "Team achievement" },
      ],
    },
    nav: { name: "Multimodal AI Service for People with Hearing Impairments", desc: "Turning 125 sounds into vibration and on-screen alerts" },
    eyebrow: "Data Science Capstone | Korea Multimedia Society Best Paper Award · Patent filed",
    headline: ["To close the gap between daily life and the dangers that can't be heard,", "I translated 125 sounds into vibration and visual UX."],
    sub: "A deep-learning noise classifier built on 44,810 audio samples, and a wearable multimodal alert-and-response service",
    meta: [
      { label: "Period", value: "2024.09–2024.12" },
      { label: "Role", value: "Research, UI design, co-planning & presentation" },
      { label: "Tools", value: "Python, Figma" },
    ],
    summary:
      "A smartwatch-based multimodal AI service that helps people with hearing impairments notice everyday and emergency sounds right away. It combines a deep-learning model that classifies 125 sounds from 44,810 audio samples with distance and direction estimation, and a UX that carries through to what to do next. Recognized for both technical quality and commercial potential, it won the Korea Multimedia Society Best Paper Award and has been filed as a patent.",
    background: {
      lead: "Existing sound-alert apps recognized only a few sounds and showed plain text on a phone screen. Users couldn't check them constantly, and everyday noises (appliances, public transit) still left them socially disconnected.",
      note: "We first planned an 'AI-based hearing-dog training model,' but ran into limits in data collection and in communicating with the trainees (the dogs). For a feasible solution, we pivoted to a smartwatch service, where large-scale audio data was available and feedback could be delivered instantly against the skin.",
    },
    execution: [
      {
        title: "Noise control and a distance-specific training pipeline",
        bullets: [
          "To handle real-world noise, we removed background noise with a Wiener filter, extracted audio features with MFCC, and designed a hybrid model combining spatial patterns (CNN) and temporal context (LSTM).",
        ],
        note: "Because accuracy dropped with distance, we trained on data split into 10m, 50m and 100m, and used TDOA (time difference of arrival) to estimate where a sound came from and how far away it was.",
      },
      {
        title: "Three-level risk alerts and a response UX",
        bullets: [
          "To prevent alert fatigue, we used DESED to split sounds into level 1 (everyday: rice cooker, subway), level 2 (everyday danger: car horns, bicycles) and level 3 (disaster: fire sirens), with different vibration strength and visual UI for each.",
        ],
        note: "Since speaking can be difficult for people with hearing impairments, a fire alert shows the direction (\"2 o'clock, 500m ahead\") and sends a one-touch text to emergency services (119) with the user's location and hearing status.",
      },
      {
        title: "Proving business potential beyond accessibility",
        bullets: [
          "In the poster presentation and review, we argued that the technology goes beyond social good: it is a B2B/B2G business that can expand into the growing senior hearing-loss market, industrial safety monitoring and global smart healthcare.",
        ],
      },
    ],
    results: [
      "Reached 95.4% classification accuracy (F1 91.0%) across 125 sounds, a 2.1m location error within 100m, and 0.5s average recognition time in emergencies, overcoming the technical limits of existing alert apps.",
      "Won the Korea Multimedia Society Best Paper Award, recognized for expanding beyond accessibility into the senior hearing-loss market and industrial safety monitoring.\n(Final capstone grade A+ and scholarship)",
      "Filed a patent to secure the IP for distance-based noise classification and a wearable multimodal alert architecture.",
    ],
    lessons: [
      {
        body: "The quality of an AI service depends less on model accuracy than on **delivering features that are truly useful to real users** — and to go beyond the technology, **it also needs a viable business**.",
      },
      {
        body: "**Quickly admitting the data limits of our first idea and pivoting** taught me to check data availability and technical feasibility first, at the planning stage.",
      },
    ],
  },
  {
    slug: "dia",
    slideCount: 11,
    bandColor: "#D8B7B4",
    featured: true,
    card: {
      badge: "Finalist · Top 13",
      title: "Insulin Cooler and AI Blood-Glucose Prediction for People with Type 1 Diabetes",
      meta: "IP-Based Entrepreneurship · 12th Chungnam Public Data Startup Competition · 2024.03–2024.06",
      oneliner: "A healthcare service combining a portable insulin cooler with an AI blood-glucose prediction app",
      judge: "Dropped the first target because dementia patients struggle to recognize their own diabetes, and pivoted to people with type 1 diabetes after a patent search",
      role: "Business model (BM) planning, patent and market research, Figma app prototyping, IR pitching",
      keyPoints: [
        { from: "Contradiction in the dementia target", to: "Pivot to type 1 diabetes", note: "Market gap verified by a full patent and product review" },
        { from: "Unclear business case", to: "Revenue model · BM design", note: "Market share estimated from 36,000 patients in Korea" },
        { to: "1st in IR pitch, competition finalist", note: "Team achievement" },
      ],
    },
    nav: { name: "DIA", desc: "Portable insulin cooler and AI blood-glucose prediction" },
    eyebrow: "IP-Based Entrepreneurship · 12th Chungnam Public Data Startup Competition | Finalist (Top 13) · IR pitch to VCs and patent attorneys",
    headline: ["Past the limits of the dementia and pediatric hypotheses,", "I planned a type 1 diabetes solution that covers everything from storage to dosing."],
    sub: "A target pivot based on patent and competitor analysis, and a portable insulin cooler with an AI blood-glucose prediction app",
    meta: [
      { label: "Period", value: "2024.03–2024.06" },
      { label: "Role", value: "Led the target pivot, UI design, co-planning & presentation" },
      { label: "Status", value: "Startup competition Top 13" },
    ],
    summary:
      "A healthcare service for people with type 1 diabetes that keeps insulin — which must be stored at the right temperature — safe on the go, and warns of blood-glucose changes in advance. Patent and product analysis showed a combination not available in Korea, which settled the target; we then built out the business model from market sizing to device and app design and outsourced manufacturing. We placed 1st out of 7 teams before an external panel of investors and patent attorneys, and reached the finals of the 12th Chungnam Public Data Startup Competition.",
    background: {
      lead: "We set out to solve two problems at once: insulin loses potency outside 2–8°C, and the 5–10 minute data delay of continuous glucose monitors (CGMs) creates a risk of hypoglycemic shock.",
      note: "Talking with people who had caregiving experience, we confirmed the contradiction in our first target — dementia patients with diabetes often can't recognize their own condition — and pivoted to children and teens. Similar research and models already existed there, so after searching patents and similar products ourselves, we settled on people with type 1 diabetes, who had no alternative in Korea.",
    },
    execution: [
      {
        title: "Pivot to type 1 diabetes based on patent and competitor analysis",
        bullets: [
          "We compared domestic and foreign patents, overseas products (such as ViviCap by Israel's Tempramed) and three glucose apps (CareSens Air, Pasta, FreeStyle Libre) on temperature control, alerts, app integration and glucose calibration, and confirmed that neither a portable cooler with alerts nor an AI glucose prediction app existed in Korea.",
        ],
        note: "We listed the pain points in existing apps (time-limited silent mode, too many taps, no smartwatch integration) and made personalized alerts and smartwatch integration the core features.",
      },
      {
        title: "Conservative market sizing and revenue model design",
        bullets: [
          "To prove viability from an investor's point of view, we designed a dual revenue structure combining hardware sales (KRW 200K per unit) and a premium app subscription (KRW 9,900 per month / KRW 120K per year).",
        ],
      },
      {
        title: "IR pitch strategy",
        bullets: [
          "We set up an office-worker patient persona and used the film 'Sugar,' about type 1 diabetes, as an icebreaker in the marketing strategy to draw the judges in. To prepare for tough questions about mass-producing the hardware, we built a B2B outsourced-manufacturing plan and backup material that lowered early production risk and showed realistic execution.",
        ],
      },
    ],
    extraCards: [
      {
        title: "Target pivot",
        arrows: true,
        columns: [
          { label: "Hypothesis 1", title: "Dementia patients", titleStrike: true, tag: "Contradiction: can't recognize their own diabetes" },
          { label: "Hypothesis 2", title: "Children & teens", titleStrike: true, tag: "Overlaps with existing papers and patents" },
          { label: "Final", title: "Type 1 diabetes", tag: "Gap in app-connected coolers, plus growing government support", tagPlain: true, highlight: true },
        ],
      },
    ],
    results: [
      "Placed 1st out of 7 teams in the IP-Based Entrepreneurship IR pitch, judged on business viability by an external panel of working VCs and patent attorneys.",
      "Competed against operating startups in the 12th Chungnam Public Data Startup Competition, passed the document screening and advanced to the final presentation (Top 13).",
    ],
    lessons: [
      {
        body: "I learned that **real user context** comes before an innovative idea. Once I let go of the confirmation bias of being attached to the novelty of an insulin cooler for dementia patients, a viable type 1 diabetes target and a concrete BM came into view.",
      },
      {
        body: "I learned that **in hardware and healthcare planning, technical and physical feasibility must be validated**. Judges' feedback on mass production and implementation in the competition finals showed me that a planner must explain not only the screens but also the production network (such as B2B outsourcing) and regulations to be persuasive.",
      },
    ],
  },
  {
    slug: "silver-ribbon",
    slideCount: 17,
    bandColor: "#9EADBD",
    featured: true,
    card: {
      badge: "Project lead",
      title: "A Senior-Friendly Dining Campaign Built on BC Card Spending Data",
      meta: "AI Financial Big Data Platform · Spending Data Analysis & Idea Competition · 2026.08–2026.09",
      oneliner: "Identified pilot districts for 'Silver Ribbon,' a certification campaign that removes digital barriers for seniors",
      judge: "Since kiosk frustration is greatest at everyday neighborhood restaurants, gave payment count a higher weight than payment amount",
      role: "Data analysis · visualization · business planning, project lead",
      keyPoints: [
        { from: "Simple population density", to: "Top 5 dining districts identified", note: "Min-Max normalized scoring" },
        { from: "Ineffective kiosk training", to: "'Silver Ribbon' certification campaign", note: "BM planning" },
        { from: "Blind spots in the plan", to: "Logic tightened by answering counterarguments", note: "" },
      ],
    },
    nav: { name: "SILVER RIBBON", desc: "Senior-friendly store certification campaign based on BC Card spending data" },
    eyebrow: "1st AI Financial Big Data Platform Spending Data Idea Competition",
    headline: ["For seniors who turn away at the kiosk,", "I used spending data to identify the top 5 pilot districts."],
    sub: "A normalized scoring model built from food-and-beverage card payments and living population for ages 60+, and 'Silver Ribbon,' a senior-friendly store certification campaign",
    meta: [
      { label: "Period", value: "2026.08–2026.09" },
      { label: "Role", value: "Data analysis, BM planning, project lead" },
      { label: "Tools", value: "Python, Figma" },
    ],
    summary:
      "For seniors left out of digital ordering, I planned 'Silver Ribbon,' a BC Card campaign that certifies stores offering in-person ordering and large-print menus. Using a priority score that combines card payment data for ages 60+ with living population, I identified the top 5 pilot districts where the campaign's effect could be tested most clearly. I led planning, analysis and design across the team and completed a campaign plan covering the certification system, KPIs and how to measure results.",
    background: {
      lead: "86% of seniors' card payments happen offline, and 48% of those are at restaurants and cafés — yet only 18% of older adults can complete an order on a kiosk on their own.",
      note: "Kiosk training fits seniors to the machine and is easily forgotten, so I judged it ineffective. Instead, I chose a certification program that encourages stores to guarantee an analog option by helping seniors order in person.",
    },
    execution: [
      {
        title: "ACE certification system and a win-win for three parties",
        bullets: [
          "I built three certification levels around ordering accessibility (Accessible), digital inclusion (Enabling) and psychological care (Considerate), and designed a 7-step certification process from store recruitment to feedback.",
        ],
        note: "I mapped the pain points of three personas — seniors, families and store owners — and connected payment discounts and a certified-store finder for seniors, senior payment reports and fee benefits for owners, and a high-frequency everyday spending segment for BC Card.",
      },
      {
        title: "A priority scoring model built on payment data",
        bullets: [
          "I joined January–March 2026 dining payment data for ages 60+ with living population at the city and district level, Min-Max-normalized four indicators, and computed a weighted priority score.",
        ],
      },
      {
        title: "Success metrics and addressing limitations",
        bullets: [
          "I defined KPIs for seniors (campaign satisfaction, intent to revisit), BC Card (growth in payment amount and count for ages 60+) and stores (BC Card payment share at certified stores).",
        ],
        note: "I flagged that stores joining voluntarily may already be senior-friendly (self-selection bias), and proposed a difference-in-differences (DID) design that compares sales trends of certified stores with similar control stores to measure the campaign's net effect.",
      },
    ],
    results: [
      "Quantitatively identified the top 5 districts as pilot testbeds — not simply where older people are concentrated, but where the campaign's effect on payment conversion can be verified most clearly.",
      "Completed a final plan that includes expanding beyond dining to multi-generation-friendly certification for pharmacies and clinics, and a roadmap for B2B/B2G commercial-district consulting reports using the generational spending data collected.",
    ],
    lessons: [
      { body: "The value of data analysis goes beyond explaining what is happening — it lies in **setting priorities for where a business should start**." },
      { body: "**Answering each counterargument to the plan with evidence** actually trimmed vague scope and made the logic stronger." },
    ],
  },
  {
    slug: "ttobaki",
    slideCount: 13,
    bandColor: "#ACA9BB",
    featured: false,
    card: {
      title: "Ttobaki",
      meta: "",
      oneliner: "",
      role: "",
      moreDate: "2024.06–2024.08",
      moreName: "Ttobaki",
      moreDesc: "AI service for children's language development · Passed round 1 at a 21.8:1 rate · PM",
    },
    nav: { name: "Ttobaki", desc: "AI pronunciation coaching app for children with language delays" },
    eyebrow: "4th Future and Software Idea Competition",
    headline: ["For children who miss the golden window for speech therapy,", "I planned an AI pronunciation app they can use at home every day."],
    sub: "Pronunciation correction built on open-source speech recognition, and diagnostic-test marketing",
    meta: [
      { label: "Period", value: "2024.06–2024.08" },
      { label: "Role", value: "PM, marketing" },
      { label: "Status", value: "Passed round 1 at 21.8:1" },
    ],
    summary:
      "A speech-therapy support app: as a child with a language delay practices at home, speech-recognition AI finds mispronounced sounds and shows where the tongue should be. After round 1, mentoring flagged a weak business case, so we rebuilt the business plan with market sizing, competitor figures and expansion targets. As the team's PM, I helped pass round 1 at a 21.8:1 competition rate and advance to the final presentation.",
    background: {
      lead: "With one speech therapist for every 72 children in special schools, and private centers charging KRW 70–80K per session, children get only about 50% of the therapy they need. They needed a way to keep practicing between sessions.",
      note: "Without clinical domain knowledge, our target was vague, and ideas poured in at every meeting until the direction blurred into feature overload. We narrowed the scope to at-home pronunciation practice for children with slow language development, which defined the service.",
    },
    execution: [
      {
        title: "Pronunciation correction on open-source speech recognition",
        bullets: [
          "Competitor analysis showed that mouth shape and tongue position are central to speech therapy, so I planned a structure that finds mispronunciations with an open-source model (based on DeepSpeech2) and shows the tongue position for that sound.",
        ],
        note: "Using open source instead of building our own model cut development time and cost, and a pronunciation camera plus a character-growth reward ('Raise Jjukjjuki') kept children practicing every day.",
      },
      {
        title: "Marketing that lowers the barrier to entry",
        bullets: [
          "Instead of the heavy term 'language development disorder,' I planned a diagnostic test that presents a child's language level as a job type, and designed early acquisition channels through partnerships with daycare and speech-therapy centers and promotion in parent communities.",
        ],
      },
      {
        title: "Leading communication to clear a last-minute bottleneck",
        bullets: [
          "Two days before the deadline, when collecting deliverables stalled, I called an immediate video meeting and realigned the scope and completion dates that each member had understood differently.",
        ],
        note: "I split the last two days into hours, reset each owner's deadline, and collected the deliverables against that schedule to submit on time.",
      },
    ],
    results: [
      "Passed the round 1 document screening at a 21.8:1 competition rate, and completed the final presentation after redesigning the business case based on mentoring feedback.",
      "Overcame the cost of building the technology by using open source, and built a solid business plan spanning B2C subscriptions and B2B (daycare partnerships).",
    ],
    lessons: [
      {
        body: "I clearly felt **the difference between a 'good feature' and a 'business that sells'**. Until mentoring, I focused only on the AI pronunciation feature itself, but learned that without a strategy to attract early users and a revenue model, even a great feature won't become a business.",
      },
      {
        body: "I learned that **good planning starts with deciding what to cut**, and that the tighter the schedule, the more important it is to align the team's criteria quickly. **Trimming a flood of ideas down to the core value**, and reconciling the requirements and schedules the team understood differently right before the deadline, taught me how to control project scope as a PM.",
      },
    ],
  },
  {
    slug: "aidam",
    slideCount: 19,
    bandColor: "#FFEFCA",
    featured: false,
    card: {
      title: "AI-DAM",
      meta: "",
      oneliner: "",
      role: "",
      moreDate: "2026.03–2026.05",
      moreName: "AI-DAM",
      moreDesc: "AI childcare matching platform · Joined mid-project, redesigned the revenue model and refined the plan",
    },
    nav: { name: "AI-DAM", desc: "Personalized childcare facility recommendations" },
    eyebrow: "2026 Seoul Big Data Competition (Startup Track)",
    headline: ["For parents lost searching for childcare information, I brought 918 scattered public childcare facilities", "into one place and built a sustainable BM."],
    sub: "An AI facility recommendation platform that integrates six Seoul public childcare datasets",
    meta: [
      { label: "Period", value: "2026.03–2026.05" },
      { label: "Role", value: "Revenue model design, plan refinement" },
      { label: "Tools", value: "Figma" },
    ],
    summary:
      "An app that gathers childcare information scattered across ministries in one place and uses AI to recommend public childcare facilities that fit a child's age, location and needs. Joining mid-project, I strengthened the data behind the problem and redesigned a revenue model that had counted costs as revenue into a premium subscription and a data API for real-estate platforms. With the development team, we built a working app with AI recommendations, map search and filtering.",
    background: {
      lead: "Seven infant and nine elementary childcare services run as 16 separate programs across three ministries, and 33.2% of home caregivers don't even know these services exist. With no unified search, parents relied on uncertain information from parenting forums and blogs.",
      note: "In a survey of members of a Seoul parenting forum, 'it's hard to find a place that fits my child' (55.6%) was the biggest pain point, and every respondent said they would use the service.",
    },
    execution: [
      {
        title: "Fully redesigned a mixed revenue model that works despite low early traffic",
        bullets: [
          "I corrected the original plan's confusion between revenue and cost, and diversified revenue into B2C, B2B (DaaS) and SaaS for institutions so the platform could earn even at an early stage.",
        ],
      },
      {
        title: "Managing collaboration with front-end and back-end",
        bullets: [
          "Working with three front-end and back-end developers, I volunteered to manage the overall schedule and coordinated so that planning deliverables and development wrapped up smoothly.",
        ],
      },
    ],
    results: [
      "Integrated 918 childcare facilities from six Seoul public datasets, and completed an early-stage app with AI recommendations, map search, condition filters and usage history.",
      "In a pre-launch survey of parents in Seoul, 100% said they would use the service (66.7% actively, 33.3% likely), confirming market demand.",
    ],
    lessons: [
      {
        body: "**Critical thinking** isn't just pointing out problems — **it works when you bring numbers and alternatives with it**. When I flagged gaps in the original plan, I offered dual-income childcare-gap statistics and concrete B2C subscription, DaaS and SaaS revenue structures as alternatives, which **quickly persuaded the team and raised the quality of the plan**.",
      },
      {
        body: "To work well with developers, **planners also need to understand the system's structure**. Understanding the data flow as we talked let the planning intent carry smoothly into working screens and server logic.",
      },
    ],
  },
];
