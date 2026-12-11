
import express from "express";
import { GoogleGenAI } from "@google/genai";

const router = express.Router();

/* =====================================================
   ROOTER KING CANADA CATALOG DATA
===================================================== */

const SERVICES_CATALOG = [
  {
    slug: "kitchen-plumbing",
    title: "Kitchen Plumbing",
    shortDesc: "Faucet installation, sink piping, garburators, and fast kitchen drain repairs in Edmonton.",
    image: "/images/u1.jpeg",
    gallery: ["/images/sink.jpeg", "/images/home-tools2.jpg"],
    headline: "Professional Kitchen Plumbing Services in Edmonton",
    paragraphs: [
      "Your kitchen is the busiest hub in your home, and a leaking trap, clogged kitchen drain, or dripping faucet can bring daily routines to a halt. Rooter King Canada provides fast, clean kitchen plumbing repairs and fixture installations across Edmonton and surrounding areas.",
      "Whether you are upgrading to a stainless steel farmhouse sink, installing a new dishwasher line, replacing shut-off valves, or clearing stubborn grease buildup from kitchen drain pipes, our licensed plumbers complete the work neatly and to Alberta code.",
      "When multiple fixtures run simultaneously, worn supply lines or improper venting can cause pressure drops and slow drainage. Our master technicians inspect water pressure, P-traps, and supply shut-offs to ensure long-lasting, leak-free performance."
    ],
    features: ["Sink & Faucet Installs", "Grease Trap & Drain Clearing", "Dishwasher Hookups"]
  },
  {
    slug: "drain-cleaning",
    title: "Drain Cleaning",
    shortDesc: "High-pressure hydro-jetting, auger snaking, and HD sewer camera inspections.",
    image: "/images/service2.jpg",
    gallery: ["/images/pro1.jpg", "/images/pipe-inside.jpg"],
    headline: "Complete Drain Cleaning & Camera Inspections in Edmonton",
    paragraphs: [
      "Slow drains, gurgling toilets, and recurring floor drain backups are early signs of a deeper blockage. Rooter King Canada uses commercial-grade RIDGID augers, hydro-jetting equipment, and SeeSnake fiber-optic cameras to pinpoint and clear blockages safely.",
      "From tree root intrusion in older Edmonton main sewer lines to grease and scale buildup inside residential drains, we clean the full pipe diameter rather than punching a temporary hole.",
      "After clearing your line, we can perform a live video inspection so you can see the exact condition of your sewer and catch potential bellies or cracks before they become costly emergencies."
    ],
    features: ["HD CCTV Camera Inspections", "Tree Root Removal", "Hydro-Jetting"]
  },
  {
    slug: "water-line-repair",
    title: "Water Line Repair",
    shortDesc: "Precision leak detection, copper & PEX repiping, and main shut-off valve replacements.",
    image: "/images/home-tools2.jpg",
    gallery: ["/images/ABOUT_IMG.jpg", "/images/image2.jpg"],
    headline: "Trusted Water Line Repair & Repiping in Edmonton",
    paragraphs: [
      "Hidden pinhole leaks, corroded galvanized pipes, or sudden drops in water pressure can quickly cause water damage behind walls and ceilings. Rooter King Canada specializes in rapid leak detection and durable copper or PEX water line repairs.",
      "We replace aging poly-B piping, faulty main water shut-off valves, frost-free hose bibbs, and pressure-reducing valves with clean workmanship and minimal disruption to your drywall.",
      "Every repair is pressure-tested before we leave, giving Edmonton homeowners confidence that their plumbing system is protected against freeze damage and unexpected bursts."
    ],
    features: ["Electronic Leak Detection", "Copper & PEX Repiping", "Main Shut-Off Valves"]
  },
  {
    slug: "bathroom-plumbing",
    title: "Bathroom Plumbing",
    shortDesc: "Toilet repairs, shower valves, vanity hookups, and tub drain replacements done right.",
    image: "/images/u2.jpeg",
    gallery: ["/images/bathroom-install.jpg", "/images/project4.jpg"],
    headline: "Reliable Bathroom Plumbing & Fixture Upgrades in Edmonton",
    paragraphs: [
      "From running toilets and dripping shower cartridges to full bathroom vanity and tub rough-ins, Rooter King Canada handles every bathroom plumbing job with care and attention to detail.",
      "Inconsistent shower temperatures or banging pipes are often caused by worn pressure-balancing mixing valves or failing toilet fill valves. We stock quality replacement parts on our Edmonton service trucks to resolve most issues in a single visit.",
      "Planning a bathroom refresh? Our licensed plumbers coordinate seamlessly with your renovation timeline to ensure drains, vents, and water lines are positioned accurately."
    ],
    features: ["Toilet & Bidet Installs", "Shower Valve Repairs", "Vanity & Tub Hookups"]
  },
  {
    slug: "basement-plumbing",
    title: "Basement Plumbing",
    shortDesc: "Sump pumps, backwater valves, floor drains, and rough-in plumbing for basement suites.",
    image: "/images/sink.jpeg",
    gallery: ["/images/project2.jpg", "/images/pipe-inside2.jpg"],
    headline: "Basement Plumbing, Sump Pumps & Backwater Valves in Edmonton",
    paragraphs: [
      "Edmonton spring thaws and heavy summer storms put basement drainage systems to the test. Rooter King Canada installs and services sump pumps, battery backup systems, and municipal-compliant backwater valves to protect your lower level from flooding.",
      "Developing a legal basement suite or wet bar? We handle full underground ABS drain rough-ins, laundry standpipes, utility sinks, and venting up to current Alberta building standards.",
      "Our team inspects existing floor drains and weeping tile connections to keep moisture out and your basement dry year-round."
    ],
    features: ["Sump Pump Installations", "Backwater Valve Protection", "Suite Rough-Ins"]
  },
  {
    slug: "water-heater-services",
    title: "Water Heater Services",
    shortDesc: "Gas, electric, and tankless water heater repairs, replacements, and efficiency upgrades.",
    image: "/images/service3.jpg",
    gallery: ["/images/water-heater.jpg", "/images/project1.jpg"],
    headline: "Water Heater Repair & Tankless Installation in Edmonton",
    paragraphs: [
      "Waking up to cold water or spotting moisture around the base of your hot water tank requires fast attention. Rooter King Canada services and installs gas, electric, and high-efficiency tankless water heaters across Edmonton.",
      "We help you select the right tank size or on-demand tankless system for your household's hot water demand, safely disconnect and haul away the old unit, and install clean copper and gas connections.",
      "Every installation includes expansion tank checks, T&P relief valve testing, and thorough venting verification for safe, dependable hot water."
    ],
    features: ["Gas & Electric Tanks", "Tankless Upgrades", "Same-Day Replacement"]
  }
];

const PROJECTS_CATALOG = [
  { image: "/images/project1.jpg", title: "Hot Water Tank Replacement", category: "water-heater", location: "Edmonton, AB" },
  { image: "/images/home-tools2.jpg", title: "Chrome P-Trap & Drain Upgrade", category: "kitchen", location: "St. Albert, AB" },
  { image: "/images/u1.jpeg", title: "Kitchen Sink & Supply Line Fit-Out", category: "kitchen", location: "Sherwood Park, AB" },
  { image: "/images/project2.jpg", title: "ABS Basement Drain Rough-In", category: "drain", location: "Edmonton, AB" },
  { image: "/images/u2.jpeg", title: "Residential Toilet Installation", category: "bathroom", location: "Edmonton, AB" },
  { image: "/images/water-heater.jpg", title: "Bradford White Gas Water Heater", category: "water-heater", location: "Spruce Grove, AB" },
  { image: "/images/bathroom-install.jpg", title: "Modern Bathroom Fixture Package", category: "bathroom", location: "Edmonton, AB" },
  { image: "/images/pipe-inside2.jpg", title: "Main Sewer Line Auger Clearing", category: "drain", location: "Leduc, AB" },
  { image: "/images/sink.jpeg", title: "Stainless Kitchen Sink & Faucet", category: "kitchen", location: "Beaumont, AB" }
];

const TEAM_MEMBERS = [
  { name: "Sami Farrukh", role: "Master Plumber & Founder", image: "/images/u1.jpeg" },
  { name: "Marcus Reid", role: "Lead Drain & Sewer Tech", image: "/images/pipe-inside2.jpg" },
  { name: "Devon Patel", role: "Water Heater Specialist", image: "/images/pro1.jpg" },
  { name: "Alex Kowalski", role: "Residential Service Plumber", image: "/images/u2.jpeg" }
];

const BLOG_POSTS = [
  {
    date: "14 November, 2026",
    title: "How to Prevent Frozen Pipes During Edmonton Cold Snaps",
    author: "Rooter King Team",
    tag: "Winter Prep",
    image: "/images/ABOUT_IMG.jpg",
    excerpt: "Learn simple ways to insulate exposed basement pipes, disconnect outdoor hoses, and keep water flowing safely when Alberta temperatures drop below -30°C."
  },
  {
    date: "02 November, 2026",
    title: "5 Warning Signs Your Hot Water Tank Needs Replacement",
    author: "Rooter King Team",
    tag: "Water Heaters",
    image: "/images/service3.jpg",
    excerpt: "Popping noises, rusty water, or inconsistent temperatures are early indicators your water heater may be nearing the end of its lifespan."
  },
  {
    date: "19 October, 2026",
    title: "Why Hydro-Jetting Beats Chemical Drain Cleaners",
    author: "Rooter King Team",
    tag: "Drain Care",
    image: "/images/service2.jpg",
    excerpt: "Harsh chemical cleaners can corrode older pipes while leaving grease buildup behind. Discover why camera inspection and hydro-jetting keep drains clear longer."
  }
];

const SERVICE_AREAS = [
  {
    slug: "edmonton",
    city: "Edmonton",
    name: "Edmonton, AB",
    heroDesc: "Rooter King Canada provides reliable plumbing, heating and sewer drain services across Edmonton and surrounding areas. Fast 24/7 dispatch.",
    intro1: "Rooter King Canada is locally owned and operated, committed to serving our neighbours in Edmonton and surrounding communities with honest quotes and careful workmanship.",
    intro2: "Whether your central Edmonton bungalow needs main sewer rooter clearing and camera inspection, or your South, West, North, or East Edmonton home needs a hot water tank replacement, kitchen faucet install, or sump pump check, our team is ready 24 Hours / 7 Days a Week.",
    challenges: [
      {
        title: "Freeze-Thaw Pipe Leaks",
        desc: "Extreme Edmonton winter cold snaps stress exposed garage, basement, and exterior hose-bib lines."
      },
      {
        title: "Mature Neighbourhood Sewer Roots",
        desc: "Established Edmonton districts often have tree roots entering older main sewer lines—requiring rooter clearing and camera checks."
      },
      {
        title: "Spring Thaw Sump Readiness",
        desc: "Rapid spring snowmelt puts heavy load on basement sump pumps and floor drains across low-lying lots."
      }
    ],
    communities: [
      "Downtown, Oliver & Glenora",
      "Garneau, Strathcona & Bonnie Doon",
      "Mill Woods, Summerside & Ellerslie",
      "Terwillegar, Riverbend & Windermere",
      "Westmount, Jasper Place & Callingwood",
      "Clareview, Castle Downs & Londonderry"
    ],
    faqs: [
      {
        q: "Which quadrants of Edmonton does Rooter King Canada serve?",
        a: "We serve all Edmonton quadrants—North, South, East, West, and Central—along with St. Albert, Sherwood Park, Leduc, Spruce Grove, and Stony Plain."
      },
      {
        q: "Do you handle both 24/7 emergencies and routine fixture installs in Edmonton?",
        a: "Yes. From burst pipes, overflowing toilets, and backed-up main sewers at 2 AM to scheduled faucet upgrades and hot water tank replacements, our trucks are stocked 24/7."
      },
      {
        q: "What is your typical emergency response time in Edmonton?",
        a: "For urgent leaks, no-heat water tanks, or active sewer backups, we dispatch local Edmonton plumbers rapidly—often arriving within 30 to 60 minutes."
      }
    ]
  },
  {
    slug: "st-albert",
    city: "St. Albert",
    name: "St. Albert, AB",
    heroDesc: "Rooter King Canada provides fast, dependable plumbing, drain cleaning, and hot water tank services throughout St. Albert, AB.",
    intro1: "Homeowners and businesses across St. Albert rely on Rooter King Canada for upfront pricing, clean job sites, and licensed Alberta plumbers who get the job done right the first time.",
    intro2: "From heritage properties near the Sturgeon River to modern two-storey homes in Erin Ridge and Jensen Lakes, our service trucks arrive fully equipped for drain clearing, water line repair, and water heater service 24/7.",
    challenges: [
      {
        title: "Sturgeon Valley Root Intrusion",
        desc: "Mature tree canopies in older St. Albert neighbourhoods frequently grow into aging clay or cast-iron main sewer lines."
      },
      {
        title: "Winter Frozen Supply & Exterior Bibs",
        desc: "Sub-zero Alberta cold fronts can split unprotected garage water lines, crawlspace piping, and outdoor hose bibbs."
      },
      {
        title: "Sump Pump & Backwater Protection",
        desc: "Spring runoff makes dependable battery-backed sump pumps and clean backwater valves essential for finished basements."
      }
    ],
    communities: [
      "Grandin, Mission & Braeside",
      "Erin Ridge & Erin Ridge North",
      "Oakmont & Riverside",
      "Deer Ridge, Lacombe Park & Heritage Lakes",
      "Akinsdale, Forest Lawn & Woodlands",
      "Jensen Lakes & Sturgeon Heights"
    ],
    faqs: [
      {
        q: "Do you charge extra travel fees for St. Albert service calls?",
        a: "No hidden travel surprises—our plumbers operate daily across North Edmonton and St. Albert with clear, upfront pricing before work begins."
      },
      {
        q: "Can you camera-inspect main sewer lines in older St. Albert homes?",
        a: "Yes, we bring HD SeeSnake sewer cameras and heavy-duty augers to locate tree roots, offsets, or buildup and clear the full pipe diameter."
      },
      {
        q: "Do you replace hot water tanks same-day in St. Albert?",
        a: "Yes, we stock standard gas, power-vent, and electric water heaters locally so most St. Albert replacements are completed the same day."
      }
    ]
  },
  {
    slug: "sherwood-park",
    city: "Sherwood Park",
    name: "Sherwood Park, AB",
    heroDesc: "Rooter King Canada delivers 24/7 emergency plumbing, drain cleaning, and water heater services across Sherwood Park and Strathcona County.",
    intro1: "Whether you have a sudden basement leak, a failing hot water tank, or a slow main floor drain in Sherwood Park, Rooter King Canada provides rapid dispatch and lasting repairs.",
    intro2: "Our licensed technicians know the plumbing layouts of both established Sherwood Park neighbourhoods like Glen Allan and newer communities like Emerald Hills and Summerwood—available 24 Hours / 7 Days a Week.",
    challenges: [
      {
        title: "Poly-B & Aging Copper Leaks",
        desc: "Many homes built in the 1980s and 1990s in Sherwood Park benefit from targeted PEX repiping and shut-off valve upgrades."
      },
      {
        title: "High-Efficiency Hot Water Upgrades",
        desc: "Replacing aging tanks or upgrading to tankless water heaters keeps hot water flowing reliably for busy family households."
      },
      {
        title: "Basement Suite & Floor Drain Care",
        desc: "Hydro-jetting, auger clearing, and sump pump testing protect finished Sherwood Park basements from unexpected water damage."
      }
    ],
    communities: [
      "Glen Allan, Broadmoor & Mills Haven",
      "Heritage Hills, Nottingham & Lakeland Ridge",
      "Emerald Hills, Summerwood & Aspen Trails",
      "Davidson Creek, Clarkdale Meadows & Regency Park",
      "Foxboro, Woodbridge Farms & Chelsea",
      "Salisbury Village & Cambrian"
    ],
    faqs: [
      {
        q: "How fast can a plumber reach Sherwood Park for an emergency?",
        a: "We maintain 24/7 dispatch coverage across East Edmonton and Sherwood Park, typically arriving within 30 to 60 minutes for urgent leaks or backups."
      },
      {
        q: "Do you service both residential homes and Sherwood Park businesses?",
        a: "Yes, we handle residential plumbing, commercial washrooms, grease-prone kitchen drains, and hot water systems across Strathcona County."
      },
      {
        q: "Can you replace poly-B plumbing or faulty main shut-off valves?",
        a: "Yes, our licensed plumbers replace failing gate valves with quarter-turn ball valves and upgrade vulnerable supply lines cleanly."
      }
    ]
  },
  {
    slug: "leduc",
    city: "Leduc",
    name: "Leduc, AB",
    heroDesc: "Rooter King Canada offers trusted 24/7 plumbing, sewer drain clearing, and water heater repairs in Leduc and surrounding commercial parks.",
    intro1: "From family homes in Southfork and Black Stone to commercial properties near Nisku and Leduc Business Park, Rooter King Canada brings fast diagnostics and honest plumbing solutions.",
    intro2: "Our experienced crew arrives prepared for emergency burst pipes, stubborn main sewer blockages, sump pump installations, and same-day water heater replacements across Leduc.",
    challenges: [
      {
        title: "Sump Pumps & Backwater Valves",
        desc: "Protecting lower-level living spaces during heavy Alberta storms and spring snowmelt starts with reliable sump and check-valve setups."
      },
      {
        title: "Cold-Weather Freeze Protection",
        desc: "Wind-exposed perimeter walls and garages in Leduc often experience frozen supply lines that need safe thawing and insulation."
      },
      {
        title: "Commercial & Drain Blockages",
        desc: "High-pressure hydro-jetting and camera inspections clear grease, scale, and debris quickly with minimal downtime."
      }
    ],
    communities: [
      "Corinthia Park, Deer Valley & Caledonia",
      "Southfork, Meadowview & Robinson",
      "Black Stone, Woodbend & Tribute",
      "Bridgeport, Suntree & West Haven",
      "Linsford Park, Alexandra Park & Willow Park",
      "Nisku & Leduc Business Park"
    ],
    faqs: [
      {
        q: "Do you provide 24/7 emergency plumbing in Leduc, AB?",
        a: "Yes, our emergency dispatch line is answered 24 hours a day for Leduc homes, townhouses, and commercial sites."
      },
      {
        q: "Can you install a backup sump pump or backwater valve in Leduc?",
        a: "Yes, we install, test, and replace primary sump pumps, battery backup pumps, and code-compliant backwater valves."
      },
      {
        q: "How do I book a Leduc plumber quickly?",
        a: "Call +1 (780) 604-6878 anytime or submit our quick booking form below to connect directly with our team on WhatsApp."
      }
    ]
  },
  {
    slug: "spruce-grove",
    city: "Spruce Grove",
    name: "Spruce Grove, AB",
    heroDesc: "Rooter King Canada provides reliable 24/7 plumbing repairs, drain cleaning, and hot water tank services throughout Spruce Grove, AB.",
    intro1: "Spruce Grove families count on Rooter King Canada for prompt arrival, straightforward estimates, and clean workmanship on every plumbing project.",
    intro2: "Whether you need a leaking toilet fixed, a new kitchen faucet installed, basement rough-in plumbing, or emergency sewer drain clearing, our licensed plumbers serve every Spruce Grove neighbourhood day and night.",
    challenges: [
      {
        title: "Fixture & Pressure-Reducing Valves",
        desc: "Replacing worn PRVs, shower cartridges, and kitchen shut-off valves prevents silent water waste and sudden bursts."
      },
      {
        title: "Hot Water Tank & Tankless Service",
        desc: "Flushing sediment, replacing failing elements or gas valves, and installing high-efficiency replacement tanks fast."
      },
      {
        title: "Kitchen & Main Drain Snaking",
        desc: "Clearing stubborn grease buildup, slow tubs, and backed-up basement floor drains without harsh chemicals."
      }
    ],
    communities: [
      "Jubilee Park, Heritage Estates & Legacy",
      "Stoneshire, Spruce Ridge & Harvest Ridge",
      "Greenbury, Easton & Tonewood",
      "Prescott, Copperhaven & McLaughlin",
      "Grove Meadows, Woodhaven & Brookwood",
      "Hilldowns, Lakeview & Heatherglen"
    ],
    faqs: [
      {
        q: "Do you serve all areas of Spruce Grove?",
        a: "Yes, we cover every Spruce Grove neighbourhood from Stoneshire and Harvest Ridge to Copperhaven and Brookwood."
      },
      {
        q: "Can you finish plumbing rough-ins for a Spruce Grove basement suite?",
        a: "Yes, we handle basement bathroom, wet bar, laundry standpipe, and underground drain rough-ins up to Alberta plumbing code."
      },
      {
        q: "What should I do if a pipe bursts in Spruce Grove?",
        a: "Shut off your home's main water valve immediately and call +1 (780) 604-6878 for 24/7 emergency dispatch."
      }
    ]
  },
  {
    slug: "stony-plain",
    city: "Stony Plain",
    name: "Stony Plain, AB",
    heroDesc: "Rooter King Canada delivers fast, honest 24/7 plumbing, drain cleaning, and water heater services across Stony Plain and Parkland County.",
    intro1: "From historic Old Town Stony Plain homes to newer subdivisions and nearby rural acreages, Rooter King Canada brings dependable plumbing expertise right to your door.",
    intro2: "Our technicians handle emergency pipe leaks, sewer line root removal, frost-free hose bibbs, and water heater replacements with transparent pricing 24 Hours / 7 Days a Week.",
    challenges: [
      {
        title: "Older Sewer Lines & Root Clearing",
        desc: "Mechanical augering and HD camera inspections diagnose and clear root intrusion or pipe bellies in established Stony Plain lots."
      },
      {
        title: "Acreage & Winter Line Protection",
        desc: "Safeguarding exposed water lines, pressure tanks, and outdoor frost-free taps during severe Alberta winter freezes."
      },
      {
        title: "Dependable Water Heater Repairs",
        desc: "Fast diagnostics and same-day tank replacements when pilot lights fail, valves drip, or hot water runs cold."
      }
    ],
    communities: [
      "Old Town, Meridian Cove & Westerra",
      "Southridge, Woodlands & Genesis on the Lakes",
      "Graybriar, Whispering Waters & Willow Park",
      "Silverstone, Brickyard & Lake Westerra",
      "High Park, St. Andrews & Sunrise Village",
      "Surrounding Parkland Acreages"
    ],
    faqs: [
      {
        q: "Do you send licensed plumbers to Stony Plain and nearby acreages?",
        a: "Yes, Rooter King Canada regularly serves homeowners in Stony Plain and surrounding Parkland County properties 24/7."
      },
      {
        q: "Can you clear a backed-up basement floor drain in Stony Plain?",
        a: "Yes, our trucks carry commercial drain snakes, hydro-jetting tools, and inspection cameras to restore flow safely."
      },
      {
        q: "How can I request a quote or book a visit in Stony Plain?",
        a: "Call +1 (780) 604-6878 directly or use the instant WhatsApp booking form on this page."
      }
    ]
  }
];

/* =====================================================
   GEMINI AI CONFIGURATION
===================================================== */

let aiClient = null;

function getGeminiClient() {
  if (aiClient) return aiClient;

  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    console.warn("Gemini API key missing. Using chatbot fallback.");
    return null;
  }

  try {
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });

    return aiClient;
  } catch (error) {
    console.error("Gemini initialization error:", error.message);
    return null;
  }
}

/* =====================================================
   HOME PAGE
===================================================== */

router.get("/", (req, res) => {
  const success = req.query.success === "true";
  res.render("homepage", {
    title: "Plumber in Edmonton AB | Rooter King Canada",
    services: SERVICES_CATALOG,
    projects: PROJECTS_CATALOG,
    team: TEAM_MEMBERS,
    blogs: BLOG_POSTS,
    success,
    message: "We received your request! Thanks.",
  });
});

/* =====================================================
   ABOUT PAGE
===================================================== */

router.get("/about", (req, res) => {
  res.render("about", {
    title: "About Us | Rooter King Canada",
    team: TEAM_MEMBERS,
  });
});

/* =====================================================
   PROJECTS PAGE
===================================================== */

router.get("/projects", (req, res) => {
  res.render("projects", {
    title: "Our Projects | Rooter King Canada",
    projects: PROJECTS_CATALOG,
  });
});

/* =====================================================
   CONTACT PAGE
===================================================== */

router.get("/contact", (req, res) => {
  const success = req.query.success === "true";

  res.render("contact", {
    title: "Contact Us | Rooter King Canada",
    success,
    message: "We received your request! Thanks.",
  });
});

/* =====================================================
   DEDICATED SERVICE AREA PAGES
===================================================== */

router.get("/service-areas", (req, res) => {
  res.redirect("/service-areas/edmonton");
});

router.get("/service-areas/:slug", (req, res) => {
  const area = SERVICE_AREAS.find((a) => a.slug === req.params.slug);
  if (!area) {
    return res.redirect("/service-areas/edmonton");
  }
  res.render("service-area", {
    title: `Trusted Plumber in ${area.name} | Rooter King Canada`,
    area,
    allAreas: SERVICE_AREAS,
    services: SERVICES_CATALOG,
  });
});

/* =====================================================
   SERVICES PAGE & SERVICE DETAIL PAGE
===================================================== */

router.get("/services", (req, res) => {
  res.render("service", {
    title: "Our Plumbing Services | Rooter King Canada",
    services: SERVICES_CATALOG,
  });
});

router.get("/services/:slug", (req, res) => {
  const query = typeof req.query.q === "string" ? req.query.q.trim().toLowerCase() : "";
  let service = SERVICES_CATALOG.find((s) => s.slug === req.params.slug);

  if (query) {
    const matched = SERVICES_CATALOG.find(
      (s) => s.title.toLowerCase().includes(query) || s.shortDesc.toLowerCase().includes(query)
    );
    if (matched) service = matched;
  }

  if (!service) {
    return res.redirect("/services");
  }

  res.render("service-detail", {
    title: `${service.title} | Rooter King Canada`,
    service,
    allServices: SERVICES_CATALOG,
  });
});

/* =====================================================
   NEWSLETTER SUBSCRIPTION API
===================================================== */

router.post("/api/newsletter", (req, res) => {
  const { email } = req.body || {};
  if (typeof email !== "string" || !email.includes("@")) {
    return res.status(400).json({ ok: false, error: "Valid email required" });
  }
  return res.json({ ok: true });
});

/* =====================================================
   BOOKING SUBMISSION -> DIRECT WHATSAPP REDIRECT
===================================================== */

router.post("/booking", (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      service,
      date,
      time,
      address,
      message,
    } = req.body || {};

    if (
      !name?.trim() ||
      !phone?.trim() ||
      !email?.trim() ||
      !service?.trim() ||
      !date?.trim() ||
      !time?.trim() ||
      !address?.trim() ||
      !message?.trim()
    ) {
      return res.status(400).send("Please complete all required fields.");
    }

    const whatsappText = [
      "Hello! I would like to book a plumbing service.",
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Email: ${email.trim()}`,
      `Service Required: ${service.trim()}`,
      `Preferred Date: ${date.trim()}`,
      `Preferred Time: ${time.trim()}`,
      `Property Address: ${address.trim()}`,
      `Additional Details: ${message.trim()}`,
      "Please contact me to confirm my appointment.",
    ].join("\n");

    const whatsappUrl = `https://wa.me/17806046878?text=${encodeURIComponent(whatsappText)}`;
    return res.redirect(whatsappUrl);
  } catch (error) {
    console.error("BOOKING ERROR:", error.message);
    return res.status(500).send("Unable to process your booking. Please try again.");
  }
});

/* =====================================================
   CHATBOT API
===================================================== */

router.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (
      typeof message !== "string" ||
      !message.trim()
    ) {
      return res.status(400).json({
        error: "Message is required",
      });
    }

    const msg = message.toLowerCase().trim();

    let reply = "";

    // Emergency questions first
    if (
      msg.includes("emergency") ||
      msg.includes("burst") ||
      msg.includes("flood") ||
      msg.includes("leaking")
    ) {
      reply =
        "For plumbing emergencies, please call +1 (780) 604-6878 immediately.";

    } else if (
      msg.includes("price") ||
      msg.includes("cost") ||
      msg.includes("how much")
    ) {
      reply =
        "Pricing depends on the job. Please call +1 (780) 604-6878 for a quote.";

    } else if (
      msg.includes("book") ||
      msg.includes("service") ||
      msg.includes("hire") ||
      msg.includes("help")
    ) {
      reply =
        "You can request a service through our Contact page or call +1 (780) 604-6878.";

    } else if (
      msg.includes("where") ||
      msg.includes("location") ||
      msg.includes("canada")
    ) {
      reply =
        "Rooter King Canada is based in Edmonton, Alberta. Please contact us to confirm service availability in your area.";

    } else if (
      msg.includes("who") ||
      msg.includes("company") ||
      msg.includes("rooter king")
    ) {
      reply =
        "We are Rooter King Canada, providing plumbing and drain cleaning services in Edmonton.";
    }

    // Gemini AI for other questions
    if (!reply) {
      const ai = getGeminiClient();

      if (ai) {
        try {
          const prompt = `
You are a professional plumbing assistant for Rooter King Canada.

Business phone: +1 (780) 604-6878
Location: Edmonton, Alberta.

Services:
- Emergency plumbing
- Drain cleaning
- Water heater installation and repair

Instructions:
- Give short, helpful answers.
- Be professional and friendly.
- Do not invent prices or guarantees.
- Direct customers to the Contact page for bookings.
- For emergencies, tell customers to call +1 (780) 604-6878.
- Never provide a different phone number.

Customer message:
${message.trim()}
`;

          const response = await ai.models.generateContent({
            model: "gemini-4-hydrogen",
            contents: prompt,
          });

          reply = response.text || "";

        } catch (aiError) {
          console.error(
            "Gemini generation error:",
            aiError.message
          );
        }
      }
    }

    // Final fallback
    if (!reply) {
      reply =
        "Thanks for contacting Rooter King Canada. Please visit our Contact page or call +1 (780) 604-6878 for assistance.";
    }

    res.json({ reply });

  } catch (error) {
    console.error("CHATBOT ERROR:", error.message);

    res.status(500).json({
      error: "Unable to process your message.",
    });
  }
});

/* =====================================================
   SITEMAP.XML & ROBOTS.TXT (GOOGLE SEARCH CONSOLE)
===================================================== */

function getSiteBaseUrl(req) {
  const host = (req.get("host") || "").toLowerCase();
  const protoHeader = (req.headers["x-forwarded-proto"] || req.protocol || "https")
    .toString()
    .split(",")[0]
    .trim()
    .toLowerCase();
  const scheme = protoHeader === "http" ? "http" : "https";
  return host.includes("rooterking.ca")
    ? `${scheme}://${host}`
    : "https://rooterking.ca";
}

router.get("/sitemap.xml", (req, res) => {
  const baseUrl = getSiteBaseUrl(req);
  const lastmod = new Date().toISOString().split("T")[0];

  const urls = [
    { loc: "/", changefreq: "weekly", priority: "1.0" },
    { loc: "/about", changefreq: "monthly", priority: "0.8" },
    { loc: "/services", changefreq: "weekly", priority: "0.9" },
    ...SERVICES_CATALOG.map((s) => ({
      loc: `/services/${s.slug}`,
      changefreq: "monthly",
      priority: "0.8",
    })),
    ...SERVICE_AREAS.map((a) => ({
      loc: `/service-areas/${a.slug}`,
      changefreq: "monthly",
      priority: a.slug === "edmonton" ? "0.9" : "0.8",
    })),
    { loc: "/projects", changefreq: "monthly", priority: "0.7" },
    { loc: "/contact", changefreq: "monthly", priority: "0.9" },
  ];

  const xmlItems = urls
    .map(
      (u) => `  <url>
    <loc>${baseUrl}${u.loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${xmlItems}
</urlset>`;

  res.header("Content-Type", "application/xml; charset=utf-8");
  return res.status(200).send(xml);
});

router.get("/robots.txt", (req, res) => {
  const baseUrl = getSiteBaseUrl(req);
  const robots = `User-agent: *
Allow: /

Sitemap: ${baseUrl}/sitemap.xml
`;
  res.header("Content-Type", "text/plain; charset=utf-8");
  return res.status(200).send(robots);
});

/* =====================================================
   EXPORT ROUTER
===================================================== */

export default router;
