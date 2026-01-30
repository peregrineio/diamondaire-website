/* =============================================================================
   DIAMOND AIRE CHATBOT - FAQ PATTERNS DATABASE
   All question patterns the chatbot can answer, organized by category.
   ============================================================================= */

export interface FAQPattern {
  id: string;
  category:
    | "emergency"
    | "general"
    | "pricing"
    | "services"
    | "scheduling"
    | "areas"
    | "membership"
    | "problems"
    | "special";
  keywords: string[];
  response: string;
  quickReplies?: string[];
  isEmergency?: boolean;
}

/* =============================================================================
   EMERGENCY PATTERNS (checked FIRST - highest priority)
   ============================================================================= */

const emergencyPatterns: FAQPattern[] = [
  {
    id: "emergency-general",
    category: "emergency",
    keywords: ["emergency", "urgent", "asap", "now", "immediately", "fast", "help"],
    response:
      "\u{1F6A8} We offer 24/7 emergency service! Call us right now at (281) 255-4141 and we'll get a technician to you as fast as possible - often same-day or next morning.",
    quickReplies: ["Call (281) 255-4141", "Schedule Online", "What will it cost?"],
    isEmergency: true,
  },
  {
    id: "emergency-no-ac",
    category: "emergency",
    keywords: ["no ac", "no air", "not cooling", "no cool", "warm air", "hot house", "ac died", "ac dead"],
    response:
      "No AC in Texas heat is miserable! \u{1F321}\u{FE0F} Call us immediately at (281) 255-4141 - we offer same-day emergency service. Our technicians can often diagnose and fix the issue in one visit.",
    quickReplies: ["Call Now", "Schedule Online", "Common AC Problems"],
    isEmergency: true,
  },
  {
    id: "emergency-not-working",
    category: "emergency",
    keywords: ["not working", "won't turn on", "stopped working", "broke", "broken", "quit"],
    response:
      "Don't sweat it! \u{1F4AA} Call us at (281) 255-4141 for fast service. We're available 24/7 for emergencies and can usually get to you same-day or next morning. We service all brands!",
    quickReplies: ["Call (281) 255-4141", "What Brands?", "Service Areas"],
    isEmergency: true,
  },
];

/* =============================================================================
   GENERAL PATTERNS
   ============================================================================= */

const generalPatterns: FAQPattern[] = [
  {
    id: "about-company",
    category: "general",
    keywords: ["who", "about", "company", "business", "history", "family"],
    response:
      "Diamond Aire Mechanical has been serving Cypress and Houston since 1993 - that's over 30 years! We're family-owned (not a franchise) and known for honest, no-pressure service. Our technician Josh has been praised by name in multiple 5-star reviews!",
    quickReplies: ["Our Services", "Service Areas", "Schedule Service"],
  },
  {
    id: "why-choose",
    category: "general",
    keywords: ["why choose", "different", "special", "better", "unique"],
    response:
      "What makes us different? Three things:\n\n1\u{FE0F}\u{20E3} NO pressure sales - we fix what's broken, period\n2\u{FE0F}\u{20E3} 30+ years of experience\n3\u{FE0F}\u{20E3} 5-star Google rating\n\nWe're not here to upsell you - just to get your comfort back!",
    quickReplies: ["Our Services", "Reviews", "Schedule Service"],
  },
  {
    id: "reviews-reputation",
    category: "general",
    keywords: ["reviews", "rating", "reputation", "trust", "reliable"],
    response:
      "We have a 5-star Google rating! Our customers love us - here's what Matthew said: 'Josh has gone above and beyond every single time. Their prices are always competitive and fair.' Check out all our reviews on Google!",
    quickReplies: ["Schedule Service", "Our Services", "Call Now"],
  },
  {
    id: "licensed",
    category: "general",
    keywords: ["licensed", "insured", "certified", "legitimate", "credentials"],
    response:
      "Yes! Diamond Aire is fully licensed and insured. All our technicians are trained and certified. We're happy to provide credentials upon request.",
    quickReplies: ["Schedule Service", "Call Now", "About Us"],
  },
];

/* =============================================================================
   PRICING PATTERNS
   ============================================================================= */

const pricingPatterns: FAQPattern[] = [
  {
    id: "general-cost",
    category: "pricing",
    keywords: ["cost", "price", "how much", "expensive", "rate", "charge", "fee"],
    response:
      "Our pricing is fair and transparent - no surprises! The cost depends on what's needed, but we ALWAYS provide an upfront quote before any work begins. Call (281) 255-4141 for a free estimate or to discuss your situation.",
    quickReplies: ["Get Estimate", "Financing Options", "Membership Savings"],
  },
  {
    id: "estimate",
    category: "pricing",
    keywords: ["estimate", "quote", "free estimate"],
    response:
      "We offer free estimates on new system installations! For repairs, we provide upfront pricing after diagnosis - you'll know the cost before we do any work. Call (281) 255-4141 or click 'Schedule Service' above.",
    quickReplies: ["Call Now", "Financing Options", "Schedule Service"],
  },
  {
    id: "financing",
    category: "pricing",
    keywords: ["financing", "payment", "pay", "afford", "monthly", "wells fargo"],
    response:
      "Yes! We offer financing through Wells Fargo with:\n\n\u2705 0% interest options\n\u2705 Low monthly payments\n\u2705 Quick approval\n\u2705 No money down options\n\nDon't let cost stop you from being comfortable!",
    quickReplies: ["Apply for Financing", "Call to Discuss", "Free Estimate"],
  },
  {
    id: "diagnostic-fee",
    category: "pricing",
    keywords: ["diagnostic", "service call", "trip charge", "come out"],
    response:
      "We charge a diagnostic fee to come out and assess your system. However, if you're a VIP Member, diagnostic charges are waived! Call (281) 255-4141 for current rates.",
    quickReplies: ["Learn About Membership", "Schedule Service", "Call Now"],
  },
];

/* =============================================================================
   SERVICE PATTERNS
   ============================================================================= */

const servicePatterns: FAQPattern[] = [
  {
    id: "ac-repair",
    category: "services",
    keywords: ["repair", "fix", "broken ac", "ac repair"],
    response:
      "We repair all AC and heating brands including Carrier, Trane, Lennox, Rheem, Ruud, Goodman, and more! Same-day service often available. Call (281) 255-4141 to schedule.",
    quickReplies: ["Call Now", "Common Problems", "Service Areas"],
  },
  {
    id: "new-system",
    category: "services",
    keywords: ["install", "new system", "replace", "replacement", "new ac", "new unit", "upgrade"],
    response:
      "Need a new system? We offer free estimates on installations! We install Ruud, Rheem, Goodman, Daikin, Carrier, American Standard, and Amana. 0% financing available. Call (281) 255-4141!",
    quickReplies: ["Free Estimate", "Financing Options", "Brands We Install"],
  },
  {
    id: "tune-up",
    category: "services",
    keywords: ["tune up", "maintenance", "check up", "annual", "prevent", "tune-up"],
    response:
      "Smart thinking! Annual tune-ups prevent breakdowns and lower energy bills. We recommend scheduling before summer hits. Ask about our VIP Membership for automatic seasonal tune-ups!",
    quickReplies: ["Schedule Tune-Up", "Membership Info", "What's Included"],
  },
  {
    id: "mini-split",
    category: "services",
    keywords: ["mini split", "ductless", "no duct", "wall unit", "minisplit"],
    response:
      "Mini splits are perfect for homes without ductwork, room additions, or garage cooling! They're energy efficient and provide both heating AND cooling. We install, repair, and maintain mini splits. Call for a free estimate!",
    quickReplies: ["Free Estimate", "How They Work", "Benefits"],
  },
  {
    id: "heating",
    category: "services",
    keywords: ["heat", "furnace", "heating", "heater", "warm", "no heat"],
    response:
      "Yes, we do heating too! Furnace repair, installation, and maintenance. If your heat isn't working, call us at (281) 255-4141 - we offer 24/7 emergency heating service.",
    quickReplies: ["Call Now", "Heating Services", "Emergency Service"],
  },
  {
    id: "brands",
    category: "services",
    keywords: ["brand", "brands", "carrier", "trane", "lennox", "rheem", "ruud", "goodman"],
    response:
      "We service ALL brands! Our expertise includes Ruud, Rheem, Goodman, Daikin, Carrier, American Standard, Amana, Trane, Lennox, and more. If it heats or cools, we can fix it!",
    quickReplies: ["Schedule Repair", "New System Quote", "Call Now"],
  },
];

/* =============================================================================
   SCHEDULING PATTERNS
   ============================================================================= */

const schedulingPatterns: FAQPattern[] = [
  {
    id: "schedule",
    category: "scheduling",
    keywords: ["schedule", "appointment", "book", "available", "set up"],
    response:
      "Easy! You can:\n\n\u{1F4DE} Call: (281) 255-4141\n\u{1F4BB} Click 'Schedule Service' above\n\nWe often have same-day or next-day availability. What works for your schedule?",
    quickReplies: ["Call Now", "Schedule Online", "Service Hours"],
  },
  {
    id: "how-soon",
    category: "scheduling",
    keywords: ["how soon", "fast", "quick", "today", "tomorrow", "asap", "when can"],
    response:
      "We pride ourselves on fast response! Same-day service is often available, especially for emergencies. Next-morning is almost always possible. Call (281) 255-4141 and we'll get you on the schedule ASAP!",
    quickReplies: ["Call Now", "Emergency Service", "Schedule Online"],
  },
  {
    id: "hours",
    category: "scheduling",
    keywords: ["hours", "open", "closed", "weekend", "sunday"],
    response:
      "We're available:\n\n\u{1F550} Regular hours: Mon-Sun 8AM-6PM\n\u{1F6A8} Emergency: 24/7\n\nNo matter when your AC dies, we're here to help!",
    quickReplies: ["Call Now", "Schedule Service", "Emergency Line"],
  },
];

/* =============================================================================
   SERVICE AREA PATTERNS
   ============================================================================= */

const areaPatterns: FAQPattern[] = [
  {
    id: "general-areas",
    category: "areas",
    keywords: ["serve", "service area", "location", "cover", "come to", "area", "where"],
    response:
      "We serve Cypress (our home base!), plus Tomball, Spring, The Woodlands, Katy, Hockley, Magnolia, Waller, and surrounding areas. If you're in Northwest Houston, we've got you covered!",
    quickReplies: ["Cypress", "Katy", "Other Areas"],
  },
  {
    id: "cypress",
    category: "areas",
    keywords: ["cypress", "bridgeland", "towne lake", "fairfield", "77429", "77433"],
    response:
      "Cypress is our home! We're based right here at 17844 Mound Rd. We serve Bridgeland, Towne Lake, Fairfield, and all Cypress neighborhoods. Same-day service usually available!",
    quickReplies: ["Schedule Now", "Call Us", "Get Directions"],
  },
  {
    id: "katy",
    category: "areas",
    keywords: ["katy", "cinco ranch", "seven meadows", "77449", "77450", "77494"],
    response:
      "Yes, we serve all of Katy! Including Cinco Ranch, Seven Meadows, Firethorne, Elyson, and surrounding areas. Katy is a quick drive from our Cypress location.",
    quickReplies: ["Schedule Service", "Call Now", "Other Areas"],
  },
  {
    id: "tomball-spring",
    category: "areas",
    keywords: ["tomball", "spring", "woodlands", "klein", "champions", "77375", "77379", "77380"],
    response:
      "Absolutely! We serve Tomball, Spring, Klein, Champions, and The Woodlands. These areas are all within our regular service zone - same-day or next-day service usually available!",
    quickReplies: ["Schedule Now", "Call Us", "Service Areas"],
  },
  {
    id: "outer-areas",
    category: "areas",
    keywords: ["magnolia", "hockley", "waller", "77354", "77447", "77484"],
    response:
      "Yes! We serve Magnolia, Hockley, and Waller. While slightly further out, we're happy to come to you - usually within 24-48 hours, often sooner!",
    quickReplies: ["Schedule Service", "Call Now", "All Service Areas"],
  },
];

/* =============================================================================
   MEMBERSHIP PATTERNS
   ============================================================================= */

const membershipPatterns: FAQPattern[] = [
  {
    id: "membership",
    category: "membership",
    keywords: ["membership", "member", "vip", "plan", "program", "join"],
    response:
      "Our VIP Membership is awesome! You get:\n\n\u2B50 Priority service (skip the line)\n\u{1F4B0} 10% off ALL repairs\n\u2705 No diagnostic charges\n\u{1F527} Seasonal tune-ups included\n\nIt pays for itself with just one repair! Ask about pricing.",
    quickReplies: ["Learn More", "Sign Up", "Call to Join"],
  },
  {
    id: "save-money",
    category: "membership",
    keywords: ["save", "discount", "deal", "cheaper"],
    response:
      "Want to save? Join our VIP Membership for 10% off all repairs plus free diagnostics! We also offer 0% financing on new systems. Call (281) 255-4141 to learn more!",
    quickReplies: ["Membership Info", "Financing", "Call Now"],
  },
];

/* =============================================================================
   PROBLEM PATTERNS
   ============================================================================= */

const problemPatterns: FAQPattern[] = [
  {
    id: "noise",
    category: "problems",
    keywords: ["noise", "loud", "sound", "strange noise", "rattling", "buzzing", "humming", "grinding"],
    response:
      "Strange noises usually mean something's wrong - don't ignore it! Could be a loose part, failing motor, or refrigerant issue. Call us at (281) 255-4141 before it becomes a bigger problem.",
    quickReplies: ["Call Now", "Common Problems", "Schedule Repair"],
  },
  {
    id: "smell",
    category: "problems",
    keywords: ["smell", "odor", "burning", "musty", "stink"],
    response:
      "\u26A0\u{FE0F} Burning smells can be serious - turn off your system and call us immediately at (281) 255-4141. Musty smells usually mean mold in your ducts, which we can also address.",
    quickReplies: ["Call Now - Urgent", "Turn Off AC", "Schedule Service"],
    isEmergency: true,
  },
  {
    id: "leak",
    category: "problems",
    keywords: ["leak", "water", "dripping", "puddle", "wet"],
    response:
      "Water leaks usually mean a clogged drain line or frozen coils. Turn off the system to prevent water damage and call us at (281) 255-4141. This is usually a quick fix!",
    quickReplies: ["Call Now", "Why Is It Leaking?", "Schedule Repair"],
  },
  {
    id: "frozen",
    category: "problems",
    keywords: ["frozen", "ice", "frost", "freeze", "iced"],
    response:
      "Frozen coils? Turn off your AC (but leave fan on to help thaw) and call us at (281) 255-4141. This is often caused by low refrigerant or airflow issues - we'll diagnose and fix it!",
    quickReplies: ["Call Now", "What To Do", "Schedule Service"],
  },
  {
    id: "high-bills",
    category: "problems",
    keywords: ["high bill", "electric", "energy", "expensive bill", "bills went up"],
    response:
      "High energy bills often mean your system is working too hard. Could be dirty coils, low refrigerant, or an aging system. A tune-up might help, or it might be time for a more efficient replacement. Call us for a diagnosis!",
    quickReplies: ["Schedule Tune-Up", "New System Quote", "Call to Discuss"],
  },
  {
    id: "thermostat",
    category: "problems",
    keywords: ["thermostat", "temperature", "won't reach", "set temp", "not reaching"],
    response:
      "If your home won't reach the set temperature, it could be the thermostat, refrigerant levels, or a sizing issue. Call us at (281) 255-4141 - we'll figure it out and fix it!",
    quickReplies: ["Call Now", "Schedule Diagnosis", "Common Causes"],
  },
];

/* =============================================================================
   SPECIAL INTENT PATTERNS
   ============================================================================= */

const specialPatterns: FAQPattern[] = [
  {
    id: "greeting",
    category: "special",
    keywords: ["hi", "hello", "hey", "howdy", "good morning", "good afternoon", "good evening"],
    response:
      "Hey there! \u{1F48E} How can I help you today? AC issues, need a quote, or just have questions? I'm here!",
    quickReplies: ["AC Not Cooling", "Need a Quote", "Service Areas", "Talk to Someone"],
  },
  {
    id: "thanks",
    category: "special",
    keywords: ["thank", "thanks", "appreciate", "helpful", "great", "awesome"],
    response:
      "You're welcome! \u{1F48E} Is there anything else I can help with? We're here for you!",
    quickReplies: ["All Set!", "Another Question", "Schedule Service"],
  },
  {
    id: "human",
    category: "special",
    keywords: [
      "talk to someone",
      "real person",
      "human",
      "representative",
      "call me",
      "speak to",
      "agent",
      "operator",
    ],
    response:
      "Of course! Reach our team at:\n\n\u{1F4DE} (281) 255-4141\n    Mon-Sun 8AM-6PM\n    24/7 for emergencies\n\n\u{1F4E7} admin@diamondairemechanical.com\n\nWe typically respond fast!",
    quickReplies: ["Call Now", "Send Email", "Schedule Online"],
  },
];

/* =============================================================================
   FALLBACK RESPONSE
   ============================================================================= */

export const fallbackResponse: FAQPattern = {
  id: "fallback",
  category: "general",
  keywords: [],
  response:
    "Great question! I want to make sure you get the right answer.\n\n\u{1F4DE} Call us: (281) 255-4141\n\u{1F4E7} Email: admin@diamondairemechanical.com\n\nOr click 'Schedule Service' above - we'll get back to you fast!",
  quickReplies: ["Schedule Service", "Call Now", "Our Services"],
};

/* =============================================================================
   COMBINED EXPORT
   ============================================================================= */

export const faqPatterns: FAQPattern[] = [
  ...emergencyPatterns,
  ...generalPatterns,
  ...pricingPatterns,
  ...servicePatterns,
  ...schedulingPatterns,
  ...areaPatterns,
  ...membershipPatterns,
  ...problemPatterns,
  ...specialPatterns,
];
