
import express from "express";
import mongoose from "mongoose";
import Booking from "../models/plumber.js";
import { GoogleGenerativeAI } from "@google/generative-ai";

const router = express.Router();

/* =====================================================
   AUTHENTICATION MIDDLEWARE
===================================================== */

function requireAuth(req, res, next) {
  if (!req.session?.user) {
    return res.redirect("/login");
  }

  next();
}

/* =====================================================
   GEMINI AI CONFIGURATION
===================================================== */

let genAI = null;
let model = null;

function getGeminiModel() {
  if (model) return model;

  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    console.warn("Gemini API key missing. Using chatbot fallback.");
    return null;
  }

  try {
    genAI = new GoogleGenerativeAI(apiKey);

    model = genAI.getGenerativeModel({
      model: "gemini-3-flash-preview",
    });

    return model;

  } catch (error) {
    console.error("Gemini initialization error:", error.message);
    return null;
  }
}

/* =====================================================
   LOGIN
===================================================== */

router.get("/login", (req, res) => {
  if (req.session?.user) {
    return res.redirect("/dashboard");
  }

  res.render("login", {
    error: null,
  });
});

router.post("/login", (req, res, next) => {
  try {
    const { username, password } = req.body;

    if (
      username !== process.env.LOGIN_USERNAME ||
      password !== process.env.LOGIN_PASSWORD
    ) {
      return res.status(401).render("login", {
        error: "Invalid username or password",
      });
    }

    req.session.regenerate((error) => {
      if (error) return next(error);

      req.session.user = username;

      req.session.save((saveError) => {
        if (saveError) return next(saveError);

        res.redirect("/dashboard");
      });
    });

  } catch (error) {
    next(error);
  }
});

/* =====================================================
   LOGOUT
===================================================== */

router.post("/logout", requireAuth, (req, res, next) => {
  req.session.destroy((error) => {
    if (error) return next(error);

    res.clearCookie("rooterking.sid");
    res.redirect("/login");
  });
});

/* =====================================================
   HOME PAGE
===================================================== */

router.get("/", (req, res) => {
  res.render("homepage", {
    title: "Fast & Reliable Plumbing Services",
  });
});

/* =====================================================
   ABOUT PAGE
===================================================== */

router.get("/about", (req, res) => {
  res.render("about", {
    title: "About Us - Reliable Plumbing Pros",
  });
});

/* =====================================================
   CONTACT PAGE
===================================================== */

router.get("/contact", (req, res) => {
  const success = req.query.success === "true";

  res.render("contact", {
    title: "Book Your Service - Contact Us",
    success,
    message: "We received your request! Thanks.",
  });
});

/* =====================================================
   SERVICES PAGE
===================================================== */

router.get("/services", (req, res) => {
  const services = [
    {
      title: "Emergency Plumbing",
      description:
        "24/7 emergency plumbing assistance for burst pipes, flooding, and severe leaks.",
      image: "/images/service1.jpg",
      features: [
        "24/7 Response",
        "Priority Dispatch",
        "Damage Control",
      ],
    },
    {
      title: "Drain Cleaning",
      description:
        "Professional drain cleaning, inspections, and clog removal.",
      image: "/images/pro2.jpg",
      features: [
        "CCTV Inspections",
        "Root Removal",
        "Hydro-Jetting",
      ],
    },
    {
      title: "Water Heaters",
      description:
        "Installation and repair services for electric, gas, and tankless water heaters.",
      image: "/images/water-heater.jpg",
      features: [
        "Tankless Systems",
        "Gas & Electric",
        "Efficiency Upgrades",
      ],
    },
  ];

  res.render("service", {
    title: "Our Professional Plumbing Services",
    services,
  });
});

/* =====================================================
   BOOKING SUBMISSION
===================================================== */

router.post("/booking", async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      service,
      message,
    } = req.body;

    if (
      !name?.trim() ||
      !phone?.trim() ||
      !service?.trim()
    ) {
      return res.status(400).send(
        "Please complete all required fields."
      );
    }

    await Booking.create({
      name: name.trim(),
      email: email?.trim() || "",
      phone: phone.trim(),
      service: service.trim(),
      message: message?.trim() || "",
      status: "Pending",
    });

    return res.redirect("/contact?success=true");

  } catch (error) {
    console.error("BOOKING ERROR:", error.message);

    return res.status(500).send(
      "Unable to submit your booking. Please try again."
    );
  }
});

/* =====================================================
   OWNER DASHBOARD
===================================================== */

router.get("/dashboard", requireAuth, async (req, res) => {
  try {
    const allBookings = await Booking.find().sort({
      createdAt: -1,
    });

    res.render("dashboard", {
      booking: allBookings,
    });

  } catch (error) {
    console.error("DASHBOARD ERROR:", error.message);

    res.status(500).send(
      "Unable to load dashboard."
    );
  }
});

/* =====================================================
   DELETE BOOKING
===================================================== */

router.post("/delete/:id", requireAuth, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).send("Invalid booking ID.");
    }

    await Booking.findByIdAndDelete(req.params.id);

    res.redirect("/dashboard");

  } catch (error) {
    console.error("DELETE ERROR:", error.message);

    res.status(500).send(
      "Unable to delete booking."
    );
  }
});

/* =====================================================
   UPDATE BOOKING STATUS
===================================================== */

router.post("/status/:id", requireAuth, async (req, res) => {
  try {
    const { status } = req.body;

    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).send("Invalid booking ID.");
    }

    const allowedStatuses = [
      "Pending",
      "Confirmed",
      "Completed",
      "Cancelled",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).send("Invalid booking status.");
    }

    await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { runValidators: true }
    );

    res.redirect("/dashboard");

  } catch (error) {
    console.error("STATUS UPDATE ERROR:", error.message);

    res.status(500).send(
      "Unable to update booking status."
    );
  }
});

/* =====================================================
   AI DEBUG PAGE
===================================================== */

router.get("/debug-ai", requireAuth, (req, res) => {
  res.render("debug-ai");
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
        "For plumbing emergencies, please call +1 780-604-6878 immediately.";

    } else if (
      msg.includes("price") ||
      msg.includes("cost") ||
      msg.includes("how much")
    ) {
      reply =
        "Pricing depends on the job. Please call +1 780-604-6878 for a quote.";

    } else if (
      msg.includes("book") ||
      msg.includes("service") ||
      msg.includes("hire") ||
      msg.includes("help")
    ) {
      reply =
        "You can request a service through our Contact page or call +1 780-604-6878.";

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
      const aiModel = getGeminiModel();

      if (aiModel) {
        try {
          const prompt = `
You are a professional plumbing assistant for Rooter King Canada.

Business phone: +1 780-604-6878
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
- For emergencies, tell customers to call +1 780-604-6878.
- Never provide a different phone number.

Customer message:
${message.trim()}
`;

          const result = await aiModel.generateContent(prompt);

          reply = result.response.text();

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
        "Thanks for contacting Rooter King Canada. Please visit our Contact page or call +1 780-604-6878 for assistance.";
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
   DATABASE TEST — OWNER ONLY
===================================================== */

router.get("/test-db", requireAuth, async (req, res) => {
  try {
    const state = mongoose.connection.readyState;

    const states = {
      0: "DISCONNECTED",
      1: "CONNECTED",
      2: "CONNECTING",
      3: "DISCONNECTING",
    };

    if (state !== 1) {
      return res.status(500).json({
        success: false,
        message: "MongoDB not connected",
        state: states[state] || "UNKNOWN",
      });
    }

    const result = await mongoose.connection.db.admin().ping();

    res.json({
      success: true,
      message: "Database working",
      mongoState: states[state],
      ping: result,
    });

  } catch (error) {
    console.error("DATABASE TEST ERROR:", error.message);

    res.status(500).json({
      success: false,
      message: "Database error",
    });
  }
});

/* =====================================================
   EXPORT ROUTER
===================================================== */

export default router;
