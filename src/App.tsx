/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ChevronDown,
  ChevronUp,
  Check,
  Menu,
  X,
  ShieldCheck,
  Sparkles,
  Wrench,
  Flame,
  Droplet,
  Sliders,
  Calculator,
  Calendar,
  ArrowRight,
  Sun,
  Moon,
  Star,
  Award,
  AlertTriangle,
  FileCheck2,
  ThumbsUp,
  Map,
  BadgePercent,
  Timer
} from "lucide-react";

// Service details interfaces
interface Service {
  id: string;
  title: string;
  category: "plumbing" | "heating" | "luxury" | "emergency";
  tagline: string;
  shortDescription: string;
  longDescription: string;
  priceEstimate: string;
  features: string[];
}

const SERVICES_DATA: Service[] = [
  {
    id: "bespoke-bathrooms",
    title: "Bespoke Luxury Bathrooms",
    category: "luxury",
    tagline: "Architectural sanitaryware, precision tile-alignment & brassware",
    shortDescription: "End-to-end bespoke bathroom design and hand-fitted installations featuring the world's finest brassware.",
    longDescription: "We partner with premium luxury suppliers to deliver masterfully engineered wet rooms, freestanding baths, and micro-aligned brassware. Ideal for luxury residences in Solihull and Harborne.",
    priceEstimate: "From £8,500",
    features: [
      "Freestanding stone bathtub alignments",
      "Thermally insulated wet room configurations",
      "Concealed luxury thermostatic valves",
      "Comprehensive tanking & water-proofing systems",
      "12-Month craftsmanship premium guarantee"
    ]
  },
  {
    id: "heating-engineering",
    title: "Hydronic Underfloor Heating",
    category: "heating",
    tagline: "High-efficiency thermal pipe networks & multi-zone smart controllers",
    shortDescription: "Architectural climate comfort built into your floors. Fully zoned, balance-tested underfloor heating installation.",
    longDescription: "Banish cold spots with clean, silence-balanced hydronic radiant heating. We plan flow-rates, layout CAD blueprints, and install premium manifold systems for ultimate energy efficiency.",
    priceEstimate: "From £120/sqm",
    features: [
      "CAD floor pipe heat mapping & calculations",
      "Multi-zone manifold systems & actuator configuration",
      "Screed-compatible heavy-gauge barrier pipes",
      "Smart system staging (Nest, Honeywell, Evohome)",
      "System design and flow balance certificate"
    ]
  },
  {
    id: "boiler-powerhouses",
    title: "Eco-Boiler Powerplants",
    category: "heating",
    tagline: "Gas Safe certified elite boiler replacements with up to 12-year warranties",
    shortDescription: "Premium boiler installations with whisper-quiet, ultra-high efficiency performance.",
    longDescription: "We are accredited installers of industry-leading brands (Worcester Bosch, Vaillant, Viessmann). Get maximum flow rate and smart home coordination built for large multi-bathroom properties.",
    priceEstimate: "From £2,150",
    features: [
      "Gas Safe certified elite engineer installation",
      "Sized exactly for high-demand luxury showers",
      "Integrated system power-flushing included",
      "Magnetic system filter installation for debris shielding",
      "Complimentary smart internet dashboard controller"
    ]
  },
  {
    id: "priority-emergency",
    title: "24/7 Sovereign Emergency Desk",
    category: "emergency",
    tagline: "30-minute rapid priority dispatch for luxury assets protection",
    shortDescription: "Guaranteed master plumber arrival to handle high-risk bursts, heating blackouts, and leakage.",
    longDescription: "When an emergency strikes, your home deserves pristine protective handling. Our senior engineers arrive with premium surface-protection mats, high-volume extraction units, and commercial-grade path sealant.",
    priceEstimate: "£90 call-out",
    features: [
      "Guaranteed priority response within 30 mins",
      "Advanced sound-frequency pipe leak detectors",
      "Damage containment with visual dust/water shields",
      "Instant trace and access digital documentation",
      "Commercial-grade temporary path bypass systems"
    ]
  },
  {
    id: "comprehensive-plumbing",
    title: "Elite Domestic Plumbing & Filtration",
    category: "plumbing",
    tagline: "Whole-house scale prevention and high-pressure booster pumps",
    shortDescription: "Stunning main water pressure, state-of-the-art particulate filtration, and leak prevention.",
    longDescription: "Eliminate low pressure in master showers and completely stop lime-scale build-ups. We install silent multi-bar booster units, physical water softeners, and complete smart leak shutting valves.",
    priceEstimate: "From £420",
    features: [
      "High-pressure plumbing booster pumps (+3.0 Bar)",
      "Water softener and micro-mesh premium filters",
      "Acoustic pipe dampening for quiet walls",
      "Main shut-off valve luxury smart integrations",
      "Comprehensive pipe thermal sleeve protective layouts"
    ]
  },
  {
    id: "power-flushing",
    title: "Deep Thermodynamic Power Flushing",
    category: "heating",
    tagline: "High-velocity magnetic slurry removal and thermal restoration",
    shortDescription: "Restore radiator heat dispersion, clear boiler noise, and slash fuel consumption.",
    longDescription: "Our high-pressure chemical and magnetic scouring system completely flushes rust sludge from heating pathways, restoring standard radiating heat templates and extending pump life spans.",
    priceEstimate: "From £480",
    features: [
      "High-pressure power flushing machine treatment",
      "High-strength magnetic sludge gathering arrays",
      "Infrared thermal imaging testing (before & after)",
      "pH-neutralizing final chemical treatment",
      "System anti-corrosion chemical shield application"
    ]
  }
];

const FAQS_DATA = [
  {
    question: "Do you offer genuine 24/7 emergency coverage in Solihull and Smethwick?",
    answer: "Yes, absolutely. We host an active on-call dispatch framework specifically for Birmingham, Solihull, and Smethwick. Our phones are answered by professional dispatch staff who direct emergency plumbers immediately. Your residential property will be treated with absolute care."
  },
  {
    question: "How do you protect luxury flooring and bespoke high-end fittings during works?",
    answer: "We employ surgical-grade protective actions. Our plumbers wear fresh overshoes and utilize heavy-duty protective carpet adhesive layers. Any bathroom finish we touch is polished using absolute non-abrasive cloths and shielded with custom foam buffers so zero scratches can occur."
  },
  {
    question: "What is the BluePeak 12-Month Sovereign Guarantee?",
    answer: "It is our absolute iron-clad quality commitment. All central plumbing connections, piping frameworks, and sanitaryware installations handled by our team are protected for 12 months from completion. If anything isn't perfectly sealed or responsive, we will inspect and repair it within hours, free of charge."
  },
  {
    question: "Are your plumbers fully certified and Gas Safe registered?",
    answer: "Yes. All BluePeak plumbing engineers are Gas Safe Registered, comprehensively insured up to £8 million, and trained continuously on premium luxury brands such as Grohe, Laufen, Worcester Bosch, and Vola. You can view our certifications directly upon request."
  },
  {
    question: "Do you provide on-site diagnostics and formal design consultations?",
    answer: "Yes, we provide both. For large bespoke heating layouts or luxury bathroom reconstructions, we generate a complete digital PDF breakdown proposal with CAD mappings, complete material specifications, timeline, and exact transparent cost ranges, free of any hidden extras."
  }
];

export default function App() {
  // Theme state: dark or light (persistent in localStorage)
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("bluepeak_theme");
      if (saved === "light" || saved === "dark") return saved;
    }
    return "light";
  });

  // Toggle mobile menu
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Selected categories for service filter
  const [serviceCategory, setServiceCategory] = useState<string>("all");

  // Selected service for detailed modal view
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  // Active FAQ index
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  // Emergency Triage state
  const [selectedEmergency, setSelectedEmergency] = useState<string | null>(null);
  const [emergencyPhoneClicked, setEmergencyPhoneClicked] = useState(false);

  // Custom Interactive Quote Calculator States
  const [propertyType, setPropertyType] = useState<string>("townhouse");
  const [serviceRequirement, setServiceRequirement] = useState<string>("bespoke-bathrooms");
  const [sizeFactor, setSizeFactor] = useState<number>(3); // Slider status: 1 to 5 rooms / bathrooms
  const [premiumSpec, setPremiumSpec] = useState<boolean>(true); // Smart integration & brass upgrade 
  const [calculatedQuote, setCalculatedQuote] = useState<{ min: number; max: number; time: string }>({
    min: 8500,
    max: 12000,
    time: "7-10 Business Days"
  });

  // Booking Form States with interactive feedback
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    area: "Solihull",
    service: "bespoke-bathrooms",
    propertyDetails: "Pre-filled via luxury calculator specs.",
    emergency: false,
    message: ""
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [bookingRef, setBookingRef] = useState("");

  // Update theme class on HTML element
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("bluepeak_theme", theme);
  }, [theme]);

  // Handle calculator output adjustments
  useEffect(() => {
    let basePriceMin = 1000;
    let basePriceMax = 1500;
    let days = "2-3 Days";

    // Service pricing triggers
    if (serviceRequirement === "bespoke-bathrooms") {
      basePriceMin = 7500;
      basePriceMax = 11000;
      days = "6-10 Days";
    } else if (serviceRequirement === "heating-engineering") {
      basePriceMin = 3500;
      basePriceMax = 5000;
      days = "3-5 Days";
    } else if (serviceRequirement === "boiler-powerhouses") {
      basePriceMin = 2200;
      basePriceMax = 3400;
      days = "1-2 Days";
    } else if (serviceRequirement === "priority-emergency") {
      basePriceMin = 90;
      basePriceMax = 250;
      days = "Immediate Response";
    } else if (serviceRequirement === "comprehensive-plumbing") {
      basePriceMin = 450;
      basePriceMax = 950;
      days = "1 Day";
    } else if (serviceRequirement === "power-flushing") {
      basePriceMin = 480;
      basePriceMax = 750;
      days = "1 Day";
    }

    // Property multiplier
    let propertyMult = 1.0;
    if (propertyType === "apartment") propertyMult = 0.8;
    if (propertyType === "townhouse") propertyMult = 1.1;
    if (propertyType === "detached") propertyMult = 1.35;
    if (propertyType === "commercial") propertyMult = 1.8;

    // Size multiplier
    const sizeMult = 0.7 + (sizeFactor * 0.15);

    // Premium upgrade specs
    const premiumMult = premiumSpec ? 1.25 : 1.0;

    const finalMin = Math.round(basePriceMin * propertyMult * sizeMult * premiumMult);
    const finalMax = Math.round(basePriceMax * propertyMult * sizeMult * premiumMult);

    setCalculatedQuote({
      min: finalMin,
      max: finalMax,
      time: days
    });
  }, [propertyType, serviceRequirement, sizeFactor, premiumSpec]);

  // Hook calculated spec to the booking form automatically
  const applyCalculatorToForm = () => {
    const propertyLabel = propertyType.charAt(0).toUpperCase() + propertyType.slice(1);
    const serviceName = SERVICES_DATA.find((s) => s.id === serviceRequirement)?.title || serviceRequirement;
    const upgradeText = premiumSpec ? "with Gold Sovereign Upgrades" : "Standard Specification";

    setFormData((prev) => ({
      ...prev,
      service: serviceRequirement,
      propertyDetails: `Luxury spec: ${propertyLabel} booking for ${serviceName} (${sizeFactor} Baths/Zones) | ${upgradeText}. Estimated Budget: £${calculatedQuote.min} - £${calculatedQuote.max}`
    }));

    // Auto scroll to contact form
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate luxury API handling
    const randomRef = "BP-" + Math.floor(10000 + Math.random() * 90000);
    setBookingRef(randomRef);
    setFormSubmitted(true);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      phone: "",
      email: "",
      area: "Solihull",
      service: "bespoke-bathrooms",
      propertyDetails: "",
      emergency: false,
      message: ""
    });
    setFormSubmitted(false);
  };

  const filteredServices = serviceCategory === "all" 
    ? SERVICES_DATA 
    : SERVICES_DATA.filter(s => s.category === serviceCategory);

  return (
    <div id="bluepeak_container" className={`min-h-screen font-sans transition-colors duration-300 ${theme === "dark" ? "bg-[#030712] text-slate-100" : "bg-slate-50 text-slate-900"}`}>
      
      {/* GLOWING AMBIENT GRAPHICS FOR PREMIUM FEEL */}
      <div className="absolute top-0 left-0 right-0 h-[600px] bg-gradient-to-b from-blue-900/10 via-blue-500/2 to-transparent pointer-events-none" />
      <div className="absolute top-[1200px] left-[-200px] w-[500px] h-[500px] bg-sky-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-[2800px] right-[-200px] w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* TOP EMERGENCY HIGH-PRIORITY ACTION BAR */}
      <div id="bluepeak_topbar" className="bg-[#0B1528] text-white py-2 px-4 text-xs font-semibold relative z-50 border-b border-blue-950">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-blue-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              24/7 Priority Emergency Team
            </span>
            <span className="text-slate-400">|</span>
            <span className="text-slate-300">Serving Birmingham, Solihull & Smethwick</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="tel:01218174426" className="flex items-center gap-1 text-blue-300 hover:text-white transition-colors">
              <Phone className="w-3.5 h-3.5" />
              <span>Direct Emergency Helpline: 0121 817 4426</span>
            </a>
          </div>
        </div>
      </div>

      {/* STICKY GLASSMORPHIC HEADER */}
      <header id="bluepeak_header" className="sticky top-0 z-40 backdrop-blur-md bg-white/70 dark:bg-[#030712]/80 border-b border-slate-200/80 dark:border-slate-800/80 transition-all duration-200">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          
          {/* LOGO DESIGN WITH WATER & SHARP DESIGN */}
          <a href="#hero" className="flex items-center gap-3 group focus:outline-none">
            <div className="relative w-10 h-10 bg-gradient-to-br from-blue-900 to-blue-600 rounded-xl flex items-center justify-center text-white shadow-md shadow-blue-500/10 transition-transform duration-300 group-hover:scale-105">
              <Droplet className="w-5 h-5 absolute text-white" />
              <div className="w-3 h-3 bg-amber-400 rounded-full absolute bottom-1.5 right-1.5 border border-white dark:border-slate-900 animate-pulse" />
            </div>
            <div>
              <div className="font-extrabold text-xl tracking-tight leading-none text-[#0B1528] dark:text-white flex items-center gap-1">
                <span>Blue<span className="text-blue-600 dark:text-blue-400">Peak</span></span>
                <Award className="w-4 h-4 text-amber-500 fill-amber-500/20" />
              </div>
              <span className="text-[10px] uppercase tracking-widest font-bold text-slate-500 dark:text-slate-400">
                Premium Plumbing
              </span>
            </div>
          </a>

          {/* DESKTOP NAV */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-sm font-semibold text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400 transition-colors">Services</a>
            <a href="#diagnostic" className="text-sm font-semibold text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400 transition-colors">Diagnostic Hub</a>
            <a href="#calculator-sec" className="text-sm font-semibold text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400 transition-colors">Estimate Tool</a>
            <a href="#stats" className="text-sm font-semibold text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400 transition-colors">Our Standard</a>
            <a href="#testimonials" className="text-sm font-semibold text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400 transition-colors">Reviews</a>
            <a href="#faq" className="text-sm font-semibold text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400 transition-colors">FAQ</a>
            <a href="#contact" className="text-sm font-semibold text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400 transition-colors">Contact</a>
          </nav>

          {/* CONTROLS AREA */}
          <div className="flex items-center gap-4">
            
            {/* THEME TOGGLE BUTTON */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 transition-all text-slate-600 dark:text-slate-400 cursor-pointer"
              aria-label="Toggle dark/light mode"
              id="theme-toggle-btn"
            >
              {theme === "light" ? <Moon className="w-5 h-5 text-blue-950" /> : <Sun className="w-5 h-5 text-amber-400" />}
            </button>

            {/* CALL DIRECT CTA */}
            <a
              href="tel:01218174426"
              className="hidden lg:flex items-center gap-2 bg-[#0B1528] dark:bg-blue-600 text-white hover:bg-blue-900 dark:hover:bg-blue-500 font-bold text-sm px-5 py-2.5 rounded-xl shadow-md cursor-pointer transition-all duration-200 transform active:scale-95"
              id="header-call-btn"
            >
              <Phone className="w-4 h-4 text-amber-400 fill-amber-400/20" />
              <span>0121 817 4426</span>
            </a>

            {/* MOBILE MENU TOGGLE */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300 cursor-pointer"
              aria-label="Toggle menu"
              id="mobile-menu-btn"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* MOBILE DROPDOWN NAVIGATION */}
        {mobileMenuOpen && (
          <div id="bluepeak_mobile_menu" className="md:hidden border-t border-slate-200 dark:border-slate-800 px-4 py-4 bg-white dark:bg-[#0a0f1d] flex flex-col gap-3 absolute w-full left-0 z-50 shadow-xl">
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-xl font-medium hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300"
            >
              Services
            </a>
            <a
              href="#diagnostic"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-xl font-medium hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300"
            >
              Diagnostic Hub
            </a>
            <a
              href="#calculator-sec"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-xl font-medium hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300"
            >
              Estimate Tool
            </a>
            <a
              href="#stats"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-xl font-medium hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300"
            >
              Our Standard
            </a>
            <a
              href="#testimonials"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-xl font-medium hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300"
            >
              Reviews
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-xl font-medium hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-700 dark:text-slate-300"
            >
              FAQ
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 bg-blue-600 text-white rounded-xl text-center font-bold"
            >
              Contact Desk
            </a>
            <a
              href="tel:01218174426"
              className="px-4 py-2.5 bg-[#0B1528] text-center text-white rounded-xl font-bold flex items-center justify-center gap-2 border border-blue-900"
            >
              <Phone className="w-4 h-4 text-amber-400" />
              Call Emergency: 0121 817 4426
            </a>
          </div>
        )}
      </header>

      {/* HERO SECTION WITH LUXURIOUS DECOR - LARGE OVERLAP */}
      <section id="hero" className="relative pt-12 pb-24 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* HERO TEXT: EXQUISITION & PRECISION */}
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-550/10 dark:bg-blue-400/15 border border-blue-200/50 dark:border-blue-800/50">
              <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span className="text-xs font-bold text-blue-800 dark:text-blue-300 uppercase tracking-widest">
                Elite Residential Engineering
              </span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white leading-tight">
              Bespoke Plumbing & <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-blue-950 to-blue-500 dark:from-blue-400 dark:via-sky-200 dark:to-blue-500">
                Climate Masterworks
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              Serving the distinguished estates of <strong className="font-bold text-blue-950 dark:text-white">Birmingham, Solihull, and Smethwick</strong>. From copper design pipelines to world-class bathroom installations, we enforce absolute precision.
            </p>

            {/* TRUST TRUST GRAPHIC BAR */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-2">
              <div className="flex items-center gap-2 bg-white/40 dark:bg-slate-900/40 p-3 rounded-2xl border border-slate-200/50 dark:border-slate-800/40 backdrop-blur-sm">
                <ShieldCheck className="w-5 h-5 text-amber-500 flex-shrink-0" />
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">Gas Safe Registered No. 594833</span>
              </div>
              <div className="flex items-center gap-2 bg-white/40 dark:bg-slate-900/40 p-3 rounded-2xl border border-slate-200/50 dark:border-slate-800/40 backdrop-blur-sm">
                <FileCheck2 className="w-5 h-5 text-amber-500 flex-shrink-0" />
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">12-Month Workmanship Promise</span>
              </div>
              <div className="col-span-2 md:col-span-1 flex items-center gap-2 bg-white/40 dark:bg-slate-900/40 p-3 rounded-2xl border border-slate-200/50 dark:border-slate-800/40 backdrop-blur-sm">
                <Star className="w-5 h-5 text-amber-500 fill-amber-500/80 flex-shrink-0" />
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">4.9/5 Trusted Score Rating</span>
              </div>
            </div>

            {/* CTA ACTION BUTTONS */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#0B1528] to-blue-950 dark:from-blue-600 dark:to-blue-500 text-white hover:opacity-95 font-bold px-8 py-4 rounded-2xl text-base shadow-lg cursor-pointer transition-transform duration-200 transform hover:-translate-y-0.5"
                id="hero-book-btn"
              >
                <Calendar className="w-5 h-5 text-amber-400" />
                <span>Book Certified Plumber</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#diagnostic"
                className="inline-flex items-center justify-center gap-2 bg-white dark:bg-[#0f172a] text-slate-800 dark:text-slate-100 border border-slate-300 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 font-bold px-8 py-4 rounded-2xl text-base transition-colors duration-200 cursor-pointer shadow-sm"
                id="hero-emergency-btn"
              >
                <AlertTriangle className="w-5 h-5 text-red-500 animate-pulse" />
                <span>24/7 Dispatch Diagnostic</span>
              </a>
            </div>

            {/* FLOATING VERIFIED COVERAGE INFO */}
            <div className="flex items-center gap-6 pt-4 text-xs font-bold text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4 text-blue-500" />
                Solihull Priority Desk
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4 text-blue-500" />
                Birmingham Central Hub
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4 text-blue-500" />
                Smethwick Emergency Garage
              </span>
            </div>
          </div>

          {/* HERO RIGHT COLLAGE WITH GLASSMOPHISM & EMBEDDED REALTIME MONITOR */}
          <div className="lg:col-span-5 relative">
            <div className="relative z-10 bg-gradient-to-br from-white/95 to-slate-100/90 dark:from-[#0B1528]/90 dark:to-[#020617]/95 rounded-3xl p-6 sm:p-8 border border-white/50 dark:border-blue-900/30 shadow-2xl backdrop-blur-lg">
              
              {/* TOP BRAND INDICATOR */}
              <div className="flex justify-between items-center pb-6 border-b border-slate-200 dark:border-blue-900/40">
                <h3 className="font-extrabold text-sm uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Live Dispatch Status
                </h3>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-xs font-bold">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Live Available Slots
                </span>
              </div>

              {/* ACTIVE ENGINEERS LIST WITH DYNAMIC REACTION */}
              <div className="space-y-4 pt-6">
                
                <div className="flex justify-between items-center">
                  <span className="text-slate-600 dark:text-slate-400 text-sm">Active Regional Dispatch Staff</span>
                  <span className="font-bold text-slate-900 dark:text-white text-sm">8 Registered</span>
                </div>

                <div className="space-y-3 dark:bg-slate-900/50 bg-slate-100/50 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
                  
                  {/* ZONE 1 */}
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      Solihull Desk
                    </span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded">
                      Available (2 Min ETA)
                    </span>
                  </div>
                  
                  {/* ZONE 2 */}
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      Birmingham Central
                    </span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded">
                      Available (14 Min ETA)
                    </span>
                  </div>

                  {/* ZONE 3 */}
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                      Smethwick Team
                    </span>
                    <span className="text-amber-600 dark:text-amber-400 font-bold bg-amber-500/10 px-2 py-0.5 rounded">
                      Dispatched (Next: 20 Min)
                    </span>
                  </div>
                </div>

                {/* TRUSTED PLATFORM SEPARATORS */}
                <div className="pt-2 text-center">
                  <div className="text-[11px] text-slate-400 uppercase tracking-widest font-extrabold">
                     Direct Technical Escrow
                  </div>
                  <div className="mt-3 flex items-center justify-center gap-4 border-t border-slate-200 dark:border-slate-800/80 pt-4">
                    <div className="text-center">
                      <div className="text-xl font-black text-blue-600 dark:text-blue-400">100%</div>
                      <div className="text-[9px] text-slate-500 uppercase font-black">Lead-Free Materials</div>
                    </div>
                    <div className="h-6 w-px bg-slate-300 dark:bg-slate-800" />
                    <div className="text-center">
                      <div className="text-xl font-black text-blue-600 dark:text-blue-400">&lt;30m</div>
                      <div className="text-[9px] text-slate-500 uppercase font-black">Average Wait Time</div>
                    </div>
                    <div className="h-6 w-px bg-slate-300 dark:bg-slate-800" />
                    <div className="text-center">
                      <div className="text-xl font-black text-blue-600 dark:text-blue-400">£0</div>
                      <div className="text-[9px] text-slate-500 uppercase font-black">Service Call Fee</div>
                    </div>
                  </div>
                </div>

              </div>

              {/* INTEGRATED DIRECT EMERGENCY BLOCK */}
              <div className="mt-6 p-4 rounded-2xl bg-gradient-to-br from-red-600 to-red-700 text-white shadow-lg space-y-2 relative overflow-hidden">
                <div className="absolute right-[-10px] bottom-[-10px] opacity-10">
                  <AlertTriangle className="w-24 h-24" />
                </div>
                <div className="flex items-center gap-2">
                  <Flame className="w-5 h-5 text-amber-300 fill-amber-300 animate-bounce" />
                  <span className="text-xs font-extrabold uppercase tracking-wider text-red-100">Burst / Major Flooding?</span>
                </div>
                <p className="text-xs text-red-100 font-medium">
                  Do not wait for standard slots. Push below to open 1-click VIP routing.
                </p>
                <a
                  href="tel:01218174426"
                  onClick={() => setEmergencyPhoneClicked(true)}
                  className="mt-2 w-full bg-white text-red-700 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-black transition-transform duration-150 transform hover:scale-[1.01] active:scale-95 shadow"
                >
                  <Phone className="w-3.5 h-3.5 fill-red-700/10" />
                  <span>Call Emergency Desk Now</span>
                </a>
                {emergencyPhoneClicked && (
                  <p className="text-[10px] text-center text-red-200 mt-1 font-semibold animate-pulse">
                    Connecting to Birmingham line 0121 817 4426...
                  </p>
                )}
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* EMERGENCY PRIORITY TRIAGE & DIAGNOSTIC HUB */}
      <section id="diagnostic" className="py-20 px-4 bg-[#0B1528] text-white rounded-[2.5rem] relative overflow-hidden -mt-10 mx-2 sm:mx-4 shadow-2xl border border-blue-950">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-red-500/[0.03] rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs uppercase tracking-widest font-black text-amber-500 bg-amber-500/10 px-4 py-1.5 rounded-full border border-amber-500/20">
              Interactive Resident Safety Hub
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">
              Sovereign Rapid Diagnosis Widget
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              Identify your plumbing hazard instantly. Tap below to see target ETA, immediate protective instructions, and secure direct-line responses.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            
            {/* DIAGNOSTIC LEFT SELECTOR */}
            <div className="lg:col-span-7 space-y-4">
              <h3 className="text-lg font-bold text-slate-200 pb-2 border-b border-blue-900/60 flex items-center gap-2">
                <Sliders className="w-5 h-5 text-blue-400" />
                Select Your Plumbing Condition:
              </h3>

              <div className="grid sm:grid-cols-2 gap-3 pt-2">
                
                {/* ISSUE 1 */}
                <button
                  onClick={() => setSelectedEmergency("burst")}
                  className={`p-4 rounded-2xl border text-left cursor-pointer transition-all duration-200 ${
                    selectedEmergency === "burst"
                      ? "border-red-500 bg-red-950/40 text-white shadow-md shadow-red-950/20"
                      : "border-blue-900/40 bg-blue-950/20 hover:bg-blue-950/40 text-slate-300"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-sm flex items-center gap-2">
                      <Droplet className="w-4 h-4 text-red-500" />
                      Burst Water Pipe
                    </span>
                    <span className="text-[10px] uppercase font-bold text-red-400 bg-red-500/10 px-1.5 py-0.5 rounded">High Risk</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-2">Flooding, ceiling sagging, or continuous pressure loss.</p>
                </button>

                {/* ISSUE 2 */}
                <button
                  onClick={() => setSelectedEmergency("heating")}
                  className={`p-4 rounded-2xl border text-left cursor-pointer transition-all duration-200 ${
                    selectedEmergency === "heating"
                      ? "border-amber-500 bg-amber-950/40 text-white shadow-md shadow-amber-950/20"
                      : "border-blue-900/40 bg-blue-950/20 hover:bg-blue-950/40 text-slate-300"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-sm flex items-center gap-2">
                      <Flame className="w-4 h-4 text-amber-500" />
                      Total Heating Loss
                    </span>
                    <span className="text-[10px] uppercase font-bold text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded">Cold Weather</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-2">Boiler locked, underfloor loop frozen, radiator lockouts.</p>
                </button>

                {/* ISSUE 3 */}
                <button
                  onClick={() => setSelectedEmergency("sewer")}
                  className={`p-4 rounded-2xl border text-left cursor-pointer transition-all duration-200 ${
                    selectedEmergency === "sewer"
                      ? "border-orange-500 bg-orange-950/40 text-white shadow-md shadow-orange-950/20"
                      : "border-blue-900/40 bg-blue-950/20 hover:bg-blue-950/40 text-slate-300"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-sm flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-orange-450" />
                      Sewage Backflow
                    </span>
                    <span className="text-[10px] uppercase font-bold text-orange-400 bg-orange-500/10 px-1.5 py-0.5 rounded">Biohazard</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-2">Toilets overflow, primary waste lines completely blocked.</p>
                </button>

                {/* ISSUE 4 */}
                <button
                  onClick={() => setSelectedEmergency("renovation")}
                  className={`p-4 rounded-2xl border text-left cursor-pointer transition-all duration-200 ${
                    selectedEmergency === "renovation"
                      ? "border-blue-500 bg-blue-950/60 text-white shadow-md shadow-blue-950/20"
                      : "border-blue-900/40 bg-blue-950/20 hover:bg-blue-950/40 text-slate-300"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-sm flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-blue-400" />
                      Bespoke Bathroom Fit
                    </span>
                    <span className="text-[10px] uppercase font-bold text-blue-400 bg-blue-500/10 px-1.5 py-0.5 rounded">Residential</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-2">Bespoke remodel request, designer luxury tile fittings.</p>
                </button>

              </div>

              {/* ACTION MANUAL ACCORDION CORRESPONDING TO THE STATUS */}
              <div className="p-5 mt-4 rounded-2xl bg-blue-950/20 border border-blue-900/40">
                {selectedEmergency === null && (
                  <div className="text-center py-6 text-slate-400 text-sm">
                    <Wrench className="w-8 h-8 mx-auto text-blue-500/60 mb-2 animate-bounce" />
                    Please click an issue above to reveal instant critical instructions & tailored local response.
                  </div>
                )}

                {selectedEmergency === "burst" && (
                  <div className="space-y-3 animate-fadeIn">
                    <div className="flex items-center justify-between">
                      <h4 className="font-black text-amber-400 text-sm flex items-center gap-1.5">
                        <AlertTriangle className="w-4 h-4 text-red-500" />
                        CRITICAL SAFETY PROTOCOL: BURST WATER PIPE
                      </h4>
                      <span className="text-red-400 text-xs font-bold tracking-wider">Priority Urgent</span>
                    </div>
                    <ul className="text-xs text-slate-300 space-y-2 list-disc pl-4 leading-relaxed">
                      <li><strong>Step 1:</strong> Locate your main internal stopcock (usually under kitchen sink or near entry point) and rotate fully <strong className="text-amber-300">clockwise</strong> to lock down water supply.</li>
                      <li><strong>Step 2:</strong> Turn on all utility taps downstairs to empty residual hydrostatic pipe weights safely.</li>
                      <li><strong>Step 3:</strong> Switch your boiler and electrical heating modules offline via the control board immediately.</li>
                    </ul>
                    <div className="mt-4 pt-3 border-t border-blue-900/65 flex items-center justify-between text-xs">
                      <div>
                        <span className="text-slate-400">Approx. Dispatch Wait:</span>
                        <div className="font-bold text-white text-sm">Solihull: 12 min | Smethwick: 18 min</div>
                      </div>
                      <a href="tel:01218174426" className="bg-red-600 hover:bg-red-700 text-white font-black px-4 py-2 rounded-xl">
                        Call Dispatch Now
                      </a>
                    </div>
                  </div>
                )}

                {selectedEmergency === "heating" && (
                  <div className="space-y-3 animate-fadeIn">
                    <div className="flex items-center justify-between">
                      <h4 className="font-black text-amber-400 text-sm flex items-center gap-1.5">
                        <Flame className="w-4 h-4 text-amber-500" />
                        THERMAL RECOVERY ACTIONS: NO HEATING
                      </h4>
                      <span className="text-amber-400 text-xs font-bold tracking-wider">Urgent Action</span>
                    </div>
                    <ul className="text-xs text-slate-300 space-y-2 list-disc pl-4 leading-relaxed">
                      <li><strong>Diagnostics:</strong> Inspect your boiler dashboard screen. If an error is shown, make a note of the exact reference (e.g., F28, F75, E119).</li>
                      <li><strong>Pressure Check:</strong> Locate the physical boiler gauge. If pressure falls below <strong className="text-amber-300">1.0 bar</strong>, the system locks out of system safety.</li>
                      <li><strong>Freeze Safeguards:</strong> Under negative outdoor temperatures, keep indoor internal cabinet doors ajar to prevent copper line ice blocks from expanding.</li>
                    </ul>
                    <div className="mt-4 pt-3 border-t border-blue-900/65 flex items-center justify-between text-xs">
                      <div>
                        <span className="text-slate-400">Target ETA for Diagnostics:</span>
                        <div className="font-bold text-white text-sm">Inside 35 Minutes Guaranteed</div>
                      </div>
                      <a href="#contact" className="bg-blue-605 hover:bg-blue-500 bg-blue-600 text-white font-black px-4 py-2 rounded-xl">
                        Book Diagnostic Ticket
                      </a>
                    </div>
                  </div>
                )}

                {selectedEmergency === "sewer" && (
                  <div className="space-y-3 animate-fadeIn">
                    <div className="flex items-center justify-between">
                      <h4 className="font-black text-amber-400 text-sm flex items-center gap-1.5">
                        <AlertTriangle className="w-4 h-4 text-orange-500 animate-pulse" />
                        CONTAINMENT STEPS: BIOHAZARD BACKFLOW
                      </h4>
                      <span className="text-orange-400 text-xs font-bold tracking-wider">Urgent Attention</span>
                    </div>
                    <ul className="text-xs text-slate-300 space-y-2 list-disc pl-4 leading-relaxed">
                      <li><strong>Isolation:</strong> Cease flushing any water-closets or running dishwasher lines instantly. Major pipe networks will pool toxic backflow.</li>
                      <li><strong>Ventilation:</strong> Keep nearby sash windows set fully open. Avoid deploying harsh domestic bleach down locks which can trigger acid gas emissions.</li>
                      <li><strong>Containment:</strong> If floor boards are threatened, construct a localized dry barricade using high-absorption micro towels.</li>
                    </ul>
                    <div className="mt-4 pt-3 border-t border-blue-900/65 flex items-center justify-between text-xs">
                      <div>
                        <span className="text-slate-400">Emergency Truck Availability:</span>
                        <div className="font-bold text-white text-sm">Immediate Heavy Duty Drain Jetting Unit Ready</div>
                      </div>
                      <a href="tel:01218174426" className="bg-blue-600 hover:bg-blue-500 text-white font-black px-4 py-2 rounded-xl">
                        Call Heavy Duty Team
                      </a>
                    </div>
                  </div>
                )}

                {selectedEmergency === "renovation" && (
                  <div className="space-y-3 animate-fadeIn">
                    <div className="flex items-center justify-between">
                      <h4 className="font-black text-amber-400 text-sm flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-blue-400" />
                        BESPOKE MASTER BATHROOM REMODELS
                      </h4>
                      <span className="text-blue-400 text-xs font-bold tracking-wider">Premium Consultation</span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      We offer virtual or physically mapped structural walkthroughs. Receive structural flow tests, accurate laser dimensions, and customized sanitaryware product matching lists from elite luxury catalogs.
                    </p>
                    <div className="mt-4 pt-3 border-t border-blue-900/65 flex items-center justify-between text-xs">
                      <div>
                        <span className="text-slate-400">Consultation Cost:</span>
                        <div className="font-bold text-white text-sm">Complimentary Digital PDF Quotation</div>
                      </div>
                      <a href="#calculator-sec" className="bg-amber-500 text-slate-950 font-black px-4 py-2 rounded-xl hover:bg-amber-400">
                        Launch Estimate Tool
                      </a>
                    </div>
                  </div>
                )}

              </div>
            </div>

            {/* DIAGNOSTIC RIGHT MAP / DISPATCH INDICATOR */}
            <div className="lg:col-span-5 bg-blue-950/40 p-6 rounded-3xl border border-blue-900/40 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Map className="w-5 h-5 text-blue-400" />
                  <h4 className="text-sm font-extrabold uppercase tracking-wider text-slate-300">
                    Live Coverage Radius
                  </h4>
                </div>

                {/* GRAPHIC DISTRICTS GRID */}
                <div className="space-y-2 text-xs">
                  <div className="p-3 bg-blue-900/20 rounded-xl flex items-center justify-between">
                    <div>
                      <div className="font-bold text-white">B1 - B17 (Birmingham Central)</div>
                      <div className="text-[10px] text-slate-400">Edgbaston, Harborne, Aston, Jewellery Qtr</div>
                    </div>
                    <span className="text-emerald-400 font-bold">25 Min ETA</span>
                  </div>

                  <div className="p-3 bg-blue-900/20 rounded-xl flex items-center justify-between">
                    <div>
                      <div className="font-bold text-white">B90 - B94 (Solihull & Shirley)</div>
                      <div className="text-[10px] text-slate-400">Shirley, Knowle, Dorridge, Monkspath</div>
                    </div>
                    <span className="text-emerald-400 font-bold">15 Min ETA</span>
                  </div>

                  <div className="p-3 bg-blue-900/20 rounded-xl flex items-center justify-between">
                    <div>
                      <div className="font-bold text-white">B66 - B67 (Smethwick & Bearwood)</div>
                      <div className="text-[10px] text-slate-400">Bearwood, Cape Hill, West Bromwich Borders</div>
                    </div>
                    <span className="text-emerald-400 font-bold">20 Min ETA</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-blue-900/40 space-y-3">
                <div className="flex items-center gap-1 text-slate-400 text-xs">
                  <Timer className="w-4 h-4 text-amber-500" />
                  <span>Next guaranteed immediate service slot is within</span>
                </div>
                <div className="text-2xl font-black text-amber-500 animate-pulse">
                  18 Minutes in Solihull
                </div>
                <p className="text-[10px] text-slate-400 leading-normal">
                  Our live response metrics are cross-checked with mobile GPS chips fitted to all BluePeak vehicle fleets.
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* DETAILED SERVICES SECTION */}
      <section id="services" className="py-24 px-4 max-w-7xl mx-auto">
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs uppercase tracking-widest font-black text-blue-600 dark:text-blue-400 bg-blue-500/10 px-4 py-1.5 rounded-full">
            Our Premium Fleet Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0B1528] dark:text-white leading-tight">
            Premium Residential Plumbing
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base">
            Engineered plumbing and climate layouts that ensure maximum flow, extreme lifespan durability, and pristine architectural styling.
          </p>

          {/* SERVICE CATEGORY FILTER CHIPS */}
          <div className="flex flex-wrap justify-center gap-2 pt-6">
            <button
              onClick={() => setServiceCategory("all")}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold tracking-wider uppercase transition-all duration-155 cursor-pointer ${
                serviceCategory === "all"
                  ? "bg-[#0B1528] text-white dark:bg-blue-600"
                  : "bg-slate-200/55 text-slate-600 dark:bg-slate-900 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800"
              }`}
            >
              All Services
            </button>
            <button
              onClick={() => setServiceCategory("luxury")}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold tracking-wider uppercase transition-all duration-155 cursor-pointer ${
                serviceCategory === "luxury"
                  ? "bg-[#0B1528] text-white dark:bg-blue-600"
                  : "bg-slate-200/55 text-slate-600 dark:bg-slate-900 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800"
              }`}
            >
              Luxury Refits
            </button>
            <button
              onClick={() => setServiceCategory("heating")}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold tracking-wider uppercase transition-all duration-155 cursor-pointer ${
                serviceCategory === "heating"
                  ? "bg-[#0B1528] text-white dark:bg-blue-600"
                  : "bg-slate-200/55 text-slate-600 dark:bg-slate-900 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800"
              }`}
            >
              Smart Heating
            </button>
            <button
              onClick={() => setServiceCategory("plumbing")}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold tracking-wider uppercase transition-all duration-155 cursor-pointer ${
                serviceCategory === "plumbing"
                  ? "bg-[#0B1528] text-white dark:bg-blue-600"
                  : "bg-slate-200/55 text-slate-600 dark:bg-slate-900 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800"
              }`}
            >
              Water Logistics
            </button>
            <button
              onClick={() => setServiceCategory("emergency")}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold tracking-wider uppercase transition-all duration-155 cursor-pointer ${
                serviceCategory === "emergency"
                  ? "bg-[#0B1528] text-white dark:bg-blue-600"
                  : "bg-slate-200/55 text-slate-600 dark:bg-slate-900 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800"
              }`}
            >
              24/7 Red Desk
            </button>
          </div>
        </div>

        {/* SERVICES INDEXED GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="group relative bg-white dark:bg-[#0B1528]/40 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800/80 hover:border-blue-500/50 dark:hover:border-blue-500/30 transition-all duration-300 hover:shadow-xl flex flex-col justify-between"
            >
              <div className="space-y-4">
                
                {/* ICON MATCHING */}
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-50 hover:from-blue-100 to-blue-100 dark:from-blue-900/30 dark:to-blue-950/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
                  {service.category === "luxury" && <Sparkles className="w-6 h-6" />}
                  {service.category === "heating" && <Flame className="w-6 h-6" />}
                  {service.category === "plumbing" && <Wrench className="w-6 h-6" />}
                  {service.category === "emergency" && <AlertTriangle className="w-6 h-6 text-red-500" />}
                </div>

                <div>
                  <h3 className="text-xl font-extrabold text-[#0B1528] dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {service.title}
                  </h3>
                  <span className="text-[10px] text-slate-450 dark:text-slate-400 uppercase tracking-wider font-extrabold block mt-1">
                    {service.tagline}
                  </span>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-350 leading-relaxed">
                  {service.shortDescription}
                </p>

                {/* INTEGRATED TAG LIST */}
                <div className="space-y-2 pt-2">
                  {service.features.slice(0, 3).map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

              </div>

              <div className="pt-6 mt-6 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-500 uppercase font-black tracking-wider block">Estimated rate</span>
                  <span className="text-base font-black text-[#0B1528] dark:text-white">{service.priceEstimate}</span>
                </div>
                
                <button
                  onClick={() => setSelectedService(service)}
                  className="bg-slate-100 dark:bg-slate-900 group-hover:bg-blue-600 group-hover:text-white px-4 py-2 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-300 transition-all duration-200 cursor-pointer"
                >
                  Inspect Spec
                </button>
              </div>

            </div>
          ))}
        </div>

      </section>

      {/* DETAILED SPEC VIEWING MODAL/SLIDE */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 dark:bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white dark:bg-[#0B1528] border border-slate-200 dark:border-blue-900/40 w-full max-w-2xl rounded-[2.5rem] overflow-hidden shadow-2xl relative">
            
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-500 dark:text-slate-400 cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="p-8 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-blue-100/50 dark:bg-blue-950/40 flex items-center justify-center text-blue-600 dark:text-blue-400">
                  {selectedService.category === "luxury" && <Sparkles className="w-6 h-6" />}
                  {selectedService.category === "heating" && <Flame className="w-6 h-6" />}
                  {selectedService.category === "plumbing" && <Wrench className="w-6 h-6" />}
                  {selectedService.category === "emergency" && <AlertTriangle className="w-6 h-6 text-red-500" />}
                </div>
                <div>
                  <span className="text-xs font-black uppercase tracking-wider text-blue-600 dark:text-blue-400">
                    Sovereign Engineering Spec
                  </span>
                  <h3 className="text-2xl font-black text-slate-900 dark:text-white">
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {selectedService.longDescription}
                </p>
                
                <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-800">
                  <h4 className="text-xs font-extrabold text-[#0B1528] dark:text-white uppercase tracking-widest pb-3 mb-3 border-b border-slate-200 dark:border-slate-800">
                    What is Included in Our Standard Fit:
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {selectedService.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300">
                        <Check className="w-4.5 h-4.5 text-emerald-500 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-100 dark:border-slate-800">
                <div>
                  <span className="text-xs text-slate-400 block font-medium">Clear pricing estimate</span>
                  <span className="text-2xl font-black text-blue-600 dark:text-blue-400">{selectedService.priceEstimate}</span>
                </div>
                
                <div className="flex gap-3 w-full sm:w-auto">
                  <button
                    onClick={() => {
                      setServiceRequirement(selectedService.id);
                      applyCalculatorToForm();
                      setSelectedService(null);
                    }}
                    className="flex-1 sm:flex-initial bg-[#0B1528] dark:bg-blue-600 text-white hover:opacity-90 font-bold px-5 py-3 rounded-xl text-xs text-center cursor-pointer"
                  >
                    Load into Calculator
                  </button>
                  <a
                    href="tel:01218174426"
                    className="flex-1 sm:flex-initial border border-slate-300 dark:border-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-900 font-bold px-5 py-3 rounded-xl text-xs text-center"
                  >
                    Call Engineer
                  </a>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* INTERACTIVE CALCULATOR SECTION */}
      <section id="calculator-sec" className="py-24 px-4 bg-slate-100/50 dark:bg-[#080d1a]/60 rounded-t-[3rem] border-t border-slate-200/80 dark:border-slate-900/85">
        <div className="max-w-7xl mx-auto space-y-16">
          
          {/* SECTION HEADER */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs uppercase tracking-widest font-black text-blue-600 dark:text-blue-400 bg-blue-500/10 px-4 py-1.5 rounded-full inline-flex items-center gap-1.5">
              <Calculator className="w-3.5 h-3.5" />
              BluePeak Instant Estimator Widget
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1528] dark:text-white leading-tight">
              Pre-calculate Resident Budgets
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-sm">
              We empower luxury property investors with prompt transparency. Configure your domestic specifications list below to draw dynamic budget blueprints instantly.
            </p>
          </div>

          {/* CALCULATOR MAIN BOX */}
          <div className="grid lg:grid-cols-12 gap-12 bg-white dark:bg-[#0B1528]/80 border border-slate-200/80 dark:border-slate-800/85 rounded-3xl p-6 sm:p-10 shadow-xl backdrop-blur-sm relative overflow-hidden">
            
            <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-blue-700 to-blue-500" />

            {/* CONTROLS (LEFT 7 COLUMNS) */}
            <div className="lg:col-span-7 space-y-6">
              
              <h3 className="text-lg font-bold text-[#0B1528] dark:text-white pb-3 border-b border-slate-150 dark:border-slate-800 flex items-center gap-2">
                <Sliders className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                Select Project Parameters
              </h3>

              {/* CORE SERVICE SELECTION */}
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                  1. Core Plumbing & Heating Service Needed
                </label>
                <div className="grid sm:grid-cols-2 gap-3">
                  {SERVICES_DATA.map((srv) => (
                    <button
                      key={srv.id}
                      onClick={() => setServiceRequirement(srv.id)}
                      className={`p-3.5 rounded-2xl border text-left cursor-pointer transition-all ${
                        serviceRequirement === srv.id
                          ? "border-blue-600 bg-blue-50/40 dark:border-blue-500 dark:bg-blue-950/30 text-blue-700 dark:text-blue-300 font-bold"
                          : "border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-300"
                      }`}
                    >
                      <div className="text-sm font-extrabold tracking-tight">{srv.title}</div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">{srv.priceEstimate} Est rate</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* PROPERTY SPEC */}
              <div className="grid sm:grid-cols-2 gap-6 pt-4">
                
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                    2. Residential Property Style
                  </label>
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 dark:text-slate-200 focus:outline-none focus:border-blue-500"
                  >
                    <option value="apartment">Bespoke Apartment (B1 / Solihull Center)</option>
                    <option value="townhouse">Executive Townhouse (Smethwick / Bearwood)</option>
                    <option value="detached">Luxury Detached Estate (Knowle / Dorridge)</option>
                    <option value="commercial">Commercial Space / Office Estate</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                      3. Baths / Heating Zones Count
                    </label>
                    <span className="text-xs font-bold text-blue-600 dark:text-blue-400">
                      Scale: {sizeFactor}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="5"
                    value={sizeFactor}
                    onChange={(e) => setSizeFactor(parseInt(e.target.value))}
                    className="w-full accent-blue-600 cursor-pointer py-2"
                  />
                  <div className="flex justify-between text-[11px] font-bold text-slate-400 uppercase">
                    <span>1 Zone</span>
                    <span>3 Standard</span>
                    <span>5 Large Estate</span>
                  </div>
                </div>

              </div>

              {/* GOLD OVERLAYS */}
              <div className="pt-4">
                <label className="flex items-center gap-3 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 cursor-pointer hover:bg-slate-100/50 dark:hover:bg-slate-900">
                  <input
                    type="checkbox"
                    checked={premiumSpec}
                    onChange={(e) => setPremiumSpec(e.target.checked)}
                    className="w-5.5 h-5.5 accent-blue-600 cursor-pointer rounded-lg"
                  />
                  <div>
                    <span className="text-sm font-extrabold text-[#0B1528] dark:text-white flex items-center gap-1.5">
                      <Sparkles className="w-4.5 h-4.5 text-amber-500" />
                      Add Gold Sovereign Premium Upgrades
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 block mt-0.5">
                      Includes physical anti-scale water softeners, concealled double sealing, and extended 24-month craftsmanship insurance.
                    </span>
                  </div>
                </label>
              </div>

            </div>

            {/* BLUEPEAK DIGITAL SCREEN BUDGET RESULT (RIGHT 5 COLUMNS) */}
            <div className="lg:col-span-5 bg-gradient-to-br from-[#0B1528] to-[#030712] rounded-2xl p-6 sm:p-8 text-white flex flex-col justify-between shadow-lg relative overflow-hidden ring-1 ring-blue-900/60">
              
              <div className="absolute right-[-40px] top-[-40px] opacity-10">
                <Calculator className="w-48 h-48" />
              </div>

              <div className="space-y-6 relative z-10">
                <span className="text-xs uppercase tracking-widest font-black text-amber-400 bg-amber-400/10 px-3 py-1 rounded border border-amber-400/20 inline-block">
                  Budget Appraisal Sheet
                </span>

                <div className="space-y-1">
                  <span className="text-slate-400 text-xs font-bold block">Estimated Project Cost Range</span>
                  <div className="text-3xl sm:text-4xl font-black text-white flex items-baseline gap-1">
                    <span className="text-2xl text-slate-300 font-bold">£</span>
                    <span>{calculatedQuote.min.toLocaleString()}</span>
                    <span className="text-lg text-slate-400 font-bold mx-1">-</span>
                    <span className="text-2xl text-slate-300 font-bold">£</span>
                    <span>{calculatedQuote.max.toLocaleString()}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 pt-1 leading-normal">
                    *Quote calculated based on standard material indices in mid-2026. Includes fully insured Gas Safe implementation.
                  </p>
                </div>

                <div className="space-y-3 pt-4 border-t border-blue-900/60">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400">Project Estimated Timeline:</span>
                    <span className="font-extrabold text-amber-400">{calculatedQuote.time}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400">Workmanship Guarantee:</span>
                    <span className="font-extrabold text-emerald-400">12 Months (Included)</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400">Estimated Carbon Offset rating:</span>
                    <span className="font-extrabold text-slate-300">Grade A Euro Efficient</span>
                  </div>
                </div>

              </div>

              <div className="pt-8 relative z-10 space-y-3">
                <button
                  onClick={applyCalculatorToForm}
                  className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black py-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow cursor-pointer transition-transform transform active:scale-95"
                >
                  <FileCheck2 className="w-4.5 h-4.5 text-amber-400" />
                  <span>Send Spec to Booking Desk</span>
                </button>
                <p className="text-[10px] text-center text-slate-450 leading-normal">
                  Pre-fills name, plumbing selection, and project specifications details directly downstairs.
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* STATS SECTION */}
      <section id="stats" className="py-24 px-4 bg-gradient-to-b from-white to-slate-50 dark:from-slate-900 dark:to-[#030712] border-t border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* STAT CARD 1 */}
            <div className="p-8 bg-white dark:bg-[#0B1528]/35 border border-slate-150 dark:border-slate-800/80 rounded-3xl text-center space-y-3 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 mx-auto rounded-2xl bg-blue-55/10 bg-blue-100/40 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
                <Award className="w-6 h-6 text-amber-500 fill-amber-500/20" />
              </div>
              <div className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">15+ Years</div>
              <div className="text-xs font-black uppercase text-slate-500 tracking-wider">Craftsmanship Excellence</div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-normal">Over a decade serving premium domestic architecture across Birmingham.</p>
            </div>

            {/* STAT CARD 2 */}
            <div className="p-8 bg-white dark:bg-[#0B1528]/35 border border-slate-150 dark:border-slate-800/80 rounded-3xl text-center space-y-3 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 mx-auto rounded-2xl bg-blue-55/10 bg-blue-100/40 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
              <div className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">30 Mins</div>
              <div className="text-xs font-black uppercase text-slate-500 tracking-wider">Average Dispatch Goal</div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-normal">A fleet of localized mobile workshops positioned across Solihull hubs.</p>
            </div>

            {/* STAT CARD 3 */}
            <div className="p-8 bg-white dark:bg-[#0B1528]/35 border border-slate-150 dark:border-slate-800/80 rounded-3xl text-center space-y-3 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 mx-auto rounded-2xl bg-blue-55/10 bg-blue-100/40 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
                <Star className="w-6 h-6 text-amber-550 text-amber-400 fill-amber-400/20" />
              </div>
              <div className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">4.9 / 5</div>
              <div className="text-xs font-black uppercase text-slate-500 tracking-wider">Verified Client Rating</div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-normal">Evaluated via trusted luxury domestic surveyors and landlord portals.</p>
            </div>

            {/* STAT CARD 4 */}
            <div className="p-8 bg-white dark:bg-[#0B1528]/35 border border-slate-150 dark:border-slate-800/80 rounded-3xl text-center space-y-3 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 mx-auto rounded-2xl bg-blue-55/10 bg-blue-100/40 dark:bg-blue-900/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
                <ThumbsUp className="w-6 h-6 text-emerald-500" />
              </div>
              <div className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">10K+</div>
              <div className="text-xs font-black uppercase text-slate-500 tracking-wider">Properties Preserved</div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-normal">Reliable structural safety operations completed without trace leaks.</p>
            </div>

          </div>

        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section id="testimonials" className="py-24 px-4 max-w-7xl mx-auto">
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs uppercase tracking-widest font-black text-blue-600 dark:text-blue-400 bg-blue-500/10 px-4 py-1.5 rounded-full">
            Resident Endorsements
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1528] dark:text-white leading-tight">
            Loved By Executive Home Owners
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-sm">
            Read transparent customer accounts detailing our tidy workmanship, prompt response times, and elite customer service.
          </p>
        </div>

        {/* COMPREHENSIVE REVIEWS CONTAINER */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* TESTIMONIAL 1 */}
          <div className="bg-white dark:bg-[#0B1528]/45 p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between shadow-sm relative overflow-hidden">
            <div className="space-y-4">
              <div className="flex text-amber-400 gap-1">
                <Star className="w-5 h-5 fill-amber-400" />
                <Star className="w-5 h-5 fill-amber-400" />
                <Star className="w-5 h-5 fill-amber-400" />
                <Star className="w-5 h-5 fill-amber-400" />
                <Star className="w-5 h-5 fill-amber-400" />
              </div>
              <p className="text-sm italic text-slate-650 dark:text-slate-300 leading-relaxed">
                "We hired BluePeak for our complex multi-zone underfloor heating installation in Solihull. Their CAD planner mapped out energy-efficient loops and the final manifold layout is exceptionally clean. True mechanical excellence."
              </p>
            </div>
            <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800/80 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-105 bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 font-extrabold text-sm flex items-center justify-center">
                HR
              </div>
              <div>
                <div className="text-sm font-extrabold text-slate-905 dark:text-slate-200 text-[#0B1528]">Harriet R.</div>
                <div className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Dorridge, Solihull</div>
              </div>
            </div>
          </div>

          {/* TESTIMONIAL 2 */}
          <div className="bg-white dark:bg-[#0B1528]/45 p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between shadow-sm relative overflow-hidden">
            <div className="space-y-4">
              <div className="flex text-amber-400 gap-1">
                <Star className="w-5 h-5 fill-amber-400" />
                <Star className="w-5 h-5 fill-amber-400" />
                <Star className="w-5 h-5 fill-amber-400" />
                <Star className="w-5 h-5 fill-amber-400" />
                <Star className="w-5 h-5 fill-amber-400" />
              </div>
              <p className="text-sm italic text-slate-650 dark:text-slate-300 leading-relaxed">
                "Incredible response time! Our luxury designer kitchen tap fractured late Sunday evening threating hardwood panels. BluePeak dispatch sent a engineer who locked the leak within 18 minutes of mapping out our Smethwick request."
              </p>
            </div>
            <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800/80 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-105 bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 font-extrabold text-sm flex items-center justify-center">
                AM
              </div>
              <div>
                <div className="text-sm font-extrabold text-slate-905 dark:text-slate-200 text-[#0B1528]">Arthur M.</div>
                <div className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Bearwood, Smethwick</div>
              </div>
            </div>
          </div>

          {/* TESTIMONIAL 3 */}
          <div className="bg-white dark:bg-[#0B1528]/45 p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between shadow-sm relative overflow-hidden">
            <div className="space-y-4">
              <div className="flex text-amber-400 gap-1">
                <Star className="w-5 h-5 fill-amber-400" />
                <Star className="w-5 h-5 fill-amber-400" />
                <Star className="w-5 h-5 fill-amber-400" />
                <Star className="w-5 h-5 fill-amber-400" />
                <span className="relative text-amber-400">
                  <Star className="w-5 h-5 fill-amber-400" />
                </span>
              </div>
              <p className="text-sm italic text-[#0B1528] dark:text-slate-300 leading-relaxed">
                "BluePeak remodeled our main master custom brass wet-room last autumn. Their plumbing layout standard matches high luxury hotel specs. Super tidy, prompt engineers, and absolutely transparent pricing sheets from day one."
              </p>
            </div>
            <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800/80 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-105 bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 font-extrabold text-sm flex items-center justify-center">
                DK
              </div>
              <div>
                <div className="text-sm font-extrabold text-slate-905 dark:text-slate-200 text-[#0B1528]">David K.</div>
                <div className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Edgbaston, Birmingham</div>
              </div>
            </div>
          </div>

        </div>

      </section>

      {/* INTERACTIVE FAQ ACCORDION */}
      <section id="faq" className="py-24 px-4 bg-slate-100/30 dark:bg-[#070b14]/70 border-t border-slate-200/80 dark:border-slate-900/90 rounded-t-[3rem]">
        <div className="max-w-4xl mx-auto space-y-12">
          
          <div className="text-center space-y-4">
            <span className="text-xs uppercase tracking-widest font-black text-blue-600 dark:text-blue-400 bg-blue-500/10 px-4 py-1.5 rounded-full">
              Common Technical Queries
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1528] dark:text-white">
              Residential Plumbing FAQ
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm">
              Got plumbing, legal certification, or booking questions? Read official responses from our management board below.
            </p>
          </div>

          <div className="space-y-4">
            {FAQS_DATA.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div
                  key={index}
                  className="bg-white dark:bg-[#0B1528]/40 border border-slate-200/80 dark:border-slate-800/90 rounded-2xl overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left cursor-pointer hover:bg-slate-50/55 dark:hover:bg-slate-900/30 transition-colors focus:outline-none"
                  >
                    <span className="font-extrabold text-sm sm:text-base text-[#0B1528] dark:text-white">
                      {faq.question}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-400 flex-shrink-0" />
                    )}
                  </button>

                  <div
                    className={`transition-all duration-300 overflow-hidden ${
                      isOpen ? "max-h-[300px] border-t border-slate-100 dark:border-slate-800/85" : "max-h-0"
                    }`}
                  >
                    <p className="px-6 py-5 text-xs sm:text-sm text-slate-650 dark:text-slate-300 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* PREMIUM CONTACT DESK & BOOKING PORTAL */}
      <section id="contact" className="py-24 px-4 max-w-7xl mx-auto">
        
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* CONTACT INFO (LEFT) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-widest font-black text-blue-600 dark:text-blue-400">
                Liaison Headquarters
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1528] dark:text-white">
                Register Your Plumbing Blueprint
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Connect with our certified Gas Safe technicians. Submit your specifications to queue a complementary digital estimate.
              </p>
            </div>

            <div className="space-y-4">
              
              {/* PHONING CARD */}
              <div className="p-4 bg-white dark:bg-[#0B1528]/30 border border-slate-150 dark:border-slate-850 rounded-2xl flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-101 bg-blue-105 bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center text-blue-600 dark:text-blue-400 flex-shrink-0">
                  <Phone className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">Rapid call desk</span>
                  <a href="tel:01218174426" className="text-lg font-black text-slate-900 dark:text-white hover:text-blue-600 transition-colors">
                    0121 817 4426
                  </a>
                </div>
              </div>

              {/* EMAIL CARD */}
              <div className="p-4 bg-white dark:bg-[#0B1528]/30 border border-slate-150 dark:border-slate-850 rounded-2xl flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-101 bg-blue-105 bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center text-blue-600 dark:text-blue-400 flex-shrink-0">
                  <Mail className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-450 dark:text-slate-400 font-extrabold uppercase tracking-wider block">Official Inquiries</span>
                  <a href="mailto:adambinmuhammad661@gmail.com" className="text-base sm:text-lg font-black text-slate-900 dark:text-white hover:text-blue-600 transition-colors break-all">
                    adambinmuhammad661@gmail.com
                  </a>
                </div>
              </div>

              {/* LOCATIVE CARD */}
              <div className="p-4 bg-white dark:bg-[#0B1528]/30 border border-slate-150 dark:border-slate-850 rounded-2xl flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-101 bg-blue-105 bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center text-blue-600 dark:text-blue-400 flex-shrink-0">
                  <MapPin className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider block">Service Outlets</span>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">
                    Birmingham, Solihull & Smethwick
                  </p>
                </div>
              </div>

            </div>

            {/* QUICK SERVICE DISCLAIMER */}
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs text-slate-600 dark:text-slate-350 leading-relaxed">
              <h4 className="font-extrabold text-[#0B1528] dark:text-amber-400 uppercase tracking-widest pb-1.5 block">
                Workday Protocol
              </h4>
              We operate regular digital estimates within 2 working hours. For hazardous leak situations, please toggle the emergency emergency trigger or call our telephone team directly.
            </div>

          </div>

          {/* DYNAMIC FORM (RIGHT) */}
          <div className="lg:col-span-7 bg-white dark:bg-[#0b1224] border border-slate-200/80 dark:border-slate-805 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-xl relative">
            
            {formSubmitted ? (
              <div className="text-center py-12 space-y-6 animate-fadeIn">
                <div className="w-16 h-16 bg-emerald-500/10 text-emerald-505 text-emerald-505 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/20">
                  <Check className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-black text-[#0B1528] dark:text-white">
                    Priority Blueprint Registered
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Thank you. Your layout has been assigned to our primary engineer on-call team.
                  </p>
                </div>

                <div className="max-w-md mx-auto p-6 bg-slate-55 bg-slate-100 dark:bg-slate-900/50 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">Booking Reference ID:</span>
                    <span className="font-extrabold text-blue-600 dark:text-blue-400 tracking-wider">
                      {bookingRef}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">Target Response Frame:</span>
                    <span className="font-extrabold text-[#0B1528] dark:text-white">
                      Under 60 Minutes (Estimated Callback)
                    </span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">Covered Postcode Center:</span>
                    <span className="font-medium text-[#0B1528] dark:text-white">
                      {formData.area} Hub
                    </span>
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    onClick={resetForm}
                    className="bg-slate-200/50 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-700 dark:text-slate-300 px-6 py-2.5 rounded-xl text-xs font-bold"
                  >
                    Register New Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-6">
                
                <h3 className="text-xl font-extrabold text-slate-905 text-[#0B1528] dark:text-white flex items-center gap-2 pb-4 border-b border-slate-150 dark:border-slate-800">
                  <Calendar className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  Request Booking & Diagnostics
                </h3>

                <div className="grid sm:grid-cols-2 gap-4">
                  
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-505 dark:text-slate-400">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Richard Thornton"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:border-blue-550"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-505 dark:text-slate-400">
                      Primary Contact Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 07700 900077"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:border-blue-550"
                    />
                  </div>

                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-505 dark:text-slate-400">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. rich@thorntonestates.co.uk"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:border-blue-550"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-505 dark:text-slate-400">
                      Resident Coverage Zone *
                    </label>
                    <select
                      value={formData.area}
                      onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                      className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm font-semibold text-slate-705 text-slate-700 dark:text-slate-200 focus:outline-none focus:border-blue-550"
                    >
                      <option value="Birmingham Central">Birmingham Central Hub (B1-B17)</option>
                      <option value="Solihull">Solihull / Shirley Districts (B90-B94)</option>
                      <option value="Smethwick">Smethwick / Bearwood Outlet (B66-B67)</option>
                    </select>
                  </div>

                </div>

                {/* SERVICE REQUIREMENT AND DETAILED CALCULATOR OUTPUT */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-505 dark:text-slate-400">
                    Underlying Engineering Project Spec
                  </label>
                  <input
                    type="text"
                    placeholder="Auto-filled if using the Estimate Widget above."
                    value={formData.propertyDetails}
                    onChange={(e) => setFormData({ ...formData, propertyDetails: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-250 dark:border-slate-800 rounded-xl px-4 py-3 text-sm text-blue-800 dark:text-blue-300 font-medium focus:outline-none focus:border-blue-550"
                  />
                </div>

                {/* OPTIONAL EMERGENCY BOX */}
                <div className="pt-2">
                  <label className="flex items-center gap-2.5 bg-red-500/5 p-3 rounded-xl border border-red-500/10 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.emergency}
                      onChange={(e) => setFormData({ ...formData, emergency: e.target.checked })}
                      className="w-5 h-5 accent-red-600 rounded"
                    />
                    <span className="text-xs font-black text-red-700 dark:text-red-400 uppercase tracking-wider flex items-center gap-1">
                      <AlertTriangle className="w-4 h-4" />
                      Flag as Immediate Emergency Outage Target (Surcharge may apply)
                    </span>
                  </label>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-505 dark:text-slate-400">
                    Additional Context / Specific Directives
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Describe specific luxury fittings, thermal symptoms, or structural plumbing dimensions..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:border-blue-550"
                  />
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-900 to-blue-950 dark:from-blue-600 dark:to-blue-500 text-white font-black py-4 rounded-xl text-sm hover:opacity-[0.98] transition-all cursor-pointer shadow-lg"
                  >
                    Secure Diagnostic Allocation
                  </button>
                  <p className="text-[10px] text-center text-slate-400 mt-2.5 leading-normal">
                    By submitting, your contact phone/email is safely recorded to respond to plumbing works.
                  </p>
                </div>

              </form>
            )}

          </div>

        </div>
      </section>

      {/* FINAL EMERGENCY CTA BLOCK WITH LIVE WAIT DURATION ACCENT */}
      <section className="py-20 px-4 bg-[#0B1528] text-white overflow-hidden relative">
        <div className="absolute top-[50%] left-[50%] transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-6">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-450/10 bg-red-500/15 border border-red-500/20 text-xs font-black text-red-400 uppercase tracking-widest animate-pulse">
            <Timer className="w-4 h-4 text-red-400" />
            24 Hour Direct Line Dispatch Active
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
            Protected Against Heavy Flooding?
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto">
            Our priority mobile workshops are fully equipped with water containment sealants, physical tracer scanners, and spare high-grade valves. Call now for instant response.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
            
            <a
              href="tel:01218174426"
              className="w-full sm:w-auto bg-gradient-to-r from-red-600 to-red-700 text-white font-black px-8 py-4 rounded-2xl text-lg flex items-center justify-center gap-3 shadow hover:scale-[1.01] transition-all cursor-pointer"
            >
              <Phone className="w-5 h-5 animate-bounce" />
              <span>Call 0121 817 4426</span>
            </a>

            <a
              href="mailto:adambinmuhammad661@gmail.com"
              className="w-full sm:w-auto bg-blue-950/80 border border-blue-900 text-slate-100 hover:bg-blue-900/60 font-bold px-8 py-4 rounded-2xl text-base flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Mail className="w-5 h-5 text-blue-400" />
              <span>Email adambinmuhammad661@gmail.com</span>
            </a>
          </div>
        </div>
      </section>

      {/* COMPREHENSIVE LUXURY ACCREDITATION BAR */}
      <div className="bg-white dark:bg-[#030712] py-8 px-4 border-t border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-8 md:gap-16 text-xs font-black uppercase text-slate-400 dark:text-slate-500 tracking-widest text-center">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-blue-500" />
            CIPHE REGISTERED MEMBER
          </span>
          <span className="flex items-center gap-1.55 flex items-center gap-1.5">
            <BadgePercent className="w-4 h-4 text-blue-500" />
            WORCESTER ACCREDITED INSTALLER
          </span>
          <span className="flex items-center gap-1.5">
            <FileCheck2 className="w-4 h-4 text-blue-500" />
            GAS SAFE LICENSED #594833
          </span>
          <span className="flex items-center gap-1.5">
            <ThumbsUp className="w-4 h-4 text-blue-500" />
            100% LEAD-FREE CERTIFIED
          </span>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-white py-16 px-4 border-t border-slate-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 text-sm">
          
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                <Droplet className="w-4 text-white" />
              </div>
              <span className="text-lg font-black tracking-tight text-white">BluePeak Plumbing</span>
            </div>
            <p className="text-slate-450 dark:text-slate-400 text-xs leading-relaxed">
              We deliver premium plumbing and thermal heating solutions to the finest residential spaces in the Birmingham region. Available 24/7/365.
            </p>
            <div className="text-xs text-slate-500">
              © 2026 BluePeak Plumbing Ltd. <br />
              Registered in England & Wales under company reference 11295804.
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400">Our Dispatch Desks</h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex justify-between">
                <span>Birmingham City Hub</span>
                <span className="text-blue-400 font-bold font-mono">B1 Area</span>
              </li>
              <li className="flex justify-between">
                <span>Solihull Priority Cabin</span>
                <span className="text-blue-400 font-bold font-mono">B90 Area</span>
              </li>
              <li className="flex justify-between">
                <span>Smethwick Emergency Garage</span>
                <span className="text-blue-400 font-bold font-mono">B66 Area</span>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400">Accreditations & Laws</h4>
            <ul className="space-y-2 text-xs text-slate-350 text-slate-400 list-disc pl-4">
              <li>Certified Safe Contractor Scheme No. 903429</li>
              <li>Fully Insured for High-Value Domestic Carpentry up to £8M</li>
              <li>Underfloor Heat CAD Pipeline Certified for Multi-zone Systems</li>
              <li>Accredited with Worcester Bosch, Vaillant, and Vola Brassware</li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400">Jump to</h4>
            <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
              <a href="#services" className="text-slate-300 hover:text-white">Services</a>
              <a href="#diagnostic" className="text-slate-300 hover:text-white">Diagnostic</a>
              <a href="#calculator-sec" className="text-slate-300 hover:text-white">Calculator</a>
              <a href="#stats" className="text-slate-300 hover:text-white">Standards</a>
              <a href="#testimonials" className="text-slate-300 hover:text-white">Reviews</a>
              <a href="#faq" className="text-slate-300 hover:text-white">FAQ</a>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
