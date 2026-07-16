export type Scenario = {
  id: string;
  number: number;
  title: string;
  category: string;
  setting: string;
  briefing: string;
  objective: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  skillsTrained: string[];
  suggestedPersonalities: string[];
  color: string;
};

export const scenarios: Scenario[] = [
  // ── NEGOTIATION (1-10) ──────────────────────────────────────────────
  {
    id: "salary-negotiation-after-promotion",
    number: 1,
    title: "Salary Negotiation After Promotion",
    category: "Negotiation",
    setting: "Corporate office, private meeting room",
    briefing:
      "You've just been promoted to Senior Product Manager at a mid-size SaaS company after two years of exceeding every target. Your manager, Rachel, scheduled a 'compensation discussion' for this afternoon but HR already hinted the initial offer will be 12% below market rate. You have a competing offer from a rival firm that pays 25% more, but you genuinely prefer staying at your current company. The team you built from scratch just landed the company's biggest enterprise client, and everyone knows you were the driving force. You need to negotiate a package that reflects your market value without burning the goodwill you've built.",
    objective:
      "Secure a compensation package within 5% of the competing offer while preserving your relationship with Rachel and the company.",
    difficulty: 3,
    skillsTrained: ["Anchoring", "BATNA leverage", "Active listening", "Value articulation"],
    suggestedPersonalities: ["authority", "negotiator", "skeptic"],
    color: "oklch(0.72 0.19 42)",
  },
  {
    id: "vendor-contract-renewal-standoff",
    number: 2,
    title: "Vendor Contract Renewal Standoff",
    category: "Negotiation",
    setting: "Video conference call",
    briefing:
      "Your company relies on CloudScale, a cloud infrastructure vendor, whose three-year contract expires in 30 days. Their account executive, Marcus, just sent a renewal proposal with a 40% price increase citing 'market adjustments.' Switching vendors would take at least six months and cost roughly $200K in migration fees, and Marcus knows this. However, you recently discovered that CloudScale lost two major enterprise clients last quarter and is under pressure to retain accounts. You need to negotiate the renewal to a reasonable increase while securing better SLA terms and avoiding a costly migration.",
    objective:
      "Negotiate the price increase down to under 15% and secure a 99.95% uptime SLA guarantee.",
    difficulty: 4,
    skillsTrained: ["Information leverage", "Deadline management", "Concession strategy"],
    suggestedPersonalities: ["negotiator", "manipulator", "expert"],
    color: "oklch(0.65 0.22 15)",
  },
  {
    id: "co-founder-equity-split-dispute",
    number: 3,
    title: "Co-Founder Equity Split Dispute",
    category: "Negotiation",
    setting: "Startup co-working space, after hours",
    briefing:
      "You and your college friend Darren launched a fintech startup eight months ago with a handshake agreement to split equity 50/50. Since then, you've written 90% of the code, secured the first pilot customer, and worked 80-hour weeks while Darren handled 'business development' that produced zero signed deals. A prominent VC firm wants to invest $2M but requires a clean cap table and formal agreements first. Darren insists the original 50/50 deal stands and threatens to walk away with the brand name he registered. You need to restructure the equity in a way that reflects actual contributions without destroying the partnership or scaring off the investors.",
    objective:
      "Reach a revised equity split that fairly reflects contributions and satisfies the VC's requirements for a clean cap table.",
    difficulty: 5,
    skillsTrained: ["Fairness framing", "Emotional regulation", "Interest-based bargaining"],
    suggestedPersonalities: ["emotional", "victim", "negotiator"],
    color: "oklch(0.58 0.24 330)",
  },
  {
    id: "international-trade-tariff-talks",
    number: 4,
    title: "International Trade Tariff Talks",
    category: "Negotiation",
    setting: "Government trade ministry conference room, Brussels",
    briefing:
      "You represent a consortium of European textile manufacturers in bilateral trade talks with a Southeast Asian delegation led by Minister Thanh. New tariffs threaten to increase import costs by 35%, which would force three of your member factories to close within a year. Minister Thanh is under domestic pressure to protect her country's growing textile industry and has publicly promised 'no concessions to Western interests.' Your consortium has quietly developed a technology-transfer proposal that could benefit both sides, but presenting it too early might look desperate. You need to find common ground that protects your manufacturers while giving Minister Thanh a political win she can take home.",
    objective:
      "Negotiate a phased tariff reduction tied to a mutually beneficial technology-transfer agreement.",
    difficulty: 5,
    skillsTrained: [
      "Cross-cultural negotiation",
      "Win-win framing",
      "Patience",
      "Coalition building",
    ],
    suggestedPersonalities: ["authority", "skeptic", "contrarian"],
    color: "oklch(0.60 0.18 280)",
  },
  {
    id: "divorce-mediation-child-custody",
    number: 5,
    title: "Divorce Mediation Child Custody",
    category: "Negotiation",
    setting: "Family mediator's office",
    briefing:
      "You're mediating a custody arrangement between Sophia and James, who are divorcing after twelve years of marriage. They have two children aged 7 and 10, and both parents are loving but have radically different parenting philosophies and schedules. Sophia is a surgeon who works unpredictable hours but lives near the children's school, while James recently moved forty minutes away for a new job but has more flexible time. Previous mediation sessions ended with shouting, and the children's therapist warned that the conflict is already affecting the younger child's behavior. You need to guide both parents toward a custody arrangement that prioritizes the children's stability while making each parent feel heard.",
    objective:
      "Facilitate a workable custody agreement that both parents voluntarily accept and that centers the children's wellbeing.",
    difficulty: 4,
    skillsTrained: ["Neutral facilitation", "Empathy", "Reframing", "De-escalation"],
    suggestedPersonalities: ["emotional", "victim", "authority"],
    color: "oklch(0.70 0.16 200)",
  },
  {
    id: "real-estate-bidding-war-leverage",
    number: 6,
    title: "Real Estate Bidding War Leverage",
    category: "Negotiation",
    setting: "Real estate agent's office",
    briefing:
      "You've found your dream home in a competitive market — a renovated Victorian in Portland listed at $785K that already has four competing offers. Your agent, Kim, tells you the seller is an elderly widow named Dorothy who cares deeply about the home going to 'the right family.' Your maximum budget is $810K, but at least two other bidders can go higher. Kim discovered that Dorothy's late husband was a woodworking teacher and the house is full of his custom built-ins that most buyers plan to rip out. You need to craft an offer strategy that wins the house without overpaying, leveraging emotional connection alongside financial terms.",
    objective:
      "Win the bid for the house at or under $810K by differentiating your offer beyond price alone.",
    difficulty: 3,
    skillsTrained: ["Emotional persuasion", "Creative deal structuring", "Storytelling"],
    suggestedPersonalities: ["emotional", "storyteller", "mentor"],
    color: "oklch(0.74 0.14 130)",
  },
  {
    id: "hostage-negotiation-bank-robbery",
    number: 7,
    title: "Hostage Negotiation Bank Robbery",
    category: "Negotiation",
    setting: "Police command post outside a bank",
    briefing:
      "A failed bank robbery has turned into a hostage situation at First National on Main Street, with a lone gunman holding six people including a pregnant woman. The suspect, identified as 34-year-old Kevin Marsh, has a history of nonviolent offenses and appears panicked rather than calculated. He's demanding a car and safe passage, but tactical teams have already surrounded the building and there's no scenario where he drives away. Kevin stopped answering the bank phone ten minutes ago, and movement seen through the windows suggests growing agitation. You need to re-establish communication, keep everyone alive, and guide Kevin toward a peaceful surrender.",
    objective:
      "Re-establish dialogue with Kevin and negotiate a safe release of all hostages without tactical intervention.",
    difficulty: 5,
    skillsTrained: ["Crisis rapport building", "Active listening", "Patience under pressure"],
    suggestedPersonalities: ["emotional", "victim", "silent-judge"],
    color: "oklch(0.52 0.26 10)",
  },
  {
    id: "freelancer-scope-creep-pushback",
    number: 8,
    title: "Freelancer Scope Creep Pushback",
    category: "Negotiation",
    setting: "Video call with client",
    briefing:
      "You're a freelance UX designer three weeks into a $15K website redesign project for a boutique law firm. The managing partner, Helen, has made 47 revision requests — most of them outside the original scope — and now wants you to design a full mobile app 'since you're already in the system.' Your contract clearly defines the deliverables, but Helen is well-connected and could send you a wave of referrals. You've already invested 60 hours more than budgeted, and continuing at this pace means working at less than minimum wage. You need to enforce your boundaries, get paid fairly for extra work, and preserve the relationship for future business.",
    objective:
      "Establish clear boundaries on scope, negotiate fair compensation for additional work, and maintain the client relationship.",
    difficulty: 3,
    skillsTrained: ["Boundary setting", "Assertive communication", "Value framing"],
    suggestedPersonalities: ["manipulator", "people-pleaser", "authority"],
    color: "oklch(0.68 0.17 85)",
  },
  {
    id: "union-management-overtime-dispute",
    number: 9,
    title: "Union-Management Overtime Dispute",
    category: "Negotiation",
    setting: "Factory floor conference room",
    briefing:
      "As the plant manager of a 400-employee auto parts factory, you're facing a showdown with union steward Carlos Reyes over mandatory overtime. A surprise order from your biggest client requires 6 weeks of Saturday shifts, but the current collective bargaining agreement limits mandatory overtime to 2 consecutive weekends. Carlos has the workforce firmly behind him and is threatening a work-to-rule action that would cut productivity by 30%. Corporate is pressuring you to fulfill the order at all costs, and losing this client would put 50 jobs at risk — a fact Carlos doesn't know. You need to find a solution that fills the order, respects the union agreement, and doesn't trigger an escalation that hurts everyone.",
    objective:
      "Secure enough voluntary overtime coverage to meet the order deadline while honoring the collective bargaining agreement.",
    difficulty: 4,
    skillsTrained: ["Labor relations", "Creative problem-solving", "Transparency"],
    suggestedPersonalities: ["contrarian", "authority", "negotiator"],
    color: "oklch(0.63 0.20 55)",
  },
  {
    id: "sibling-inheritance-dispute",
    number: 10,
    title: "Sibling Inheritance Dispute",
    category: "Negotiation",
    setting: "Family attorney's conference room",
    briefing:
      "Your father passed away three months ago, leaving a $1.2M estate split equally among you and your two siblings in his will. Your older brother Nathan wants to sell the family lake house immediately for cash, but your younger sister Mia, who cared for your father during his final years, believes she deserves a larger share and wants to keep the property. You're the middle sibling everyone turns to for reason, but you also have strong feelings about preserving the lake house where you spent every childhood summer. The attorney has warned that if you can't reach an agreement within 60 days, probate court will decide — and legal fees will consume 15% of the estate. You need to broker a deal that honors your father's wishes, acknowledges Mia's sacrifices, and keeps the family intact.",
    objective:
      "Reach a voluntary agreement among all three siblings that avoids probate court and preserves family relationships.",
    difficulty: 4,
    skillsTrained: ["Mediation", "Emotional intelligence", "Fairness negotiation"],
    suggestedPersonalities: ["emotional", "victim", "contrarian"],
    color: "oklch(0.67 0.15 165)",
  },

  // ── PERSUASION (11-20) ──────────────────────────────────────────────
  {
    id: "convincing-board-to-pivot-strategy",
    number: 11,
    title: "Convincing Board to Pivot Strategy",
    category: "Persuasion",
    setting: "Corporate boardroom",
    briefing:
      "As CEO of a 200-person B2B software company, you've spent three months analyzing market data that clearly shows your flagship product will be obsolete within 18 months. The board of directors, led by chairman Walter Briggs, invested $30M in the current product line and is emotionally attached to the existing roadmap. Two board members are founders who built the original product and view any pivot as a personal rejection. Your head of engineering has a working prototype of the new direction that early beta testers love, but it requires $8M in new investment. You need to persuade the board to approve the pivot and fund the new product before the market window closes.",
    objective:
      "Secure board approval and $8M in funding for the strategic pivot within this single meeting.",
    difficulty: 5,
    skillsTrained: ["Data-driven persuasion", "Stakeholder management", "Vision casting"],
    suggestedPersonalities: ["skeptic", "authority", "contrarian"],
    color: "oklch(0.55 0.23 300)",
  },
  {
    id: "teen-refusing-mental-health-help",
    number: 12,
    title: "Teen Refusing Mental Health Help",
    category: "Persuasion",
    setting: "Family living room",
    briefing:
      "Your 16-year-old daughter Chloe has been withdrawing from friends, dropping grades, and spending entire weekends in her room for the past two months. You found a journal entry that hints at self-harm, and the school counselor called to express concern about her sudden behavioral changes. When you carefully brought up the idea of seeing a therapist, Chloe exploded, calling you invasive and threatening to go live with her other parent. She's always been independent and proud, and any hint of being 'broken' triggers immediate defensiveness. You need to persuade Chloe to at least try one therapy session without making her feel controlled, judged, or pathologized.",
    objective:
      "Get Chloe to voluntarily agree to attend at least one therapy session while maintaining her trust in you.",
    difficulty: 4,
    skillsTrained: ["Empathetic persuasion", "Motivational interviewing", "Patience"],
    suggestedPersonalities: ["emotional", "contrarian", "victim"],
    color: "oklch(0.70 0.18 350)",
  },
  {
    id: "convincing-investors-seed-round",
    number: 13,
    title: "Convincing Investors Seed Round",
    category: "Persuasion",
    setting: "VC firm's glass-walled meeting room, San Francisco",
    briefing:
      "You're pitching your climate-tech startup to Greenline Ventures, one of the top clean-energy VCs, for a $3M seed round. Your direct-air-capture technology works at lab scale but you have zero revenue, no patents yet, and a team of just four people. The lead partner, Anita Shah, has seen 200 pitches this quarter and publicly said she's 'tired of science projects without business models.' Your main competitor just raised $20M from a rival fund, which makes your ask feel small but also raises urgency questions about why you're behind. You need to convince Anita that your lean approach is an advantage, your tech is defensible, and the team can execute.",
    objective:
      "Secure a term sheet or a follow-up due diligence meeting from Greenline Ventures by the end of the pitch.",
    difficulty: 4,
    skillsTrained: ["Pitch storytelling", "Objection handling", "Confidence under scrutiny"],
    suggestedPersonalities: ["skeptic", "expert", "silent-judge"],
    color: "oklch(0.62 0.21 145)",
  },
  {
    id: "persuading-elderly-parent-assisted-living",
    number: 14,
    title: "Persuading Elderly Parent Assisted Living",
    category: "Persuasion",
    setting: "Parent's kitchen table",
    briefing:
      "Your 82-year-old mother, Gloria, fell for the third time this year and fractured her wrist, but she insists she's 'perfectly fine' living alone in the two-story house where she raised five children. The visiting nurse privately told you that Gloria's cognitive decline is accelerating and she forgot to take her heart medication three times last week. Gloria's identity is deeply tied to her independence — she was the first woman to manage a factory in her town and has never asked anyone for help. Your siblings are divided, with your brother accusing you of 'trying to put Mom in a home' while secretly relieved someone else is handling it. You need to gently persuade Gloria to visit an assisted-living community without making her feel like she's losing her autonomy or her home.",
    objective:
      "Get Gloria to agree to tour one assisted-living facility with you this week with an open mind.",
    difficulty: 3,
    skillsTrained: ["Empathy", "Gentle persuasion", "Reframing autonomy"],
    suggestedPersonalities: ["emotional", "contrarian", "storyteller"],
    color: "oklch(0.75 0.13 95)",
  },
  {
    id: "rallying-demoralized-team-after-layoffs",
    number: 15,
    title: "Rallying Demoralized Team After Layoffs",
    category: "Persuasion",
    setting: "Open-plan office, all-hands meeting",
    briefing:
      "Your company just laid off 30% of the workforce, including several beloved team members, and you're the engineering director responsible for keeping the remaining 45 developers motivated. Slack channels are full of gallows humor, two senior engineers have already started interviewing elsewhere, and the CTO's 'we're stronger now' email was universally mocked. The surviving team is expected to deliver the same product roadmap with fewer people and no additional budget. You genuinely believe the company can recover, but you know empty optimism will destroy whatever trust remains. You need to address the team honestly, acknowledge the pain, and persuade them to commit to the next six months.",
    objective:
      "Deliver a team address that stops the attrition bleeding and re-engages at least 80% of the remaining engineers.",
    difficulty: 4,
    skillsTrained: ["Authentic leadership", "Emotional honesty", "Motivational communication"],
    suggestedPersonalities: ["skeptic", "victim", "silent-judge"],
    color: "oklch(0.56 0.22 240)",
  },
  {
    id: "getting-community-support-for-shelter",
    number: 16,
    title: "Getting Community Support for Shelter",
    category: "Persuasion",
    setting: "Town hall public meeting",
    briefing:
      "You're the director of a nonprofit proposing a new homeless shelter in a residential neighborhood, and tonight's town hall has drawn 300 angry residents. The loudest opposition is led by Patricia Nguyen, a retired school principal who's organized a petition with 1,200 signatures against the project. Residents' concerns range from property values to child safety, and a local news crew is filming everything. Your organization has data showing shelters actually reduce street-level incidents and don't affect home prices, but the crowd is driven by fear, not data. You need to shift the narrative from 'us vs. them' to community partnership and secure enough goodwill to move the project forward.",
    objective:
      "Win enough community support at the town hall to prevent the city council from blocking the shelter permit.",
    difficulty: 5,
    skillsTrained: ["Public persuasion", "Crowd management", "Narrative reframing"],
    suggestedPersonalities: ["contrarian", "emotional", "authority"],
    color: "oklch(0.59 0.25 25)",
  },
  {
    id: "convincing-doctor-for-second-opinion",
    number: 17,
    title: "Convincing Doctor for Second Opinion",
    category: "Persuasion",
    setting: "Hospital oncologist's office",
    briefing:
      "Your oncologist, Dr. Patel, is recommending immediate aggressive chemotherapy for your early-stage diagnosis, but you've researched a clinical trial at Johns Hopkins that uses a newer immunotherapy approach with promising results. Dr. Patel has been your doctor for five years and visibly bristled when you mentioned the trial, calling it 'experimental and risky for your specific case.' You respect her expertise but the clinical trial data you found in peer-reviewed journals suggests better outcomes with fewer side effects for your cancer subtype. Your insurance will only cover one treatment path, and delaying the decision past next Friday could disqualify you from the trial. You need to persuade Dr. Patel to either support your trial application or provide a clear, evidence-based explanation of why her approach is superior.",
    objective:
      "Get Dr. Patel to either write a referral for the clinical trial or present comparative data that genuinely changes your mind.",
    difficulty: 3,
    skillsTrained: ["Evidence-based advocacy", "Respectful persistence", "Collaborative framing"],
    suggestedPersonalities: ["expert", "authority", "skeptic"],
    color: "oklch(0.66 0.19 175)",
  },
  {
    id: "pitching-remote-work-policy-to-ceo",
    number: 18,
    title: "Pitching Remote Work Policy to CEO",
    category: "Persuasion",
    setting: "CEO's corner office",
    briefing:
      "You're the VP of People at a 500-person financial services firm, and exit interview data shows that 40% of departing employees cite the rigid five-day office mandate as their primary reason for leaving. CEO Frank Morrison is old-school, believes in 'the energy of the room,' and has publicly said remote work 'destroys culture.' Your competitors have all adopted hybrid models and are poaching your best talent with remote-friendly offers. You've prepared a pilot proposal for three-day in-office with measurable KPIs, but Frank shut down the last person who raised this topic six months ago. You need to frame the hybrid proposal as a business retention strategy rather than an employee perk to get Frank to approve a 90-day pilot.",
    objective:
      "Get CEO approval for a 90-day hybrid work pilot program with defined success metrics.",
    difficulty: 3,
    skillsTrained: ["Upward influence", "Data storytelling", "Framing"],
    suggestedPersonalities: ["authority", "skeptic", "contrarian"],
    color: "oklch(0.71 0.15 220)",
  },
  {
    id: "student-challenging-unfair-grade",
    number: 19,
    title: "Student Challenging Unfair Grade",
    category: "Persuasion",
    setting: "Professor's office, university campus",
    briefing:
      "You received a B- on your master's thesis that you believe deserved at least an A-, and this grade could cost you a competitive doctoral fellowship. Professor Hartmann is known for being brilliant but inflexible, and no student has successfully contested one of his grades in the past three years. You've compared your work against his published rubric and identified four specific areas where his scoring seems inconsistent with the criteria he distributed. Two other students received higher grades for work that you know was less rigorous, though you can't prove favoritism without sounding petty. You need to make a compelling, professional case for a grade revision without alienating a professor whose recommendation letter you'll still need.",
    objective:
      "Persuade Professor Hartmann to re-evaluate your thesis and adjust the grade based on his own rubric criteria.",
    difficulty: 3,
    skillsTrained: ["Evidence presentation", "Diplomatic assertiveness", "Emotional control"],
    suggestedPersonalities: ["authority", "silent-judge", "expert"],
    color: "oklch(0.64 0.17 115)",
  },
  {
    id: "convincing-partner-to-relocate",
    number: 20,
    title: "Convincing Partner to Relocate",
    category: "Persuasion",
    setting: "Couple's apartment, dinner table",
    briefing:
      "You've been offered your dream job as creative director at a design agency in Copenhagen, but your partner Alex has a thriving therapy practice in Chicago with clients who depend on them. You've been together seven years and have always said you'd support each other's careers, but this is the first time that promise has been truly tested. Alex's elderly mother lives 20 minutes from your current apartment, and Alex is her primary caregiver for weekly medical appointments. The job offer expires in three weeks and the agency won't consider remote arrangements for the first year. You need to have an honest conversation that explores whether relocation is possible without making Alex feel like you're choosing a job over the relationship.",
    objective:
      "Reach a mutual decision about the relocation that both partners feel genuinely good about, whether that's moving, staying, or finding a creative alternative.",
    difficulty: 4,
    skillsTrained: ["Collaborative dialogue", "Empathy", "Creative compromise"],
    suggestedPersonalities: ["emotional", "people-pleaser", "mentor"],
    color: "oklch(0.73 0.16 310)",
  },

  // ── CONFLICT RESOLUTION (21-30) ─────────────────────────────────────
  {
    id: "calming-furious-restaurant-customer",
    number: 21,
    title: "Calming a Furious Restaurant Customer",
    category: "Conflict Resolution",
    setting: "Upscale Italian restaurant, dining floor",
    briefing:
      "You're the floor manager at an upscale Italian restaurant on a packed Saturday night. A couple celebrating their anniversary has been waiting 45 minutes past their reservation time, and they just discovered their pre-ordered cake was never made. The husband is loudly demanding to speak to the owner, and nearby tables are starting to stare. Your head chef called in sick and the kitchen is running on a skeleton crew, so there's genuinely no quick fix available. You need to de-escalate the situation, save the evening for this couple, and prevent a scene that could trigger bad reviews.",
    objective:
      "De-escalate the couple's anger, salvage their anniversary experience, and prevent negative public fallout.",
    difficulty: 3,
    skillsTrained: ["De-escalation", "Creative recovery", "Empathetic communication"],
    suggestedPersonalities: ["emotional", "authority", "victim"],
    color: "oklch(0.69 0.20 38)",
  },
  {
    id: "roommate-conflict-over-boundaries",
    number: 22,
    title: "Roommate Conflict Over Boundaries",
    category: "Conflict Resolution",
    setting: "Shared apartment living room",
    briefing:
      "Your roommate Jake has been bringing his girlfriend over five nights a week, and she's essentially living in your two-bedroom apartment without contributing to rent or utilities. Last night she used your expensive espresso machine, broke the portafilter, and didn't mention it — you discovered the damage this morning. Jake is your close friend from college and you signed a 12-month lease together with 8 months remaining. When you tried to bring it up casually last week, Jake accused you of being 'controlling' and said you were jealous of his relationship. You need to address the boundary issues firmly without destroying a friendship or making the remaining lease period unbearable.",
    objective:
      "Establish clear household boundaries about guests and shared expenses while preserving your friendship with Jake.",
    difficulty: 2,
    skillsTrained: ["Boundary setting", "Non-violent communication", "Assertiveness"],
    suggestedPersonalities: ["people-pleaser", "emotional", "contrarian"],
    color: "oklch(0.76 0.12 70)",
  },
  {
    id: "mediating-merger-culture-clash",
    number: 23,
    title: "Mediating Merger Culture Clash",
    category: "Conflict Resolution",
    setting: "Joint leadership retreat, hotel conference room",
    briefing:
      "Two months after your company acquired a 60-person design agency, the integration is failing badly. The agency team, led by creative director Yuki Tanaka, feels their culture of autonomy and experimentation is being crushed by corporate processes. Your corporate side, led by VP of Operations Dan Crawford, thinks the agency people are 'undisciplined cowboys' who refuse to follow standard workflows. Three agency designers have already quit, and the client work that justified the acquisition is suffering. You've been brought in as the integration lead to resolve the culture clash before the entire acquisition becomes a write-off.",
    objective:
      "Design and get buy-in for a hybrid working model that preserves the agency's creative culture within necessary corporate frameworks.",
    difficulty: 4,
    skillsTrained: ["Cultural mediation", "Stakeholder alignment", "Bridge building"],
    suggestedPersonalities: ["authority", "contrarian", "expert"],
    color: "oklch(0.61 0.18 260)",
  },
  {
    id: "neighbor-noise-complaint-escalation",
    number: 24,
    title: "Neighbor Noise Complaint Escalation",
    category: "Conflict Resolution",
    setting: "Apartment hallway",
    briefing:
      "Your upstairs neighbor Viktor, a professional drummer, has been practicing until 11 PM every night for the past month despite your building's 9 PM quiet hours. You've left two polite notes and knocked on his door once, but Viktor dismissively said 'art doesn't follow schedules.' Last night, sleep-deprived and frustrated, you called the building management, and now Viktor has left an aggressive note on your door calling you a 'narc' and threatening to make your life 'really noisy.' Other neighbors are watching to see how this plays out, and the building manager asked you to 'work it out between yourselves.' You need to resolve this directly with Viktor before it escalates further or you're forced to involve legal action.",
    objective:
      "Reach a workable agreement with Viktor about noise hours that you can both live with long-term.",
    difficulty: 2,
    skillsTrained: ["Direct confrontation", "Compromise finding", "Calm under hostility"],
    suggestedPersonalities: ["contrarian", "emotional", "stranger"],
    color: "oklch(0.72 0.14 190)",
  },
  {
    id: "teacher-parent-conference-accusation",
    number: 25,
    title: "Teacher-Parent Conference Accusation",
    category: "Conflict Resolution",
    setting: "Elementary school classroom",
    briefing:
      "You're a third-grade teacher meeting with Mrs. Delgado, whose son Miguel received a failing grade on a group project. Mrs. Delgado arrived visibly angry and immediately accused you of 'singling out' Miguel because of his ethnicity, a serious allegation that could trigger a formal discrimination investigation. The truth is that Miguel didn't submit his portion of the project and his group members confirmed this in writing. However, you also know Miguel has been struggling at home since his parents' recent separation, and you've actually been giving him extra support. You need to address the accusation with grace, share the truth about Miguel's performance, and redirect the conversation toward helping him succeed.",
    objective:
      "Defuse the discrimination accusation, establish the factual basis for the grade, and create a collaborative plan to support Miguel.",
    difficulty: 3,
    skillsTrained: ["De-escalation", "Factual clarity", "Empathetic redirection"],
    suggestedPersonalities: ["emotional", "authority", "victim"],
    color: "oklch(0.68 0.16 150)",
  },
  {
    id: "surgery-team-blame-game",
    number: 26,
    title: "Surgery Team Blame Game",
    category: "Conflict Resolution",
    setting: "Hospital staff room, post-operative",
    briefing:
      "A routine knee replacement surgery had a complication when the wrong-size implant was initially opened, causing a 40-minute delay while the patient was under anesthesia. The surgeon, Dr. Rivera, is blaming the surgical tech, Pam, for not verifying the implant size. Pam insists the order form she received from Dr. Rivera's office listed the wrong size. The patient is fine but the family is asking questions, and the hospital's risk management team wants answers by end of day. As the charge nurse who was in the OR, you saw both sides make assumptions, and you need to facilitate a resolution that focuses on system improvement rather than individual blame.",
    objective:
      "Facilitate a fair incident review that identifies the process failure, protects team cohesion, and satisfies risk management.",
    difficulty: 4,
    skillsTrained: ["Root cause analysis", "Neutral facilitation", "Systems thinking"],
    suggestedPersonalities: ["authority", "expert", "victim"],
    color: "oklch(0.57 0.21 5)",
  },
  {
    id: "business-partner-trust-breach",
    number: 27,
    title: "Business Partner Trust Breach",
    category: "Conflict Resolution",
    setting: "Coffee shop, neutral ground",
    briefing:
      "You just discovered that your business partner of six years, Megan, has been secretly meeting with a competitor about selling her 50% stake without telling you. Your company's operating agreement gives you right of first refusal, but Megan appears to have been negotiating for months behind your back. When confronted by text, Megan said she 'needed to explore options' because she feels the company has stagnated under your leadership. You're hurt, angry, and questioning everything about the partnership, but the company has 20 employees whose jobs depend on stability. You need to have a face-to-face conversation that either rebuilds trust and recommits the partnership or negotiates a clean separation without destroying the business.",
    objective:
      "Determine whether the partnership can be salvaged and, either way, protect the business and its employees.",
    difficulty: 5,
    skillsTrained: ["Trust repair", "Emotional regulation", "Difficult conversations"],
    suggestedPersonalities: ["manipulator", "victim", "negotiator"],
    color: "oklch(0.54 0.24 335)",
  },
  {
    id: "cross-department-resource-war",
    number: 28,
    title: "Cross-Department Resource War",
    category: "Conflict Resolution",
    setting: "Executive conference room",
    briefing:
      "As COO, you're mediating a heated resource dispute between the head of Marketing, Priya, and the head of Engineering, Tom, who both need the same five-person data team for Q3 initiatives. Priya's campaign launch could generate $4M in pipeline but needs the data team for analytics integration, while Tom's platform migration is six weeks behind and a delay could trigger SLA penalties of $500K. Both leaders have escalated to the CEO, who told you to 'just fix it' and walked out. Priya and Tom haven't spoken directly in two weeks and are communicating through passive-aggressive Slack messages. You need to resolve the resource allocation, restore the working relationship, and prevent this from becoming a recurring pattern.",
    objective:
      "Create a resource-sharing plan that advances both initiatives and rebuild the cross-departmental working relationship.",
    difficulty: 3,
    skillsTrained: ["Resource mediation", "Priority balancing", "Relationship repair"],
    suggestedPersonalities: ["authority", "contrarian", "negotiator"],
    color: "oklch(0.66 0.18 100)",
  },
  {
    id: "wedding-family-feud-seating-crisis",
    number: 29,
    title: "Wedding Family Feud Seating Crisis",
    category: "Conflict Resolution",
    setting: "Wedding venue, morning of the ceremony",
    briefing:
      "It's the morning of your wedding, and your father just informed you he will not attend if your mother's new husband, Gerald, is seated at the family table. Your mother is threatening to leave if Gerald is 'banished to the back like a second-class citizen.' Your fiancé's family is watching this unfold with growing alarm, and the wedding planner is asking for final seating decisions in one hour. You've spent $45K on this wedding and 200 guests are arriving in five hours, including both extended families who are already choosing sides. You need to find a seating arrangement and emotional solution that prevents either parent from boycotting your wedding day.",
    objective:
      "Resolve the seating dispute so that both parents attend the wedding and the day proceeds with minimal drama.",
    difficulty: 3,
    skillsTrained: ["Family mediation", "Creative compromise", "Emotional composure"],
    suggestedPersonalities: ["emotional", "victim", "people-pleaser"],
    color: "oklch(0.78 0.11 55)",
  },
  {
    id: "construction-site-safety-standoff",
    number: 30,
    title: "Construction Site Safety Standoff",
    category: "Conflict Resolution",
    setting: "Active construction site, foreman's trailer",
    briefing:
      "As the site safety officer on a $40M commercial build, you've just discovered that the general contractor's crew has been bypassing the fall-protection system on the upper floors to work faster. Foreman Rick Talbot, a 30-year veteran, told his crew that 'harnesses slow us down' and threatened to fire anyone who reports to safety. Three workers approached you anonymously because they're scared but also afraid of losing their jobs with Rick. The project is already two months behind schedule and the developer is threatening penalty clauses of $10K per day. You need to enforce safety compliance without causing a work stoppage, protect the whistleblowers, and deal with Rick's insubordination.",
    objective:
      "Restore full safety compliance on site, protect the anonymous reporters, and address Rick's dangerous leadership without stopping the project.",
    difficulty: 4,
    skillsTrained: ["Authority enforcement", "Worker protection", "Conflict navigation"],
    suggestedPersonalities: ["authority", "manipulator", "contrarian"],
    color: "oklch(0.60 0.23 50)",
  },

  // ── SALES (31-40) ───────────────────────────────────────────────────
  {
    id: "enterprise-saas-deal-rescue",
    number: 31,
    title: "Enterprise SaaS Deal Rescue",
    category: "Sales",
    setting: "Client headquarters, executive boardroom",
    briefing:
      "You're the account executive on a $1.2M annual SaaS deal with Meridian Financial that was supposed to close last quarter but has stalled. The champion who brought you in, VP of Tech Sarah Lin, was just moved to a different division, and her replacement, Craig, is evaluating two cheaper competitors. Your product genuinely outperforms the alternatives on security and scalability, but Craig only cares about upfront cost reduction. The CFO gave Craig a mandate to cut software spending by 20%, and your current pricing doesn't fit that narrative. You need to re-engage the deal, build a relationship with Craig, and reframe the value proposition to align with cost-cutting goals.",
    objective:
      "Save the deal by getting Craig to agree to a revised proposal that meets his cost mandate while preserving your revenue.",
    difficulty: 4,
    skillsTrained: ["Stakeholder re-engagement", "Value reframing", "Competitive positioning"],
    suggestedPersonalities: ["skeptic", "negotiator", "authority"],
    color: "oklch(0.63 0.20 30)",
  },
  {
    id: "first-day-cold-calling-baptism",
    number: 32,
    title: "First Day Cold Calling Baptism",
    category: "Sales",
    setting: "Open-plan sales floor",
    briefing:
      "It's your first day as a sales development rep at a fast-growing cybersecurity firm, and your manager has handed you a list of 50 cold prospects to call. The first three calls ended with immediate hang-ups, the fourth person cursed at you, and your desk neighbor just whispered 'it gets worse.' Your quota is 15 qualified meetings per month and you haven't generated a single lead yet. The top performer on the team, Jade, is watching from across the room with a mixture of amusement and sympathy. You need to refine your approach, get past gatekeepers, and book at least one qualified meeting before the end of the day to prove you belong here.",
    objective:
      "Book at least one qualified discovery meeting by the end of your first day through cold outreach.",
    difficulty: 2,
    skillsTrained: ["Cold outreach", "Rejection resilience", "Pitch refinement"],
    suggestedPersonalities: ["skeptic", "stranger", "silent-judge"],
    color: "oklch(0.74 0.13 80)",
  },
  {
    id: "luxury-car-showroom-hesitant-buyer",
    number: 33,
    title: "Luxury Car Showroom Hesitant Buyer",
    category: "Sales",
    setting: "Mercedes-Benz dealership showroom",
    briefing:
      "A well-dressed couple, the Harringtons, have visited your dealership three times to look at the same $95K S-Class but haven't pulled the trigger. Mr. Harrington clearly wants the car but Mrs. Harrington keeps steering toward 'more practical options' and mentioning their daughter's upcoming college tuition. Your sales manager is pressuring you to close because month-end is Friday and you're $180K short of your team's target. The Harringtons are loyal BMW owners and their current lease expires in two weeks, so a competitor could snap them up any day. You need to address both buyers' concerns, find a financial angle that works, and close the deal without being pushy.",
    objective:
      "Close the S-Class sale today with financing terms that satisfy both Mr. and Mrs. Harrington.",
    difficulty: 3,
    skillsTrained: ["Consultative selling", "Objection handling", "Dual decision-maker navigation"],
    suggestedPersonalities: ["skeptic", "people-pleaser", "negotiator"],
    color: "oklch(0.68 0.17 255)",
  },
  {
    id: "pharmaceutical-rep-hostile-doctor",
    number: 34,
    title: "Pharmaceutical Rep Hostile Doctor",
    category: "Sales",
    setting: "Doctor's office waiting room, then brief office visit",
    briefing:
      "You're a pharmaceutical sales rep trying to get five minutes with Dr. Okafor, a high-prescribing cardiologist who has refused meetings with your company for two years. His office manager, Denise, has told you he's 'not interested' four times, but your new cholesterol medication has clinical data that's genuinely superior to what he's currently prescribing. A patient advocacy group recently published a report favoring your drug, which gives you a new angle. You've learned Dr. Okafor is passionate about patient outcomes and hates feeling 'sold to,' and he's presenting at a cardiology conference next month. You need to get past the gatekeeper, earn 5 minutes of Dr. Okafor's time, and deliver a compelling enough message to secure a follow-up.",
    objective:
      "Earn a five-minute audience with Dr. Okafor and secure his agreement to review your clinical data package.",
    difficulty: 3,
    skillsTrained: ["Gatekeeper navigation", "Credibility building", "Clinical selling"],
    suggestedPersonalities: ["authority", "expert", "skeptic"],
    color: "oklch(0.65 0.19 160)",
  },
  {
    id: "upselling-premium-subscription",
    number: 35,
    title: "Upselling Premium Subscription",
    category: "Sales",
    setting: "Customer success video call",
    briefing:
      "You're a customer success manager on a renewal call with Janet Torres, the operations director at a logistics company that's been on your basic $500/month plan for two years. Usage data shows her team is hitting plan limits daily, losing an estimated $12K monthly in operational inefficiency, but Janet's company has a strict 'no budget increases' policy this fiscal year. Your premium plan at $1,200/month would solve every pain point her team complains about in support tickets. Janet loves your product but has been burned by upsells before and explicitly said 'don't try to sell me anything today.' You need to show Janet the cost of staying on the basic plan is greater than upgrading, without triggering her sales resistance.",
    objective:
      "Get Janet to initiate the conversation about upgrading by helping her see the hidden cost of the current plan.",
    difficulty: 3,
    skillsTrained: ["Consultative upselling", "Cost-of-inaction framing", "Trust building"],
    suggestedPersonalities: ["skeptic", "people-pleaser", "expert"],
    color: "oklch(0.71 0.15 210)",
  },
  {
    id: "startup-selling-to-first-customer",
    number: 36,
    title: "Startup Selling to First Customer",
    category: "Sales",
    setting: "Prospect's office, downtown Chicago",
    briefing:
      "Your two-person startup has built an AI-powered inventory management tool, and you're meeting with your most promising prospect, a regional restaurant chain with 12 locations run by owner-operator Maria Santos. Maria is intrigued by the demo but keeps asking 'who else uses this?' — and the honest answer is nobody yet. Your product could save her chain $8K monthly in food waste based on your projections, but you have no case studies, no testimonials, and no track record. Maria's current system is a spreadsheet managed by her 'very capable' operations manager, Tony, who sees your tool as a threat to his job. You need to close your first paying customer knowing that this deal will define your company's credibility for every future sale.",
    objective:
      "Sign Maria as your first paying customer with a pilot agreement that includes a case study clause.",
    difficulty: 4,
    skillsTrained: ["Zero-reference selling", "Risk mitigation framing", "Champion building"],
    suggestedPersonalities: ["skeptic", "stranger", "expert"],
    color: "oklch(0.59 0.22 120)",
  },
  {
    id: "insurance-claim-denied-win-back",
    number: 37,
    title: "Insurance Claim Denied Win-Back",
    category: "Sales",
    setting: "Insurance agency office",
    briefing:
      "Your long-time client, contractor Bob Marshall, is furious because his commercial liability claim for $45K in water damage was denied due to a policy exclusion he didn't know about. Bob is threatening to move all five of his policies — worth $22K in annual premiums — to a competitor who 'actually covers things.' The denial was technically correct per the policy language, but you should have flagged the coverage gap during last year's review. Your agency owner is watching this situation closely because Bob has referred eight other clients over the years. You need to take responsibility, find a way to help with the current claim, and retain Bob's business without making promises you can't keep.",
    objective:
      "Retain Bob as a client across all five policies and find a viable path forward on the denied claim.",
    difficulty: 3,
    skillsTrained: ["Accountability", "Retention selling", "Problem resolution"],
    suggestedPersonalities: ["emotional", "authority", "victim"],
    color: "oklch(0.67 0.16 345)",
  },
  {
    id: "trade-show-booth-lead-conversion",
    number: 38,
    title: "Trade Show Booth Lead Conversion",
    category: "Sales",
    setting: "CES trade show floor, Las Vegas",
    briefing:
      "You're running your startup's booth at CES and a VP of Innovation from Samsung, Hyun-Ji Park, just stopped to look at your smart home device prototype. You have approximately 90 seconds before she moves to the next booth, and this is the kind of enterprise contact that could transform your company. Your prototype is impressive but not production-ready, and Hyun-Ji has clearly seen hundreds of pitches today — her expression is polite but distant. Two of her colleagues are already drifting toward a competitor's flashier display. You need to deliver a hook that stops her, creates genuine curiosity, and results in a scheduled follow-up meeting within 90 seconds.",
    objective:
      "Capture Hyun-Ji's genuine interest and secure a follow-up meeting within the 90-second window.",
    difficulty: 2,
    skillsTrained: ["Elevator pitch", "Hook creation", "High-pressure rapport"],
    suggestedPersonalities: ["silent-judge", "expert", "stranger"],
    color: "oklch(0.70 0.18 290)",
  },
  {
    id: "selling-cybersecurity-to-skeptical-cfo",
    number: 39,
    title: "Selling Cybersecurity to Skeptical CFO",
    category: "Sales",
    setting: "CFO's office, mid-size manufacturing company",
    briefing:
      "The IT director of Hartwell Manufacturing already loves your $200K cybersecurity platform and wants to buy, but CFO Linda Chen has final budget approval and thinks cybersecurity is 'just another IT money pit.' Hartwell was never breached, which Linda uses as proof they don't need expensive protection. Last month, a competitor in their industry suffered a $3M ransomware attack that made the news, but Linda dismissed it as 'their problem, not ours.' Your contact warned you that Linda cancels vendor meetings if she's not impressed in the first five minutes. You need to make cybersecurity risk tangible and financially urgent to a numbers-driven CFO who sees it as optional insurance.",
    objective:
      "Get CFO Linda Chen to approve the $200K cybersecurity budget by making the risk feel financially real and immediate.",
    difficulty: 4,
    skillsTrained: ["Executive selling", "Risk quantification", "Financial framing"],
    suggestedPersonalities: ["skeptic", "authority", "expert"],
    color: "oklch(0.56 0.24 230)",
  },
  {
    id: "gym-membership-cancellation-save",
    number: 40,
    title: "Gym Membership Cancellation Save",
    category: "Sales",
    setting: "Gym front desk",
    briefing:
      "A long-time member, David Chen, has walked in to cancel his $89/month premium membership after three years because he 'never comes anymore.' Your gym's retention data shows David averaged four visits per week until six months ago when his attendance dropped to zero. A quick check reveals his workout buddy moved away around the same time, and David's billing address recently changed — suggesting a possible life disruption. Your manager has set a target of saving 40% of cancellation requests this month, and you're at 25%. You need to understand David's real reason for leaving, show genuine care for his fitness journey, and offer a solution that re-engages him rather than just throwing discounts.",
    objective:
      "Prevent David's cancellation by identifying his true motivation loss and offering a personalized re-engagement plan.",
    difficulty: 2,
    skillsTrained: ["Retention conversation", "Empathetic discovery", "Personalized solutions"],
    suggestedPersonalities: ["people-pleaser", "emotional", "mentor"],
    color: "oklch(0.75 0.12 135)",
  },

  // ── LEADERSHIP (41-50) ──────────────────────────────────────────────
  {
    id: "firing-a-likeable-underperformer",
    number: 41,
    title: "Firing a Likeable Underperformer",
    category: "Leadership",
    setting: "Manager's office, closed door",
    briefing:
      "You need to terminate Marcus, a beloved team member who's been with the company for four years. Everyone likes Marcus — he organizes team events, mentors new hires, and brings homemade cookies to Friday meetings. However, he's missed his performance targets for three consecutive quarters, and two PIPs have shown no improvement. The rest of the team is starting to resent carrying his workload, and HR has given you a deadline of this Friday to act. You need to conduct the termination with dignity, prepare for an emotional reaction, and immediately address the team's morale afterward.",
    objective:
      "Conduct a respectful termination meeting with Marcus and communicate the decision to the team in a way that maintains trust.",
    difficulty: 4,
    skillsTrained: ["Difficult conversations", "Compassionate directness", "Team communication"],
    suggestedPersonalities: ["people-pleaser", "emotional", "victim"],
    color: "oklch(0.58 0.22 20)",
  },
  {
    id: "new-manager-inheriting-hostile-team",
    number: 42,
    title: "New Manager Inheriting Hostile Team",
    category: "Leadership",
    setting: "Team meeting room, first day",
    briefing:
      "You've been hired as engineering manager for a team of eight developers who all applied for your position and were passed over. The previous manager, Anil, was promoted and the team views you as 'the outsider who stole Anil's spot.' Your first team meeting is in 30 minutes and you've already seen a Slack channel called 'new-boss-bets' where they're wagering on how long you'll last. The most senior developer, Wei, has 15 years at the company and has made it clear through back channels that she won't take direction from someone with 'less context.' You need to establish credibility, show respect for their expertise, and begin earning trust without appearing either weak or authoritarian.",
    objective:
      "Conduct your first team meeting in a way that earns enough initial respect to prevent sabotage and opens the door to trust.",
    difficulty: 4,
    skillsTrained: ["Authority establishment", "Humility", "First impression management"],
    suggestedPersonalities: ["contrarian", "silent-judge", "skeptic"],
    color: "oklch(0.62 0.19 270)",
  },
  {
    id: "leading-through-company-crisis",
    number: 43,
    title: "Leading Through Company Crisis",
    category: "Leadership",
    setting: "Emergency leadership meeting, virtual",
    briefing:
      "Your company's main product suffered a massive data breach at 3 AM, exposing personal information of 2.3 million customers. The board wants a statement by noon, customers are flooding social media with outrage, and your CISO just told you the vulnerability was in code that skipped security review due to pressure to meet a deadline you set. Three reporters have already called, and your stock price is down 8% in pre-market trading. Your legal team is advising minimal disclosure while your PR team is pushing for radical transparency. You need to lead the response, make critical decisions about disclosure, and hold the organization together while personally grappling with your role in the failure.",
    objective:
      "Coordinate the breach response, decide the disclosure strategy, and deliver a leadership message that maintains stakeholder trust.",
    difficulty: 5,
    skillsTrained: ["Crisis leadership", "Decision-making under pressure", "Accountability"],
    suggestedPersonalities: ["authority", "expert", "skeptic"],
    color: "oklch(0.50 0.26 355)",
  },
  {
    id: "mentoring-a-brilliant-difficult-employee",
    number: 44,
    title: "Mentoring a Brilliant Difficult Employee",
    category: "Leadership",
    setting: "One-on-one meeting room",
    briefing:
      "Your direct report, Sasha, is the most technically gifted engineer on the team — she solved a database scaling problem that had stumped senior architects for months. However, she's alienated three colleagues with dismissive comments like 'I can't believe I have to explain this again,' and two people have requested transfers rather than continue working with her. Sasha genuinely doesn't understand why people are upset, and when you raised it before, she said 'I'm here to build great software, not win popularity contests.' Losing Sasha would set the team back six months technically, but keeping her without change is destroying team cohesion. You need to help Sasha understand the impact of her behavior and commit to specific changes without crushing her confidence or making her feel persecuted.",
    objective:
      "Get Sasha to genuinely understand her interpersonal impact and agree to specific behavioral changes while retaining her on the team.",
    difficulty: 3,
    skillsTrained: ["Coaching", "Feedback delivery", "Emotional intelligence"],
    suggestedPersonalities: ["expert", "contrarian", "silent-judge"],
    color: "oklch(0.66 0.17 185)",
  },
  {
    id: "first-time-leader-delegating",
    number: 45,
    title: "First-Time Leader Delegating",
    category: "Leadership",
    setting: "Your new team lead desk, open office",
    briefing:
      "You were promoted from senior developer to team lead last week, and you're struggling to let go of the code. Your team of five includes two junior developers who need guidance and one mid-level developer, Harper, who's eager to take on the critical payment integration you've been building. Your instinct is to keep coding the payment system yourself because 'it's too important to risk,' but your director explicitly said your job is now 'making the team successful, not writing the best code.' You have a sprint planning meeting in one hour and four features need to be assigned, including the payment integration. You need to overcome your control instincts, delegate effectively, and set your team up for success without micromanaging.",
    objective:
      "Create a sprint plan that effectively delegates all four features — including the payment integration — with appropriate support structures.",
    difficulty: 2,
    skillsTrained: ["Delegation", "Trust building", "Letting go of control"],
    suggestedPersonalities: ["people-pleaser", "expert", "mentor"],
    color: "oklch(0.73 0.14 105)",
  },
  {
    id: "addressing-toxic-top-performer",
    number: 46,
    title: "Addressing Toxic Top Performer",
    category: "Leadership",
    setting: "Private office, HR representative present",
    briefing:
      "Your top sales rep, Jordan Blake, brings in 35% of the team's revenue but has created a hostile environment through bullying, credit-stealing, and making sexist jokes that three women on the team have formally reported. Jordan's response to previous informal warnings was 'the numbers speak for themselves,' and the sales VP has privately told you to 'handle it quietly without losing Jordan.' However, the three complainants have consulted an employment attorney, and your head of HR says the company's liability exposure is significant if you don't act decisively. You've scheduled a meeting with Jordan and HR today. You need to take definitive action that protects the team and the company, even if it means losing your biggest revenue generator.",
    objective:
      "Deliver clear consequences to Jordan that protect the reporting employees and reduce legal liability, regardless of revenue impact.",
    difficulty: 5,
    skillsTrained: ["Ethical leadership", "Accountability enforcement", "Courage"],
    suggestedPersonalities: ["manipulator", "authority", "victim"],
    color: "oklch(0.53 0.25 340)",
  },
  {
    id: "remote-team-timezone-conflict",
    number: 47,
    title: "Remote Team Timezone Conflict",
    category: "Leadership",
    setting: "Zoom call spanning four time zones",
    briefing:
      "You manage a fully remote team of 12 spread across San Francisco, London, Mumbai, and Tokyo, and the timezone gaps are tearing the team apart. Your London team feels left out of afternoon decisions made during US hours, your Mumbai developers are burning out from late-night calls, and your Tokyo designer just submitted a resignation letter citing 'impossible working hours.' Async communication hasn't worked because critical decisions keep getting made in real-time Slack conversations that half the team misses. The CEO wants this 'global team experiment' to succeed because it's part of the company's diversity strategy. You need to redesign the team's operating model to be genuinely timezone-equitable without sacrificing collaboration speed.",
    objective:
      "Create and implement a new team operating model that's fair across all four timezones and convince the Tokyo designer to stay.",
    difficulty: 4,
    skillsTrained: ["Remote leadership", "Inclusive design", "Process innovation"],
    suggestedPersonalities: ["victim", "contrarian", "expert"],
    color: "oklch(0.64 0.18 245)",
  },
  {
    id: "stepping-up-during-ceo-absence",
    number: 48,
    title: "Stepping Up During CEO Absence",
    category: "Leadership",
    setting: "Executive floor, company headquarters",
    briefing:
      "The CEO had a medical emergency and will be out for at least six weeks, and as the most senior VP, the board has asked you to serve as interim leader of the 800-person company. Two other VPs, both of whom wanted the interim role, are subtly undermining your decisions by 'forgetting' to implement directives. A major product launch scheduled for next week requires a go/no-go decision that only the CEO was fully briefed on. Employees are anxious about the CEO's health and the company's direction, and rumors are spreading on internal forums. You need to assert calm authority, make the product launch decision with incomplete information, and manage the VPs who are working against you.",
    objective:
      "Successfully navigate your first week as interim CEO by making the launch decision, unifying the leadership team, and stabilizing employee confidence.",
    difficulty: 5,
    skillsTrained: [
      "Executive presence",
      "Decision-making under uncertainty",
      "Political navigation",
    ],
    suggestedPersonalities: ["authority", "manipulator", "skeptic"],
    color: "oklch(0.55 0.23 315)",
  },
  {
    id: "coaching-failed-project-retrospective",
    number: 49,
    title: "Coaching Failed Project Retrospective",
    category: "Leadership",
    setting: "Team meeting room, whiteboard session",
    briefing:
      "Your team just delivered a project that was six weeks late, $200K over budget, and missing two of the five key features — and the client is furious. The team is demoralized, blaming each other in private conversations: the PM says engineering 'sandbagged estimates,' engineering says the PM 'kept changing requirements,' and QA says they were 'brought in too late to matter.' You know the real problem is systemic — poor requirements process, no buffer in timelines, and your own failure to escalate risks earlier. Everyone expects a blame session, but you want to run a retrospective that creates genuine learning without letting anyone off the hook. You need to lead a session that surfaces the truth, distributes accountability fairly, and produces concrete process changes.",
    objective:
      "Facilitate a blame-free but accountable retrospective that produces three actionable process improvements the team commits to.",
    difficulty: 3,
    skillsTrained: ["Facilitation", "Accountability culture", "Learning orientation"],
    suggestedPersonalities: ["victim", "contrarian", "expert"],
    color: "oklch(0.69 0.15 70)",
  },
  {
    id: "making-unpopular-strategic-decision",
    number: 50,
    title: "Making Unpopular Strategic Decision",
    category: "Leadership",
    setting: "All-hands meeting, company cafeteria",
    briefing:
      "As division president, you need to announce that you're shutting down the company's beloved but unprofitable consumer product line to focus resources on enterprise sales. The consumer product has a passionate internal fanbase — 60% of employees joined the company because of it — and the media will likely frame this as 'killing innovation.' Three product managers who built the consumer line are in the audience and will learn they're being reassigned today. The enterprise pivot is clearly the right business decision based on 18 months of data, but the emotional cost will be enormous. You need to deliver the news with conviction and empathy, explain the strategic logic, and prevent a talent exodus in the aftermath.",
    objective:
      "Announce the strategic pivot in a way that the majority of employees understand the reasoning and choose to stay despite disagreement.",
    difficulty: 5,
    skillsTrained: ["Strategic communication", "Change management", "Emotional leadership"],
    suggestedPersonalities: ["emotional", "skeptic", "victim"],
    color: "oklch(0.57 0.21 200)",
  },

  // ── EMOTIONAL INTELLIGENCE (51-60) ──────────────────────────────────
  {
    id: "colleague-grief-at-work",
    number: 51,
    title: "Colleague Grief at Work",
    category: "Emotional Intelligence",
    setting: "Office break room",
    briefing:
      "Your colleague and close work friend, Nina, returned to work yesterday after two weeks of bereavement leave following her husband's sudden death from a heart attack at age 41. She's trying to act normal but breaks down crying in meetings, and people are awkwardly avoiding her or saying clumsy things like 'he's in a better place.' Your manager asked you to 'keep an eye on her' but didn't offer any actual resources or accommodations. Nina confided in you that she came back too early because she can't afford unpaid leave, and she's terrified of being seen as 'the crying woman who can't handle her job.' You need to support Nina authentically, advocate for accommodations without overstepping, and help the team navigate this with grace.",
    objective:
      "Provide genuine emotional support to Nina and secure concrete workplace accommodations from management on her behalf.",
    difficulty: 3,
    skillsTrained: ["Empathy", "Advocacy", "Emotional attunement", "Boundary awareness"],
    suggestedPersonalities: ["people-pleaser", "emotional", "mentor"],
    color: "oklch(0.72 0.16 325)",
  },
  {
    id: "receiving-harsh-feedback-gracefully",
    number: 52,
    title: "Receiving Harsh Feedback Gracefully",
    category: "Emotional Intelligence",
    setting: "Manager's office, quarterly review",
    briefing:
      "You just sat down for your quarterly review expecting praise, but your manager, Director Liu, opened with 'I'm going to be direct — several people have told me you're hard to work with.' The feedback includes complaints about your communication style being 'condescending,' your tendency to dominate meetings, and two incidents where colleagues felt publicly embarrassed by your corrections. You're blindsided because you thought you were being helpful, and your immediate instinct is to defend yourself and name specifics. Director Liu is watching your reaction closely — she told HR this review will determine whether you're 'coachable or a lost cause.' You need to manage your emotional response in real time, genuinely absorb the feedback, and demonstrate the self-awareness they're questioning.",
    objective:
      "Receive the feedback without becoming defensive, demonstrate genuine self-reflection, and propose specific behavioral changes.",
    difficulty: 3,
    skillsTrained: ["Self-regulation", "Receptive listening", "Growth mindset"],
    suggestedPersonalities: ["authority", "silent-judge", "mentor"],
    color: "oklch(0.64 0.19 145)",
  },
  {
    id: "navigating-workplace-jealousy",
    number: 53,
    title: "Navigating Workplace Jealousy",
    category: "Emotional Intelligence",
    setting: "Open-plan office, after a team meeting",
    briefing:
      "You were just promoted over your peer and friend, Raj, who has two more years of experience and openly expected to get the role. Since the announcement, Raj has been cold to you, excluded you from informal coffee chats, and made a passive-aggressive comment in a meeting about people who 'get ahead by politics, not merit.' Other colleagues are walking on eggshells around both of you, and the team dynamics are deteriorating. You genuinely believe Raj is talented and you want to maintain the friendship, but you also can't let his behavior undermine your new authority. You need to address the situation directly with Raj in a way that honors his feelings without apologizing for your promotion.",
    objective:
      "Have a conversation with Raj that acknowledges his disappointment, reaffirms your respect, and establishes a healthy working dynamic going forward.",
    difficulty: 3,
    skillsTrained: ["Empathy", "Difficult conversations", "Power dynamics navigation"],
    suggestedPersonalities: ["victim", "silent-judge", "contrarian"],
    color: "oklch(0.70 0.15 75)",
  },
  {
    id: "supporting-employee-mental-health-crisis",
    number: 54,
    title: "Supporting Employee Mental Health Crisis",
    category: "Emotional Intelligence",
    setting: "Private meeting room, urgent request",
    briefing:
      "Your direct report, Tyler, just closed the conference room door and told you he's been having panic attacks every morning before work and hasn't slept more than three hours a night in two weeks. He's clearly struggling to hold it together and says he 'doesn't know how much longer he can do this' — a statement that could mean his job or something more alarming. Tyler has never shared personal information with you before, and you can see how much courage it took to say this. You're not a therapist and you're acutely aware of not saying the wrong thing, but you're also his manager and need to ensure his safety and connect him with help. You need to respond with genuine care, assess whether there's immediate risk, and navigate the professional boundaries while being deeply human.",
    objective:
      "Provide immediate emotional support, assess Tyler's safety, and connect him with professional mental health resources today.",
    difficulty: 4,
    skillsTrained: ["Crisis empathy", "Active listening", "Resource connection"],
    suggestedPersonalities: ["emotional", "silent-judge", "mentor"],
    color: "oklch(0.60 0.20 250)",
  },
  {
    id: "apologizing-after-public-mistake",
    number: 55,
    title: "Apologizing After Public Mistake",
    category: "Emotional Intelligence",
    setting: "Company all-hands meeting",
    briefing:
      "During last week's all-hands meeting, you incorrectly credited yourself for a project success that was actually driven by your colleague, Diane, and her team. The video was shared company-wide and Diane's team is furious. You genuinely didn't intend to steal credit — you were nervous presenting and misspoke — but the impact is the same as if you had. Diane, who has been quietly overlooked for recognition before, sent you a restrained but clearly hurt email saying 'I expected better from you.' Your boss has told you to 'fix this,' and you know a private apology won't be enough because the error was public. You need to make a public correction that fully acknowledges the mistake, gives Diane proper credit, and does so with authentic humility rather than performative contrition.",
    objective:
      "Deliver a public apology and correction that restores Diane's credit, demonstrates genuine accountability, and repairs the relationship.",
    difficulty: 2,
    skillsTrained: ["Accountability", "Authentic apology", "Public vulnerability"],
    suggestedPersonalities: ["silent-judge", "authority", "victim"],
    color: "oklch(0.67 0.17 35)",
  },
  {
    id: "managing-your-anger-in-meeting",
    number: 56,
    title: "Managing Your Anger in a Meeting",
    category: "Emotional Intelligence",
    setting: "Conference room, cross-functional meeting",
    briefing:
      "You're in a meeting where a colleague, Brett, just took credit for the marketing strategy you spent three months developing, presenting your slides with minor modifications as his 'original thinking.' Your face is flushing, your heart rate is spiking, and you can feel the words 'that's MY work' about to explode out of you in front of the VP of Marketing and twelve other colleagues. Brett is known for this behavior but has never done it so blatantly or to you. If you blow up, you'll look unprofessional; if you stay silent, Brett's theft becomes the accepted narrative. You need to manage your physiological anger response in real time, address the situation professionally within this meeting, and protect your intellectual contribution without creating a scene.",
    objective:
      "Correct the record about your contribution during the meeting while maintaining professional composure.",
    difficulty: 3,
    skillsTrained: ["Emotional regulation", "Assertive communication", "Real-time composure"],
    suggestedPersonalities: ["manipulator", "authority", "people-pleaser"],
    color: "oklch(0.63 0.21 5)",
  },
  {
    id: "reading-room-during-presentation",
    number: 57,
    title: "Reading the Room During Presentation",
    category: "Emotional Intelligence",
    setting: "Conference room, mid-presentation",
    briefing:
      "You're 15 minutes into a 45-minute product strategy presentation to the executive team when you notice the CEO has stopped looking at your slides and is texting under the table, the CTO is frowning and whispering to the VP of Engineering, and the only person making eye contact is the intern taking notes. Your carefully prepared presentation is clearly losing the room, but you're not sure if they're bored, confused, hostile, or just distracted by something unrelated. You have 30 minutes of material left, including the key ask for $2M in budget, and abandoning the presentation isn't an option. Everything you rehearsed for the next 30 minutes suddenly feels wrong. You need to read the emotional temperature of the room, pivot your approach on the fly, and recapture executive attention before your budget request falls on deaf ears.",
    objective:
      "Pivot your presentation approach in real time to re-engage the executive audience and successfully deliver your budget request.",
    difficulty: 4,
    skillsTrained: ["Social awareness", "Adaptive communication", "Real-time pivoting"],
    suggestedPersonalities: ["silent-judge", "authority", "skeptic"],
    color: "oklch(0.65 0.18 170)",
  },
  {
    id: "handling-imposter-syndrome-new-role",
    number: 58,
    title: "Handling Imposter Syndrome New Role",
    category: "Emotional Intelligence",
    setting: "Your new executive office, morning reflection",
    briefing:
      "You started as VP of Product two weeks ago at a company where everyone seems to have Stanford or MIT pedigrees, and you went to a state school on a scholarship. In your first leadership meeting, the CEO casually referenced a framework you'd never heard of, and you froze instead of asking for clarification. Your direct reports are all former directors with deep domain expertise, and you keep thinking they can tell you're 'faking it.' A board member's offhand comment — 'interesting choice for this role' — has been replaying in your head on a loop. You have a major product review tomorrow and the anxiety is becoming paralyzing, threatening to turn your self-doubt into a self-fulfilling prophecy. You need to develop strategies to manage your imposter syndrome, prepare confidently for tomorrow, and find your authentic leadership voice.",
    objective:
      "Develop a personal strategy to manage imposter feelings and prepare for tomorrow's product review with genuine confidence.",
    difficulty: 2,
    skillsTrained: ["Self-awareness", "Cognitive reframing", "Authentic confidence"],
    suggestedPersonalities: ["mentor", "optimist", "silent-judge"],
    color: "oklch(0.71 0.14 290)",
  },
  {
    id: "confronting-friend-substance-abuse",
    number: 59,
    title: "Confronting Friend About Substance Abuse",
    category: "Emotional Intelligence",
    setting: "Friend's apartment, evening",
    briefing:
      "Your best friend of 15 years, Marco, has been drinking heavily since his divorce was finalized six months ago, and last week he showed up to his daughter's school play visibly intoxicated. You've watched him go from 'a few beers on weekends' to a bottle of whiskey a night, and he's already received a written warning at work for showing up hungover. When his sister brought it up at a family dinner, Marco exploded, called her 'judgmental,' and didn't speak to her for a month. You know confronting him risks the same reaction, but you also know that staying silent makes you complicit in his self-destruction. You need to have the most honest and loving conversation of your life without triggering Marco's defense mechanisms.",
    objective:
      "Express your concern in a way that Marco genuinely hears and agrees to take one concrete step toward getting help.",
    difficulty: 4,
    skillsTrained: [
      "Courageous vulnerability",
      "Non-judgmental communication",
      "Motivational support",
    ],
    suggestedPersonalities: ["emotional", "contrarian", "victim"],
    color: "oklch(0.58 0.22 60)",
  },
  {
    id: "cultural-sensitivity-international-meeting",
    number: 60,
    title: "Cultural Sensitivity International Meeting",
    category: "Emotional Intelligence",
    setting: "Tokyo headquarters, formal meeting room",
    briefing:
      "You're an American marketing director meeting with your company's Japanese leadership team in Tokyo to present a global brand refresh that will affect all Asian markets. Your direct, informal American presentation style has already created tension — you addressed the CEO, Tanaka-san, by his first name, and your joke about 'moving fast and breaking things' was met with uncomfortable silence. Your Japanese colleagues have been providing extremely polite but vague feedback that you suspect masks significant disagreement. The local marketing team led by Yamamoto-san has concerns about the brand refresh that they've expressed only through subtle hints you almost missed. You need to quickly recalibrate your communication style, correctly read the indirect feedback, and create space for the Japanese team's real concerns to surface.",
    objective:
      "Adapt your communication approach to surface the Japanese team's genuine concerns and reach an authentic consensus on the brand refresh.",
    difficulty: 4,
    skillsTrained: ["Cross-cultural awareness", "Indirect communication reading", "Adaptive style"],
    suggestedPersonalities: ["silent-judge", "people-pleaser", "mentor"],
    color: "oklch(0.68 0.16 225)",
  },

  // ── PUBLIC SPEAKING (61-70) ─────────────────────────────────────────
  {
    id: "wedding-toast-last-minute",
    number: 61,
    title: "Wedding Toast Last Minute",
    category: "Public Speaking",
    setting: "Wedding reception, microphone in hand",
    briefing:
      "You're the best man at your brother's wedding, and you just found out the original best man's speech — which you assumed was being handled by his college friend Dylan — was never written because Dylan got food poisoning and left an hour ago. There are 180 guests, including your notoriously judgmental Aunt Claudia and your brother's new in-laws whom you've met exactly once. The DJ just handed you the microphone and said 'you're up in two minutes.' You have a genuine love for your brother and great stories, but you've never spoken publicly before and your hands are already shaking. You need to deliver an authentic, funny, and heartfelt toast that honors the couple without embarrassing yourself or anyone else.",
    objective:
      "Deliver a memorable, heartfelt best man's toast that makes the couple feel celebrated and entertains the guests.",
    difficulty: 2,
    skillsTrained: ["Impromptu speaking", "Storytelling", "Emotional delivery"],
    suggestedPersonalities: ["emotional", "storyteller", "optimist"],
    color: "oklch(0.77 0.11 45)",
  },
  {
    id: "ted-talk-tech-anxiety",
    number: 62,
    title: "TED Talk on Tech Anxiety",
    category: "Public Speaking",
    setting: "TEDx stage, 800-person auditorium",
    briefing:
      "You've been invited to give a TEDx talk on your research about smartphone addiction and its effects on teenage mental health — a topic you've studied for a decade. Your talk is in three hours and you've rehearsed it forty times, but during the sound check you discovered the venue has no teleprompter and your confidence is plummeting. The speaker before you is a charismatic neurosurgeon whose talk got a standing ovation, and you're a quiet researcher who's never spoken to more than 30 people. Your data is groundbreaking and could influence policy, but you know that TED audiences remember stories, not statistics. You need to restructure your approach to lead with compelling narrative, weave in your data naturally, and deliver an 18-minute talk that could go viral for the right reasons.",
    objective:
      "Deliver an 18-minute TEDx talk that gets a strong audience response and effectively communicates your research through storytelling.",
    difficulty: 4,
    skillsTrained: ["Narrative structure", "Stage presence", "Data storytelling"],
    suggestedPersonalities: ["mentor", "storyteller", "expert"],
    color: "oklch(0.62 0.20 305)",
  },
  {
    id: "hostile-q-and-a-after-keynote",
    number: 63,
    title: "Hostile Q&A After Keynote",
    category: "Public Speaking",
    setting: "Industry conference main stage",
    briefing:
      "You just delivered a keynote at a pharmaceutical industry conference arguing that drug pricing reform is both ethical and profitable, and now you're facing a Q&A with an audience of 500 pharma executives who largely disagree with you. The first question is from the CEO of a major drug company who publicly calls your data 'cherry-picked propaganda,' and the audience applauds his challenge. Two more hostile questions are lined up at the microphone, and you can feel the room's energy turning against you. Your research is solid but the audience is emotionally invested in the status quo and looking for reasons to dismiss you. You need to handle hostile questions with grace, defend your position without being combative, and potentially convert skeptics rather than alienate them further.",
    objective:
      "Navigate the hostile Q&A session in a way that maintains your credibility and moves at least some audience members to reconsider their position.",
    difficulty: 5,
    skillsTrained: ["Hostile audience management", "Argument defense", "Composure under fire"],
    suggestedPersonalities: ["authority", "skeptic", "contrarian"],
    color: "oklch(0.54 0.24 15)",
  },
  {
    id: "school-board-speech-funding-cuts",
    number: 64,
    title: "School Board Speech Funding Cuts",
    category: "Public Speaking",
    setting: "School board meeting, public comment period",
    briefing:
      "The school board is about to vote on cutting the music and arts program that your 12-year-old daughter and 400 other students depend on, and you have exactly three minutes to make a public comment. The board is divided 4-3 in favor of the cuts, and the swing vote, Board Member Richardson, has said he's 'open to persuasion but needs to see data.' You've prepared statistics showing arts programs improve test scores and reduce dropout rates, but you also know that three minutes of data won't move hearts. Your daughter is in the audience watching you, and this is her first experience seeing a parent fight for something publicly. You need to deliver a speech that combines emotional appeal with hard data in exactly three minutes to flip Richardson's vote.",
    objective:
      "Deliver a three-minute speech compelling enough to swing Board Member Richardson's vote and save the arts program.",
    difficulty: 3,
    skillsTrained: [
      "Time-constrained persuasion",
      "Emotional and logical balance",
      "Audience targeting",
    ],
    suggestedPersonalities: ["authority", "emotional", "storyteller"],
    color: "oklch(0.70 0.17 125)",
  },
  {
    id: "product-demo-day-everything-breaks",
    number: 65,
    title: "Product Demo Day Everything Breaks",
    category: "Public Speaking",
    setting: "Company demo day stage, investors watching",
    briefing:
      "You're on stage at your startup's demo day in front of 200 investors, and the live product demonstration you rehearsed 50 times just crashed with a spinning loading icon on a 12-foot screen. The backup demo you prepared on video won't play because the AV system isn't compatible with your file format. There are eight investors in the front row including your lead prospect from Sequoia, and your co-founder backstage is frantically texting 'I can't fix it, stall.' You have approximately four minutes of dead air to fill before either the tech recovers or your demo day becomes a cautionary tale. You need to pivot immediately, keep the audience engaged, and present your company compellingly with nothing but your voice and a broken screen.",
    objective:
      "Fill the dead time compellingly and deliver enough value that investors remain interested regardless of whether the demo recovers.",
    difficulty: 4,
    skillsTrained: ["Improvisation", "Recovery under pressure", "Audience engagement"],
    suggestedPersonalities: ["optimist", "storyteller", "silent-judge"],
    color: "oklch(0.66 0.19 275)",
  },
  {
    id: "eulogy-for-complicated-parent",
    number: 66,
    title: "Eulogy for Complicated Parent",
    category: "Public Speaking",
    setting: "Funeral home, 150 mourners",
    briefing:
      "You need to deliver the eulogy for your father, a man who was a beloved community volunteer but also an alcoholic who made your childhood difficult. The audience of 150 includes people who only knew his public persona and would be shocked by the private reality, as well as your siblings who shared your painful experiences. Your mother has asked you to 'keep it nice,' but your therapist has encouraged you to be authentic rather than performative. You wrote three different versions of this speech last night and tore up all of them. You need to honor your father honestly, respect the mourners' grief, and find a way to be truthful about a complicated man without weaponizing a funeral.",
    objective:
      "Deliver a eulogy that honestly honors your father's complexity while comforting the mourners and staying true to yourself.",
    difficulty: 4,
    skillsTrained: ["Authentic vulnerability", "Emotional calibration", "Nuanced storytelling"],
    suggestedPersonalities: ["emotional", "storyteller", "silent-judge"],
    color: "oklch(0.55 0.22 200)",
  },
  {
    id: "town-council-rezoning-opposition",
    number: 67,
    title: "Town Council Rezoning Opposition",
    category: "Public Speaking",
    setting: "Town council chambers, public hearing",
    briefing:
      "A development company wants to rezone 50 acres of wetland adjacent to your neighborhood for a 300-unit apartment complex, and you're presenting the opposition case to the town council. The developer's attorney just gave a slick 20-minute presentation with 3D renderings and promises of tax revenue and jobs. You're a wildlife biologist by training but not a public speaker, and you have 10 minutes to present environmental impact data, community concerns, and a counter-proposal for conservation. Three council members have received campaign contributions from the developer, and the mayor has publicly signaled support for the project. You need to make a compelling case that turns public opinion and gives the council political cover to deny the rezoning application.",
    objective:
      "Deliver a 10-minute presentation that creates enough community and council support to block or significantly modify the rezoning proposal.",
    difficulty: 4,
    skillsTrained: [
      "Data presentation",
      "Persuasive argumentation",
      "Counter-narrative construction",
    ],
    suggestedPersonalities: ["expert", "authority", "skeptic"],
    color: "oklch(0.61 0.18 155)",
  },
  {
    id: "commencement-speech-unknown-audience",
    number: 68,
    title: "Commencement Speech Unknown Audience",
    category: "Public Speaking",
    setting: "University football stadium, 5,000 graduates",
    briefing:
      "You've been asked to deliver the commencement address at a state university you have no connection to, replacing a celebrity speaker who canceled 48 hours ago. The 5,000 graduates range from 22-year-old undergrads to 55-year-old adult learners completing night degrees, and their families are primarily working-class. Your own background is in venture capital, which feels completely disconnected from this audience. The university president's introduction positioned you as a 'self-made success story,' but you know your success involved significant privilege and lucky breaks. You need to deliver a 12-minute speech that genuinely inspires this diverse audience without coming across as a disconnected wealthy person dispensing platitudes.",
    objective:
      "Deliver a commencement address that authentically connects with a diverse audience you don't know and leaves them feeling inspired.",
    difficulty: 3,
    skillsTrained: ["Audience adaptation", "Authentic connection", "Inspirational messaging"],
    suggestedPersonalities: ["storyteller", "mentor", "optimist"],
    color: "oklch(0.73 0.13 95)",
  },
  {
    id: "crisis-press-conference-product-recall",
    number: 69,
    title: "Crisis Press Conference Product Recall",
    category: "Public Speaking",
    setting: "Company lobby, press podium with cameras",
    briefing:
      "Your consumer electronics company is recalling 500,000 portable chargers after three units caught fire, injuring two people including a child. You're the VP of Communications standing behind a podium facing 30 journalists, six television cameras, and a live social media stream with 50,000 viewers. The CEO refused to appear personally, which reporters will certainly ask about. Your legal team has given you approved talking points that sound robotic and evasive, but you know the public wants genuine accountability and clear information. You need to deliver a press statement and handle questions that demonstrates corporate responsibility, provides clear consumer guidance, and doesn't expose the company to unnecessary litigation.",
    objective:
      "Deliver a press conference that satisfies media scrutiny, protects consumer safety, and preserves as much brand trust as possible.",
    difficulty: 5,
    skillsTrained: ["Crisis communication", "Media handling", "Message discipline"],
    suggestedPersonalities: ["authority", "skeptic", "silent-judge"],
    color: "oklch(0.52 0.25 345)",
  },
  {
    id: "standup-comedy-open-mic-bombing",
    number: 70,
    title: "Stand-Up Comedy Open Mic Bombing",
    category: "Public Speaking",
    setting: "Comedy club, open mic night",
    briefing:
      "You signed up for your first stand-up comedy open mic to conquer your fear of public speaking, and your carefully written five-minute set just bombed — your first two jokes got zero laughs and someone in the back yelled 'next!' You have three minutes left on stage, the spotlight is blinding, and you can feel the audience's attention drifting to their phones. However, a genuine funny moment happened when you tripped walking on stage and the audience laughed warmly at your self-deprecating reaction. The host told performers beforehand that 'the ones who bomb and recover are the ones we invite back.' You need to abandon your scripted material, lean into authenticity and self-deprecation, and find your way to genuine laughs in the remaining three minutes.",
    objective:
      "Recover from bombing and generate genuine laughs by pivoting to authentic, in-the-moment material for the remaining three minutes.",
    difficulty: 3,
    skillsTrained: ["Improvisation", "Self-deprecation", "Audience reading", "Recovery"],
    suggestedPersonalities: ["optimist", "storyteller", "stranger"],
    color: "oklch(0.74 0.15 60)",
  },

  // ── NETWORKING (71-80) ──────────────────────────────────────────────
  {
    id: "approaching-dream-mentor-gala",
    number: 71,
    title: "Approaching Dream Mentor at Gala",
    category: "Networking",
    setting: "Charity gala, cocktail hour",
    briefing:
      "You're at a tech industry charity gala and you've just spotted Elena Vasquez, the former CTO of Stripe who's now a legendary angel investor, standing alone at the bar for what looks like a rare moment of solitude. You've been trying to get a meeting with Elena for six months through email, LinkedIn, and mutual connections — all without success. She's known for despising 'networkers' and once tweeted that 'if someone pitches me at a social event, they're permanently blacklisted.' Your startup is exactly the kind of fintech infrastructure play Elena typically invests in, but you need to approach her as a human being first. You have a narrow window before other people crowd around her — you need to make a genuine connection without it feeling like a pitch.",
    objective:
      "Start a genuine conversation with Elena that leads to her voluntarily offering to continue the discussion outside this event.",
    difficulty: 3,
    skillsTrained: ["Authentic connection", "Social calibration", "Patience"],
    suggestedPersonalities: ["stranger", "silent-judge", "mentor"],
    color: "oklch(0.69 0.17 320)",
  },
  {
    id: "networking-as-introvert-conference",
    number: 72,
    title: "Networking as Introvert at Conference",
    category: "Networking",
    setting: "Industry conference, networking lunch",
    briefing:
      "You're a software architect at a 2,000-person tech conference, standing alone at a networking lunch holding a plate of food with nowhere to sit. Every table seems full of people who already know each other, and your social battery is at 15% after a morning of keynotes in a crowded auditorium. Your manager specifically sent you here to 'build industry relationships' and expects you to return with at least five meaningful contacts. You spot a half-empty table with three people who look like they might be in your field based on their badge ribbons. You need to overcome your introvert paralysis, join the table, and build genuine professional connections without performing an extroverted version of yourself that you can't sustain.",
    objective:
      "Join a table, build genuine rapport with at least two people, and exchange contact information for follow-up conversations.",
    difficulty: 2,
    skillsTrained: ["Small talk", "Authentic networking", "Social courage"],
    suggestedPersonalities: ["stranger", "optimist", "people-pleaser"],
    color: "oklch(0.72 0.14 180)",
  },
  {
    id: "reconnecting-with-burned-bridge",
    number: 73,
    title: "Reconnecting with Burned Bridge",
    category: "Networking",
    setting: "Coffee shop, pre-arranged meeting",
    briefing:
      "Three years ago, you left your previous company abruptly, frustrated by a toxic culture, and in your exit interview you made harsh comments about your director, Sandra Okonkwo, that you later regretted. Sandra is now the CEO of a rapidly growing company that's a perfect potential client for your consulting firm. A mutual friend arranged a coffee meeting, but you know Sandra remembers your exit — she mentioned it to the mutual friend as 'the bridge he burned.' You've genuinely grown since then and you realize your exit comments were unfair and fueled by frustration, not fact. You need to authentically apologize, rebuild a professional relationship from scratch, and eventually explore the business opportunity without making the apology feel transactional.",
    objective:
      "Deliver a genuine apology to Sandra, begin rebuilding the professional relationship, and open the door to future business conversations.",
    difficulty: 3,
    skillsTrained: ["Relationship repair", "Authentic apology", "Long-game networking"],
    suggestedPersonalities: ["silent-judge", "authority", "mentor"],
    color: "oklch(0.64 0.19 110)",
  },
  {
    id: "alumni-event-career-pivot",
    number: 74,
    title: "Alumni Event Career Pivot",
    category: "Networking",
    setting: "University alumni mixer, rooftop bar",
    briefing:
      "You're a 38-year-old corporate lawyer trying to pivot into sustainable fashion, attending your business school alumni mixer hoping to find contacts in the fashion industry. Your legal background makes everyone assume you want to discuss M&A deals, and when you mention fashion, people's eyes glaze over or they assume you're joking. There are 200 alumni here tonight and you've identified three people on the guest list who work in fashion — but you've only spotted one of them, a woman named Layla who runs a sustainable textile company. Layla is surrounded by a group of former classmates and you have no natural way into the conversation. You need to break into relevant conversations, communicate your career pivot credibly, and build connections in an industry where you have zero existing network.",
    objective:
      "Make meaningful connections with at least two people in or adjacent to the fashion industry who take your career pivot seriously.",
    difficulty: 2,
    skillsTrained: ["Personal branding", "Career pivot narrative", "Strategic mingling"],
    suggestedPersonalities: ["stranger", "optimist", "storyteller"],
    color: "oklch(0.71 0.15 265)",
  },
  {
    id: "linkedin-cold-outreach-campaign",
    number: 75,
    title: "LinkedIn Cold Outreach Campaign",
    category: "Networking",
    setting: "Home office, laptop",
    briefing:
      "You've been laid off from your marketing director role and need to land a new position within 60 days before your savings run out. Your immediate network has been exhausted — everyone you know well has either responded or gone silent. You've identified 20 executives on LinkedIn at companies you'd love to work for, but your connection request acceptance rate has been 5% and nobody has responded to your messages. Your current approach has been sending the default 'I'd like to add you to my network' message followed by a long pitch about your experience. Your most successful friend in sales told you 'nobody cares about your resume, they care about their problems.' You need to completely rethink your LinkedIn outreach strategy and craft messages that get responses from strangers who have no reason to help you.",
    objective:
      "Develop and test a new outreach approach that generates at least three meaningful LinkedIn conversations within one week.",
    difficulty: 2,
    skillsTrained: ["Digital networking", "Value-first messaging", "Personal branding"],
    suggestedPersonalities: ["stranger", "skeptic", "mentor"],
    color: "oklch(0.68 0.16 140)",
  },
  {
    id: "building-allies-new-industry",
    number: 76,
    title: "Building Allies in New Industry",
    category: "Networking",
    setting: "Healthcare innovation conference, breakout session",
    briefing:
      "You just transitioned from a 15-year career in automotive engineering to a health-tech startup, and you're at your first healthcare conference feeling completely out of your depth. The jargon is unfamiliar, the culture is different, and everyone seems to know each other from years of working in the ecosystem. A breakout session facilitator just asked the room to 'partner with someone you haven't met,' and a woman named Dr. Keisha Williams, who runs a hospital innovation lab, sat down next to you. You could pretend to know more than you do, or you could be honest about being an outsider with fresh perspective. You need to build a genuine professional relationship with Keisha and leverage your outsider status as an asset rather than a liability.",
    objective:
      "Build a genuine connection with Dr. Williams that leads to an ongoing professional relationship and potential collaboration.",
    difficulty: 2,
    skillsTrained: [
      "Outsider positioning",
      "Genuine curiosity",
      "Cross-industry relationship building",
    ],
    suggestedPersonalities: ["mentor", "expert", "optimist"],
    color: "oklch(0.75 0.12 85)",
  },
  {
    id: "sponsorship-ask-senior-leader",
    number: 77,
    title: "Sponsorship Ask Senior Leader",
    category: "Networking",
    setting: "Executive dining room, lunch meeting",
    briefing:
      "You're a mid-level product manager who's been at your Fortune 500 company for four years, and you've realized that every person who gets promoted to director level has an executive sponsor — and you don't have one. The SVP of Digital, Christine Park, agreed to a 'career advice lunch' after you helped her team on a cross-functional project. Christine is known for being generous with advice but extremely selective about who she sponsors, having publicly sponsored only two people in the last five years. You don't want to ask for sponsorship directly because it would feel transactional and presumptuous. You need to use this lunch to demonstrate your strategic thinking, learn what Christine values, and plant the seeds for a sponsorship relationship that develops organically.",
    objective:
      "Make enough of an impression that Christine voluntarily offers ongoing mentorship or advocacy, even if formal sponsorship comes later.",
    difficulty: 3,
    skillsTrained: ["Upward relationship building", "Strategic self-presentation", "Patience"],
    suggestedPersonalities: ["authority", "mentor", "silent-judge"],
    color: "oklch(0.63 0.20 195)",
  },
  {
    id: "collaborative-competitor-relationship",
    number: 78,
    title: "Collaborative Competitor Relationship",
    category: "Networking",
    setting: "Industry cocktail reception",
    briefing:
      "You're the founder of a boutique web design agency, and you just ran into Sam Delacroix, who runs a competing agency that beat you on three major bids last quarter. Surprisingly, Sam approached you warmly and suggested you should 'find ways to collaborate instead of compete.' You're suspicious of the motive but also intrigued — Sam's agency is strong in e-commerce, your strength is in brand identity, and there could be genuine synergies on projects neither of you can handle alone. However, sharing too much about your client pipeline or pricing strategy could backfire catastrophically. You need to explore the collaboration opportunity while protecting your competitive intelligence and determining whether Sam's intentions are genuine.",
    objective:
      "Explore a potential collaboration framework with Sam while protecting sensitive business information and assessing trustworthiness.",
    difficulty: 3,
    skillsTrained: [
      "Strategic trust-building",
      "Competitive intelligence protection",
      "Opportunity evaluation",
    ],
    suggestedPersonalities: ["manipulator", "negotiator", "optimist"],
    color: "oklch(0.67 0.17 235)",
  },
  {
    id: "asking-for-introduction-chain",
    number: 79,
    title: "Asking for Introduction Chain",
    category: "Networking",
    setting: "Former colleague's office, casual visit",
    briefing:
      "You need to get a meeting with the director of sustainability at Patagonia for your eco-packaging startup, and after researching LinkedIn connections, you've found a chain: your former colleague Derek knows a woman named Ava who served on a board with the Patagonia director. Derek owes you a favor from when you helped him land his current job, but you've never met Ava and she has no reason to vouch for you. Asking Derek to connect you to Ava puts his reputation on the line, and asking Ava to connect you to Patagonia puts her reputation on the line. Each link in the chain requires building enough trust and providing enough context to make the introducer comfortable. You need to craft a request that makes it easy and low-risk for each person to make the introduction.",
    objective:
      "Get Derek to agree to introduce you to Ava with a strong enough endorsement that Ava will consider connecting you to Patagonia.",
    difficulty: 2,
    skillsTrained: ["Social capital management", "Introduction etiquette", "Value reciprocity"],
    suggestedPersonalities: ["people-pleaser", "mentor", "optimist"],
    color: "oklch(0.73 0.13 350)",
  },
  {
    id: "networking-after-public-failure",
    number: 80,
    title: "Networking After Public Failure",
    category: "Networking",
    setting: "Industry meetup, downtown bar",
    briefing:
      "Six months ago, your startup failed publicly — it was featured in a TechCrunch article titled 'Another AI Hype Casualty' — and tonight you're at an industry meetup where everyone read that article. You need to network for your next venture but you can feel people glancing at you and whispering, and two people you approached earlier made excuses to leave the conversation within 30 seconds. A well-known angel investor, Tony Ramos, is here and you'd love to discuss your new idea, but approaching him feels impossible with the stench of public failure still fresh. Your new venture is genuinely promising and you've learned critical lessons from the failure. You need to own the failure narrative, reframe it as a learning experience, and rebuild your professional reputation one conversation at a time.",
    objective:
      "Have at least three genuine conversations that shift perceptions from 'failed founder' to 'resilient entrepreneur' and generate interest in your new venture.",
    difficulty: 3,
    skillsTrained: [
      "Failure narrative reframing",
      "Resilience communication",
      "Reputation rebuilding",
    ],
    suggestedPersonalities: ["skeptic", "optimist", "stranger"],
    color: "oklch(0.60 0.21 30)",
  },

  // ── CRISIS MANAGEMENT (81-90) ───────────────────────────────────────
  {
    id: "social-media-firestorm-viral-video",
    number: 81,
    title: "Social Media Firestorm Viral Video",
    category: "Crisis Management",
    setting: "Company war room, screens showing social feeds",
    briefing:
      "A video of your company's delivery driver kicking a customer's package went viral 4 hours ago, racking up 8 million views and a trending hashtag #BoycottSwiftShip. The driver was having a mental health crisis and has since been hospitalized, but the public doesn't know or care about context right now. Your customer service lines are overwhelmed, two major retail partners are calling asking if they should 'pause the relationship,' and the local news wants a statement by 5 PM. Your CEO is on a transatlantic flight and unreachable for six more hours. You're the VP of Operations and you need to coordinate the crisis response — social media, customer communication, retail partners, and media — all simultaneously with incomplete information and no CEO guidance.",
    objective:
      "Coordinate a multi-channel crisis response that stops the bleeding on social media, retains retail partners, and positions the company for recovery.",
    difficulty: 5,
    skillsTrained: [
      "Multi-channel crisis coordination",
      "Rapid decision-making",
      "Stakeholder triage",
    ],
    suggestedPersonalities: ["authority", "skeptic", "expert"],
    color: "oklch(0.51 0.26 0)",
  },
  {
    id: "data-breach-customer-notification",
    number: 82,
    title: "Data Breach Customer Notification",
    category: "Crisis Management",
    setting: "Emergency meeting, CISO's office",
    briefing:
      "Your company's security team discovered that a database containing 150,000 customers' payment information was exposed for 72 hours before being detected. Legal says you have 48 hours to notify affected customers under GDPR and state breach notification laws. Your marketing team wants to 'soften the language' in the notification email, while your legal team wants to say nothing beyond the legal minimum. Customer trust is your company's core brand value, and last year you won an industry award for data security — making this breach especially damaging to credibility. The breach was caused by a misconfigured server after a routine update, a genuinely human error. You need to craft a notification strategy that's legally compliant, genuinely transparent, and positions the company as trustworthy despite the failure.",
    objective:
      "Develop a customer notification plan that meets legal requirements, demonstrates genuine transparency, and minimizes long-term brand damage.",
    difficulty: 4,
    skillsTrained: ["Crisis communication", "Legal-marketing balance", "Trust repair"],
    suggestedPersonalities: ["expert", "authority", "skeptic"],
    color: "oklch(0.56 0.23 210)",
  },
  {
    id: "workplace-shooting-aftermath-leadership",
    number: 83,
    title: "Workplace Shooting Aftermath Leadership",
    category: "Crisis Management",
    setting: "Company parking lot, morning after incident",
    briefing:
      "Yesterday, a former employee entered your company's office and fired shots before being subdued by police — mercifully, no one was killed, but three employees were hospitalized with injuries and every single person is traumatized. It's 7 AM the next morning, employees are arriving to a building still cordoned with police tape, and you're the HR Director who needs to address a terrified workforce. The CEO made a brief statement last night but is in meetings with attorneys today, leaving you as the face of the company's response. Employees are asking if it's safe to return, whether the company had warning signs they missed, and some are angry that security was lax. You need to provide emotional leadership, communicate practical safety measures, and connect people with trauma support while navigating the legal sensitivities of an active investigation.",
    objective:
      "Address the workforce compassionately, provide clear safety information, and connect every employee with trauma support resources within 24 hours.",
    difficulty: 5,
    skillsTrained: ["Trauma-informed leadership", "Crisis communication", "Workforce safety"],
    suggestedPersonalities: ["emotional", "authority", "mentor"],
    color: "oklch(0.48 0.25 340)",
  },
  {
    id: "product-contamination-recall",
    number: 84,
    title: "Product Contamination Recall",
    category: "Crisis Management",
    setting: "Food company headquarters, emergency operations center",
    briefing:
      "Lab tests just confirmed that a batch of your company's organic baby food contains traces of lead above FDA limits, and 200,000 jars are already on store shelves across 12 states. Two parents have posted on social media that their infants got sick after eating your product, though causation hasn't been confirmed. Your quality control team is pointing fingers at a new ingredient supplier, while the supplier claims the contamination happened during your manufacturing process. The FDA is sending inspectors tomorrow morning, and Walmart — your largest retailer — is calling every hour asking for an update. You need to initiate a recall, communicate to parents, manage the FDA relationship, and investigate root cause, all within the next 12 hours.",
    objective:
      "Execute a voluntary recall, notify parents and retailers, and establish a root-cause investigation before the FDA arrives tomorrow.",
    difficulty: 5,
    skillsTrained: ["Recall logistics", "Regulatory management", "Public health communication"],
    suggestedPersonalities: ["authority", "expert", "emotional"],
    color: "oklch(0.53 0.24 50)",
  },
  {
    id: "natural-disaster-office-evacuation",
    number: 85,
    title: "Natural Disaster Office Evacuation",
    category: "Crisis Management",
    setting: "Office building, hurricane approaching",
    briefing:
      "Hurricane Clara has shifted course and is now projected to make landfall in your city within 18 hours — your company's 300 employees are in a coastal office building that wasn't designed for Category 3 winds. Half the staff wants to leave immediately, but you have active server rooms with client data that need to be properly shut down, and three employees in wheelchairs need specialized transport that's already scarce. Your building manager says the structure is 'probably fine' for a Category 2 but can't guarantee anything beyond that. City officials just issued a voluntary evacuation that could become mandatory within hours, and traffic is already gridlocked on evacuation routes. You need to organize a safe evacuation that protects your people, secures company assets, and accounts for employees with special needs.",
    objective:
      "Execute a complete, orderly evacuation that prioritizes employee safety, accounts for accessibility needs, and protects critical data.",
    difficulty: 4,
    skillsTrained: ["Emergency planning", "Prioritization", "Accessibility awareness"],
    suggestedPersonalities: ["authority", "expert", "emotional"],
    color: "oklch(0.59 0.22 165)",
  },
  {
    id: "ceo-scandal-board-emergency",
    number: 86,
    title: "CEO Scandal Board Emergency",
    category: "Crisis Management",
    setting: "Emergency board meeting, video conference",
    briefing:
      "A major newspaper is publishing a story tomorrow morning alleging your CEO, Richard Ames, embezzled $3M through a network of shell companies, complete with leaked financial documents. Richard denies everything and claims the documents are fabricated by a disgruntled former CFO. As board chair, you need to make critical decisions tonight: suspend Richard or stand behind him, hire an independent investigator, prepare a public statement, and decide what to tell the 2,000 employees who will wake up to this news. The stock will likely crater at market open, and three institutional investors are already demanding an emergency call. You have no way to verify the allegations tonight, but every hour of inaction creates more risk.",
    objective:
      "Make governance decisions tonight that protect the company, treat the CEO fairly, and prepare stakeholders for tomorrow's news cycle.",
    difficulty: 5,
    skillsTrained: [
      "Governance under pressure",
      "Stakeholder management",
      "Decision-making with ambiguity",
    ],
    suggestedPersonalities: ["authority", "skeptic", "expert"],
    color: "oklch(0.50 0.25 285)",
  },
  {
    id: "ransomware-attack-hospital",
    number: 87,
    title: "Ransomware Attack Hospital",
    category: "Crisis Management",
    setting: "Hospital IT command center",
    briefing:
      "A ransomware attack has encrypted your regional hospital's electronic medical records system, locking out access to patient data, medication histories, and surgical schedules for 450 inpatients. The hackers are demanding $2M in Bitcoin within 48 hours or they'll delete the decryption keys and publish stolen patient data. Your backup system is three days old, meaning recent admissions have no accessible records, and doctors are reverting to paper charts with incomplete information. The FBI advises not paying the ransom, but your Chief Medical Officer says patient lives are at immediate risk without access to medication histories. You need to coordinate the clinical response, manage the FBI investigation, decide on the ransom question, and communicate to patients and families whose data may be compromised.",
    objective:
      "Ensure continued safe patient care, make a decision on the ransom demand, and coordinate with law enforcement while communicating transparently.",
    difficulty: 5,
    skillsTrained: [
      "Life-safety prioritization",
      "Ethical decision-making",
      "Multi-agency coordination",
    ],
    suggestedPersonalities: ["authority", "expert", "emotional"],
    color: "oklch(0.47 0.26 310)",
  },
  {
    id: "student-protest-university-response",
    number: 88,
    title: "Student Protest University Response",
    category: "Crisis Management",
    setting: "University president's office",
    briefing:
      "Three hundred students have occupied the main administration building at your university to protest a tuition increase, and they're live-streaming everything on TikTok to an audience of 200K viewers. The protest is peaceful but students have chained the doors shut, and faculty are divided — half support the students, half want them expelled. Parents are calling the admissions office threatening to pull their children out, alumni donors are threatening to withdraw pledges, and a state legislator just tweeted that this is 'what happens when universities lose control.' As university president, you have the authority to call campus police but know that images of officers dragging students out will dominate the news cycle for weeks. You need to find a resolution that addresses student concerns, maintains institutional authority, and avoids a PR catastrophe.",
    objective:
      "End the building occupation peacefully, address the core tuition concerns substantively, and prevent lasting damage to the university's reputation.",
    difficulty: 5,
    skillsTrained: [
      "Institutional crisis leadership",
      "Multi-stakeholder balancing",
      "De-escalation at scale",
    ],
    suggestedPersonalities: ["authority", "emotional", "contrarian"],
    color: "oklch(0.55 0.21 135)",
  },
  {
    id: "factory-chemical-spill-response",
    number: 89,
    title: "Factory Chemical Spill Response",
    category: "Crisis Management",
    setting: "Chemical plant control room",
    briefing:
      "A storage tank at your chemical manufacturing plant just ruptured, releasing a cloud of hydrogen sulfide gas that's drifting toward a residential neighborhood of 5,000 people a quarter mile downwind. Your plant's emergency response team has contained the source, but the gas cloud is already visible and residents are calling 911. The county emergency management director is on the phone demanding information you don't fully have yet — wind speed, concentration levels, and exposure duration are still being measured. Two of your workers were exposed and are being treated on-site, and you're unsure if the containment will hold. As plant safety director, you need to coordinate with emergency services, decide whether to recommend neighborhood evacuation, communicate to residents, and manage the on-site response simultaneously.",
    objective:
      "Coordinate the emergency response to protect both workers and the neighboring community while providing accurate, timely information to authorities.",
    difficulty: 5,
    skillsTrained: [
      "Emergency coordination",
      "Information management under uncertainty",
      "Public safety communication",
    ],
    suggestedPersonalities: ["authority", "expert", "emotional"],
    color: "oklch(0.49 0.25 25)",
  },
  {
    id: "airline-passenger-medical-emergency",
    number: 90,
    title: "Airline Passenger Medical Emergency",
    category: "Crisis Management",
    setting: "Commercial aircraft, 35,000 feet, mid-Atlantic",
    briefing:
      "You're the lead flight attendant on a transatlantic flight from New York to London when a 67-year-old passenger in business class collapses with apparent cardiac arrest symptoms. A doctor on board is performing CPR, but she says he needs a defibrillator and advanced medical care within 30 minutes to survive. You're two hours from London, 90 minutes from Reykjavik, and the captain is asking for your assessment before deciding whether to divert. Diverting costs the airline $150K and inconveniences 280 passengers, but not diverting could mean a death on board. The passenger's wife is hysterical, other passengers are filming on their phones, and the doctor just told you the defibrillator is showing a weak rhythm — there's a chance, but time is critical.",
    objective:
      "Coordinate the medical response, recommend the right diversion decision to the captain, and manage the cabin situation with calm authority.",
    difficulty: 4,
    skillsTrained: ["Emergency decision-making", "Calm under pressure", "Multi-task coordination"],
    suggestedPersonalities: ["authority", "expert", "emotional"],
    color: "oklch(0.57 0.22 180)",
  },

  // ── WORKPLACE POLITICS (91-100) ─────────────────────────────────────
  {
    id: "credit-stolen-by-senior-colleague",
    number: 91,
    title: "Credit Stolen by Senior Colleague",
    category: "Workplace Politics",
    setting: "Office, after a leadership presentation",
    briefing:
      "Your senior colleague, VP of Strategy Donald Keating, just presented your market analysis to the C-suite as his own work — using your slides, your data, and even your phrasing — without a single mention of your contribution. You watched from the back of the room as the CEO praised 'Donald's brilliant analysis' while your name never came up. Donald has been doing this to junior people for years, but this is the first time he's done it to you, and the analysis took you three months of painstaking research. Going directly to the CEO feels like 'going over Donald's head,' but saying nothing means your biggest career achievement is attributed to someone else. You need to reclaim credit for your work without looking petty, vindictive, or politically naive.",
    objective:
      "Ensure leadership knows the analysis was your work without appearing to attack Donald or creating a political mess.",
    difficulty: 4,
    skillsTrained: [
      "Strategic self-advocacy",
      "Political navigation",
      "Evidence-based credit reclamation",
    ],
    suggestedPersonalities: ["manipulator", "authority", "people-pleaser"],
    color: "oklch(0.61 0.20 80)",
  },
  {
    id: "navigating-new-ceo-regime-change",
    number: 92,
    title: "Navigating New CEO Regime Change",
    category: "Workplace Politics",
    setting: "Corporate headquarters, week one of new CEO",
    briefing:
      "The beloved CEO who hired you was just replaced by the board with a turnaround specialist, Diana Cross, who has a reputation for replacing the entire leadership team within 90 days. Three VPs have already been fired, and Diana's new chief of staff is conducting 'assessment meetings' with every director — yours is scheduled for tomorrow. You've been a high performer for five years but you were closely associated with the previous CEO's strategy, which Diana has publicly called 'unfocused and bloated.' Your team of 30 depends on you for stability, and if you're replaced, most of them will also be at risk. You need to position yourself as an asset to the new regime, demonstrate alignment with Diana's priorities, and survive the political transition without abandoning your principles or your team.",
    objective:
      "Survive the assessment meeting, position yourself as valuable to the new CEO's agenda, and protect your team from unnecessary restructuring.",
    difficulty: 4,
    skillsTrained: ["Political survival", "Strategic alignment", "Authentic self-presentation"],
    suggestedPersonalities: ["authority", "silent-judge", "skeptic"],
    color: "oklch(0.58 0.22 250)",
  },
  {
    id: "whistleblowing-ethical-dilemma",
    number: 93,
    title: "Whistleblowing Ethical Dilemma",
    category: "Workplace Politics",
    setting: "Your office, late evening",
    briefing:
      "While reviewing quarterly reports, you discovered that your company's CFO has been systematically inflating revenue numbers by booking next quarter's contracts early — a practice that's technically fraud and could trigger SEC investigation. You've confirmed the pattern across three quarters with documentation that's unambiguous. The CFO, Robert Nash, is the CEO's closest ally and the board's golden child, and the last person who raised financial concerns was quietly pushed out within a month. You have a family, a mortgage, and stock options that vest in six months — whistleblowing could cost you everything. However, if the fraud is eventually discovered, everyone in the finance chain — including you, now that you know — could face personal liability.",
    objective:
      "Decide on a course of action regarding the financial fraud that protects you legally while doing the right thing ethically.",
    difficulty: 5,
    skillsTrained: ["Ethical decision-making", "Risk assessment", "Self-preservation"],
    suggestedPersonalities: ["authority", "manipulator", "mentor"],
    color: "oklch(0.52 0.24 355)",
  },
  {
    id: "surviving-toxic-skip-level-manager",
    number: 94,
    title: "Surviving Toxic Skip-Level Manager",
    category: "Workplace Politics",
    setting: "Open office, after team meeting",
    briefing:
      "Your direct manager, Lisa, is supportive and fair, but her boss — your skip-level, SVP Mark Holloway — is a political operator who publicly humiliates people, takes credit for wins, and blames others for failures. Mark just torpedoed Lisa's budget request by telling the CEO that Lisa's team 'doesn't deliver,' when in reality Mark redirected your team's resources to his pet project three months ago. Lisa is quietly looking for a new job, and if she leaves, you'll report directly to Mark. Three people who previously reported to Mark have left the company citing 'burnout,' and HR seems unwilling to act because Mark brings in major client revenue. You need to protect your career, support Lisa, and navigate the political minefield without becoming Mark's next target.",
    objective:
      "Develop a political survival strategy that protects your position regardless of whether Lisa stays or leaves.",
    difficulty: 4,
    skillsTrained: ["Political awareness", "Protective networking", "Strategic documentation"],
    suggestedPersonalities: ["manipulator", "authority", "mentor"],
    color: "oklch(0.60 0.21 115)",
  },
  {
    id: "being-excluded-from-inner-circle",
    number: 95,
    title: "Being Excluded from Inner Circle",
    category: "Workplace Politics",
    setting: "Corporate office, hallway after meeting",
    briefing:
      "You've noticed that all major decisions in your department are made in informal meetings you're never invited to — coffee runs, after-work drinks, and weekend golf games between your three male colleagues and your male director. As the only woman on the leadership team, you consistently learn about strategic decisions after they've been made, and your input is treated as an afterthought. When you raised this with your director, he laughed and said 'it's just socializing, not work — you're welcome to join the golf.' The 'socializing' is where promotions are discussed, projects are assigned, and alliances are formed. You need to break into the informal power structure, make your exclusion visible without being labeled 'difficult,' and ensure your voice is part of decision-making conversations.",
    objective:
      "Gain inclusion in the informal decision-making process and establish your voice as essential to strategic conversations.",
    difficulty: 4,
    skillsTrained: [
      "Power structure navigation",
      "Strategic visibility",
      "Diplomatic confrontation",
    ],
    suggestedPersonalities: ["authority", "manipulator", "silent-judge"],
    color: "oklch(0.63 0.19 295)",
  },
  {
    id: "managing-up-disorganized-boss",
    number: 96,
    title: "Managing Up Disorganized Boss",
    category: "Workplace Politics",
    setting: "Boss's cluttered office",
    briefing:
      "Your boss, Director Chen, is genuinely brilliant at strategy but pathologically disorganized — he misses deadlines, forgets to forward critical approvals, and regularly loses documents that took you weeks to prepare. Last week, he forgot to submit your team's budget proposal and the finance deadline passed, meaning your team will operate at last year's funding level despite growing 40%. When you've gently suggested systems or reminders, he waves you off saying 'I work best in creative chaos.' Your team's success is directly limited by his disorganization, and going over his head would be seen as insubordinate. You need to find a way to 'manage up' that compensates for his weaknesses without insulting his intelligence or overstepping your role.",
    objective:
      "Implement a practical system that ensures critical deadlines and approvals are met without making Director Chen feel managed.",
    difficulty: 2,
    skillsTrained: ["Managing up", "Diplomatic process improvement", "Invisible leadership"],
    suggestedPersonalities: ["people-pleaser", "expert", "mentor"],
    color: "oklch(0.72 0.14 50)",
  },
  {
    id: "office-romance-gone-wrong-fallout",
    number: 97,
    title: "Office Romance Gone Wrong Fallout",
    category: "Workplace Politics",
    setting: "HR office, mediation session",
    briefing:
      "You briefly dated a colleague in another department, Adrian, and after you ended the relationship two months ago, he's been systematically undermining you — blocking your project requests, 'forgetting' to include you in cross-departmental meetings, and making subtle but hurtful comments about your personal life in group settings. You didn't report the relationship to HR when it started because it felt brief and private, but now you need HR's help and fear they'll question why you didn't disclose. Adrian is well-liked and politically connected, and you worry that any complaint will be seen as a 'bitter ex' narrative. Three colleagues have noticed Adrian's behavior and offered to support you, but you don't want to drag them into a political mess. You need to address Adrian's retaliatory behavior through proper channels without your romantic history becoming office gossip.",
    objective:
      "Report Adrian's retaliatory behavior to HR in a way that focuses on professional impact and results in concrete protective action.",
    difficulty: 4,
    skillsTrained: ["Professional boundary enforcement", "HR navigation", "Narrative control"],
    suggestedPersonalities: ["manipulator", "victim", "authority"],
    color: "oklch(0.59 0.22 325)",
  },
  {
    id: "refusing-unethical-order-from-boss",
    number: 98,
    title: "Refusing Unethical Order from Boss",
    category: "Workplace Politics",
    setting: "Boss's office, door closed",
    briefing:
      "Your boss, Regional Manager Patricia Voss, just instructed you to alter the safety inspection reports for a construction project to show compliance, even though three safety violations were documented last week. Patricia says the developer is the firm's biggest client and 'a few paperwork adjustments' aren't worth losing the account. The violations are real — inadequate fall protection, exposed electrical wiring, and missing fire exits — and someone could genuinely get hurt. If you refuse, Patricia has the authority to reassign you, tank your performance review, or find a reason to terminate you. If you comply and something happens, you could face personal criminal liability as the inspector of record. You need to refuse the unethical order while protecting yourself professionally and ensuring the safety violations are properly addressed.",
    objective:
      "Refuse to alter the reports, ensure the safety violations are documented through proper channels, and protect your career and legal standing.",
    difficulty: 5,
    skillsTrained: ["Ethical courage", "Self-protection", "Escalation strategy"],
    suggestedPersonalities: ["authority", "manipulator", "mentor"],
    color: "oklch(0.54 0.23 70)",
  },
  {
    id: "handling-backstabbing-work-friend",
    number: 99,
    title: "Handling Backstabbing Work Friend",
    category: "Workplace Politics",
    setting: "Private meeting room, one-on-one",
    briefing:
      "Your closest work friend, someone you've had lunch with daily for two years, has been telling your shared manager that you 'seem disengaged' and 'might be looking for other jobs' — neither of which is true. You discovered this when another colleague showed you screenshots of Slack messages where your friend, Tanya, positioned herself for a promotion by subtly contrasting her 'dedication' with your 'declining interest.' Tanya doesn't know you've seen the messages, and this morning she cheerfully invited you to lunch as usual. You're hurt, angry, and questioning every interaction you've had, but you also need to be strategic — Tanya has influence with your manager and could do more damage if she feels cornered. You need to address the betrayal in a way that stops the behavior, limits the damage to your reputation, and decides the fate of this friendship.",
    objective:
      "Confront Tanya about the behavior, neutralize the false narrative with your manager, and establish professional boundaries going forward.",
    difficulty: 3,
    skillsTrained: ["Strategic confrontation", "Reputation management", "Emotional composure"],
    suggestedPersonalities: ["manipulator", "people-pleaser", "silent-judge"],
    color: "oklch(0.65 0.18 150)",
  },
  {
    id: "political-minefield-company-restructure",
    number: 100,
    title: "Political Minefield Company Restructure",
    category: "Workplace Politics",
    setting: "Executive meeting, restructure planning committee",
    briefing:
      "The company is undergoing a major restructure that will eliminate two of five director positions, and you've been placed on the five-person committee that recommends which roles to cut — including, potentially, your own. The CEO designed this deliberately as a 'leadership test' to see who can put the company first, but everyone on the committee knows they're also fighting for survival. Two directors have formed an alliance to protect each other's roles by targeting yours and a colleague's positions. HR has given you confidential performance data on all five directors, and you're genuinely one of the top two performers, but the data also shows your allied opponent has strong board relationships. You need to navigate the committee process fairly, protect your position without appearing self-serving, and produce a restructure recommendation that's genuinely best for the company.",
    objective:
      "Navigate the restructure committee to produce a credible recommendation that serves the company and preserves your role based on merit.",
    difficulty: 5,
    skillsTrained: ["Political chess", "Ethical navigation", "Coalition building", "Self-advocacy"],
    suggestedPersonalities: ["manipulator", "negotiator", "silent-judge"],
    color: "oklch(0.56 0.21 195)",
  },
];

export function getScenario(id: string): Scenario | undefined {
  return scenarios.find((s) => s.id === id);
}

export function getCategories(): string[] {
  return [...new Set(scenarios.map((s) => s.category))];
}
