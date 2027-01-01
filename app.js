const {
  useState,
  useEffect,
  useMemo,
  useRef
} = React;

// ========================================================================
// UNIVERSAL LUCIDE ICON ADAPTER
// ========================================================================
function LucideIcon({
  name,
  className = "w-5 h-5"
}) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current || !window.lucide) return;
    ref.current.innerHTML = `<i data-lucide="${name}" class="${className}"></i>`;
    window.lucide.createIcons({
      root: ref.current
    });
  }, [name, className]);
  return /*#__PURE__*/React.createElement("span", {
    ref: ref,
    className: "inline-flex items-center justify-center shrink-0"
  });
}

// ========================================================================
// 0. MOTION & ANIMATION ENGINE
// ========================================================================
function MotionReveal({
  children,
  delay = 0,
  direction = "up",
  className = ""
}) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const prefersReduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setIsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, {
      threshold: 0.08,
      rootMargin: "0px 0px -20px 0px"
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  const initialTransforms = {
    up: "translate-y-10",
    down: "-translate-y-10",
    left: "translate-x-10",
    right: "-translate-x-10",
    scale: "scale-90"
  };
  return /*#__PURE__*/React.createElement("div", {
    ref: ref,
    style: {
      transitionDelay: `${delay}ms`
    },
    className: `transition-all duration-700 ease-out ${isVisible ? "opacity-100 translate-y-0 translate-x-0 scale-100" : `opacity-0 ${initialTransforms[direction] || "translate-y-10"}`} ${className}`
  }, children);
}
function AnimatedPrice({
  value,
  prefix = "₹"
}) {
  const [displayValue, setDisplayValue] = useState(value);
  useEffect(() => {
    let frameId;
    const startVal = displayValue;
    const endVal = value;
    if (startVal === endVal) return;
    const duration = 300;
    const startTime = performance.now();
    const tick = now => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(startVal + (endVal - startVal) * eased);
      setDisplayValue(current);
      if (progress < 1) frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [value]);
  return /*#__PURE__*/React.createElement("span", null, prefix, displayValue.toLocaleString('en-IN'));
}

// ========================================================================
// SELF-BUILDING ARCHITECTURAL HERO BLUEPRINT (AUTO-DRAWS ON ENTRY)
// ========================================================================
function HeroImageShowcase({
  imageUrl = "hero.jpg"
}) {
  const [imgFailed, setImgFailed] = useState(false);
  return /*#__PURE__*/React.createElement("div", {
    className: "relative perspective-stage max-w-[340px] sm:max-w-[380px] mx-auto w-full"
  }, /*#__PURE__*/React.createElement("div", {
    className: "absolute -inset-5 bg-gradient-to-tr from-[#2F6B57]/45 via-sky-500/20 to-[#F07800]/35 rounded-[2.5rem] blur-3xl animate-pulse-glow pointer-events-none"
  }), /*#__PURE__*/React.createElement("div", {
    className: "relative glass-dark rounded-[2rem] p-2.5 border border-sky-400/35 shadow-[0_35px_80px_-15px_rgba(0,0,0,0.9)]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "relative aspect-[9/16] w-full rounded-[1.5rem] overflow-hidden bg-[#0B1815] border border-sky-400/20"
  }, !imgFailed ? /*#__PURE__*/React.createElement("img", {
    src: imageUrl,
    alt: "UdaanBase Featured 3D House Design",
    onError: () => setImgFailed(true),
    className: "w-full h-full object-cover transition-transform duration-700 hover:scale-105"
  }) : /*#__PURE__*/React.createElement("div", {
    className: "w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#132721] via-[#0B1815] to-[#020814]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-16 h-16 rounded-2xl bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-sky-400 mb-4"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "image",
    className: "w-8 h-8"
  })), /*#__PURE__*/React.createElement("div", {
    className: "text-sm font-extrabold text-white"
  }, "UdaanBase"), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-400 mt-1.5 leading-relaxed"
  }, "Design photo coming soon.")), /*#__PURE__*/React.createElement("div", {
    className: "absolute inset-0 bg-gradient-to-t from-[#0F1F1B]/90 via-transparent to-[#0F1F1B]/20 pointer-events-none"
  }), /*#__PURE__*/React.createElement("div", {
    className: "absolute top-3 left-3 right-3 flex items-center justify-between"
  }, /*#__PURE__*/React.createElement("span", {
    className: "px-3 py-1 rounded-full bg-[#0F1F1B]/75 backdrop-blur-md border border-sky-400/30 text-[10px] font-extrabold tracking-widest text-sky-300 uppercase"
  }, "9:16 Featured Design"), /*#__PURE__*/React.createElement("span", {
    className: "px-2.5 py-1 rounded-full bg-[#F07800] text-white text-[10px] font-black uppercase shadow-lg"
  }, "Vastu Ready")), /*#__PURE__*/React.createElement("div", {
    className: "absolute bottom-3 left-3 right-3 grid grid-cols-3 gap-1.5 text-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "rounded-xl bg-[#0F1F1B]/80 backdrop-blur-md border border-white/15 py-2 px-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[9px] text-slate-300 uppercase font-bold"
  }, "Starting"), /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-extrabold text-sky-400"
  }, "\u20B9", PACKAGES_DATA[0].rate, "/sq.ft.")), /*#__PURE__*/React.createElement("div", {
    className: "rounded-xl bg-[#0F1F1B]/80 backdrop-blur-md border border-white/15 py-2 px-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[9px] text-slate-300 uppercase font-bold"
  }, "Delivery"), /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-extrabold text-[#F07800]"
  }, "24h \u2013 7d")), /*#__PURE__*/React.createElement("div", {
    className: "rounded-xl bg-[#0F1F1B]/80 backdrop-blur-md border border-white/15 py-2 px-1"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[9px] text-slate-300 uppercase font-bold"
  }, "Revisions"), /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-extrabold text-emerald-400"
  }, "2 Free"))))), /*#__PURE__*/React.createElement("div", {
    className: "hidden sm:flex absolute top-10 -left-10 glass-dark rounded-2xl px-3.5 py-2.5 items-center gap-2.5 border border-sky-400/35 shadow-2xl animate-float-slow"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-8 h-8 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "compass",
    className: "w-4 h-4"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-[9px] text-slate-400 font-bold uppercase"
  }, "100% Vastu"), /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-extrabold text-white"
  }, "Conscious Flow"))), /*#__PURE__*/React.createElement("div", {
    className: "hidden sm:flex absolute bottom-14 -right-8 glass-dark rounded-2xl px-3.5 py-2.5 items-center gap-2.5 border border-[#F07800]/45 shadow-2xl animate-float-delayed"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-8 h-8 rounded-xl bg-[#F07800]/20 text-[#F07800] flex items-center justify-center"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "layers",
    className: "w-4 h-4"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-[9px] text-slate-400 font-bold uppercase"
  }, "Structural"), /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-extrabold text-white"
  }, "Ready Drawings"))));
}

// ========================================================================
// 1. CENTRALIZED CONFIG — YAHAN SE SARE IMAGES, PRICING & PLANS CHANGE KAREIN
//    Bas apne images ko main folder me "hero.jpg", "1.jpg", "2.jpg" naam se rakhein!
// ========================================================================
const SITE_MEDIA = {
  logo: "logo.jpg",
  heroImage: "hero.jpg" // Homepage ka main 9:16 photo
};
const BRAND_CONFIG = {
  name: "UdaanBase",
  tagline: "Strong Base. Limitless Udaan",
  contact: {
    whatsappNumber: "917061570522",
    whatsappDisplay: "+91 7061570522",
    whatsappUrl: "https://wa.me/917061570522",
    email: "udaanbase@gmail.com",
    instagramHandle: "@udaanbase",
    facebookHandle: "@udaanbase",
    youtubeChannel: "Civilian Himmu"
  },
  coFounders: [{
    name: "Himanshu Kumar",
    role: "Co-founder"
  }, {
    name: "Rupali Kumari",
    role: "Co-founder"
  }]
};
const PACKAGES_DATA = [{
  id: "basic-2d",
  name: "Basic 2D Plan (Only Naksha)",
  rate: 2,
  minPrice: 999,
  maxPrice: 1999,
  delivery: "Up to 2 days",
  badge: "Best Value • Only Naksha",
  popular: true,
  description: "Essential Vastu-conscious 2D floor layout with accurate room arrangements and dimensions.",
  features: ["Complete 2D Floor Layout", "Room Arrangement & Furniture Placement", "Accurate Wall & Room Dimensions", "Vastu-Conscious Planning", "First 2 Revisions Free"]
}, {
  id: "3d-design",
  name: "3D Design Package",
  rate: 4,
  minPrice: 1999,
  maxPrice: 3999,
  delivery: "Up to 5 days",
  badge: "2D + 3D Elevation",
  popular: false,
  description: "Modern exterior 3D front elevation paired with your complete 2D floor plan.",
  features: ["Modern 3D Front Elevation Render", "Complete 2D Floor Plan Included", "Exterior Material & Color Concept", "Vastu-Conscious Planning", "First 2 Revisions Free"]
}, {
  id: "complete-structural",
  name: "Complete Structural Package",
  rate: 5,
  minPrice: 2499,
  maxPrice: 4999,
  delivery: "Up to 7 days",
  badge: "All-In-One Structural",
  popular: false,
  description: "Comprehensive structural drawings along with 2D floor planning and 3D front elevation.",
  features: ["Complete Structural Drawing Set", "2D Floor Plan Included", "3D Front Elevation Included", "Column, Footing & Beam Layout", "First 2 Revisions Free"]
}];
const COUPONS_CONFIG = [{
  code: "2K27",
  type: "tiered-package",
  value: 27,
  tiers: {
    "basic-2d": 10,
    "3d-design": 20,
    "complete-structural": 27
  },
  minOrder: 0,
  expiresAt: "",
  active: true
}];
const READY_MADE_PLANS = [{
  id: "UB-RM-001",
  slug: "ub-rm-001-east-facing-3bhk-compact",
  name: "Modern 3BHK Compact Residence",
  description: "Practical East-facing layout featuring spacious living area, master suite, kitchen with utility, and dedicated car parking.",
  plotLength: 40,
  plotWidth: 25,
  facing: "East",
  floors: "G+1",
  price2D: 799,
  price2D3D: 1499,
  priceComplete: 1999,
  available: true,
  featured: true,
  visualTheme: "modern-warm",
  image3D: "1.jpg",
  image2D: "1-2d.jpg"
}, {
  id: "UB-RM-002",
  slug: "ub-rm-002-north-facing-duplex-villa",
  name: "North-Facing Contemporary Duplex",
  description: "Vastu-aligned duplex residence with double-height living lounge, balcony sit-out, and balanced natural ventilation.",
  plotLength: 45,
  plotWidth: 30,
  facing: "North",
  floors: "G+1",
  price2D: 999,
  price2D3D: 1899,
  priceComplete: 2499,
  available: true,
  featured: true,
  visualTheme: "royal-contemporary",
  image3D: "2.jpg",
  image2D: "2-2d.jpg"
}, {
  id: "UB-RM-003",
  slug: "ub-rm-003-west-facing-2bhk-smart",
  name: "Smart 2BHK Family Home",
  description: "Efficient 2BHK residential plan designed for narrow urban plots with zero wasted corridor space.",
  plotLength: 35,
  plotWidth: 20,
  facing: "West",
  floors: "G+1",
  price2D: 699,
  price2D3D: 1299,
  priceComplete: 1799,
  available: true,
  featured: true,
  visualTheme: "minimal-slate",
  image3D: "3.jpg",
  image2D: "3-2d.jpg"
}, {
  id: "UB-RM-004",
  slug: "ub-rm-004-east-facing-g1-elegance",
  name: "East-Facing G+1 Urban Villa",
  description: "Elegant two-storey elevation with spacious bedrooms, pooja corner, and front porch.",
  plotLength: 50,
  plotWidth: 30,
  facing: "East",
  floors: "G+1",
  price2D: 1099,
  price2D3D: 1999,
  priceComplete: 2699,
  available: true,
  featured: true,
  visualTheme: "modern-warm",
  image3D: "4.jpg",
  image2D: "4-2d.jpg"
}, {
  id: "UB-RM-005",
  slug: "ub-rm-005-south-facing-vastu-home",
  name: "South-Facing Vastu-Balanced 3BHK",
  description: "Thoughtfully oriented South-facing layout maximizing daylight and cross-ventilation.",
  plotLength: 40,
  plotWidth: 30,
  facing: "South",
  floors: "G+1",
  price2D: 849,
  price2D3D: 1599,
  priceComplete: 2149,
  available: true,
  featured: false,
  visualTheme: "royal-contemporary",
  image3D: "5.jpg",
  image2D: "5-2d.jpg"
}, {
  id: "UB-RM-006",
  slug: "ub-rm-006-north-facing-compact-2bhk",
  name: "North-Facing Cozy 2BHK Plan",
  description: "Budget-friendly North-facing home with welcoming verandah and modular kitchen layout.",
  plotLength: 30,
  plotWidth: 25,
  facing: "North",
  floors: "G+1",
  price2D: 699,
  price2D3D: 1299,
  priceComplete: 1799,
  available: true,
  featured: false,
  visualTheme: "minimal-slate",
  image3D: "6.jpg",
  image2D: "6-2d.jpg"
}, {
  id: "UB-RM-007",
  slug: "ub-rm-007-east-facing-4bhk-spacious",
  name: "Spacious 4BHK Executive Residence",
  description: "Generous multi-generational floor plan with guest suite, family lounge, and modern facade.",
  plotLength: 55,
  plotWidth: 35,
  facing: "East",
  floors: "G+1",
  price2D: 1299,
  price2D3D: 2299,
  priceComplete: 2999,
  available: true,
  featured: false,
  visualTheme: "modern-warm",
  image3D: "7.jpg",
  image2D: "7-2d.jpg"
}, {
  id: "UB-RM-008",
  slug: "ub-rm-008-west-facing-g1-modern",
  name: "West-Facing Modern G+1 House",
  description: "Contemporary facade with sun-shading louvers, spacious dining hall, and terrace garden access.",
  plotLength: 42,
  plotWidth: 28,
  facing: "West",
  floors: "G+1",
  price2D: 949,
  price2D3D: 1799,
  priceComplete: 2399,
  available: true,
  featured: false,
  visualTheme: "royal-contemporary",
  image3D: "8.jpg",
  image2D: "8-2d.jpg"
}, {
  id: "UB-RM-009",
  slug: "ub-rm-009-north-facing-3bhk-parking",
  name: "North-Facing 3BHK with Car Porch",
  description: "Clean 3BHK layout featuring covered porch, open kitchen-dining, and utility wash area.",
  plotLength: 45,
  plotWidth: 25,
  facing: "North",
  floors: "G+1",
  price2D: 849,
  price2D3D: 1599,
  priceComplete: 2149,
  available: true,
  featured: false,
  visualTheme: "minimal-slate",
  image3D: "9.jpg",
  image2D: "9-2d.jpg"
}, {
  id: "UB-RM-010",
  slug: "ub-rm-010-east-facing-2bhk-starter",
  name: "East-Facing Starter 2BHK Plan",
  description: "Ideal compact plot design delivering bright living spaces and practical room proportions.",
  plotLength: 32,
  plotWidth: 22,
  facing: "East",
  floors: "G+1",
  price2D: 699,
  price2D3D: 1299,
  priceComplete: 1799,
  available: true,
  featured: false,
  visualTheme: "modern-warm",
  image3D: "10.jpg",
  image2D: "10-2d.jpg"
}];

// Portfolio items (9:16 images p1.jpg, p2.jpg, etc.)
const PORTFOLIO_ITEMS = [
  { id: "P-1", title: "Modern 3BHK Residence", category: "3D Elevation", description: "40x25 ft East Facing", imageUrl: "p1.jpg" },
  { id: "P-2", title: "Contemporary Duplex", category: "3D Floor Plan", description: "45x30 ft North Facing", imageUrl: "p2.jpg" },
  { id: "P-3", title: "Smart 2BHK Home", category: "3D Floor Plan", description: "35x20 ft West Facing", imageUrl: "p3.jpg" },
  { id: "P-4", title: "G+1 Urban Villa", category: "3D Elevation", description: "50x30 ft East Facing", imageUrl: "p4.jpg" },
  { id: "P-5", title: "Vastu-Balanced 3BHK", category: "3D Elevation", description: "40x30 ft South Facing", imageUrl: "p5.jpg" }
];
// Customer Reviews (apne genuine reviews yahan add karein)
const REVIEWS_LIST = [
  // Example:
  // { id: "R-1", customerName: "Rahul Kumar", location: "Patna, Bihar", feedback: "Bohot achha 2D & 3D plan mila!", projectImage: "r1.jpg" }
];
const FAQS_DATA = [{
  question: "How can I order a house plan?",
  answer: "You can either customize a plan by entering your plot dimensions on our 'Get Your Custom Plan' page or select a fixed-price design from 'Explore Ready-Made Plans'. Once you review the price, click the WhatsApp button to send your pre-filled order details directly to our team for confirmation."
}, {
  question: "How is the price calculated?",
  answer: "For Custom Plans, price is based on your plot area (Length × Width in sq.ft.) multiplied by the package rate (₹2/sq.ft. for Basic 2D Only Naksha, ₹4/sq.ft. for 3D Design, or ₹5/sq.ft. for Complete Structural), subject to package minimum and maximum caps. Ground and G+1 have 0% extra floor charge, while G+2 adds 10%, G+3 adds 20%, and each additional floor adds 10%."
}, {
  question: "What information do I need to provide?",
  answer: "To get started, we only need your name, plot length and width in feet, plot facing direction, number of floors, your preferred package, and any optional special requirements."
}, {
  question: "Are plans Vastu-based?",
  answer: "Yes. UdaanBase follows a Vastu-conscious residential planning approach to ensure balanced room placement, natural light, and ventilation while keeping layouts practical."
}, {
  question: "How many revisions are free?",
  answer: "Your first 2 revisions are completely free. Any additional revisions beyond the first two carry a nominal 5–10% charge depending on scope and complexity, which is always communicated and confirmed with you before proceeding."
}, {
  question: "What are the delivery timelines?",
  answer: "Basic 2D Plan: Up to 2 days. 3D Design Package: Up to 5 days. Complete Structural Package: Up to 7 days. Ready-Made Plans: Within 24 hours. All timelines begin after formal order confirmation and receipt of necessary details."
}, {
  question: "Do you provide structural drawings?",
  answer: "Yes, structural drawings are included in our Complete Structural Package (which covers 2D floor plan, 3D front elevation, and structural drawings) as well as the complete option on Ready-Made plans."
}, {
  question: "Can I modify ready-made plans?",
  answer: "No. Ready-made designs are available strictly as shown and do not include plot dimension changes, room layout edits, or custom modifications. If you need changes, please choose our Custom House Plan service."
}, {
  question: "How will I receive my final drawings?",
  answer: "All finalized 2D plans, 3D front elevations, and structural drawing files are delivered digitally in high-resolution formats via WhatsApp and/or Email."
}, {
  question: "How do coupons work?",
  answer: "If you have an active promotional coupon code from UdaanBase, enter it in the Custom Plan calculator before continuing to WhatsApp. Valid fixed or percentage discounts are applied automatically after floor pricing."
}, {
  question: "Are there additional charges?",
  answer: "There are no hidden charges. Only multi-storey floor increments (above G+1) or optional revisions beyond your first 2 free revisions apply, and every figure is transparently displayed or confirmed in advance."
}, {
  question: "How can I contact UdaanBase?",
  answer: "You can reach us directly on WhatsApp at +91 7061570522 or email us at udaanbase@gmail.com."
}];

// ========================================================================
// 2. WHATSAPP MESSAGE BUILDERS
// ========================================================================
function buildCustomWhatsAppUrl(details) {
  const reqText = details.requirements && details.requirements.trim() ? details.requirements.trim() : "None";
  const message = `Hello UdaanBase!

I want to enquire about a Custom House Plan.

Customer Details:
Name: ${details.customerName}

Plot Details:
Length: ${details.length} ft
Width: ${details.width} ft
Area: ${details.area} sq.ft.
Facing: ${details.facing}
Floors: ${details.floorsLabel}

Special Requirements:
${reqText}

Selected Package:
${details.packageName}

Price Details:
Base Price: ₹${details.basePrice}
Additional Floor Charge: ₹${details.additionalFloorCharge}
Coupon Discount: ₹${details.discountAmount}
Final Estimated Price: ₹${details.finalPrice}

Please guide me regarding the next steps.`;
  return `${BRAND_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(message)}`;
}
function buildReadyMadeWhatsAppUrl(details) {
  const message = `Hello UdaanBase!

I want to order a Ready-Made House Plan.

Customer Name: ${details.customerName}

Plan ID: ${details.planId}
Design Name: ${details.designName}
Plot Size: ${details.dimensions}
Facing: ${details.facing}

Selected Package: ${details.packageName}
Fixed Price: ₹${details.price}

Please guide me regarding the order process.`;
  return `${BRAND_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

// ========================================================================
// 3. BRAND LOGO & ARCHITECTURAL VISUAL COMPONENTS
// ========================================================================
function UdaanBaseLogo({
  lightText = true
}) {
  const [imgError, setImgError] = useState(false);
  return /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2.5 select-none"
  }, !imgError ? /*#__PURE__*/React.createElement("img", {
    src: SITE_MEDIA.logo,
    alt: "UdaanBase Logo",
    onError: () => setImgError(true),
    className: "w-10 h-10 rounded-xl object-contain bg-white p-0.5 shadow-[0_0_20px_rgba(217,188,122,0.35)] border border-sky-400/40 shrink-0"
  }) : /*#__PURE__*/React.createElement("div", {
    className: "w-10 h-10 rounded-xl bg-gradient-to-br from-[#132721] to-[#2F6B57] flex items-center justify-center shadow-[0_0_20px_rgba(23,105,210,0.6)] border border-sky-400/40 shrink-0"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 40 40",
    className: "w-7 h-7",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "6",
    y: "30",
    width: "28",
    height: "4",
    rx: "1.5",
    fill: "#D9BC7A"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M11 30V18L20 11L29 18V30",
    stroke: "#FFFFFF",
    strokeWidth: "2.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M7 19L20 8L33 19",
    stroke: "#F07800",
    strokeWidth: "2.8",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "20",
    cy: "22",
    r: "2.2",
    fill: "#F07800"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col leading-tight"
  }, /*#__PURE__*/React.createElement("span", {
    className: `font-display text-xl font-extrabold tracking-tight ${lightText ? 'text-white' : 'text-[#132721]'}`
  }, "Udaan", /*#__PURE__*/React.createElement("span", {
    className: "text-sky-400"
  }, "Base")), /*#__PURE__*/React.createElement("span", {
    className: `text-[10px] font-semibold tracking-wider uppercase ${lightText ? 'text-sky-300/80' : 'text-slate-500'}`
  }, "Strong Base. Limitless Udaan")));
}
function ArchitecturalVisual({
  type = "3d",
  plan,
  customImageUrl = null,
  className = "aspect-[9/16]"
}) {
  const [imgError, setImgError] = useState(false);
  const activeImg = customImageUrl || (type === "2d" ? plan?.image2D : plan?.image3D);
  useEffect(() => {
    setImgError(false);
  }, [activeImg]);
  if (activeImg && !imgError) {
    return /*#__PURE__*/React.createElement("div", {
      className: `relative w-full overflow-hidden bg-slate-900 flex items-center justify-center ${className}`
    }, /*#__PURE__*/React.createElement("img", {
      src: activeImg,
      alt: plan?.name || "UdaanBase Architectural Design",
      onError: () => setImgError(true),
      className: "w-full h-full object-cover"
    }), plan?.id && /*#__PURE__*/React.createElement("span", {
      className: "absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#0F1F1B]/90 backdrop-blur-md border border-sky-400/30 text-sky-300 text-[10px] font-bold"
    }, plan.id));
  }
  const themeColors = {
    "modern-warm": {
      wall: "#0F294A",
      accent: "#F07800",
      roof: "#D9BC7A",
      sky: "#04122B"
    },
    "royal-contemporary": {
      wall: "#112240",
      accent: "#D9BC7A",
      roof: "#F07800",
      sky: "#030D21"
    },
    "minimal-slate": {
      wall: "#1E293B",
      accent: "#FBBF24",
      roof: "#D9BC7A",
      sky: "#081226"
    }
  };
  const palette = themeColors[plan?.visualTheme || "royal-contemporary"];
  if (type === "2d") {
    return /*#__PURE__*/React.createElement("div", {
      className: `relative w-full bg-[#0F1F1B] text-white overflow-hidden flex flex-col items-center justify-center p-4 ${className}`
    }, /*#__PURE__*/React.createElement("svg", {
      className: "w-full h-full max-w-md",
      viewBox: "0 0 320 200",
      fill: "none"
    }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("pattern", {
      id: `grid-${plan?.id || 'default'}`,
      width: "16",
      height: "16",
      patternUnits: "userSpaceOnUse"
    }, /*#__PURE__*/React.createElement("path", {
      d: "M 16 0 L 0 0 0 16",
      fill: "none",
      stroke: "rgba(217,188,122,0.12)",
      strokeWidth: "0.8"
    }))), /*#__PURE__*/React.createElement("rect", {
      width: "320",
      height: "200",
      fill: `url(#grid-${plan?.id || 'default'})`
    }), /*#__PURE__*/React.createElement("rect", {
      x: "45",
      y: "25",
      width: "230",
      height: "150",
      stroke: "#D9BC7A",
      strokeWidth: "3",
      fill: "rgba(23,105,210,0.18)"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "145",
      y1: "25",
      x2: "145",
      y2: "110",
      stroke: "#E9D9B0",
      strokeWidth: "2"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "45",
      y1: "110",
      x2: "185",
      y2: "110",
      stroke: "#E9D9B0",
      strokeWidth: "2"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "205",
      y1: "25",
      x2: "205",
      y2: "175",
      stroke: "#E9D9B0",
      strokeWidth: "2"
    }), /*#__PURE__*/React.createElement("line", {
      x1: "205",
      y1: "95",
      x2: "275",
      y2: "95",
      stroke: "#E9D9B0",
      strokeWidth: "2"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M145 90 A 18 18 0 0 1 163 108",
      stroke: "#F07800",
      strokeWidth: "1.5",
      strokeDasharray: "3 2"
    }), /*#__PURE__*/React.createElement("path", {
      d: "M187 110 A 18 18 0 0 0 205 92",
      stroke: "#F07800",
      strokeWidth: "1.5",
      strokeDasharray: "3 2"
    }), /*#__PURE__*/React.createElement("text", {
      x: "95",
      y: "70",
      fill: "#E2E8F0",
      fontSize: "9",
      fontWeight: "600",
      textAnchor: "middle"
    }, "MASTER BED"), /*#__PURE__*/React.createElement("text", {
      x: "175",
      y: "70",
      fill: "#E2E8F0",
      fontSize: "9",
      fontWeight: "600",
      textAnchor: "middle"
    }, "KITCHEN"), /*#__PURE__*/React.createElement("text", {
      x: "240",
      y: "62",
      fill: "#E2E8F0",
      fontSize: "9",
      fontWeight: "600",
      textAnchor: "middle"
    }, "BEDROOM 2"), /*#__PURE__*/React.createElement("text", {
      x: "240",
      y: "138",
      fill: "#E2E8F0",
      fontSize: "9",
      fontWeight: "600",
      textAnchor: "middle"
    }, "BEDROOM 3"), /*#__PURE__*/React.createElement("text", {
      x: "125",
      y: "145",
      fill: "#D9BC7A",
      fontSize: "10",
      fontWeight: "700",
      textAnchor: "middle"
    }, "LIVING & DINING HALL"), /*#__PURE__*/React.createElement("text", {
      x: "160",
      y: "16",
      fill: "#F07800",
      fontSize: "9",
      fontWeight: "700",
      textAnchor: "middle"
    }, plan ? `${plan.plotLength} FT × ${plan.plotWidth} FT` : "2D ARCHITECTURAL CAD LAYOUT"), /*#__PURE__*/React.createElement("text", {
      x: "160",
      y: "191",
      fill: "#94A3B8",
      fontSize: "8",
      textAnchor: "middle"
    }, plan ? `${plan.id} • ${plan.facing} Facing • Sample Preview` : "UdaanBase 2D Floor Planning")));
  }
  return /*#__PURE__*/React.createElement("div", {
    className: `relative w-full overflow-hidden flex items-center justify-center ${className}`,
    style: {
      background: `radial-gradient(circle at 75% 25%, rgba(240,120,0,0.22), transparent 55%), linear-gradient(180deg, ${palette.sky} 0%, #071630 100%)`
    }
  }, /*#__PURE__*/React.createElement("svg", {
    className: "w-full h-full max-w-md",
    viewBox: "0 0 360 220",
    fill: "none"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "295",
    cy: "48",
    r: "24",
    fill: "#F07800",
    fillOpacity: "0.22"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "0",
    y: "182",
    width: "360",
    height: "38",
    fill: "#0B1F42"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "20",
    y1: "182",
    x2: "340",
    y2: "182",
    stroke: "#D9BC7A",
    strokeOpacity: "0.4",
    strokeWidth: "1.5"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "65",
    y: "72",
    width: "135",
    height: "110",
    fill: palette.wall,
    stroke: "#D9BC7A",
    strokeOpacity: "0.4",
    strokeWidth: "1.5"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "55",
    y: "64",
    width: "155",
    height: "14",
    rx: "2",
    fill: palette.roof
  }), /*#__PURE__*/React.createElement("rect", {
    x: "195",
    y: "48",
    width: "95",
    height: "134",
    fill: "#0A192F",
    stroke: "#E9D9B0",
    strokeOpacity: "0.5",
    strokeWidth: "1.5"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "190",
    y: "42",
    width: "105",
    height: "10",
    rx: "2",
    fill: palette.accent
  }), /*#__PURE__*/React.createElement("rect", {
    x: "82",
    y: "92",
    width: "46",
    height: "36",
    rx: "2",
    fill: "#D9BC7A",
    fillOpacity: "0.22",
    stroke: "#D9BC7A",
    strokeWidth: "1.5"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "105",
    y1: "92",
    x2: "105",
    y2: "128",
    stroke: "#D9BC7A",
    strokeWidth: "1.2"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "75",
    y: "116",
    width: "112",
    height: "16",
    fill: "#D9BC7A",
    fillOpacity: "0.18",
    stroke: "#D9BC7A",
    strokeWidth: "1"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "85",
    y: "142",
    width: "34",
    height: "40",
    fill: "#F07800",
    fillOpacity: "0.85"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "135",
    y: "142",
    width: "46",
    height: "28",
    fill: "#D9BC7A",
    fillOpacity: "0.2",
    stroke: "#D9BC7A",
    strokeWidth: "1.2"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "215",
    y1: "62",
    x2: "215",
    y2: "172",
    stroke: palette.accent,
    strokeWidth: "2.5"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "224",
    y1: "62",
    x2: "224",
    y2: "172",
    stroke: palette.accent,
    strokeWidth: "2.5"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "233",
    y1: "62",
    x2: "233",
    y2: "172",
    stroke: palette.accent,
    strokeWidth: "2.5"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "248",
    y: "68",
    width: "28",
    height: "44",
    rx: "2",
    fill: "#D9BC7A",
    fillOpacity: "0.3",
    stroke: "#D9BC7A",
    strokeWidth: "1.2"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "248",
    y: "124",
    width: "28",
    height: "44",
    rx: "2",
    fill: "#2F6B57",
    fillOpacity: "0.35",
    stroke: "#E9D9B0",
    strokeWidth: "1.2"
  }), plan && /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("rect", {
    x: "14",
    y: "14",
    width: "84",
    height: "22",
    rx: "6",
    fill: "#0F1F1B",
    stroke: "#D9BC7A",
    strokeOpacity: "0.4"
  }), /*#__PURE__*/React.createElement("text", {
    x: "56",
    y: "28",
    fill: "#D9BC7A",
    fontSize: "10",
    fontWeight: "700",
    textAnchor: "middle"
  }, plan.id))));
}

// ========================================================================
// 4. MAIN APPLICATION COMPONENT
// ========================================================================
// Offer banner: set to false to remove it
const SHOW_OFFER_BANNER = true;
const h = React.createElement;
// 3D massing model that follows the calculator
function House3D({ l, w, floors }) {
  const [turn, setTurn] = useState(-35);
  const k = 150 / Math.max(l, w), x = l * k, z = w * k, n = Math.min(floors, 8), y = 30;
  const face = (cls, W, H, t) => h("i", { className: cls, style: { width: W, height: H, marginLeft: -W / 2, marginTop: -H / 2, transform: t } });
  return h("div", { className: "h3d" },
    h("div", { className: "h3d-scene" }, h("div", { className: "h3d-model", style: { transform: `rotateX(-25deg) rotateY(${turn}deg)` } },
      face("ground", x + 40, z + 40, `translateY(${n * y / 2}px) rotateX(90deg)`),
      Array.from({ length: n }, (_, i) => h("div", { key: i, className: "floor", style: { transform: `translateY(${(n / 2 - i - .5) * y}px)` } },
        face("wall", x, y, `translateZ(${z / 2}px)`), face("wall", x, y, `rotateY(180deg) translateZ(${z / 2}px)`),
        face("wall side", z, y, `rotateY(90deg) translateZ(${x / 2}px)`), face("wall side", z, y, `rotateY(-90deg) translateZ(${x / 2}px)`),
        face("roof", x, z, `translateY(${-y / 2}px) rotateX(90deg)`))))),
    h("input", { type: "range", min: -180, max: 180, value: turn, "aria-label": "Rotate 3D model", onChange: e => setTurn(+e.target.value) }),
    h("p", null, "Slide to rotate. Massing preview, not your final design."));
}
// Drag to compare floor plan and elevation
function Compare({ plan }) {
  const [v, setV] = useState(50);
  return h("div", { className: "cmp-wrap" }, h("h3", { className: "font-display" }, "Drag: Plan ↔ Elevation"),
    h("div", { className: "story-frame cmp" },
      h("img", { src: plan.image2D, alt: "Floor plan", className: "story-plan" }),
      h("img", { src: plan.image3D, alt: "3D elevation", className: "story-house", style: { clipPath: `inset(0 ${100 - v}% 0 0)` } }),
      h("i", { style: { left: v + "%" } }),
      h("input", { type: "range", value: v, "aria-label": "Compare plan and elevation", onChange: e => setV(+e.target.value) })));
}
function FilmStrip() {
  return h("div", { className: "film" }, h("div", { className: "ny-marquee-track" }, [...READY_MADE_PLANS, ...READY_MADE_PLANS].map((p, i) =>
    h("a", { key: i, href: "plan.html?plan=" + p.slug, tabIndex: i < 10 ? 0 : -1 }, h("img", { src: p.image3D, alt: p.name, loading: "lazy" }), h("span", null, p.plotLength, "×", p.plotWidth, " · ", p.facing)))));
}
function OfferBanner() {
  const items = ["Happy New Year 2027", "Up to 27% off custom plans", "Use code 2K27", "Tap to apply"];
  const run = [0, 1, 2, 3].flatMap(n => items.map(t => h("span", { key: n + t, className: "offer-item" }, t)));
  return h("a", { href: "custom-plan.html?coupon=2K27", className: "offer", "aria-label": "New Year 2027 offer: up to 27% off with code 2K27" }, h("div", { className: "ny-marquee-track", "aria-hidden": true }, run));
}
// Scroll scene: the house rises over its floor plan
function BuildStory() {
  const ref = useRef(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const r = ref.current.getBoundingClientRect();
      setP(Math.min(1, Math.max(0, -r.top / (r.height - innerHeight))));
    };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  const t = Math.min(1, Math.max(0, (p - .15) / .7));
  const step = t === 0 ? 0 : t < 1 ? 1 : 2;
  const steps = [["The Naksha", "Every home starts as lines: rooms, walls and light."], ["Walls rise", "The elevation grows from the ground up."], ["Your Ghar", "See how it can look before the first brick."]];
  return h("section", { ref, className: "story" }, h("div", { className: "story-pin" },
    h("div", { className: "story-text" }, h("h2", { className: "font-display" }, "From Naksha to Ghar"),
      steps.map((x, i) => h("div", { key: i, className: "story-step" + (i === step ? " on" : "") }, h("strong", null, x[0]), h("p", null, x[1])))),
    h("div", { className: "story-frame" },
      h("img", { src: "4-2d.jpg", alt: "Floor plan", className: "story-plan" }),
      h("img", { src: "4.jpg", alt: "3D elevation of the house", className: "story-house", style: { clipPath: `inset(${(1 - t) * 100}% 0 0 0)` } }),
      step === 1 && h("i", { className: "story-line", style: { top: `${(1 - t) * 100}%` } }))));
}
const withStory = page => {
  const k = React.Children.toArray(page.props.children);
  return h("div", null, k[0], h(FilmStrip), h(BuildStory), k.slice(1));
};
// Collects genuine reviews on WhatsApp
function ReviewForm() {
  const [stars, setStars] = useState(0);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const send = e => {
    e.preventDefault();
    const msg = `UdaanBase review\nName: ${name}\nRating: ${stars ? stars + "/5" : "not given"}\n${text}`;
    window.open(`${BRAND_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
  };
  return h("form", { onSubmit: send, className: "review-form" }, h("h3", { className: "font-display" }, "Rate your experience"),
    h("div", null, [1, 2, 3, 4, 5].map(n => h("button", { type: "button", key: n, className: "star" + (n <= stars ? " on" : ""), "aria-label": n + " stars", "aria-pressed": n === stars, onClick: () => setStars(n) }, "★"))),
    h("input", { required: true, placeholder: "Your name", value: name, onChange: e => setName(e.target.value) }),
    h("textarea", { required: true, rows: 4, placeholder: "Your honest feedback", value: text, onChange: e => setText(e.target.value) }),
    h("button", { type: "submit", className: "send" }, "Send on WhatsApp"));
}

// Unique title, description and canonical for each plan page
if (window.UB_PAGE === "ready-made-detail") {
  const plan = READY_MADE_PLANS.find(p => p.slug === new URLSearchParams(location.search).get("plan"));
  if (plan) {
    const title = `${plan.plotLength}x${plan.plotWidth} ${plan.facing} Facing House Plan (${plan.code}) | UdaanBase`;
    const url = "https://udaanbase-website.udaanbase.workers.dev/plan.html?plan=" + plan.slug;
    document.title = title;
    document.querySelector('link[rel="canonical"]').href = url;
    for (const [q, v] of [['meta[name="description"]', plan.description], ['meta[property="og:title"]', title], ['meta[property="og:description"]', plan.description], ['meta[property="og:url"]', url]]) document.querySelector(q).content = v;
  }
}
function App() {
  const [activePage, setActivePage] = useState(window.UB_PAGE);
  const [selectedPlanSlug, setSelectedPlanSlug] = useState(new URLSearchParams(location.search).get("plan") || READY_MADE_PLANS[0].slug);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Direct Code-Controlled Data (Admin panel hata diya gaya hai — sab kuchh upar config se edit hoga!)
  const packagesList = PACKAGES_DATA;
  const couponsList = COUPONS_CONFIG;
  const readyMadeList = READY_MADE_PLANS;
  const portfolioItems = PORTFOLIO_ITEMS;
  const reviewsList = REVIEWS_LIST;
  const siteImages = SITE_MEDIA;
  const [nyLeftToastVisible, setNyLeftToastVisible] = useState(true);
  const [nyCopied, setNyCopied] = useState(false);

  // Custom Plan Calculator State
  const [customForm, setCustomForm] = useState({
    customerName: "",
    length: "40",
    width: "30",
    facing: "East",
    customFacing: "",
    floorOption: "Ground Floor",
    customFloors: "6",
    requirements: "",
    packageId: new URLSearchParams(location.search).get("pkg") || "basic-2d"
  });
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponFeedback, setCouponFeedback] = useState(null);
  const [customFormError, setCustomFormError] = useState("");

  // Ready-Made Plan Detail State
  const [rmViewMode, setRmViewMode] = useState("3d");
  const [rmSelectedPkg, setRmSelectedPkg] = useState("2d-3d");
  const [rmCustomerName, setRmCustomerName] = useState("");
  const [rmError, setRmError] = useState("");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxZoom, setLightboxZoom] = useState(1);
  const [facingFilter, setFacingFilter] = useState("All");
  const [showcaseIndex, setShowcaseIndex] = useState(0);
  const [showcasePaused, setShowcasePaused] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [contactForm, setContactForm] = useState({
    name: "",
    phone: "",
    message: ""
  });
  const [contactError, setContactError] = useState("");
  const showcaseSlides = readyMadeList.slice(0, 4);
  useEffect(() => {
    if (showcasePaused || activePage !== "home" || showcaseSlides.length === 0) return;
    const timer = setInterval(() => {
      setShowcaseIndex(prev => (prev + 1) % showcaseSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [showcasePaused, activePage, showcaseSlides.length]);

  // Pricing Breakdown Calculation
  const pricingBreakdown = useMemo(() => {
    const pkg = packagesList.find(p => p.id === customForm.packageId) || packagesList[0] || PACKAGES_DATA[0];
    const validLength = Math.max(0, Number(customForm.length) || 0);
    const validWidth = Math.max(0, Number(customForm.width) || 0);
    const area = validLength * validWidth;
    const fullBase = Math.max(pkg.minPrice, area * pkg.rate);
    const basePrice = Math.min(pkg.maxPrice, fullBase);
    let totalFloors = 1;
    if (customForm.floorOption === "Ground Floor") totalFloors = 1;else if (customForm.floorOption === "G+1") totalFloors = 2;else if (customForm.floorOption === "G+2") totalFloors = 3;else if (customForm.floorOption === "G+3") totalFloors = 4;else if (customForm.floorOption === "G+4") totalFloors = 5;else if (customForm.floorOption === "Other") {
      totalFloors = Math.max(1, parseInt(customForm.customFloors, 10) || 1);
    }
    const additionalPercentage = Math.max(0, totalFloors - 2) * 10;
    const additionalFloorCharge = Math.round(basePrice * (additionalPercentage / 100));
    const adjustedPrice = basePrice + additionalFloorCharge;
    let appliedPercent = 0;
    let offerBase = fullBase;
    if (appliedCoupon) {
      if (appliedCoupon.type === "fixed") offerBase = fullBase - appliedCoupon.value;else {
        appliedPercent = Number(appliedCoupon.tiers?.[pkg.id] ?? appliedCoupon.value);
        offerBase = fullBase * (1 - appliedPercent / 100);
      }
    }
    const payBase = Math.max(0, Math.min(pkg.maxPrice, offerBase));
    const finalPrice = Math.round(payBase * (1 + additionalPercentage / 100));
    const discountAmount = Math.max(0, adjustedPrice - finalPrice);
    return {
      area,
      packageName: pkg.name,
      rate: pkg.rate,
      minPrice: pkg.minPrice,
      maxPrice: pkg.maxPrice,
      basePrice,
      totalFloors,
      additionalPercentage,
      additionalFloorCharge,
      adjustedPrice,
      discountAmount,
      appliedPercent,
      finalPrice
    };
  }, [customForm, appliedCoupon, packagesList]);
  useEffect(() => {
    if (appliedCoupon && appliedCoupon.minOrder && pricingBreakdown.adjustedPrice < appliedCoupon.minOrder) {
      setAppliedCoupon(null);
      setCouponFeedback({
        valid: false,
        message: `Coupon removed: Minimum order value of ₹${appliedCoupon.minOrder} is required.`
      });
    }
  }, [pricingBreakdown.adjustedPrice, appliedCoupon]);
  const handleApplyCoupon = () => {
    const code = (couponInput || "").trim().toUpperCase();
    if (!code) {
      setAppliedCoupon(null);
      setCouponFeedback({
        valid: false,
        message: "Please enter a coupon code."
      });
      return;
    }
    const builtIn2K27 = COUPONS_CONFIG.find(c => c.code === "2K27");
    const coupon = couponsList.find(c => c.code.toUpperCase() === code) || (code === "2K27" ? builtIn2K27 : null);
    if (!coupon) {
      setAppliedCoupon(null);
      setCouponFeedback({
        valid: false,
        message: "Invalid coupon code. Please check and try again."
      });
      return;
    }
    if (!coupon.active) {
      setAppliedCoupon(null);
      setCouponFeedback({
        valid: false,
        message: "This coupon code is currently inactive."
      });
      return;
    }
    if (coupon.expiresAt && new Date(coupon.expiresAt) < new Date()) {
      setAppliedCoupon(null);
      setCouponFeedback({
        valid: false,
        message: "This coupon code has expired."
      });
      return;
    }
    if (coupon.minOrder && pricingBreakdown.adjustedPrice < Number(coupon.minOrder)) {
      setAppliedCoupon(null);
      setCouponFeedback({
        valid: false,
        message: `Minimum order value of ₹${coupon.minOrder} required for this coupon.`
      });
      return;
    }
    setAppliedCoupon(coupon);
    if (coupon.type === "tiered-package") {
      setCouponFeedback({
        valid: true,
        message: `🎉 Happy New Year 2027! Code "2K27" applied — Discount price breakdown me dikh raha hai.`
      });
    } else {
      setCouponFeedback({
        valid: true,
        message: `Coupon "${coupon.code}" applied successfully!`
      });
    }
  };
  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponInput("");
    setCouponFeedback(null);
  };
  const handleCustomWhatsAppSubmit = e => {
    e.preventDefault();
    setCustomFormError("");
    if (!customForm.customerName.trim()) {
      setCustomFormError("Please enter your name before continuing to WhatsApp.");
      return;
    }
    const l = Number(customForm.length);
    const w = Number(customForm.width);
    if (!l || l <= 0 || !w || w <= 0) {
      setCustomFormError("Please enter valid plot length and width in feet.");
      return;
    }
    if (customForm.facing === "Other" && !customForm.customFacing.trim()) {
      setCustomFormError("Please specify your plot facing direction.");
      return;
    }
    if (customForm.floorOption === "Other") {
      const fCount = parseInt(customForm.customFloors, 10);
      if (!fCount || fCount < 1) {
        setCustomFormError("Please enter a valid number of floors (minimum 1).");
        return;
      }
    }
    const resolvedFacing = customForm.facing === "Other" ? customForm.customFacing.trim() : customForm.facing;
    const resolvedFloorsLabel = customForm.floorOption === "Other" ? `Other (${pricingBreakdown.totalFloors} Floors)` : customForm.floorOption;
    const url = buildCustomWhatsAppUrl({
      customerName: customForm.customerName.trim(),
      length: l,
      width: w,
      area: pricingBreakdown.area,
      facing: resolvedFacing,
      floorsLabel: resolvedFloorsLabel,
      requirements: customForm.requirements,
      packageName: pricingBreakdown.packageName,
      basePrice: pricingBreakdown.basePrice,
      additionalFloorCharge: pricingBreakdown.additionalFloorCharge,
      discountAmount: pricingBreakdown.discountAmount,
      finalPrice: pricingBreakdown.finalPrice
    });
    window.open(url, "_blank", "noopener,noreferrer");
  };
  const handleSelectPackageFromHome = id => {
    location.href = "custom-plan.html?pkg=" + id;
  };
  const navigateTo = (page, slug = null) => {
    const file = page === "home" ? "index" : page === "ready-made-detail" ? "plan" : page;
    location.href = file + ".html" + (slug ? "?plan=" + encodeURIComponent(slug) : "");
  };
  useEffect(() => {
    const c = COUPONS_CONFIG[0];
    if (new URLSearchParams(location.search).get("coupon") === c.code && c.active) {
      setCouponInput(c.code);
      setAppliedCoupon(c);
      setCouponFeedback({
        valid: true,
        message: "Code " + c.code + " applied. Discount price breakdown me dikh raha hai."
      });
    }
  }, []);
  const NAV_ITEMS = [{
    id: "home",
    label: "Home"
  }, {
    id: "custom-plan",
    label: "Get Your Custom Plan"
  }, {
    id: "ready-made-plans",
    label: "Explore Ready-Made Plans"
  }, {
    id: "services",
    label: "Our Services"
  }, {
    id: "portfolio",
    label: "Our Portfolio"
  }, {
    id: "how-it-works",
    label: "How It Works"
  }, {
    id: "reviews",
    label: "Customer Reviews"
  }, {
    id: "faqs",
    label: "FAQs"
  }, {
    id: "contact",
    label: "Contact Us"
  }, {
    id: "terms-and-conditions",
    label: "Terms & Conditions"
  }];

  // ======================================================================
  // FLOATING GLASS HEADER
  // ======================================================================
  const renderHeader = () => /*#__PURE__*/React.createElement("header", {
    className: "sticky top-0 z-40 px-3 sm:px-6 pt-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-7xl mx-auto glass-dark rounded-2xl border border-sky-400/25 shadow-[0_15px_40px_-10px_rgba(0,0,0,0.75)] px-4 sm:px-6 h-16 flex items-center justify-between gap-3"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => navigateTo("home"),
    className: "text-left focus:outline-none"
  }, /*#__PURE__*/React.createElement(UdaanBaseLogo, {
    lightText: true
  })), /*#__PURE__*/React.createElement("nav", {
    className: "hidden xl:flex items-center gap-1"
  }, NAV_ITEMS.slice(0, 7).map(item => {
    const isActive = activePage === item.id;
    return /*#__PURE__*/React.createElement("button", {
      type: "button",
      key: item.id,
      onClick: () => navigateTo(item.id),
      className: `px-3 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${isActive ? "bg-sky-400/20 text-sky-300 border border-sky-400/40 shadow-[0_0_15px_rgba(217,188,122,0.25)]" : "text-slate-300 hover:text-white hover:bg-white/10"}`
    }, item.label);
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setMobileMenuOpen(!mobileMenuOpen),
    className: "px-3 py-2 rounded-xl text-xs font-bold text-slate-300 hover:text-white hover:bg-white/10 flex items-center gap-1"
  }, /*#__PURE__*/React.createElement("span", null, "More"), /*#__PURE__*/React.createElement(LucideIcon, {
    name: "chevron-down",
    className: "w-3.5 h-3.5"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2.5"
  }, /*#__PURE__*/React.createElement("a", {
    href: BRAND_CONFIG.contact.whatsappUrl,
    target: "_blank",
    rel: "noopener noreferrer",
    className: "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold shadow-[0_0_20px_rgba(37,211,102,0.45)] transition-transform hover:-translate-y-0.5"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "phone",
    className: "w-3.5 h-3.5"
  }), /*#__PURE__*/React.createElement("span", {
    className: "hidden sm:inline"
  }, "WhatsApp")), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setMobileMenuOpen(!mobileMenuOpen),
    "aria-label": "Toggle Menu",
    className: "xl:hidden p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: mobileMenuOpen ? "x" : "menu",
    className: "w-5 h-5"
  })))), mobileMenuOpen && /*#__PURE__*/React.createElement("div", {
    className: "max-w-7xl mx-auto mt-2 glass-dark rounded-2xl border border-sky-400/25 shadow-2xl p-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2"
  }, NAV_ITEMS.map(item => {
    const isActive = activePage === item.id;
    return /*#__PURE__*/React.createElement("button", {
      type: "button",
      key: item.id,
      onClick: () => navigateTo(item.id),
      className: `w-full px-3.5 py-2.5 rounded-xl text-left text-xs font-bold transition-colors flex items-center justify-between ${isActive ? "bg-[#2F6B57] text-white" : "bg-white/5 text-slate-200 hover:bg-white/15"}`
    }, /*#__PURE__*/React.createElement("span", null, item.label), /*#__PURE__*/React.createElement(LucideIcon, {
      name: "arrow-right",
      className: "w-3.5 h-3.5 opacity-70"
    }));
  }))));

  // ======================================================================
  // CUSTOM PLAN CALCULATOR — DRAMATIC STUDIO COCKPIT
  // ======================================================================
  const renderCustomPlanPage = () => {
    const plotL = Math.max(10, Math.min(100, Number(customForm.length) || 40));
    const plotW = Math.max(10, Math.min(100, Number(customForm.width) || 30));
    const maxDim = Math.max(plotL, plotW);
    const boxW = Math.round(plotL / maxDim * 180);
    const boxH = Math.round(plotW / maxDim * 120);
    return /*#__PURE__*/React.createElement("section", {
      className: "relative py-12 sm:py-16 min-h-[85vh] bg-[#0F1F1B] bg-blueprint-grid overflow-hidden"
    }, /*#__PURE__*/React.createElement("div", {
      className: "absolute top-20 left-10 w-72 h-72 bg-[#2F6B57]/25 rounded-full blur-[120px] pointer-events-none"
    }), /*#__PURE__*/React.createElement("div", {
      className: "absolute bottom-20 right-10 w-80 h-80 bg-[#F07800]/20 rounded-full blur-[130px] pointer-events-none"
    }), /*#__PURE__*/React.createElement("div", {
      className: "relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    }, /*#__PURE__*/React.createElement(MotionReveal, {
      className: "mb-10 text-center max-w-3xl mx-auto"
    }, /*#__PURE__*/React.createElement("span", {
      className: "inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 text-xs font-bold uppercase tracking-widest mb-4"
    }, /*#__PURE__*/React.createElement(LucideIcon, {
      name: "sliders",
      className: "w-3.5 h-3.5 text-[#F07800]"
    }), " Live Architectural Studio Calculator"), /*#__PURE__*/React.createElement("h1", {
      className: "font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
    }, "Design Your ", /*#__PURE__*/React.createElement("span", {
      className: "text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-[#F07800]"
    }, "Custom House Plan")), /*#__PURE__*/React.createElement("p", {
      className: "mt-3 text-slate-300 text-sm sm:text-base"
    }, "Adjust your plot dimensions below to watch your blueprint scale in real time with instant transparent pricing.")), /*#__PURE__*/React.createElement("div", {
      className: "grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
    }, /*#__PURE__*/React.createElement(MotionReveal, {
      delay: 60,
      className: "lg:col-span-7"
    }, /*#__PURE__*/React.createElement("form", {
      onSubmit: handleCustomWhatsAppSubmit,
      className: "glass-dark rounded-3xl p-6 sm:p-8 space-y-6"
    }, customFormError && /*#__PURE__*/React.createElement("div", {
      className: "p-3.5 rounded-xl bg-red-500/20 border border-red-400/40 text-xs font-bold text-red-200 flex items-center gap-2"
    }, /*#__PURE__*/React.createElement(LucideIcon, {
      name: "alert-circle",
      className: "w-4 h-4"
    }), /*#__PURE__*/React.createElement("span", null, customFormError)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
      className: "block text-xs font-bold uppercase tracking-wider text-sky-300 mb-1.5"
    }, "1. Customer Name ", /*#__PURE__*/React.createElement("span", {
      className: "text-[#F07800]"
    }, "*")), /*#__PURE__*/React.createElement("input", {
      type: "text",
      required: true,
      placeholder: "Enter your full name",
      value: customForm.customerName,
      onChange: e => setCustomForm({
        ...customForm,
        customerName: e.target.value
      }),
      className: "w-full px-4 py-3 rounded-xl bg-[#0B1815] border border-sky-400/30 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400"
    })), /*#__PURE__*/React.createElement("div", {
      className: "grid grid-cols-1 sm:grid-cols-2 gap-4"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
      className: "block text-xs font-bold uppercase tracking-wider text-sky-300 mb-1.5"
    }, "2. Plot Length (Feet) ", /*#__PURE__*/React.createElement("span", {
      className: "text-[#F07800]"
    }, "*")), /*#__PURE__*/React.createElement("input", {
      type: "number",
      min: "1",
      step: "any",
      required: true,
      value: customForm.length,
      onChange: e => setCustomForm({
        ...customForm,
        length: e.target.value
      }),
      className: "w-full px-4 py-3 rounded-xl bg-[#0B1815] border border-sky-400/30 text-white text-sm font-bold focus:outline-none focus:ring-2 focus:ring-sky-400"
    })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
      className: "block text-xs font-bold uppercase tracking-wider text-sky-300 mb-1.5"
    }, "3. Plot Width (Feet) ", /*#__PURE__*/React.createElement("span", {
      className: "text-[#F07800]"
    }, "*")), /*#__PURE__*/React.createElement("input", {
      type: "number",
      min: "1",
      step: "any",
      required: true,
      value: customForm.width,
      onChange: e => setCustomForm({
        ...customForm,
        width: e.target.value
      }),
      className: "w-full px-4 py-3 rounded-xl bg-[#0B1815] border border-sky-400/30 text-white text-sm font-bold focus:outline-none focus:ring-2 focus:ring-sky-400"
    }))), /*#__PURE__*/React.createElement("div", {
      className: "grid grid-cols-1 sm:grid-cols-2 gap-4"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
      className: "block text-xs font-bold uppercase tracking-wider text-sky-300 mb-1.5"
    }, "4. Plot Facing"), /*#__PURE__*/React.createElement("select", {
      value: customForm.facing,
      onChange: e => setCustomForm({
        ...customForm,
        facing: e.target.value
      }),
      className: "w-full px-4 py-3 rounded-xl bg-[#0B1815] border border-sky-400/30 text-white text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-sky-400"
    }, ["North", "South", "East", "West", "Other"].map(dir => /*#__PURE__*/React.createElement("option", {
      key: dir,
      value: dir,
      className: "bg-[#0B1815] text-white"
    }, dir))), customForm.facing === "Other" && /*#__PURE__*/React.createElement("input", {
      type: "text",
      required: true,
      placeholder: "Specify facing direction (e.g., North-East)",
      value: customForm.customFacing,
      onChange: e => setCustomForm({
        ...customForm,
        customFacing: e.target.value
      }),
      className: "mt-2.5 w-full px-4 py-2.5 rounded-xl bg-[#0B1815] border border-sky-400/30 text-white text-sm focus:outline-none focus:ring-2 focus:ring-sky-400"
    })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
      className: "block text-xs font-bold uppercase tracking-wider text-sky-300 mb-1.5"
    }, "5. Number of Floors"), /*#__PURE__*/React.createElement("select", {
      value: customForm.floorOption,
      onChange: e => setCustomForm({
        ...customForm,
        floorOption: e.target.value
      }),
      className: "w-full px-4 py-3 rounded-xl bg-[#0B1815] border border-sky-400/30 text-white text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-sky-400"
    }, ["Ground Floor", "G+1", "G+2", "G+3", "G+4", "Other"].map(fl => /*#__PURE__*/React.createElement("option", {
      key: fl,
      value: fl,
      className: "bg-[#0B1815] text-white"
    }, fl))), customForm.floorOption === "Other" && /*#__PURE__*/React.createElement("input", {
      type: "number",
      min: "1",
      step: "1",
      required: true,
      placeholder: "Total number of floors (e.g., 6)",
      value: customForm.customFloors,
      onChange: e => setCustomForm({
        ...customForm,
        customFloors: e.target.value
      }),
      className: "mt-2.5 w-full px-4 py-2.5 rounded-xl bg-[#0B1815] border border-sky-400/30 text-white text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-sky-400"
    }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
      className: "block text-xs font-bold uppercase tracking-wider text-sky-300 mb-2"
    }, "7. Select Package"), /*#__PURE__*/React.createElement("div", {
      className: "grid grid-cols-1 sm:grid-cols-3 gap-3"
    }, packagesList.map(pkg => {
      const selected = customForm.packageId === pkg.id;
      return /*#__PURE__*/React.createElement("button", {
        type: "button",
        key: pkg.id,
        onClick: () => setCustomForm({
          ...customForm,
          packageId: pkg.id
        }),
        className: `p-4 rounded-2xl border-2 text-left transition-all ${selected ? "border-[#F07800] bg-[#F07800]/15 shadow-[0_0_25px_rgba(240,120,0,0.3)] scale-[1.02]" : "border-white/10 bg-white/5 hover:border-sky-400/50"}`
      }, pkg.popular && /*#__PURE__*/React.createElement("span", {
        className: "inline-block px-2 py-0.5 rounded-full bg-[#F07800] text-white text-[10px] font-extrabold uppercase mb-1.5"
      }, "Popular"), /*#__PURE__*/React.createElement("div", {
        className: "text-sm font-extrabold text-white"
      }, pkg.name), /*#__PURE__*/React.createElement("div", {
        className: "text-base font-extrabold text-sky-400 mt-1"
      }, "\u20B9", pkg.rate, "/sq.ft."), /*#__PURE__*/React.createElement("div", {
        className: "text-[11px] text-slate-400 mt-0.5"
      }, "\u20B9", pkg.minPrice.toLocaleString('en-IN'), " \u2013 \u20B9", pkg.maxPrice.toLocaleString('en-IN')));
    }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
      className: "block text-xs font-bold uppercase tracking-wider text-sky-300 mb-1.5"
    }, "6. Special Requirements (Optional)"), /*#__PURE__*/React.createElement("textarea", {
      rows: 3,
      placeholder: "Share any parking preference, open courtyard idea, staircase placement, or notes...",
      value: customForm.requirements,
      onChange: e => setCustomForm({
        ...customForm,
        requirements: e.target.value
      }),
      className: "w-full px-4 py-3 rounded-xl bg-[#0B1815] border border-sky-400/30 text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400"
    })), /*#__PURE__*/React.createElement("div", {
      className: "p-4 rounded-2xl bg-[#0B1815]/80 border border-sky-400/20 space-y-2.5"
    }, /*#__PURE__*/React.createElement("label", {
      className: "flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white"
    }, /*#__PURE__*/React.createElement(LucideIcon, {
      name: "tag",
      className: "w-3.5 h-3.5 text-[#F07800]"
    }), " Promotional Coupon Code"), /*#__PURE__*/React.createElement("div", {
      className: "flex flex-col sm:flex-row gap-2"
    }, /*#__PURE__*/React.createElement("input", {
      type: "text",
      placeholder: "Enter coupon code",
      value: couponInput,
      onChange: e => setCouponInput(e.target.value),
      className: "flex-1 px-4 py-2.5 rounded-xl bg-[#142A24] border border-sky-400/30 text-white text-sm uppercase focus:outline-none focus:ring-2 focus:ring-sky-400"
    }), appliedCoupon ? /*#__PURE__*/React.createElement("button", {
      type: "button",
      onClick: handleRemoveCoupon,
      className: "px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold"
    }, "Remove Coupon") : /*#__PURE__*/React.createElement("button", {
      type: "button",
      onClick: handleApplyCoupon,
      className: "px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-[#0F1F1B] text-xs font-extrabold"
    }, "Apply Coupon")), couponFeedback && /*#__PURE__*/React.createElement("p", {
      className: `text-xs font-semibold ${couponFeedback.valid ? "text-emerald-400" : "text-red-400"}`
    }, couponFeedback.message)), /*#__PURE__*/React.createElement("button", {
      type: "submit",
      className: "btn-shimmer w-full py-4 px-6 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-extrabold text-base shadow-[0_10px_30px_rgba(37,211,102,0.4)] flex items-center justify-center gap-2.5 transition-all hover:-translate-y-0.5"
    }, /*#__PURE__*/React.createElement(LucideIcon, {
      name: "phone",
      className: "w-5 h-5"
    }), /*#__PURE__*/React.createElement("span", null, "Continue to WhatsApp")))), /*#__PURE__*/React.createElement(MotionReveal, {
      delay: 140,
      className: "lg:col-span-5"
    }, /*#__PURE__*/React.createElement("div", {
      className: "glass-dark rounded-3xl p-6 sm:p-8 border border-sky-400/30 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.8)] space-y-5 sticky top-24"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center justify-between border-b border-white/10 pb-4"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
      className: "text-[11px] font-bold uppercase tracking-widest text-[#F07800]"
    }, "Live Blueprint Estimate"), /*#__PURE__*/React.createElement("h2", {
      className: "font-display text-xl font-extrabold text-white"
    }, "Price Breakdown")), /*#__PURE__*/React.createElement("span", {
      className: "px-3.5 py-1.5 rounded-xl bg-sky-500/20 border border-sky-400/35 text-sky-300 text-xs font-extrabold"
    }, pricingBreakdown.area.toLocaleString('en-IN'), " sq.ft.")), /*#__PURE__*/React.createElement(House3D, {l: plotL, w: plotW, floors: pricingBreakdown.totalFloors}), React.createElement("div", {
      className: "rounded-2xl bg-[#0B1815] border border-sky-400/20 p-4 flex flex-col items-center justify-center min-h-[175px]"
    }, /*#__PURE__*/React.createElement("div", {
      className: "text-[10px] font-mono text-sky-300/80 mb-2 uppercase tracking-widest"
    }, "Live Plot Preview \u2022 ", customForm.facing === "Other" ? customForm.customFacing || "Custom" : customForm.facing, " Facing"), /*#__PURE__*/React.createElement("div", {
      className: "relative border-2 border-sky-400 bg-sky-500/15 rounded-lg flex items-center justify-center transition-all duration-300 shadow-[0_0_25px_rgba(217,188,122,0.25)]",
      style: {
        width: `${boxW}px`,
        height: `${boxH}px`
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "text-center"
    }, /*#__PURE__*/React.createElement("div", {
      className: "text-xs font-extrabold text-white"
    }, customForm.length || 0, "\xD7", customForm.width || 0, " ft"), /*#__PURE__*/React.createElement("div", {
      className: "text-[10px] text-[#F07800] font-bold"
    }, pricingBreakdown.totalFloors, " Floor", pricingBreakdown.totalFloors > 1 ? "s" : "")))), /*#__PURE__*/React.createElement("div", {
      className: "space-y-3 text-sm"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex justify-between text-slate-300"
    }, /*#__PURE__*/React.createElement("span", null, "Plot Area"), /*#__PURE__*/React.createElement("strong", {
      className: "text-white"
    }, pricingBreakdown.area.toLocaleString('en-IN'), " sq.ft.")), /*#__PURE__*/React.createElement("div", {
      className: "flex justify-between text-slate-300"
    }, /*#__PURE__*/React.createElement("span", null, "Selected Package"), /*#__PURE__*/React.createElement("strong", {
      className: "text-sky-300 text-right"
    }, pricingBreakdown.packageName)), /*#__PURE__*/React.createElement("div", {
      className: "flex justify-between text-slate-300"
    }, /*#__PURE__*/React.createElement("span", null, "Base Price (\u20B9", pricingBreakdown.rate, "/sq.ft.)"), /*#__PURE__*/React.createElement("strong", {
      className: "text-white"
    }, "\u20B9", pricingBreakdown.basePrice.toLocaleString('en-IN'))), /*#__PURE__*/React.createElement("div", {
      className: "flex justify-between text-slate-300"
    }, /*#__PURE__*/React.createElement("span", null, "Additional Floor Charge", " ", pricingBreakdown.additionalPercentage > 0 ? `(+${pricingBreakdown.additionalPercentage}%)` : "(0%)"), /*#__PURE__*/React.createElement("strong", {
      className: "text-white"
    }, "\u20B9", pricingBreakdown.additionalFloorCharge.toLocaleString('en-IN'))), appliedCoupon && pricingBreakdown.discountAmount === 0 && React.createElement("p", {className: "text-xs text-slate-400"}, "Offer applied on the full area price. It is still above the package maximum, so you pay the maximum."), pricingBreakdown.discountAmount > 0 && /*#__PURE__*/React.createElement("div", {
      className: "flex justify-between text-emerald-400 font-bold"
    }, /*#__PURE__*/React.createElement("span", null, "Coupon (", appliedCoupon?.code, "", ")"), /*#__PURE__*/React.createElement("span", null, "-\u20B9", pricingBreakdown.discountAmount.toLocaleString('en-IN')))), /*#__PURE__*/React.createElement("div", {
      className: "pt-4 border-t border-white/15 flex items-baseline justify-between"
    }, /*#__PURE__*/React.createElement("span", {
      className: "text-sm font-extrabold text-slate-200 uppercase tracking-wide"
    }, "Final Estimate"), /*#__PURE__*/React.createElement("span", {
      className: "font-display text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-[#F07800]"
    }, /*#__PURE__*/React.createElement(AnimatedPrice, {
      value: pricingBreakdown.finalPrice
    }))), /*#__PURE__*/React.createElement("div", {
      className: "p-3.5 rounded-2xl bg-white/5 border border-white/10 text-xs text-slate-300 space-y-1.5"
    }, /*#__PURE__*/React.createElement("p", {
      className: "font-bold text-white"
    }, "Included with Custom Plans:"), /*#__PURE__*/React.createElement("p", null, "\u2022 First 2 revisions free \u2022 No hidden charges"), /*#__PURE__*/React.createElement("p", null, "\u2022 Direct confirmation on WhatsApp (", BRAND_CONFIG.contact.whatsappDisplay, ")")))))));
  };

  // ======================================================================
  // READY-MADE PLANS PAGE
  // ======================================================================
  const renderReadyMadePlansPage = () => {
    const filteredPlans = facingFilter === "All" ? readyMadeList : readyMadeList.filter(p => p.facing === facingFilter);
    return /*#__PURE__*/React.createElement("section", {
      className: "py-12 sm:py-16 bg-[#0F1F1B] bg-blueprint-grid min-h-[85vh]"
    }, /*#__PURE__*/React.createElement("div", {
      className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    }, /*#__PURE__*/React.createElement(MotionReveal, {
      className: "flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
      className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F07800]/15 border border-[#F07800]/30 text-[#F07800] text-xs font-bold uppercase tracking-wider mb-3"
    }, /*#__PURE__*/React.createElement(LucideIcon, {
      name: "home",
      className: "w-3.5 h-3.5"
    }), " Fixed Price Collection"), /*#__PURE__*/React.createElement("h1", {
      className: "font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
    }, "Explore Ready-Made Plans"), /*#__PURE__*/React.createElement("p", {
      className: "mt-2 text-slate-300 max-w-2xl text-sm sm:text-base"
    }, "Pre-designed, Vastu-conscious plans available for immediate WhatsApp ordering with express 24-hour delivery.")), /*#__PURE__*/React.createElement("div", {
      className: "flex flex-wrap items-center gap-2"
    }, ["All", "East", "North", "West", "South"].map(dir => /*#__PURE__*/React.createElement("button", {
      key: dir,
      onClick: () => setFacingFilter(dir),
      className: `px-4 py-2 rounded-xl text-xs font-bold transition-all ${facingFilter === dir ? "bg-sky-500 text-[#0F1F1B] shadow-[0_0_20px_rgba(217,188,122,0.45)] scale-105" : "bg-white/5 text-slate-200 border border-white/15 hover:border-sky-400"}`
    }, dir === "All" ? "All Facings" : `${dir} Facing`)))), /*#__PURE__*/React.createElement("div", {
      className: "mb-8 p-4 rounded-2xl bg-[#F07800]/10 border border-[#F07800]/30 flex items-center gap-3 text-amber-100 text-xs sm:text-sm"
    }, /*#__PURE__*/React.createElement(LucideIcon, {
      name: "info",
      className: "w-5 h-5 text-[#F07800]"
    }), /*#__PURE__*/React.createElement("span", {
      className: "font-medium"
    }, "Ready-made designs are available as shown. Need customization?", " ", /*#__PURE__*/React.createElement("button", {
      onClick: () => navigateTo("custom-plan"),
      className: "underline font-bold text-sky-400"
    }, "Switch to Custom House Plan"), ".")), /*#__PURE__*/React.createElement("div", {
      className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
    }, filteredPlans.map((plan, idx) => /*#__PURE__*/React.createElement(MotionReveal, {
      key: plan.id,
      delay: idx % 6 * 60
    }, /*#__PURE__*/React.createElement("div", {
      className: "h-full glass-dark glass-card-hover rounded-2xl overflow-hidden flex flex-col justify-between group"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "relative overflow-hidden bg-[#0B1815]"
    }, /*#__PURE__*/React.createElement("div", {
      className: "transition-transform duration-500 group-hover:scale-105"
    }, /*#__PURE__*/React.createElement(ArchitecturalVisual, {
      type: "3d",
      plan: plan,
      className: "aspect-[9/16] max-h-[420px]"
    })), /*#__PURE__*/React.createElement("span", {
      className: "absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-[#0F1F1B]/85 backdrop-blur-md border border-sky-400/30 text-sky-300 text-xs font-bold"
    }, plan.facing, " Facing")), /*#__PURE__*/React.createElement("div", {
      className: "p-5"
    }, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center justify-between text-xs font-bold text-sky-400 mb-1"
    }, /*#__PURE__*/React.createElement("span", null, plan.id), /*#__PURE__*/React.createElement("span", null, plan.floors)), /*#__PURE__*/React.createElement("h3", {
      className: "text-lg font-extrabold text-white group-hover:text-sky-300 transition-colors"
    }, plan.name), /*#__PURE__*/React.createElement("p", {
      className: "text-xs text-slate-400 mt-1"
    }, "Plot: ", /*#__PURE__*/React.createElement("strong", {
      className: "text-white"
    }, plan.plotLength, " ft \xD7 ", plan.plotWidth, " ft"), " (", plan.plotLength * plan.plotWidth, " sq.ft.)"), /*#__PURE__*/React.createElement("p", {
      className: "text-xs text-slate-300 mt-2.5 line-clamp-2"
    }, plan.description))), /*#__PURE__*/React.createElement("div", {
      className: "px-5 pb-5 pt-3 border-t border-white/10 flex items-center justify-between"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
      className: "text-[11px] text-slate-400 block"
    }, "Starting from"), /*#__PURE__*/React.createElement("span", {
      className: "text-xl font-extrabold text-[#F07800]"
    }, "\u20B9", plan.price2D.toLocaleString('en-IN'))), /*#__PURE__*/React.createElement("button", {
      onClick: () => {
        setRmViewMode("3d");
        setRmSelectedPkg("2d-3d");
        setRmError("");
        navigateTo("ready-made-detail", plan.slug);
      },
      className: "px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-[#0F1F1B] text-xs font-extrabold transition-colors flex items-center gap-1.5"
    }, /*#__PURE__*/React.createElement("span", null, "View Details"), /*#__PURE__*/React.createElement(LucideIcon, {
      name: "arrow-right",
      className: "w-3.5 h-3.5"
    })))))))));
  };

  // ======================================================================
  // READY-MADE PLAN DETAIL PAGE
  // ======================================================================
  const renderReadyMadeDetailPage = () => {
    const plan = readyMadeList.find(p => p.slug === selectedPlanSlug) || readyMadeList[0];
    const pkgOptions = [{
      id: "2d",
      label: "Only 2D Plan",
      price: plan.price2D,
      desc: "2D Floor Layout PDF with dimensions"
    }, {
      id: "2d-3d",
      label: "2D + 3D Elevation",
      price: plan.price2D3D,
      desc: "2D Floor Plan + 3D Front Exterior Render"
    }, {
      id: "complete",
      label: "2D + 3D + Structural Drawings",
      price: plan.priceComplete,
      desc: "Complete construction-ready structural set"
    }];
    const activeOption = pkgOptions.find(o => o.id === rmSelectedPkg) || pkgOptions[1];
    const handleReadyMadeOrder = e => {
      e.preventDefault();
      setRmError("");
      if (!rmCustomerName.trim()) {
        setRmError("Please enter your name before continuing to WhatsApp.");
        return;
      }
      const url = buildReadyMadeWhatsAppUrl({
        customerName: rmCustomerName.trim(),
        planId: plan.id,
        designName: plan.name,
        dimensions: `${plan.plotLength} ft × ${plan.plotWidth} ft`,
        facing: plan.facing,
        packageName: activeOption.label,
        price: activeOption.price
      });
      window.open(url, "_blank", "noopener,noreferrer");
    };
    return /*#__PURE__*/React.createElement("section", {
      className: "py-10 sm:py-14 bg-[#0F1F1B] bg-blueprint-grid min-h-[85vh]"
    }, /*#__PURE__*/React.createElement("div", {
      className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => navigateTo("ready-made-plans"),
      className: "inline-flex items-center gap-1.5 text-sm font-bold text-sky-400 hover:underline mb-6"
    }, /*#__PURE__*/React.createElement(LucideIcon, {
      name: "chevron-left",
      className: "w-4 h-4"
    }), " Back to Ready-Made Plans"), /*#__PURE__*/React.createElement("div", {
      className: "grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
    }, /*#__PURE__*/React.createElement(MotionReveal, {
      className: "lg:col-span-7 space-y-4"
    }, /*#__PURE__*/React.createElement("div", {
      className: "glass-dark rounded-2xl overflow-hidden"
    }, /*#__PURE__*/React.createElement("div", {
      className: "p-3 sm:p-4 bg-white/5 border-b border-white/10 flex flex-wrap items-center justify-between gap-3"
    }, /*#__PURE__*/React.createElement("div", {
      className: "inline-flex rounded-xl bg-[#0B1815] p-1 border border-white/10"
    }, /*#__PURE__*/React.createElement("button", {
      type: "button",
      onClick: () => setRmViewMode("3d"),
      className: `px-4 py-2 rounded-lg text-xs font-bold transition-all ${rmViewMode === "3d" ? "bg-sky-500 text-[#0F1F1B]" : "text-slate-300"}`
    }, "3D Front Elevation"), /*#__PURE__*/React.createElement("button", {
      type: "button",
      onClick: () => setRmViewMode("2d"),
      className: `px-4 py-2 rounded-lg text-xs font-bold transition-all ${rmViewMode === "2d" ? "bg-sky-500 text-[#0F1F1B]" : "text-slate-300"}`
    }, "2D Floor Plan")), /*#__PURE__*/React.createElement("button", {
      type: "button",
      onClick: () => {
        setLightboxZoom(1);
        setLightboxOpen(true);
      },
      className: "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 text-xs font-bold text-white hover:border-sky-400"
    }, /*#__PURE__*/React.createElement(LucideIcon, {
      name: "maximize-2",
      className: "w-3.5 h-3.5 text-sky-400"
    }), /*#__PURE__*/React.createElement("span", null, "Fullscreen / Zoom"))), /*#__PURE__*/React.createElement("div", {
      onClick: () => {
        setLightboxZoom(1);
        setLightboxOpen(true);
      },
      className: "cursor-zoom-in flex justify-center bg-[#0B1815] p-3"
    }, /*#__PURE__*/React.createElement("div", {
      className: "w-full max-w-[360px] rounded-2xl overflow-hidden border border-sky-400/20"
    }, /*#__PURE__*/React.createElement(ArchitecturalVisual, {
      type: rmViewMode,
      plan: plan,
      className: "aspect-[9/16]"
    }))), /*#__PURE__*/React.createElement("div", {
      className: "p-4 bg-[#0B1815]/80 border-t border-white/10 grid grid-cols-2 gap-3"
    }, /*#__PURE__*/React.createElement("button", {
      type: "button",
      onClick: () => setRmViewMode("3d"),
      className: `rounded-xl overflow-hidden border-2 text-left transition-all ${rmViewMode === "3d" ? "border-sky-400 ring-2 ring-sky-400/30" : "border-white/10 opacity-75"}`
    }, /*#__PURE__*/React.createElement(ArchitecturalVisual, {
      type: "3d",
      plan: plan,
      className: "aspect-[9/16] max-h-40"
    }), /*#__PURE__*/React.createElement("div", {
      className: "px-2.5 py-1.5 text-[11px] font-bold text-white bg-white/5"
    }, "3D Front Elevation")), /*#__PURE__*/React.createElement("button", {
      type: "button",
      onClick: () => setRmViewMode("2d"),
      className: `rounded-xl overflow-hidden border-2 text-left transition-all ${rmViewMode === "2d" ? "border-sky-400 ring-2 ring-sky-400/30" : "border-white/10 opacity-75"}`
    }, /*#__PURE__*/React.createElement(ArchitecturalVisual, {
      type: "2d",
      plan: plan,
      className: "aspect-[9/16] max-h-40"
    }), /*#__PURE__*/React.createElement("div", {
      className: "px-2.5 py-1.5 text-[11px] font-bold text-white bg-white/5"
    }, "2D Floor Layout"))))), /*#__PURE__*/React.createElement(MotionReveal, {
      delay: 100,
      className: "lg:col-span-5"
    }, /*#__PURE__*/React.createElement("div", {
      className: "glass-dark rounded-2xl p-6 sm:p-7 space-y-6"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "flex items-center gap-2 text-xs font-extrabold text-sky-400 uppercase tracking-wider"
    }, /*#__PURE__*/React.createElement("span", null, plan.id), /*#__PURE__*/React.createElement("span", null, "\u2022"), /*#__PURE__*/React.createElement("span", null, plan.facing, " Facing")), /*#__PURE__*/React.createElement("h1", {
      className: "font-display text-2xl font-extrabold text-white mt-1"
    }, plan.name), /*#__PURE__*/React.createElement("p", {
      className: "text-sm text-slate-300 mt-2"
    }, plan.description), /*#__PURE__*/React.createElement("div", {
      className: "mt-4 grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-white/5 border border-white/10 text-xs"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
      className: "text-slate-400 block"
    }, "Plot Dimensions"), /*#__PURE__*/React.createElement("strong", {
      className: "text-white text-sm"
    }, plan.plotLength, " ft \xD7 ", plan.plotWidth, " ft")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
      className: "text-slate-400 block"
    }, "Delivery Timeline"), /*#__PURE__*/React.createElement("strong", {
      className: "text-[#F07800] text-sm"
    }, "Within 24 hours*")))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
      className: "block text-sm font-bold text-white mb-2.5"
    }, "Choose Service Combination"), /*#__PURE__*/React.createElement("div", {
      className: "space-y-2.5"
    }, pkgOptions.map(opt => {
      const active = rmSelectedPkg === opt.id;
      return /*#__PURE__*/React.createElement("button", {
        type: "button",
        key: opt.id,
        onClick: () => setRmSelectedPkg(opt.id),
        className: `w-full p-3.5 rounded-xl border-2 text-left flex items-center justify-between transition-all ${active ? "border-[#F07800] bg-[#F07800]/15" : "border-white/10 bg-white/5 hover:border-sky-400/50"}`
      }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
        className: "font-bold text-sm text-white"
      }, opt.label), /*#__PURE__*/React.createElement("div", {
        className: "text-xs text-slate-400"
      }, opt.desc)), /*#__PURE__*/React.createElement("div", {
        className: "text-base font-extrabold text-sky-400 ml-3 shrink-0"
      }, "\u20B9", opt.price.toLocaleString('en-IN')));
    }))), /*#__PURE__*/React.createElement("form", {
      onSubmit: handleReadyMadeOrder,
      className: "space-y-4 pt-2 border-t border-white/10"
    }, rmError && /*#__PURE__*/React.createElement("p", {
      className: "text-xs font-semibold text-red-200 bg-red-500/20 p-3 rounded-xl border border-red-400/40"
    }, rmError), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
      className: "block text-xs font-bold uppercase tracking-wider text-sky-300 mb-1.5"
    }, "Your Full Name ", /*#__PURE__*/React.createElement("span", {
      className: "text-[#F07800]"
    }, "*")), /*#__PURE__*/React.createElement("input", {
      type: "text",
      required: true,
      placeholder: "Enter your name to order",
      value: rmCustomerName,
      onChange: e => setRmCustomerName(e.target.value),
      className: "w-full px-4 py-3 rounded-xl bg-[#0B1815] border border-sky-400/30 text-white text-sm focus:outline-none focus:ring-2 focus:ring-sky-400"
    })), /*#__PURE__*/React.createElement("div", {
      className: "flex items-center justify-between py-2"
    }, /*#__PURE__*/React.createElement("span", {
      className: "text-sm font-bold text-slate-300"
    }, "Fixed Plan Price"), /*#__PURE__*/React.createElement("span", {
      className: "font-display text-3xl font-extrabold text-[#F07800]"
    }, /*#__PURE__*/React.createElement(AnimatedPrice, {
      value: activeOption.price
    }))), /*#__PURE__*/React.createElement("button", {
      type: "submit",
      className: "btn-shimmer w-full py-4 px-6 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-extrabold text-base shadow-[0_10px_30px_rgba(37,211,102,0.4)] flex items-center justify-center gap-2.5 transition-all hover:-translate-y-0.5"
    }, /*#__PURE__*/React.createElement(LucideIcon, {
      name: "phone",
      className: "w-5 h-5"
    }), /*#__PURE__*/React.createElement("span", null, "Order on WhatsApp"))))))), lightboxOpen && /*#__PURE__*/React.createElement("div", {
      className: "fixed inset-0 z-50 bg-[#0F1F1B]/95 backdrop-blur-md flex flex-col"
    }, /*#__PURE__*/React.createElement("div", {
      className: "p-4 flex items-center justify-between text-white border-b border-white/10"
    }, /*#__PURE__*/React.createElement("div", {
      className: "font-bold text-sm"
    }, plan.id, " \u2014 ", rmViewMode === "3d" ? "3D Front Elevation" : "2D Floor Plan"), /*#__PURE__*/React.createElement("div", {
      className: "flex items-center gap-2"
    }, /*#__PURE__*/React.createElement("button", {
      type: "button",
      onClick: () => setLightboxZoom(z => Math.max(1, z - 0.25)),
      className: "p-2 rounded-lg bg-white/10 hover:bg-white/20"
    }, /*#__PURE__*/React.createElement(LucideIcon, {
      name: "zoom-out",
      className: "w-5 h-5"
    })), /*#__PURE__*/React.createElement("span", {
      className: "text-xs font-bold px-2"
    }, Math.round(lightboxZoom * 100), "%"), /*#__PURE__*/React.createElement("button", {
      type: "button",
      onClick: () => setLightboxZoom(z => Math.min(2.25, z + 0.25)),
      className: "p-2 rounded-lg bg-white/10 hover:bg-white/20"
    }, /*#__PURE__*/React.createElement(LucideIcon, {
      name: "zoom-in",
      className: "w-5 h-5"
    })), /*#__PURE__*/React.createElement("button", {
      type: "button",
      onClick: () => setLightboxOpen(false),
      className: "ml-2 p-2 rounded-lg bg-[#F07800] text-white"
    }, /*#__PURE__*/React.createElement(LucideIcon, {
      name: "x",
      className: "w-5 h-5"
    })))), /*#__PURE__*/React.createElement("div", {
      className: "flex-1 overflow-auto flex items-center justify-center p-4 sm:p-6"
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        transform: `scale(${lightboxZoom})`,
        transformOrigin: "center center"
      },
      className: "w-full max-w-[400px] transition-transform duration-200 rounded-2xl overflow-hidden shadow-2xl border border-sky-400/30"
    }, /*#__PURE__*/React.createElement(ArchitecturalVisual, {
      type: rmViewMode,
      plan: plan,
      className: "aspect-[9/16]"
    })))));
  };

  // ======================================================================
  // SERVICES, HOW IT WORKS, PORTFOLIO, REVIEWS, FAQS, CONTACT
  // ======================================================================
  const renderServicesSection = (isStandalonePage = false) => /*#__PURE__*/React.createElement("section", {
    className: `${isStandalonePage ? "py-16 min-h-[80vh]" : "py-20"} bg-[#132721] relative overflow-hidden`
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative"
  }, /*#__PURE__*/React.createElement(MotionReveal, {
    className: "text-center max-w-2xl mx-auto mb-14"
  }, /*#__PURE__*/React.createElement("span", {
    className: "inline-block px-3.5 py-1 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 text-xs font-bold uppercase tracking-widest mb-3"
  }, "Architectural Expertise"), /*#__PURE__*/React.createElement("h2", {
    className: "font-display text-3xl sm:text-4xl font-extrabold text-white"
  }, "Our Services"), /*#__PURE__*/React.createElement("p", {
    className: "mt-3 text-slate-300 text-sm sm:text-base"
  }, "Focused, practical architectural and structural planning deliverables tailored for Indian residential construction.")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-3 gap-8"
  }, [{
    icon: "compass",
    title: "2D Floor Planning",
    accent: "from-sky-500/20 to-blue-600/10",
    points: ["Complete Floor Layout", "Functional Room Arrangement", "Accurate Wall & Room Dimensions", "Vastu-Conscious Spatial Flow"]
  }, {
    icon: "box",
    title: "3D Front Elevation",
    accent: "from-[#F07800]/25 to-amber-500/10",
    points: ["Realistic Exterior Visualization", "Modern Architectural Elevation", "2D Floor Plan Included in Package", "Color & Facade Material Concept"]
  }, {
    icon: "layers",
    title: "Structural Drawings",
    accent: "from-emerald-500/20 to-sky-500/10",
    points: ["Complete Structural Drawing Set", "2D Floor Plan Included", "3D Front Elevation Included", "Column, Footing, Beam & Slab Details"]
  }].map((srv, idx) => /*#__PURE__*/React.createElement(MotionReveal, {
    key: srv.title,
    delay: idx * 90
  }, /*#__PURE__*/React.createElement("div", {
    className: `h-full glass-dark glass-card-hover rounded-3xl p-7 bg-gradient-to-br ${srv.accent} flex flex-col justify-between group`
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "w-14 h-14 rounded-2xl bg-white/10 border border-white/15 text-sky-300 flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: srv.icon,
    className: "w-7 h-7"
  })), /*#__PURE__*/React.createElement("h3", {
    className: "font-display text-2xl font-extrabold text-white mb-4"
  }, srv.title), /*#__PURE__*/React.createElement("ul", {
    className: "space-y-3 text-sm text-slate-300"
  }, srv.points.map(pt => /*#__PURE__*/React.createElement("li", {
    key: pt,
    className: "flex items-start gap-2.5"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "check",
    className: "w-4 h-4 text-[#F07800] mt-0.5"
  }), /*#__PURE__*/React.createElement("span", null, pt))))), /*#__PURE__*/React.createElement("button", {
    onClick: () => navigateTo("custom-plan"),
    className: "mt-7 w-full py-3.5 px-4 rounded-xl bg-white/10 hover:bg-sky-500 text-white hover:text-[#0F1F1B] font-extrabold text-xs transition-all flex items-center justify-center gap-1.5"
  }, /*#__PURE__*/React.createElement("span", null, "Calculate Custom Price"), /*#__PURE__*/React.createElement(LucideIcon, {
    name: "arrow-right",
    className: "w-3.5 h-3.5"
  }))))))));
  const renderHowItWorksSection = (isStandalonePage = false) => {
    const customSteps = [{
      step: "01",
      title: "Share Plot Details",
      desc: "Enter your plot length, width, facing, and number of floors."
    }, {
      step: "02",
      title: "Select Package",
      desc: "Choose Basic 2D Plan (Only Naksha), 3D Design, or Complete Structural."
    }, {
      step: "03",
      title: "Review Price",
      desc: "See transparent per-sq.ft. calculation and floor charges immediately."
    }, {
      step: "04",
      title: "Apply Coupon",
      desc: "Apply an active UdaanBase promotional code if available."
    }, {
      step: "05",
      title: "Continue to WhatsApp",
      desc: "Open WhatsApp with your pre-filled summary in one click."
    }, {
      step: "06",
      title: "Confirm Order",
      desc: "Send the message and finalize your order directly with our team."
    }];
    return /*#__PURE__*/React.createElement("section", {
      className: `${isStandalonePage ? "py-16 min-h-[80vh]" : "py-20"} bg-[#0F1F1B] bg-blueprint-grid`
    }, /*#__PURE__*/React.createElement("div", {
      className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
    }, /*#__PURE__*/React.createElement(MotionReveal, {
      className: "text-center max-w-2xl mx-auto mb-14"
    }, /*#__PURE__*/React.createElement("span", {
      className: "inline-block px-3.5 py-1 rounded-full bg-[#F07800]/15 border border-[#F07800]/30 text-[#F07800] text-xs font-bold uppercase tracking-widest mb-3"
    }, "Simple 6-Step Process"), /*#__PURE__*/React.createElement("h2", {
      className: "font-display text-3xl sm:text-4xl font-extrabold text-white"
    }, "How It Works")), /*#__PURE__*/React.createElement("div", {
      className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
    }, customSteps.map((s, idx) => /*#__PURE__*/React.createElement(MotionReveal, {
      key: s.step,
      delay: idx * 65
    }, /*#__PURE__*/React.createElement("div", {
      className: "h-full glass-dark glass-card-hover rounded-2xl p-6 relative overflow-hidden"
    }, /*#__PURE__*/React.createElement("span", {
      className: "absolute -top-4 -right-2 font-display text-7xl font-black text-white/5 select-none"
    }, s.step), /*#__PURE__*/React.createElement("span", {
      className: "inline-block px-3 py-1 rounded-lg bg-sky-500/20 border border-sky-400/30 text-sky-300 text-xs font-extrabold mb-4"
    }, "Step ", s.step), /*#__PURE__*/React.createElement("h3", {
      className: "font-display text-lg font-extrabold text-white"
    }, s.title), /*#__PURE__*/React.createElement("p", {
      className: "text-sm text-slate-300 mt-1.5"
    }, s.desc)))))));
  };
  const renderPortfolioSection = (isStandalonePage = false) => /*#__PURE__*/React.createElement("section", {
    className: `${isStandalonePage ? "py-16 min-h-[80vh]" : "py-20"} bg-[#132721]`
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
  }, /*#__PURE__*/React.createElement(MotionReveal, {
    className: "text-center"
  }, /*#__PURE__*/React.createElement("span", {
    className: "inline-block px-3.5 py-1 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 text-xs font-bold uppercase tracking-widest mb-3"
  }, "Our Work"), /*#__PURE__*/React.createElement("h2", {
    className: "font-display text-3xl sm:text-4xl font-extrabold text-white"
  }, "Architectural Portfolio")), portfolioItems.length > 0 ? /*#__PURE__*/React.createElement("div", {
    className: "mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
  }, portfolioItems.map((item, idx) => /*#__PURE__*/React.createElement(MotionReveal, {
    key: item.id || idx,
    delay: idx * 60
  }, /*#__PURE__*/React.createElement("div", {
    className: "glass-dark glass-card-hover rounded-2xl overflow-hidden"
  }, item.imageUrl && /*#__PURE__*/React.createElement("div", {
    className: "aspect-[9/16] max-h-[420px] w-full bg-slate-900 overflow-hidden"
  }, /*#__PURE__*/React.createElement("img", {
    src: item.imageUrl,
    alt: item.title,
    className: "w-full h-full object-cover"
  })), /*#__PURE__*/React.createElement("div", {
    className: "p-5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-[11px] font-bold uppercase tracking-wider text-sky-400"
  }, item.category), /*#__PURE__*/React.createElement("h3", {
    className: "text-lg font-extrabold text-white mt-1"
  }, item.title), item.description && /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-300 mt-1.5"
  }, item.description)))))) : /*#__PURE__*/React.createElement(MotionReveal, {
    className: "mt-10 glass-dark rounded-3xl p-8 sm:p-12 text-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-16 h-16 rounded-2xl bg-sky-500/15 border border-sky-400/30 text-sky-400 flex items-center justify-center mx-auto mb-4"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "building-2",
    className: "w-8 h-8"
  })), /*#__PURE__*/React.createElement("h3", {
    className: "font-display text-xl font-extrabold text-white"
  }, "Verified Project Showcase Updating Soon"), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-slate-300 max-w-lg mx-auto mt-2"
  }, "Our latest residential 2D layouts and 3D front elevations are being curated. Meanwhile, inspect our Ready-Made Plans or request samples on WhatsApp."), /*#__PURE__*/React.createElement("div", {
    className: "mt-6 flex flex-wrap items-center justify-center gap-3"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => navigateTo("ready-made-plans"),
    className: "px-5 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-[#0F1F1B] text-sm font-extrabold"
  }, "View Ready-Made Plans"), /*#__PURE__*/React.createElement("a", {
    href: BRAND_CONFIG.contact.whatsappUrl,
    target: "_blank",
    rel: "noopener noreferrer",
    className: "px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-sm font-bold"
  }, "Request Samples on WhatsApp")))));
  const renderReviewsSection = (isStandalonePage = false) => /*#__PURE__*/React.createElement("section", {
    className: `${isStandalonePage ? "py-16 min-h-[80vh]" : "py-20"} bg-[#0F1F1B]`
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
  }, /*#__PURE__*/React.createElement(MotionReveal, {
    className: "text-center"
  }, /*#__PURE__*/React.createElement("span", {
    className: "inline-block px-3.5 py-1 rounded-full bg-[#F07800]/15 border border-[#F07800]/30 text-[#F07800] text-xs font-bold uppercase tracking-widest mb-3"
  }, "Client Trust"), /*#__PURE__*/React.createElement("h2", {
    className: "font-display text-3xl sm:text-4xl font-extrabold text-white"
  }, "Customer Reviews")), reviewsList.length > 0 ? /*#__PURE__*/React.createElement("div", {
    className: "mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
  }, reviewsList.map((rev, idx) => /*#__PURE__*/React.createElement(MotionReveal, {
    key: rev.id || idx,
    delay: idx * 60
  }, /*#__PURE__*/React.createElement("div", {
    className: "h-full glass-dark rounded-2xl p-6 flex flex-col justify-between"
  }, /*#__PURE__*/React.createElement("div", null, rev.projectImage && /*#__PURE__*/React.createElement("div", {
    className: "mb-4 rounded-xl overflow-hidden h-44 bg-slate-900 border border-white/10"
  }, /*#__PURE__*/React.createElement("img", {
    src: rev.projectImage,
    alt: "Client Project",
    className: "w-full h-full object-cover"
  })), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-slate-200 italic leading-relaxed"
  }, "\"", rev.feedback, "\"")), /*#__PURE__*/React.createElement("div", {
    className: "mt-4 pt-3 border-t border-white/10 flex items-center justify-between"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-sm font-extrabold text-white"
  }, rev.customerName || "Verified Homeowner"), rev.location && /*#__PURE__*/React.createElement("div", {
    className: "text-xs text-slate-400"
  }, rev.location)), /*#__PURE__*/React.createElement("span", {
    className: "px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 text-[10px] font-bold"
  }, "Verified")))))) : /*#__PURE__*/React.createElement(MotionReveal, {
    className: "mt-10 glass-dark rounded-3xl p-8 sm:p-12 text-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-16 h-16 rounded-2xl bg-[#F07800]/15 text-[#F07800] flex items-center justify-center mx-auto mb-4"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "award",
    className: "w-8 h-8"
  })), /*#__PURE__*/React.createElement("h3", {
    className: "font-display text-xl font-extrabold text-white"
  }, "Verified Homeowner Feedback"), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-slate-300 max-w-lg mx-auto mt-2"
  }, "We publish only genuine review screenshots and testimonials with permission. Share your experience with us on WhatsApp!"), /*#__PURE__*/React.createElement("a", {
    href: BRAND_CONFIG.contact.whatsappUrl,
    target: "_blank",
    rel: "noopener noreferrer",
    className: "mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-[#0F1F1B] text-sm font-extrabold"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "send",
    className: "w-4 h-4"
  }), /*#__PURE__*/React.createElement("span", null, "Share Your Experience on WhatsApp")))));
  const renderFaqsSection = (isStandalonePage = false) => /*#__PURE__*/React.createElement("section", {
    className: `${isStandalonePage ? "py-16 min-h-[80vh]" : "py-20"} bg-[#132721]`
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
  }, /*#__PURE__*/React.createElement(MotionReveal, {
    className: "text-center mb-10"
  }, /*#__PURE__*/React.createElement("span", {
    className: "inline-block px-3.5 py-1 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 text-xs font-bold uppercase tracking-widest mb-3"
  }, "Got Questions?"), /*#__PURE__*/React.createElement("h2", {
    className: "font-display text-3xl sm:text-4xl font-extrabold text-white"
  }, "Frequently Asked Questions")), /*#__PURE__*/React.createElement("div", {
    className: "space-y-3"
  }, FAQS_DATA.map((faq, idx) => {
    const isOpen = openFaqIndex === idx;
    return /*#__PURE__*/React.createElement(MotionReveal, {
      key: faq.question,
      delay: idx * 20
    }, /*#__PURE__*/React.createElement("div", {
      className: "glass-dark rounded-2xl overflow-hidden"
    }, /*#__PURE__*/React.createElement("button", {
      type: "button",
      onClick: () => setOpenFaqIndex(isOpen ? -1 : idx),
      className: "w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-white hover:text-sky-300"
    }, /*#__PURE__*/React.createElement("span", {
      className: "text-sm sm:text-base"
    }, faq.question), /*#__PURE__*/React.createElement(LucideIcon, {
      name: isOpen ? "chevron-up" : "chevron-down",
      className: "w-5 h-5 text-sky-400"
    })), isOpen && /*#__PURE__*/React.createElement("div", {
      className: "px-6 pb-5 text-sm text-slate-300 leading-relaxed border-t border-white/10 pt-3"
    }, faq.answer)));
  }))));
  const renderContactSection = (isStandalonePage = false) => {
    const handleContactSubmit = e => {
      e.preventDefault();
      setContactError("");
      if (!contactForm.name.trim() || !contactForm.message.trim()) {
        setContactError("Please enter your name and message before sending via WhatsApp.");
        return;
      }
      const msg = `Hello UdaanBase!\n\nName: ${contactForm.name.trim()}\nPhone: ${contactForm.phone.trim() || "Not provided"}\nMessage: ${contactForm.message.trim()}`;
      window.open(`${BRAND_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
    };
    return /*#__PURE__*/React.createElement("section", {
      className: `${isStandalonePage ? "py-16 min-h-[80vh]" : "py-20"} bg-[#0F1F1B] bg-blueprint-grid`
    }, /*#__PURE__*/React.createElement("div", {
      className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
    }, /*#__PURE__*/React.createElement(MotionReveal, {
      className: "text-center max-w-2xl mx-auto mb-12"
    }, /*#__PURE__*/React.createElement("span", {
      className: "inline-block px-3.5 py-1 rounded-full bg-[#F07800]/15 border border-[#F07800]/30 text-[#F07800] text-xs font-bold uppercase tracking-widest mb-3"
    }, "Direct Support"), /*#__PURE__*/React.createElement("h2", {
      className: "font-display text-3xl sm:text-4xl font-extrabold text-white"
    }, "Contact UdaanBase")), /*#__PURE__*/React.createElement("div", {
      className: "grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
    }, /*#__PURE__*/React.createElement(MotionReveal, {
      delay: 40,
      className: "lg:col-span-5 space-y-4"
    }, /*#__PURE__*/React.createElement("div", {
      className: "glass-dark rounded-3xl p-7 space-y-6"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
      className: "font-display text-xl font-extrabold text-white"
    }, "Get in Touch"), /*#__PURE__*/React.createElement("p", {
      className: "text-xs text-slate-300 mt-1"
    }, "Serving homeowners across India with online house planning.")), /*#__PURE__*/React.createElement("div", {
      className: "space-y-4 text-sm"
    }, /*#__PURE__*/React.createElement("a", {
      href: BRAND_CONFIG.contact.whatsappUrl,
      target: "_blank",
      rel: "noopener noreferrer",
      className: "flex items-center gap-3.5 p-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
    }, /*#__PURE__*/React.createElement("div", {
      className: "w-10 h-10 rounded-xl bg-[#25D366] text-white flex items-center justify-center shrink-0"
    }, /*#__PURE__*/React.createElement(LucideIcon, {
      name: "phone",
      className: "w-5 h-5"
    })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
      className: "text-[11px] text-slate-400 block"
    }, "Primary WhatsApp"), /*#__PURE__*/React.createElement("strong", {
      className: "text-base text-white"
    }, BRAND_CONFIG.contact.whatsappDisplay))), /*#__PURE__*/React.createElement("a", {
      href: `mailto:${BRAND_CONFIG.contact.email}`,
      className: "flex items-center gap-3.5 p-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
    }, /*#__PURE__*/React.createElement("div", {
      className: "w-10 h-10 rounded-xl bg-sky-500 text-[#0F1F1B] flex items-center justify-center shrink-0"
    }, /*#__PURE__*/React.createElement(LucideIcon, {
      name: "mail",
      className: "w-5 h-5"
    })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
      className: "text-[11px] text-slate-400 block"
    }, "Official Email"), /*#__PURE__*/React.createElement("strong", {
      className: "text-sm text-white"
    }, BRAND_CONFIG.contact.email)))), /*#__PURE__*/React.createElement("div", {
      className: "pt-4 border-t border-white/10 text-xs text-slate-400 space-y-1"
    }, /*#__PURE__*/React.createElement("p", null, "Instagram & Facebook: ", /*#__PURE__*/React.createElement("strong", {
      className: "text-white"
    }, BRAND_CONFIG.contact.instagramHandle)), /*#__PURE__*/React.createElement("p", null, "YouTube: ", /*#__PURE__*/React.createElement("strong", {
      className: "text-white"
    }, BRAND_CONFIG.contact.youtubeChannel))))), /*#__PURE__*/React.createElement(MotionReveal, {
      delay: 100,
      className: "lg:col-span-7"
    }, /*#__PURE__*/React.createElement("form", {
      onSubmit: handleContactSubmit,
      className: "glass-dark rounded-3xl p-7 sm:p-8 space-y-4"
    }, /*#__PURE__*/React.createElement("h3", {
      className: "font-display text-lg font-extrabold text-white"
    }, "Send a Quick WhatsApp Message"), contactError && /*#__PURE__*/React.createElement("p", {
      className: "text-xs font-bold text-red-200 bg-red-500/20 p-3 rounded-xl border border-red-400/40"
    }, contactError), /*#__PURE__*/React.createElement("div", {
      className: "grid grid-cols-1 sm:grid-cols-2 gap-4"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
      className: "block text-xs font-bold text-sky-300 mb-1"
    }, "Your Name *"), /*#__PURE__*/React.createElement("input", {
      type: "text",
      required: true,
      placeholder: "Enter your name",
      value: contactForm.name,
      onChange: e => setContactForm({
        ...contactForm,
        name: e.target.value
      }),
      className: "w-full px-4 py-3 rounded-xl bg-[#0B1815] border border-sky-400/30 text-white text-sm focus:outline-none focus:ring-2 focus:ring-sky-400"
    })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
      className: "block text-xs font-bold text-sky-300 mb-1"
    }, "Phone / WhatsApp (Optional)"), /*#__PURE__*/React.createElement("input", {
      type: "tel",
      placeholder: "Your phone number",
      value: contactForm.phone,
      onChange: e => setContactForm({
        ...contactForm,
        phone: e.target.value
      }),
      className: "w-full px-4 py-3 rounded-xl bg-[#0B1815] border border-sky-400/30 text-white text-sm focus:outline-none focus:ring-2 focus:ring-sky-400"
    }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("label", {
      className: "block text-xs font-bold text-sky-300 mb-1"
    }, "Your Enquiry *"), /*#__PURE__*/React.createElement("textarea", {
      rows: 4,
      required: true,
      placeholder: "Tell us about your plot size or question...",
      value: contactForm.message,
      onChange: e => setContactForm({
        ...contactForm,
        message: e.target.value
      }),
      className: "w-full px-4 py-3 rounded-xl bg-[#0B1815] border border-sky-400/30 text-white text-sm focus:outline-none focus:ring-2 focus:ring-sky-400"
    })), /*#__PURE__*/React.createElement("button", {
      type: "submit",
      className: "btn-shimmer w-full py-3.5 px-6 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors"
    }, /*#__PURE__*/React.createElement(LucideIcon, {
      name: "phone",
      className: "w-4 h-4"
    }), /*#__PURE__*/React.createElement("span", null, "Send Message on WhatsApp")))))));
  };

  // ======================================================================
  // LEGAL PAGES
  // ======================================================================
  const renderTermsPage = () => /*#__PURE__*/React.createElement("section", {
    className: "py-14 bg-[#0F1F1B] min-h-[80vh]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
  }, /*#__PURE__*/React.createElement("div", {
    className: "glass-dark rounded-3xl p-7 sm:p-10 space-y-6"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-bold uppercase tracking-wider text-sky-400"
  }, "Legal Information"), /*#__PURE__*/React.createElement("h1", {
    className: "font-display text-3xl font-extrabold text-white mt-1"
  }, "Terms & Conditions")), /*#__PURE__*/React.createElement("div", {
    className: "space-y-5 text-sm text-slate-300 leading-relaxed"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    className: "font-extrabold text-white text-base mb-1"
  }, "1. Order Confirmation & Payment Process"), /*#__PURE__*/React.createElement("p", null, "All enquiries and orders initiated through the UdaanBase website are coordinated directly via WhatsApp (+91 7061570522). Work begins only after formal order confirmation and mutual agreement on payment terms.")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    className: "font-extrabold text-white text-base mb-1"
  }, "2. Revision Policy & Additional Charges"), /*#__PURE__*/React.createElement("p", null, "Custom house plan packages include your first 2 revisions free of charge. Additional revisions beyond the first two incur an extra 5\u201310% fee depending on scope and complexity.")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    className: "font-extrabold text-white text-base mb-1"
  }, "3. Delivery Timelines"), /*#__PURE__*/React.createElement("p", null, "Estimated delivery timelines are up to 2 days for Basic 2D Plan, up to 5 days for 3D Design Package, up to 7 days for Complete Structural Package, and within 24 hours for Ready-Made Plans.")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    className: "font-extrabold text-white text-base mb-1"
  }, "4. Ready-Made Plan Restrictions"), /*#__PURE__*/React.createElement("p", null, "Ready-made house plans are supplied strictly as shown without dimension or layout modifications.")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    className: "font-extrabold text-white text-base mb-1"
  }, "5. Local Building Regulations & Approvals"), /*#__PURE__*/React.createElement("p", null, "Customers are responsible for verifying local municipal bylaws, setbacks, and obtaining statutory approvals prior to on-site construction."))))));
  const renderPrivacyPage = () => /*#__PURE__*/React.createElement("section", {
    className: "py-14 bg-[#0F1F1B] min-h-[80vh]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
  }, /*#__PURE__*/React.createElement("div", {
    className: "glass-dark rounded-3xl p-7 sm:p-10 space-y-6"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-bold uppercase tracking-wider text-sky-400"
  }, "Data & Privacy"), /*#__PURE__*/React.createElement("h1", {
    className: "font-display text-3xl font-extrabold text-white mt-1"
  }, "Privacy Policy")), /*#__PURE__*/React.createElement("div", {
    className: "space-y-5 text-sm text-slate-300 leading-relaxed"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    className: "font-extrabold text-white text-base mb-1"
  }, "1. Information Collected"), /*#__PURE__*/React.createElement("p", null, "We collect only the details you voluntarily enter in our forms and calculators.")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    className: "font-extrabold text-white text-base mb-1"
  }, "2. WhatsApp Communication"), /*#__PURE__*/React.createElement("p", null, "Messages are prepared in WhatsApp and sent only when you manually submit them.")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    className: "font-extrabold text-white text-base mb-1"
  }, "3. Customer Image & Review Permission"), /*#__PURE__*/React.createElement("p", null, "We never publish customer details or screenshots without explicit permission.")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    className: "font-extrabold text-white text-base mb-1"
  }, "4. Requests for Data Removal"), /*#__PURE__*/React.createElement("p", null, "Contact us at udaanbase@gmail.com or +91 7061570522 to request removal of shared details."))))));

  // ======================================================================
  // ======================================================================
  // HOMEPAGE — DRAMATIC, UNIQUE, CINEMATIC SECTIONS
  // ======================================================================
  const renderHomePage = () => /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("section", {
    className: "relative bg-[#0F1F1B] bg-blueprint-grid animate-grid-scroll text-white overflow-hidden pt-6 pb-16 sm:pt-12 sm:pb-24"
  }, /*#__PURE__*/React.createElement("div", {
    className: "absolute -top-24 -left-24 w-96 h-96 bg-[#2F6B57]/35 rounded-full blur-[130px] animate-pulse-glow pointer-events-none"
  }), /*#__PURE__*/React.createElement("div", {
    className: "absolute top-1/3 -right-24 w-96 h-96 bg-[#F07800]/25 rounded-full blur-[140px] animate-pulse-glow pointer-events-none"
  }), /*#__PURE__*/React.createElement("div", {
    className: "relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
  }, /*#__PURE__*/React.createElement(MotionReveal, {
    direction: "up",
    className: "lg:col-span-6 space-y-6"
  }, /*#__PURE__*/React.createElement("div", {
    className: "inline-flex flex-wrap items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/15 border border-sky-400/35 text-xs font-bold text-sky-300 shadow-[0_0_20px_rgba(217,188,122,0.2)]"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "sparkles",
    className: "w-3.5 h-3.5 text-[#F07800]"
  }), /*#__PURE__*/React.createElement("span", null, "Next-Gen Architecture & House Planning")), /*#__PURE__*/React.createElement("h1", {
    className: "font-display text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.05]"
  }, "Strong Base.", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    className: "text-transparent bg-clip-text bg-gradient-to-r from-[#F07800] via-amber-300 to-sky-400"
  }, "Limitless Udaan.")), /*#__PURE__*/React.createElement("p", {
    className: "text-base sm:text-lg text-slate-300 font-medium max-w-xl leading-relaxed"
  }, "Watch your dream home come alive\u2014from Vastu-conscious 2D Naksha to jaw-dropping 3D front elevations & structural drawings crafted for Indian plots."), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-wrap gap-2.5"
  }, ["Affordable Plans", "Vastu-Conscious", "2D, 3D & Structural"].map(badge => /*#__PURE__*/React.createElement("span", {
    key: badge,
    className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-slate-200"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "check",
    className: "w-3.5 h-3.5 text-[#F07800]"
  }), " ", badge))), /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col sm:flex-row gap-4 pt-2"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => navigateTo("custom-plan"),
    className: "btn-shimmer px-7 py-4 rounded-2xl bg-gradient-to-r from-[#F07800] to-orange-500 hover:from-orange-500 hover:to-[#F07800] text-white font-extrabold text-base shadow-[0_15px_40px_-10px_rgba(240,120,0,0.65)] flex items-center justify-center gap-2 transition-all hover:-translate-y-1"
  }, /*#__PURE__*/React.createElement("span", null, "Get Your Custom Plan"), /*#__PURE__*/React.createElement(LucideIcon, {
    name: "arrow-right",
    className: "w-5 h-5"
  })), /*#__PURE__*/React.createElement("button", {
    onClick: () => navigateTo("ready-made-plans"),
    className: "px-7 py-4 rounded-2xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-sky-400/35 text-white font-bold text-base shadow-xl flex items-center justify-center gap-2 transition-all hover:-translate-y-1"
  }, /*#__PURE__*/React.createElement("span", null, "Explore Ready-Made Plans")))), /*#__PURE__*/React.createElement(MotionReveal, {
    delay: 180,
    direction: "left",
    className: "lg:col-span-6"
  }, /*#__PURE__*/React.createElement(HeroImageShowcase, {
    imageUrl: siteImages.heroImage
  }))))), /*#__PURE__*/React.createElement("section", {
    className: "py-16 sm:py-20 bg-[#132721] border-y border-white/10"
  }, /*#__PURE__*/React.createElement(MotionReveal, {
    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-bold uppercase tracking-widest text-sky-400"
  }, "Design Gallery"), /*#__PURE__*/React.createElement("h2", {
    className: "font-display text-2xl sm:text-4xl font-extrabold text-white mt-1"
  }, "Architectural Showcase")), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-2"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setShowcasePaused(!showcasePaused),
    className: "px-3.5 py-2 rounded-xl bg-white/5 border border-white/15 text-xs font-bold text-slate-300 hover:text-sky-300"
  }, showcasePaused ? "Resume" : "Pause"), /*#__PURE__*/React.createElement("button", {
    onClick: () => setShowcaseIndex(prev => (prev - 1 + showcaseSlides.length) % showcaseSlides.length),
    className: "p-2.5 rounded-xl bg-white/5 border border-white/15 hover:bg-white/15 text-white"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "chevron-left",
    className: "w-5 h-5"
  })), /*#__PURE__*/React.createElement("button", {
    onClick: () => setShowcaseIndex(prev => (prev + 1) % showcaseSlides.length),
    className: "p-2.5 rounded-xl bg-white/5 border border-white/15 hover:bg-white/15 text-white"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "chevron-right",
    className: "w-5 h-5"
  })))), /*#__PURE__*/React.createElement("div", {
    onMouseEnter: () => setShowcasePaused(true),
    onMouseLeave: () => setShowcasePaused(false),
    className: "glass-dark rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center"
  }, /*#__PURE__*/React.createElement("div", {
    className: "lg:col-span-6 flex justify-center bg-[#0B1815] p-4 sm:p-6"
  }, /*#__PURE__*/React.createElement("div", {
    className: "w-full max-w-[300px] sm:max-w-[320px] rounded-2xl overflow-hidden border border-sky-400/25 shadow-2xl"
  }, /*#__PURE__*/React.createElement(ArchitecturalVisual, {
    type: "3d",
    plan: showcaseSlides[showcaseIndex],
    className: "aspect-[9/16]"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "lg:col-span-6 p-6 sm:p-10 space-y-4"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "font-display text-2xl font-extrabold text-white"
  }, showcaseSlides[showcaseIndex].name), /*#__PURE__*/React.createElement("p", {
    className: "text-sm text-slate-300 leading-relaxed"
  }, showcaseSlides[showcaseIndex].description), /*#__PURE__*/React.createElement("div", {
    className: "text-xs font-bold text-[#F07800]"
  }, "Plot Size: ", showcaseSlides[showcaseIndex].plotLength, " ft \xD7 ", showcaseSlides[showcaseIndex].plotWidth, " ft"), /*#__PURE__*/React.createElement("div", {
    className: "pt-2 flex items-center gap-3"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => navigateTo("ready-made-detail", showcaseSlides[showcaseIndex].slug),
    className: "px-5 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-[#0F1F1B] text-xs font-extrabold"
  }, "Inspect 2D & 3D Views"), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-1.5 ml-auto"
  }, showcaseSlides.map((_, idx) => /*#__PURE__*/React.createElement("button", {
    key: idx,
    onClick: () => setShowcaseIndex(idx),
    className: `h-2 rounded-full transition-all ${showcaseIndex === idx ? "w-6 bg-[#F07800]" : "w-2 bg-white/25"}`
  })))))))), /*#__PURE__*/React.createElement("section", {
    className: "py-20 bg-[#0F1F1B] bg-blueprint-grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
  }, /*#__PURE__*/React.createElement(MotionReveal, {
    className: "text-center max-w-2xl mx-auto mb-14"
  }, /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-bold uppercase tracking-widest text-[#F07800]"
  }, "Choose Your Path"), /*#__PURE__*/React.createElement("h2", {
    className: "font-display text-3xl sm:text-4xl font-extrabold text-white mt-1"
  }, "Two Powerful Ways to Build")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-2 gap-8"
  }, /*#__PURE__*/React.createElement(MotionReveal, {
    delay: 60
  }, /*#__PURE__*/React.createElement("div", {
    className: "h-full glass-dark glass-card-hover rounded-3xl p-8 sm:p-10 border border-sky-400/30 flex flex-col justify-between"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "w-14 h-14 rounded-2xl bg-sky-500/20 text-sky-400 flex items-center justify-center mb-6"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "sliders",
    className: "w-7 h-7"
  })), /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-bold uppercase tracking-wider text-sky-400"
  }, "Tailored For Your Plot"), /*#__PURE__*/React.createElement("h3", {
    className: "font-display text-2xl font-extrabold text-white mt-1"
  }, "Custom House Plan"), /*#__PURE__*/React.createElement("ul", {
    className: "mt-5 space-y-3 text-sm text-slate-300"
  }, /*#__PURE__*/React.createElement("li", {
    className: "flex items-center gap-2.5"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "check-circle-2",
    className: "w-4 h-4 text-sky-400"
  }), " Customized for your exact plot dimensions"), /*#__PURE__*/React.createElement("li", {
    className: "flex items-center gap-2.5"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "check-circle-2",
    className: "w-4 h-4 text-sky-400"
  }), " Live auto-scaling plot visualizer & calculator"), /*#__PURE__*/React.createElement("li", {
    className: "flex items-center gap-2.5"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "check-circle-2",
    className: "w-4 h-4 text-sky-400"
  }), " Flexible 2D, 3D & Structural packages"), /*#__PURE__*/React.createElement("li", {
    className: "flex items-center gap-2.5"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "check-circle-2",
    className: "w-4 h-4 text-sky-400"
  }), " Direct WhatsApp enquiry with 2 free revisions"))), /*#__PURE__*/React.createElement("button", {
    onClick: () => navigateTo("custom-plan"),
    className: "mt-8 w-full py-4 px-6 rounded-xl bg-sky-500 hover:bg-sky-400 text-[#0F1F1B] font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 transition-colors"
  }, /*#__PURE__*/React.createElement("span", null, "Launch Custom Calculator"), /*#__PURE__*/React.createElement(LucideIcon, {
    name: "arrow-right",
    className: "w-4 h-4"
  })))), /*#__PURE__*/React.createElement(MotionReveal, {
    delay: 140
  }, /*#__PURE__*/React.createElement("div", {
    className: "h-full glass-dark glass-card-hover rounded-3xl p-8 sm:p-10 border border-[#F07800]/35 flex flex-col justify-between"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "w-14 h-14 rounded-2xl bg-[#F07800]/20 text-[#F07800] flex items-center justify-center mb-6"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "eye",
    className: "w-7 h-7"
  })), /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-bold uppercase tracking-wider text-[#F07800]"
  }, "24-Hour Express Delivery"), /*#__PURE__*/React.createElement("h3", {
    className: "font-display text-2xl font-extrabold text-white mt-1"
  }, "Ready-Made House Plans"), /*#__PURE__*/React.createElement("ul", {
    className: "mt-5 space-y-3 text-sm text-slate-300"
  }, /*#__PURE__*/React.createElement("li", {
    className: "flex items-center gap-2.5"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "check-circle-2",
    className: "w-4 h-4 text-[#F07800]"
  }), " Browse curated, Vastu-conscious designs"), /*#__PURE__*/React.createElement("li", {
    className: "flex items-center gap-2.5"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "check-circle-2",
    className: "w-4 h-4 text-[#F07800]"
  }), " Transparent fixed prices across 3 options"), /*#__PURE__*/React.createElement("li", {
    className: "flex items-center gap-2.5"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "check-circle-2",
    className: "w-4 h-4 text-[#F07800]"
  }), " Interactive 2D & 3D elevation preview"), /*#__PURE__*/React.createElement("li", {
    className: "flex items-center gap-2.5"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "check-circle-2",
    className: "w-4 h-4 text-[#F07800]"
  }), " Fast WhatsApp ordering within 24 hours"))), /*#__PURE__*/React.createElement("button", {
    onClick: () => navigateTo("ready-made-plans"),
    className: "mt-8 w-full py-4 px-6 rounded-xl bg-[#F07800] hover:bg-orange-600 text-white font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 transition-colors"
  }, /*#__PURE__*/React.createElement("span", null, "Explore Ready-Made Plans"), /*#__PURE__*/React.createElement(LucideIcon, {
    name: "arrow-right",
    className: "w-4 h-4"
  }))))))), /*#__PURE__*/React.createElement("section", {
    className: "py-20 bg-[#0F1F1B]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
  }, /*#__PURE__*/React.createElement(MotionReveal, {
    className: "text-center max-w-2xl mx-auto mb-14"
  }, /*#__PURE__*/React.createElement("span", {
    className: "inline-block px-3.5 py-1 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 text-xs font-bold uppercase tracking-widest mb-3"
  }, "Transparent Per-Sq.Ft. Rates"), /*#__PURE__*/React.createElement("h2", {
    className: "font-display text-3xl sm:text-4xl font-extrabold text-white"
  }, "Our Three Custom Packages")), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 lg:grid-cols-3 gap-8"
  }, packagesList.map((pkg, idx) => /*#__PURE__*/React.createElement(MotionReveal, {
    key: pkg.id,
    delay: idx * 90
  }, /*#__PURE__*/React.createElement("div", {
    className: `h-full glass-dark glass-card-hover rounded-3xl p-8 flex flex-col justify-between ${pkg.popular ? "border-2 border-[#F07800] shadow-[0_0_50px_-10px_rgba(240,120,0,0.45)] relative" : ""}`
  }, pkg.popular && /*#__PURE__*/React.createElement("span", {
    className: "absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#F07800] text-white text-xs font-extrabold uppercase tracking-wider shadow-lg whitespace-nowrap"
  }, "\u2605 Most Popular"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    className: "text-xs font-bold uppercase tracking-wider text-sky-400"
  }, pkg.badge), /*#__PURE__*/React.createElement("h3", {
    className: "font-display text-2xl font-extrabold text-white mt-1"
  }, pkg.name), /*#__PURE__*/React.createElement("div", {
    className: "mt-4 flex items-baseline gap-1"
  }, /*#__PURE__*/React.createElement("span", {
    className: "font-display text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-[#F07800]"
  }, "\u20B9", pkg.rate), /*#__PURE__*/React.createElement("span", {
    className: "text-sm font-bold text-slate-400"
  }, "/ sq.ft.")), /*#__PURE__*/React.createElement("div", {
    className: "mt-2 inline-block px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-bold text-slate-200"
  }, "Min \u20B9", pkg.minPrice.toLocaleString('en-IN'), " \u2022 Max \u20B9", pkg.maxPrice.toLocaleString('en-IN')), /*#__PURE__*/React.createElement("p", {
    className: "mt-4 text-sm text-slate-300"
  }, pkg.description), /*#__PURE__*/React.createElement("ul", {
    className: "mt-6 space-y-3 border-t border-white/10 pt-6 text-sm text-slate-200"
  }, pkg.features.map(feat => /*#__PURE__*/React.createElement("li", {
    key: feat,
    className: "flex items-start gap-2.5"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "check",
    className: "w-4 h-4 text-sky-400 mt-0.5"
  }), /*#__PURE__*/React.createElement("span", null, feat))))), /*#__PURE__*/React.createElement("button", {
    onClick: () => handleSelectPackageFromHome(pkg.id),
    className: `mt-8 w-full py-3.5 px-5 rounded-xl font-extrabold text-sm transition-all ${pkg.popular ? "btn-shimmer bg-[#F07800] hover:bg-orange-600 text-white" : "bg-sky-500 hover:bg-sky-400 text-[#0F1F1B]"}`
  }, "Select Package"))))))));

  // ======================================================================
  // FOOTER
  // ======================================================================
  const renderFooter = () => /*#__PURE__*/React.createElement("footer", {
    className: "bg-[#0A1512] text-slate-400 pt-14 pb-24 sm:pb-14 border-t border-white/10"
  }, /*#__PURE__*/React.createElement("div", {
    className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/10"
  }, /*#__PURE__*/React.createElement("div", {
    className: "space-y-4"
  }, /*#__PURE__*/React.createElement(UdaanBaseLogo, {
    lightText: true
  }), /*#__PURE__*/React.createElement("p", {
    className: "text-xs text-slate-400 leading-relaxed"
  }, "Affordable, practical, modern and Vastu-conscious residential house planning, 3D elevations, and structural drawings across India.")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    className: "text-white font-bold text-sm uppercase tracking-wider mb-4"
  }, "Quick Links"), /*#__PURE__*/React.createElement("ul", {
    className: "space-y-2.5 text-xs"
  }, ["home", "custom-plan", "ready-made-plans", "how-it-works", "portfolio", "reviews", "faqs"].map(id => /*#__PURE__*/React.createElement("li", {
    key: id
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => navigateTo(id),
    className: "hover:text-sky-400 capitalize transition-colors"
  }, id.replace(/-/g, " ")))))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    className: "text-white font-bold text-sm uppercase tracking-wider mb-4"
  }, "Services & Legal"), /*#__PURE__*/React.createElement("ul", {
    className: "space-y-2.5 text-xs"
  }, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("button", {
    onClick: () => navigateTo("services"),
    className: "hover:text-sky-400"
  }, "2D Floor Planning")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("button", {
    onClick: () => navigateTo("services"),
    className: "hover:text-sky-400"
  }, "3D Front Elevation")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("button", {
    onClick: () => navigateTo("services"),
    className: "hover:text-sky-400"
  }, "Structural Drawings")), /*#__PURE__*/React.createElement("li", {
    className: "pt-2 border-t border-white/10"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => navigateTo("terms-and-conditions"),
    className: "hover:text-sky-400"
  }, "Terms & Conditions")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("button", {
    onClick: () => navigateTo("privacy-policy"),
    className: "hover:text-sky-400"
  }, "Privacy Policy")))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    className: "text-white font-bold text-sm uppercase tracking-wider mb-4"
  }, "Connect With Us"), /*#__PURE__*/React.createElement("ul", {
    className: "space-y-2.5 text-xs"
  }, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: BRAND_CONFIG.contact.whatsappUrl,
    target: "_blank",
    rel: "noopener noreferrer",
    className: "hover:text-[#25D366] font-semibold"
  }, "WhatsApp: ", BRAND_CONFIG.contact.whatsappDisplay)), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: `mailto:${BRAND_CONFIG.contact.email}`,
    className: "hover:text-sky-400"
  }, "Email: ", BRAND_CONFIG.contact.email)), /*#__PURE__*/React.createElement("li", {
    className: "pt-2"
  }, "Instagram: ", /*#__PURE__*/React.createElement("span", {
    className: "text-white font-semibold"
  }, BRAND_CONFIG.contact.instagramHandle)), /*#__PURE__*/React.createElement("li", null, "YouTube: ", /*#__PURE__*/React.createElement("span", {
    className: "text-white font-semibold"
  }, BRAND_CONFIG.contact.youtubeChannel))))), /*#__PURE__*/React.createElement("div", {
    className: "pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs"
  }, /*#__PURE__*/React.createElement("p", null, "\xA9 ", new Date().getFullYear(), " UdaanBase. All rights reserved."), /*#__PURE__*/React.createElement("p", {
    className: "text-sky-400 font-semibold"
  }, "Strong Base. Limitless Udaan."))));

  // FLOATING WHATSAPP BUTTON
  const renderFloatingWhatsApp = () => /*#__PURE__*/React.createElement("a", {
    href: BRAND_CONFIG.contact.whatsappUrl,
    target: "_blank",
    rel: "noopener noreferrer",
    "aria-label": "Chat with UdaanBase on WhatsApp",
    className: "fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-extrabold text-sm shadow-[0_0_30px_rgba(37,211,102,0.55)] transition-transform hover:scale-110 animate-float-delayed"
  }, /*#__PURE__*/React.createElement(LucideIcon, {
    name: "phone",
    className: "w-5 h-5"
  }), /*#__PURE__*/React.createElement("span", {
    className: "hidden sm:inline"
  }, "Chat on WhatsApp"));
  return /*#__PURE__*/React.createElement("div", {
    className: "min-h-screen flex flex-col bg-[#0F1F1B] text-white"
  }, SHOW_OFFER_BANNER && React.createElement(OfferBanner), renderHeader(), /*#__PURE__*/React.createElement("main", {
    className: "flex-1"
  }, activePage === "home" && withStory(renderHomePage()), activePage === "custom-plan" && renderCustomPlanPage(), activePage === "ready-made-plans" && renderReadyMadePlansPage(), activePage === "ready-made-detail" && renderReadyMadeDetailPage(), activePage === "ready-made-detail" && h(Compare, {plan: readyMadeList.find(p => p.slug === selectedPlanSlug) || readyMadeList[0]}), activePage === "services" && renderServicesSection(true), activePage === "portfolio" && renderPortfolioSection(true), activePage === "how-it-works" && renderHowItWorksSection(true), activePage === "reviews" && renderReviewsSection(true), activePage === "reviews" && React.createElement(ReviewForm), activePage === "faqs" && renderFaqsSection(true), activePage === "contact" && renderContactSection(true), activePage === "terms-and-conditions" && renderTermsPage(), activePage === "privacy-policy" && renderPrivacyPage()), renderFooter(), renderFloatingWhatsApp());
}
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(/*#__PURE__*/React.createElement(App, null));
