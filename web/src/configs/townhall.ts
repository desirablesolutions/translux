// ═══════════════════════════════════════════════════════════════════════
// TRANSLUX TOWNHALL — Unified Data Layer
// All data for the four pillars: Social, Politics, Education, Resources
// ═══════════════════════════════════════════════════════════════════════

export const executiveActions = [
  { date: "Jan 20, 2025", title: "Ending Government DEI Programs", impact: "critical" as const, summary: "EO signed revoking all federal diversity, equity & inclusion programs — disproportionately impacting LGBTQ+ federal workers.", source: "https://www.whitehouse.gov/presidential-actions/2025/01/ending-illegal-discrimination-and-restoring-merit-based-opportunity/", tag: "Employment" },
  { date: "Jan 20, 2025", title: "Gender Policy: Only Two Sexes", impact: "critical" as const, summary: "EO directing all federal agencies to recognize only 'male' and 'female', erasing non-binary and trans identities from federal records.", source: "https://www.whitehouse.gov/presidential-actions/2025/01/defending-women-from-gender-ideology-extremism-and-restoring-biological-truth-to-the-federal-government/", tag: "Identity" },
  { date: "Jan 22, 2025", title: "Reversing Military Trans Inclusion", impact: "critical" as const, summary: "EO reinstating ban on transgender individuals serving in the US military.", source: "https://www.whitehouse.gov/presidential-actions/2025/01/restoring-america-s-fighting-force/", tag: "Military" },
  { date: "Jan 28, 2025", title: "Targeting CDC LGBTQ+ Health Data", impact: "high" as const, summary: "CDC directed to remove LGBTQ+-specific health data resources, including HIV prevention materials.", source: "https://www.hhs.gov/", tag: "Healthcare" },
  { date: "Feb 5, 2025", title: "Education Anti-Trans Guidance", impact: "high" as const, summary: "Dept. of Education issued guidance threatening to withdraw Title IX funding from schools allowing trans students to use matching facilities.", source: "https://www.ed.gov/", tag: "Education" },
  { date: "Feb 13, 2025", title: "Prisons: Trans Inmate Policy", impact: "high" as const, summary: "Federal Bureau of Prisons directed to house all inmates based on biological sex only, ending protections for incarcerated trans people.", source: "https://www.justice.gov/", tag: "Incarceration" },
];

export const lawmakers = [
  { name: "Ron DeSantis", role: "Former Governor", state: "FL", party: "R", action: "Signed", bills: "HB 1557, SB 254" },
  { name: "Greg Abbott", role: "Governor", state: "TX", party: "R", action: "Signed", bills: "SB 14" },
  { name: "Mike Johnson", role: "House Speaker", state: "LA", party: "R", action: "Sponsored", bills: "SAFE Act" },
  { name: "Marjorie Taylor Greene", role: "Representative", state: "GA", party: "R", action: "Sponsored", bills: "Protect Children's Innocence Act" },
  { name: "Ted Cruz", role: "Senator", state: "TX", party: "R", action: "Co-Sponsored", bills: "Women's Bill of Rights" },
  { name: "Tom Cotton", role: "Senator", state: "AR", party: "R", action: "Sponsored", bills: "Uniformed Services Protection Act" },
  { name: "Josh Hawley", role: "Senator", state: "MO", party: "R", action: "Sponsored", bills: "Parents Bill of Rights" },
  { name: "Sarah Huckabee Sanders", role: "Governor", state: "AR", party: "R", action: "Signed", bills: "SAFE Act" },
  { name: "Kim Reynolds", role: "Governor", state: "IA", party: "R", action: "Signed", bills: "SF 538" },
];

export const bills = [
  { state: "Texas", name: "SB 14", status: "Passed", type: "Healthcare", desc: "Bans gender-affirming care for minors" },
  { state: "Florida", name: "HB 1521", status: "Active", type: "Bathroom", desc: "Restricts facility access by assigned sex" },
  { state: "Ohio", name: "HB 68", status: "Vetoed (Override)", type: "Youth", desc: "Bans youth gender-affirming care and sports" },
  { state: "Idaho", name: "HB 71", status: "Injunction", type: "Healthcare", desc: "Gender-affirming care ban blocked by court" },
  { state: "Missouri", name: "SB 49", status: "Active", type: "Education", desc: "Don't Say Gay provisions in schools" },
  { state: "Tennessee", name: "HB 1", status: "Passed", type: "Drag", desc: "Restricts drag performances in public" },
  { state: "Montana", name: "SB 99", status: "Passed", type: "Identity", desc: "Bans gender marker changes on birth certificates" },
  { state: "North Dakota", name: "HB 1254", status: "Passed", type: "Sports", desc: "Bans trans student athletes from competing" },
];

export const reps = [
  { name: "Sen. Tammy Duckworth", state: "IL", repType: "Senator", score: "A+" },
  { name: "Rep. Pramila Jayapal", state: "WA", repType: "Representative", score: "A" },
  { name: "Sen. Raphael Warnock", state: "GA", repType: "Senator", score: "A" },
  { name: "Sen. Ted Cruz", state: "TX", repType: "Senator", score: "F" },
  { name: "Rep. Jim Jordan", state: "OH", repType: "Representative", score: "F" },
  { name: "Sen. Tim Kaine", state: "VA", repType: "Senator", score: "B+" },
];

export const resources = [
  { name: "ACLU: Track LGBTQ+ Legislation", url: "https://www.aclu.org/legislative-attacks-on-lgbtq-rights", icon: "⚖️" },
  { name: "Trans Legislation Tracker", url: "https://translegislation.com/", icon: "🏳️‍⚧️" },
  { name: "Human Rights Campaign", url: "https://www.hrc.org/resources/state-maps", icon: "🌈" },
  { name: "Lambda Legal", url: "https://lambdalegal.org/", icon: "🏛️" },
  { name: "GLAAD: Anti-LGBTQ+ Bills", url: "https://glaad.org/", icon: "📢" },
  { name: "Movement Advancement Project", url: "https://www.lgbtmap.org/", icon: "📊" },
];

export const mutualAid = [
  { title: "Legal Defense Fund — OK", raised: "$14k", goal: "$20k", progress: 70 },
  { title: "Relocation Fund — TX Teens", raised: "$45k", goal: "$50k", progress: 90 },
  { title: "Florida HRT Access Program", raised: "$3k", goal: "$10k", progress: 30 },
  { title: "Appalachia Trans Support", raised: "$8k", goal: "$15k", progress: 53 },
];

export const localActions = [
  { area: "Austin, TX", name: "Equality Texas", action: "Rally at Capitol (Friday 10am)" },
  { area: "Orlando, FL", name: "Zebra Coalition", action: "Mutual Aid Packing (Sat 2pm)" },
  { area: "SLC, UT", name: "Project Rainbow", action: "Letter Writing Campaign" },
  { area: "Portland, OR", name: "Q Center", action: "Community Defense Training (Sun 1pm)" },
  { area: "Chicago, IL", name: "Brave Space Alliance", action: "Resources Distribution (Wed 4pm)" },
];

export const protestEvents = [
  { date: "MAR 12", title: "Protect Trans Kids Rally", loc: "Columbus, OH" },
  { date: "MAR 15", title: "Trans Day of Visibility March", loc: "Washington, DC" },
  { date: "MAR 20", title: "Statehouse Sit-In", loc: "Boise, ID" },
  { date: "MAR 31", title: "International Trans Day of Visibility", loc: "Nationwide" },
  { date: "APR 5", title: "Equal Rights Now Rally", loc: "Nashville, TN" },
];

export const allyActions = [
  { title: "Defend Title IX", steps: "Call DOE rep. Use provided script.", time: "5 min" },
  { title: "Fund HRT", steps: "Donate to specific GoFundMes for trans healthcare.", time: "2 min" },
  { title: "Signal Boost", steps: "Share @TransLawCenter injunction updates.", time: "1 min" },
  { title: "Write Your Rep", steps: "Use our template to oppose HB 1521.", time: "10 min" },
];

export const hotlines = [
  { name: "Trans Lifeline", phone: "877-565-8860", desc: "Peer support hotline run by and for trans people.", icon: "🏳️‍⚧️" },
  { name: "The Trevor Project", phone: "866-488-7386", desc: "24/7 crisis intervention for LGBTQ young people.", icon: "💚" },
  { name: "National Suicide Prevention", phone: "988", desc: "Free, confidential 24/7 support.", icon: "📞" },
  { name: "SAGE Hotline", phone: "877-360-5428", desc: "Support for LGBTQ+ elders experiencing abuse.", icon: "💜" },
  { name: "GLBT National Help Center", phone: "888-843-4564", desc: "Peer counseling and local resources.", icon: "🌈" },
];

export const organizations = [
  { name: "ACLU", desc: "Tracking & fighting anti-LGBTQ+ legislation", url: "https://www.aclu.org/legislative-attacks-on-lgbtq-rights", icon: "⚖️", category: "legal" },
  { name: "Trans Legislation Tracker", desc: "Real-time tracking of anti-trans bills", url: "https://translegislation.com/", icon: "🏳️‍⚧️", category: "tracking" },
  { name: "Human Rights Campaign", desc: "State-by-state equality maps and resources", url: "https://www.hrc.org/resources/state-maps", icon: "🌈", category: "advocacy" },
  { name: "Lambda Legal", desc: "Legal advocacy for LGBTQ+ rights", url: "https://lambdalegal.org/", icon: "🏛️", category: "legal" },
  { name: "GLAAD", desc: "Media monitoring and rapid response", url: "https://glaad.org/", icon: "📢", category: "media" },
  { name: "Movement Advancement Project", desc: "Policy research and data", url: "https://www.lgbtmap.org/", icon: "📊", category: "research" },
  { name: "PFLAG", desc: "Support for LGBTQ+ people and families", url: "https://pflag.org/", icon: "👨‍👩‍👧", category: "support" },
  { name: "National Center for Trans Equality", desc: "Policy advocacy for trans rights", url: "https://transequality.org/", icon: "🏳️‍⚧️", category: "advocacy" },
  { name: "GLSEN", desc: "Safe schools for LGBTQ+ students", url: "https://www.glsen.org/", icon: "🏫", category: "education" },
  { name: "Immigration Equality", desc: "LGBTQ+ immigration rights", url: "https://immigrationequality.org/", icon: "🌍", category: "legal" },
];

export const glossary = [
  { term: "Gender Identity", def: "A person's internal sense of their own gender, which may or may not correspond with the sex assigned at birth." },
  { term: "Gender Expression", def: "The external display of gender through clothing, behavior, hairstyle, voice, and body characteristics." },
  { term: "Sexual Orientation", def: "An enduring pattern of romantic or sexual attraction to persons of the opposite sex, same sex, both sexes, or regardless of sex." },
  { term: "Transgender", def: "An umbrella term for people whose gender identity differs from the sex they were assigned at birth." },
  { term: "Non-binary", def: "An identity term for people whose gender is not exclusively male or female." },
  { term: "Cisgender", def: "A term for people whose gender identity matches the sex they were assigned at birth." },
  { term: "Intersex", def: "A variety of conditions where a person is born with reproductive or sexual anatomy that doesn't fit typical definitions of female or male." },
  { term: "Queer", def: "An umbrella term for sexual and gender minorities. Previously pejorative, it has been reclaimed by many LGBTQ+ people." },
  { term: "Gender-Affirming Care", def: "Medical interventions that align a person's physical characteristics with their gender identity, including hormone therapy and surgical procedures." },
  { term: "Title IX", def: "Federal civil rights law prohibiting sex-based discrimination in education programs; debates over its application to LGBTQ+ students are central to current policy fights." },
  { term: "Shield Laws", def: "State laws that protect LGBTQ+ individuals from out-of-state legal actions targeting gender-affirming care or other protected rights." },
  { term: "Deadnaming", def: "The act of referring to a transgender person by the name they used before transitioning, which can be harmful and disrespectful." },
];

export const timeline = [
  { year: "1969", title: "Stonewall Uprising", desc: "Riots at the Stonewall Inn in NYC spark the modern LGBTQ+ rights movement." },
  { year: "1973", title: "APA Removes Homosexuality", desc: "The American Psychiatric Association removes homosexuality from its Diagnostic and Statistical Manual." },
  { year: "1996", title: "Defense of Marriage Act", desc: "DOMA signed into law, defining marriage federally as between a man and a woman." },
  { year: "2003", title: "Lawrence v. Texas", desc: "Supreme Court strikes down sodomy laws, affirming the right to private consensual sexual conduct." },
  { year: "2010", title: "Don't Ask, Don't Tell Repeal", desc: "Congress repeals DADT, allowing LGBTQ+ individuals to serve openly in the military." },
  { year: "2015", title: "Obergefell v. Hodges", desc: "Supreme Court rules same-sex marriage is a constitutional right nationwide." },
  { year: "2020", title: "Bostock v. Clayton County", desc: "Supreme Court rules Title VII protects employees from discrimination based on sexual orientation and gender identity." },
  { year: "2023", title: "Record Anti-Trans Bills", desc: "Over 500 anti-trans bills introduced across state legislatures in a single year." },
  { year: "2025", title: "Federal Rollbacks", desc: "Series of executive orders targeting DEI, trans military service, and federal gender recognition." },
];

export const quizQuestions = [
  { q: "What federal law prohibits sex-based discrimination in education?", options: ["Title VI", "Title IX", "Title VII", "ADA"], correct: 1 },
  { q: "What Supreme Court case legalized same-sex marriage nationwide?", options: ["Lawrence v. Texas", "Roe v. Wade", "Obergefell v. Hodges", "Bostock v. Clayton County"], correct: 2 },
  { q: "What are 'shield laws' in the context of LGBTQ+ rights?", options: ["Laws banning conversion therapy", "Laws protecting from out-of-state legal actions on gender care", "Laws requiring inclusive curricula", "Laws mandating pronoun usage"], correct: 1 },
  { q: "Which year saw Stonewall?", options: ["1965", "1969", "1972", "1975"], correct: 1 },
  { q: "What does 'gender-affirming care' include?", options: ["Only surgery", "Only therapy", "Hormone therapy, surgery, and social support", "Conversion therapy"], correct: 2 },
  { q: "How many anti-trans bills were introduced in US state legislatures in 2023?", options: ["Over 50", "Over 150", "Over 300", "Over 500"], correct: 3 },
  { q: "What event does March 31 commemorate?", options: ["Pride Day", "National Coming Out Day", "Trans Day of Visibility", "Stonewall Anniversary"], correct: 2 },
];

export const testimonies = [
  { text: "When my state passed the healthcare ban, I didn't know where to turn. Finding this community saved me. The mutual aid fund helped me relocate before the law took effect.", author: "– Alex, 19, Texas" },
  { text: "As a teacher, I used the advocacy toolkit to write dozens of letters to my representatives. Three other teachers in my district joined me. Small actions compound.", author: "– Jamie, 34, Ohio" },
  { text: "The glossary helped me finally explain to my parents what non-binary means. They're still learning, but PFLAG gave them a community too.", author: "– River, 22, Georgia" },
];

export const mediaLiteracyTips = [
  { title: "Check the Source", desc: "Look for articles from established news outlets, legal organizations (ACLU, Lambda Legal), or official government documents." },
  { title: "Watch for Dog Whistles", desc: "Phrases like 'parental rights,' 'protecting children,' and 'biological reality' often frame anti-LGBTQ+ legislation as benign." },
  { title: "Verify Statistics", desc: "Always check if cited numbers come from peer-reviewed research. The Williams Institute, MAP, and HRC provide reliable LGBTQ+ data." },
  { title: "Recognize Moral Panic Framing", desc: "Media that disproportionately focuses on edge cases or sensationalizes trans youth healthcare may be engaging in moral panic." },
  { title: "Cross-Reference Claims", desc: "If a story makes bold claims, check it against Trans Legislation Tracker, ACLU updates, or Snopes for fact-checking." },
];

export const stateResources: Record<string, { status: string; orgs: string[]; notes: string }> = {
  "TX": { status: "Hostile", orgs: ["Equality Texas", "Trans Lifeline"], notes: "SB 14 banning youth gender-affirming care in effect." },
  "FL": { status: "Hostile", orgs: ["Zebra Coalition", "Equality Florida"], notes: "HB 1521 active. Don't Say Gay expansion imminent." },
  "CA": { status: "Protective", orgs: ["Transgender Law Center", "Equality California"], notes: "Shield laws active. Safe harbor for gender-affirming care." },
  "NY": { status: "Protective", orgs: ["Lambda Legal", "Ali Forney Center"], notes: "Full shield laws. Strong employment protections." },
  "OH": { status: "Hostile", orgs: ["TransOhio", "Kaleidoscope Youth Center"], notes: "HB 68 veto overridden. Youth healthcare ban in effect." },
  "IL": { status: "Protective", orgs: ["Equality Illinois", "Howard Brown Health"], notes: "Comprehensive protections. Gender-affirming care protected." },
  "GA": { status: "Mixed", orgs: ["Georgia Equality", "Lost-N-Found Youth"], notes: "No statewide protections. Atlanta has local ordinances." },
  "WA": { status: "Protective", orgs: ["QLaw Foundation", "Ingersoll Gender Center"], notes: "Shield laws active. Strong workplace protections." },
};

export const toolkitScripts = [
  { label: "📞 Call Script", text: `Hello, my name is [YOUR NAME] and I'm a constituent from [YOUR CITY].\n\nI'm calling to urge [REPRESENTATIVE NAME] to oppose HB 1521, which targets transgender individuals and restricts their access to public facilities.\n\nThis legislation is discriminatory and puts vulnerable people at risk. I urge you to vote NO.\n\nThank you for your time.` },
  { label: "✉️ Email Template", text: `Subject: Oppose HB 1521 — Protect Trans Rights\n\nDear [REPRESENTATIVE NAME],\n\nI am writing as your constituent to express my strong opposition to HB 1521. This bill restricts the rights of transgender individuals and sets a dangerous precedent.\n\nI urge you to vote NO on this harmful legislation.\n\nSincerely,\n[YOUR NAME]\n[YOUR ADDRESS]` },
  { label: "📱 Social Post", text: `🏳️‍🌈 Trans rights are human rights.\n\nHB 1521 targets transgender people's basic right to exist in public. Contact your rep TODAY.\n\n📞 Call: [REP PHONE]\n🗓️ Vote date: [DATE]\n\n#TransRightsAreHumanRights #ProtectTransKids #StopHB1521` },
];
