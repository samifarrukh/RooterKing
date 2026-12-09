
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

const REVIEWS_LIST = [
  {
    name: "Chamili Laskar",
    role: "Edmonton Homeowner",
    quote: "I had my hot water tank removed and a new one installed a few days ago. The job was done quite carefully and neatly. Reasonable price!",
    avatar: "/images/project1.jpg"
  },
  {
    name: "Sajjad Khandker",
    role: "Edmonton Homeowner",
    quote: "Excellent plumbing service and reasonable price. Setup the bathroom vanity with basin and unclogged the drainage pipe of my house.",
    avatar: "/images/bathroom-install.jpg"
  },
  {
    name: "Jebin Thomas",
    role: "Edmonton Customer",
    quote: "Excellent and timely service, will recommend Rooter King Canada to everyone who ever wants a plumbing related job done right.",
    avatar: "/images/sink.jpeg"
  }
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
    reviews: REVIEWS_LIST,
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
    reviews: REVIEWS_LIST,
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
   EXPORT ROUTER
===================================================== */

export default router;
