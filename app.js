const { useState, useEffect, useMemo, useRef } = React;
const h = React.createElement;

// ========================================================================
// LUCIDE ICON ADAPTER
// ========================================================================
function LucideIcon({ name, className = "w-5 h-5" }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current || !window.lucide) return;
    ref.current.innerHTML = `<i data-lucide="${name}" class="${className}"></i>`;
    window.lucide.createIcons({ root: ref.current });
  }, [name, className]);
  return h("span", { ref, className: "inline-flex items-center justify-center shrink-0" });
}

function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      entries => {
        if (entries[0] && entries[0].isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return h(
    "div",
    {
      ref,
      style: delay ? { transitionDelay: `${delay}ms` } : undefined,
      className: `reveal ${shown ? "in" : ""} ${className}`
    },
    children
  );
}

function AnimatedPrice({ value, prefix = "₹" }) {
  const target = Number(value || 0);
  const [display, setDisplay] = useState(target);
  const prevRef = useRef(target);
  useEffect(() => {
    const startVal = prevRef.current;
    if (startVal === target) return;
    let rafId;
    const duration = 280;
    const t0 = performance.now();
    const tick = now => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(startVal + (target - startVal) * eased));
      if (p < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        prevRef.current = target;
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      prevRef.current = target;
    };
  }, [target]);
  return h("span", { className: "tabular-nums" }, prefix, display.toLocaleString("en-IN"));
}

// ========================================================================
// CENTRALIZED DATA & CONFIG (PRESERVED)
// ========================================================================
const SITE_MEDIA = {
  logo: "logo.jpg",
  heroImage: "hero.jpg"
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
  teamMembers: [
    { name: "Himanshu Kumar", phone: "7061570522", display: "+91 7061570522", whatsappUrl: "https://wa.me/917061570522" },
    { name: "Rupali Kumari", phone: "9263766034", display: "+91 9263766034", whatsappUrl: "https://wa.me/919263766034" },
    { name: "Kunal Kumar", phone: "7903074104", display: "+91 7903074104", whatsappUrl: "https://wa.me/917903074104" }
  ],
  coFounders: [
    { name: "Himanshu Kumar", role: "Co-founder" },
    { name: "Rupali Kumari", role: "Co-founder" }
  ]
};

const PACKAGES_DATA = [
  {
    id: "basic-2d",
    name: "Basic 2D Plan (Only Naksha)",
    shortName: "Basic 2D Plan",
    rate: 2,
    minPrice: 999,
    maxPrice: 1999,
    delivery: "Up to 2 days",
    badge: "Only Naksha",
    popular: true,
    description: "Essential Vastu-conscious 2D floor layout with accurate room arrangements and dimensions.",
    features: [
      "Complete 2D Floor Layout",
      "Room Arrangement & Furniture Placement",
      "Accurate Wall & Room Dimensions",
      "Vastu-Conscious Planning",
      "First 2 Revisions Free"
    ]
  },
  {
    id: "3d-design",
    name: "3D Design Package",
    shortName: "3D Design (2D + 3D)",
    rate: 4,
    minPrice: 1999,
    maxPrice: 3999,
    delivery: "Up to 5 days",
    badge: "2D + 3D Elevation",
    popular: false,
    description: "Modern exterior 3D front elevation paired with your complete 2D floor plan.",
    features: [
      "Modern 3D Front Elevation Render",
      "Complete 2D Floor Plan Included",
      "Exterior Material & Color Concept",
      "Vastu-Conscious Planning",
      "First 2 Revisions Free"
    ]
  },
  {
    id: "complete-structural",
    name: "Complete Structural Package",
    shortName: "Complete Structural",
    rate: 5,
    minPrice: 2499,
    maxPrice: 4999,
    delivery: "Up to 7 days",
    badge: "All-In-One Structural",
    popular: false,
    description: "Comprehensive structural drawings along with 2D floor planning and 3D front elevation.",
    features: [
      "Complete Structural Drawing Set",
      "2D Floor Plan Included",
      "3D Front Elevation Included",
      "Column, Footing & Beam Layout",
      "First 2 Revisions Free"
    ]
  }
];

const COUPONS_CONFIG = [
  {
    code: "2K27",
    type: "tiered-package",
    value: 27,
    tiers: { "basic-2d": 10, "3d-design": 20, "complete-structural": 27 },
    minOrder: 0,
    active: true,
    expiresAt: ""
  }
];

const READY_MADE_PLANS = [
  {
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
    image3D: "1.jpg",
    image2D: "1-2d.jpg"
  },
  {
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
    image3D: "2.jpg",
    image2D: "2-2d.jpg"
  },
  {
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
    image3D: "3.jpg",
    image2D: "3-2d.jpg"
  },
  {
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
    image3D: "4.jpg",
    image2D: "4-2d.jpg"
  },
  {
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
    image3D: "5.jpg",
    image2D: "5-2d.jpg"
  },
  {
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
    image3D: "6.jpg",
    image2D: "6-2d.jpg"
  },
  {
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
    image3D: "7.jpg",
    image2D: "7-2d.jpg"
  },
  {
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
    image3D: "8.jpg",
    image2D: "8-2d.jpg"
  },
  {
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
    image3D: "9.jpg",
    image2D: "9-2d.jpg"
  },
  {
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
    image3D: "10.jpg",
    image2D: "10-2d.jpg"
  }
];

const PORTFOLIO_ITEMS = [
  { id: "P-1", title: "Modern 3BHK Residence", category: "3D Elevation", description: "40x25 ft East Facing", imageUrl: "p1.jpg" },
  { id: "P-2", title: "Contemporary Duplex", category: "3D Floor Plan", description: "45x30 ft North Facing", imageUrl: "p2.jpg" },
  { id: "P-3", title: "Smart 2BHK Home", category: "3D Floor Plan", description: "35x20 ft West Facing", imageUrl: "p3.jpg" },
  { id: "P-4", title: "G+1 Urban Villa", category: "3D Elevation", description: "50x30 ft East Facing", imageUrl: "p4.jpg" },
  { id: "P-5", title: "Vastu-Balanced 3BHK", category: "3D Elevation", description: "40x30 ft South Facing", imageUrl: "p5.jpg" }
];

const REVIEWS_LIST = [];

const FAQS_DATA = [
  {
    question: "How can I order a house plan?",
    answer: "You can either customize a plan by entering your plot dimensions on our 'Get Your Custom Plan' page or select a fixed-price design from 'Explore Ready-Made Plans'. Once you review the price, click the WhatsApp button to send your pre-filled order details directly to our team for confirmation."
  },
  {
    question: "How is the price calculated?",
    answer: "For Custom Plans, price is based on your plot area (Length × Width in sq.ft.) multiplied by the package rate (₹2/sq.ft. for Basic 2D Only Naksha, ₹4/sq.ft. for 3D Design, or ₹5/sq.ft. for Complete Structural), subject to package minimum and maximum caps. Ground and G+1 have 0% extra floor charge, while G+2 adds 10%, G+3 adds 20%, and each additional floor adds 10%."
  },
  {
    question: "What information do I need to provide?",
    answer: "To get started, we only need your name, plot length and width in feet, plot facing direction, number of floors, your preferred package, and any optional special requirements."
  },
  {
    question: "Are plans Vastu-based?",
    answer: "Yes. UdaanBase follows a Vastu-conscious residential planning approach to ensure balanced room placement, natural light, and ventilation while keeping layouts practical."
  },
  {
    question: "How many revisions are free?",
    answer: "Your first 2 revisions are completely free. Any additional revisions beyond the first two carry a nominal 5–10% charge depending on scope and complexity, which is always communicated and confirmed with you before proceeding."
  },
  {
    question: "What are the delivery timelines?",
    answer: "Basic 2D Plan: Up to 2 days. 3D Design Package: Up to 5 days. Complete Structural Package: Up to 7 days. Ready-Made Plans: Within 24 hours. All timelines begin after formal order confirmation and receipt of necessary details."
  },
  {
    question: "Do you provide structural drawings?",
    answer: "Yes, structural drawings are included in our Complete Structural Package (which covers 2D floor plan, 3D front elevation, and structural drawings) as well as the complete option on Ready-Made plans."
  },
  {
    question: "Can I modify ready-made plans?",
    answer: "No. Ready-made designs are available strictly as shown and do not include plot dimension changes, room layout edits, or custom modifications. If you need changes, please choose our Custom House Plan service."
  },
  {
    question: "How will I receive my final drawings?",
    answer: "All finalized 2D plans, 3D front elevations, and structural drawing files are delivered digitally in high-resolution formats via WhatsApp and/or Email."
  },
  {
    question: "How do coupons work?",
    answer: "If you have an active promotional coupon code from UdaanBase, enter it in the Custom Plan calculator before continuing to WhatsApp. Valid fixed or percentage discounts are applied automatically after floor pricing."
  },
  {
    question: "Are there additional charges?",
    answer: "There are no hidden charges. Only multi-storey floor increments (above G+1) or optional revisions beyond your first 2 free revisions apply, and every figure is transparently displayed or confirmed in advance."
  },
  {
    question: "How can I contact UdaanBase?",
    answer: "You can reach us directly on WhatsApp at +91 7061570522 or email us at udaanbase@gmail.com."
  }
];

// ========================================================================
// WHATSAPP URL BUILDERS (PRESERVED)
// ========================================================================
function buildCustomWhatsAppUrl(details) {
  const lines = [
    `Hello UdaanBase! I want to enquire about a Custom House Plan.`,
    ``,
    `*Customer Name:* ${details.customerName}`,
    `*Plot Dimensions:* ${details.length} ft × ${details.width} ft (${details.area} sq.ft.)`,
    `*Plot Facing:* ${details.facing}`,
    `*Floors:* ${details.floorsLabel}`,
    `*Selected Package:* ${details.packageName}`,
    `*Estimated Base Price:* ₹${details.basePrice.toLocaleString("en-IN")}`
  ];
  if (details.additionalFloorCharge > 0) {
    lines.push(`*Additional Floor Charge:* ₹${details.additionalFloorCharge.toLocaleString("en-IN")}`);
  }
  if (details.couponCode) {
    lines.push(`*Coupon Applied:* ${details.couponCode} (-₹${details.discountAmount.toLocaleString("en-IN")})`);
  }
  lines.push(`*Final Estimated Price:* ₹${details.finalPrice.toLocaleString("en-IN")}`);
  if (details.requirements && details.requirements.trim()) {
    lines.push(`*Special Requirements:* ${details.requirements.trim()}`);
  }
  lines.push(``, `Please share the next steps to confirm my order.`);
  return `${BRAND_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(lines.join("\n"))}`;
}

function buildReadyMadeWhatsAppUrl(details) {
  const lines = [
    `Hello UdaanBase! I want to order a Ready-Made House Plan.`,
    ``,
    `*Customer Name:* ${details.customerName}`,
    `*Plan ID:* ${details.planId}`,
    `*Design Name:* ${details.designName}`,
    `*Plot Dimensions:* ${details.dimensions} (${details.facing} Facing)`,
    `*Selected Option:* ${details.packageName}`,
    `*Fixed Price:* ₹${details.price.toLocaleString("en-IN")}`,
    ``,
    `Please share payment & delivery details.`
  ];
  return `${BRAND_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(lines.join("\n"))}`;
}

// ========================================================================
// BRAND LOGO & VISUAL COMPONENTS
// ========================================================================
function UdaanBaseLogo({ lightText = false }) {
  const [imgError, setImgError] = useState(false);
  return h(
    "div",
    { className: "flex items-center gap-2.5 select-none" },
    !imgError
      ? h("img", {
          src: SITE_MEDIA.logo,
          alt: "UdaanBase Logo",
          onError: () => setImgError(true),
          className: "w-9 h-9 rounded-lg object-contain bg-white p-0.5 border border-[#12201B]/15 shrink-0"
        })
      : h(
          "div",
          { className: "w-9 h-9 rounded-lg bg-[#12201B] text-white flex items-center justify-center font-display font-extrabold text-sm shrink-0" },
          "UB"
        ),
    h(
      "div",
      { className: "flex flex-col leading-none" },
      h(
        "span",
        { className: `font-display text-lg font-extrabold tracking-tight ${lightText ? "text-white" : "text-[#12201B]"}` },
        "Udaan",
        h("span", { className: "text-[#D46514]" }, "Base")
      ),
      h(
        "span",
        { className: `text-[10px] font-semibold tracking-wider uppercase mt-0.5 ${lightText ? "text-white/65" : "text-[#52605A]"}` },
        "Architecture & Plans"
      )
    )
  );
}

function ArchitecturalVisual({ type = "3d", plan, customImageUrl = null, className = "aspect-[3/4]", priority = false }) {
  const [imgError, setImgError] = useState(false);
  const activeImg = customImageUrl || (type === "2d" ? plan?.image2D : plan?.image3D);
  useEffect(() => { setImgError(false); }, [activeImg]);

  if (activeImg && !imgError) {
    return h(
      "div",
      { className: `relative w-full overflow-hidden ${type === "2d" ? "bg-white" : "bg-[#EDE8DC]"} ${className}` },
      h("img", {
        src: activeImg,
        alt: `${plan?.name || "UdaanBase House Design"} — ${type === "2d" ? "2D Floor Plan" : "3D Elevation"}`,
        loading: priority ? "eager" : "lazy",
        decoding: "async",
        fetchPriority: priority ? "high" : "auto",
        onError: () => setImgError(true),
        className: `w-full h-full ${type === "2d" ? "object-contain p-2" : "object-cover"}`
      })
    );
  }
  return h(
    "div",
    { className: `w-full flex flex-col items-center justify-center p-6 text-center bg-[#EDE8DC] text-[#52605A] ${className}` },
    h(LucideIcon, { name: "image", className: "w-7 h-7 mb-2 opacity-60" }),
    h("span", { className: "text-xs font-semibold" }, "Drawing Preview")
  );
}

// ========================================================================
// INTERACTIVE ARCHITECTURAL TOOLS
// ========================================================================
const SHOW_OFFER_BANNER = true;

function OfferBanner() {
  return h(
    "a",
    {
      href: "custom-plan.html?coupon=2K27",
      className: "block bg-[#12201B] text-[#F6F3EC] text-center px-3 py-2 text-xs font-medium border-b border-white/10 hover:bg-[#1a2e27] transition-colors"
    },
    h("span", { className: "inline-flex items-center gap-2 flex-wrap justify-center" },
      h("span", { className: "px-1.5 py-0.5 rounded bg-[#D46514] text-white text-[10px] font-bold uppercase tracking-wider" }, "2027 Offer"),
      h("span", null, "Up to 27% off custom house plans with code "),
      h("strong", { className: "font-bold underline decoration-[#D46514] underline-offset-2" }, "2K27"),
      h("span", { className: "text-white/70 hidden sm:inline" }, "· Tap to apply in calculator →")
    )
  );
}

function House3D({ l, w, floors }) {
  const [turn, setTurn] = useState(-35);
  const k = 135 / Math.max(l, w, 1);
  const x = l * k;
  const z = w * k;
  const n = Math.min(floors, 8);
  const y = 24;
  const face = (cls, W, H, t) =>
    h("i", { className: cls, style: { width: W, height: H, marginLeft: -W / 2, marginTop: -H / 2, transform: t } });

  return h(
    "div",
    { className: "h3d bg-[#F6F3EC] rounded-xl border border-[#12201B]/12 p-3" },
    h("div", { className: "flex items-center justify-between text-[11px] font-semibold text-[#52605A] mb-1" },
      h("span", null, "3D Massing Preview"),
      h("span", { className: "tabular-nums text-[#12201B]" }, `${l}×${w} ft · ${floors}F`)
    ),
    h(
      "div",
      { className: "h3d-scene" },
      h(
        "div",
        { className: "h3d-model", style: { transform: `rotateX(-24deg) rotateY(${turn}deg)` } },
        face("ground", x + 32, z + 32, `translateY(${(n * y) / 2}px) rotateX(90deg)`),
        Array.from({ length: n }, (_, i) =>
          h(
            "div",
            { key: i, className: "floor", style: { transform: `translateY(${(n / 2 - i - 0.5) * y}px)` } },
            face("wall", x, y, `translateZ(${z / 2}px)`),
            face("wall", x, y, `rotateY(180deg) translateZ(${z / 2}px)`),
            face("wall side", z, y, `rotateY(90deg) translateZ(${x / 2}px)`),
            face("wall side", z, y, `rotateY(-90deg) translateZ(${x / 2}px)`),
            face("roof", x, z, `translateY(${-y / 2}px) rotateX(90deg)`)
          )
        )
      )
    ),
    h("input", {
      type: "range",
      min: -180,
      max: 180,
      value: turn,
      "aria-label": "Rotate 3D massing preview",
      onChange: e => setTurn(+e.target.value)
    }),
    h("p", { className: "text-[11px] text-[#52605A] mt-1" }, "Drag slider to rotate massing volume")
  );
}

function Compare({ plan, title = "Compare 2D Naksha ↔ 3D Elevation" }) {
  const [v, setV] = useState(50);
  return h(
    "div",
    { className: "flex flex-col items-center gap-3" },
    title && h("h3", { className: "font-display text-lg sm:text-xl font-bold text-[#12201B]" }, title),
    h(
      "div",
      { className: "cmp-stage rounded-xl" },
      h("img", { src: plan.image2D, alt: `${plan.name} 2D Floor Plan`, className: "cmp-plan", loading: "lazy", decoding: "async" }),
      h("img", {
        src: plan.image3D,
        alt: `${plan.name} 3D Elevation`,
        className: "cmp-house",
        loading: "lazy",
        decoding: "async",
        style: { clipPath: `inset(0 ${100 - v}% 0 0)` }
      }),
      h("span", { className: "absolute top-3 left-3 z-[2] px-2.5 py-1 rounded bg-[#12201B]/85 text-white text-[10px] font-bold uppercase tracking-wider" }, "3D Elevation"),
      h("span", { className: "absolute top-3 right-3 z-[2] px-2.5 py-1 rounded bg-white/95 border border-[#12201B]/15 text-[#12201B] text-[10px] font-bold uppercase tracking-wider" }, "2D Naksha"),
      h("div", { className: "cmp-divider", style: { left: `${v}%` } }),
      h("div", { className: "cmp-handle", style: { left: `${v}%` } }, "↔"),
      h("input", {
        type: "range",
        min: 0,
        max: 100,
        value: v,
        className: "cmp-input",
        "aria-label": "Drag to compare 2D floor plan and 3D elevation",
        onChange: e => setV(+e.target.value)
      })
    ),
    h("p", { className: "text-xs text-[#52605A]" }, "Slide left or right to inspect how the 2D layout translates to the 3D facade.")
  );
}

function ReviewForm() {
  const [stars, setStars] = useState(5);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const send = e => {
    e.preventDefault();
    const msg = `UdaanBase review\nName: ${name}\nRating: ${stars ? stars + "/5" : "not given"}\n${text}`;
    window.open(`${BRAND_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
  };
  return h(
    "section",
    { className: "pb-16 px-4 sm:px-6" },
    h(
      "form",
      { onSubmit: send, className: "studio-card rounded-2xl p-6 sm:p-8 max-w-xl mx-auto space-y-4" },
      h("div", null,
        h("h3", { className: "font-display text-xl font-bold text-[#12201B]" }, "Share Your Experience"),
        h("p", { className: "text-xs text-[#52605A] mt-1" }, "Your feedback helps other homeowners plan with confidence.")
      ),
      h("div", { className: "flex items-center gap-1.5" },
        [1, 2, 3, 4, 5].map(n =>
          h("button", {
            type: "button",
            key: n,
            onClick: () => setStars(n),
            "aria-label": `${n} stars`,
            "aria-pressed": n === stars,
            className: `text-2xl leading-none p-1 transition-colors ${n <= stars ? "text-[#D46514]" : "text-[#12201B]/20"}`
          }, "★")
        )
      ),
      h("input", {
        required: true,
        placeholder: "Your full name",
        value: name,
        onChange: e => setName(e.target.value),
        className: "w-full px-3.5 py-2.5 rounded-lg bg-[#F6F3EC] border border-[#12201B]/20 text-sm text-[#12201B] focus:outline-none focus:border-[#D46514]"
      }),
      h("textarea", {
        required: true,
        rows: 3,
        placeholder: "Tell us about your plot plan or 3D elevation experience...",
        value: text,
        onChange: e => setText(e.target.value),
        className: "w-full px-3.5 py-2.5 rounded-lg bg-[#F6F3EC] border border-[#12201B]/20 text-sm text-[#12201B] focus:outline-none focus:border-[#D46514]"
      }),
      h("button", {
        type: "submit",
        className: "w-full py-3 px-5 rounded-xl bg-[#12201B] hover:bg-[#1F5E4B] text-white font-bold text-sm transition-colors"
      }, "Send Review on WhatsApp")
    )
  );
}

// ========================================================================
// DYNAMIC METADATA FOR READY-MADE DETAIL PAGE (PRESERVED)
// ========================================================================
if (window.UB_PAGE === "ready-made-detail") {
  const plan = READY_MADE_PLANS.find(p => p.slug === new URLSearchParams(location.search).get("plan"));
  if (plan) {
    const title = `${plan.plotLength}x${plan.plotWidth} ${plan.facing} Facing House Plan (${plan.id}) | UdaanBase`;
    const url = "https://udaanbase-website.udaanbase.workers.dev/plan.html?plan=" + plan.slug;
    document.title = title;
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = url;
    for (const [q, v] of [
      ['meta[name="description"]', plan.description],
      ['meta[property="og:title"]', title],
      ['meta[property="og:description"]', plan.description],
      ['meta[property="og:url"]', url]
    ]) {
      const el = document.querySelector(q);
      if (el) el.content = v;
    }
  }
}

// ========================================================================
// MAIN APPLICATION
// ========================================================================
function App() {
  const [activePage] = useState(window.UB_PAGE);
  const [selectedPlanSlug] = useState(new URLSearchParams(location.search).get("plan") || READY_MADE_PLANS[0].slug);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const packagesList = PACKAGES_DATA;
  const couponsList = COUPONS_CONFIG;
  const readyMadeList = READY_MADE_PLANS;
  const portfolioItems = PORTFOLIO_ITEMS;
  const reviewsList = REVIEWS_LIST;

  // Homepage interactive comparison state
  const [homeCompareIdx, setHomeCompareIdx] = useState(0);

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

  // Ready-Made Plans Filter & Sort State
  const [facingFilter, setFacingFilter] = useState("All");
  const [sortBy, setSortBy] = useState("featured");

  // Ready-Made Plan Detail State
  const [rmViewMode, setRmViewMode] = useState("3d");
  const [rmSelectedPkg, setRmSelectedPkg] = useState("2d-3d");
  const [rmCustomerName, setRmCustomerName] = useState("");
  const [rmError, setRmError] = useState("");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxZoom, setLightboxZoom] = useState(1);

  // FAQ & Contact State
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [contactForm, setContactForm] = useState({ name: "", phone: "", message: "" });
  const [contactError, setContactError] = useState("");

  // Pricing Breakdown Calculation (EXACT ORIGINAL LOGIC)
  const pricingBreakdown = useMemo(() => {
    const pkg = packagesList.find(p => p.id === customForm.packageId) || packagesList[0] || PACKAGES_DATA[0];
    const validLength = Math.max(0, Number(customForm.length) || 0);
    const validWidth = Math.max(0, Number(customForm.width) || 0);
    const area = validLength * validWidth;
    const fullBase = Math.max(pkg.minPrice, area * pkg.rate);
    const basePrice = Math.min(pkg.maxPrice, fullBase);

    let totalFloors = 1;
    if (customForm.floorOption === "Ground Floor") totalFloors = 1;
    else if (customForm.floorOption === "G+1") totalFloors = 2;
    else if (customForm.floorOption === "G+2") totalFloors = 3;
    else if (customForm.floorOption === "G+3") totalFloors = 4;
    else if (customForm.floorOption === "G+4") totalFloors = 5;
    else if (customForm.floorOption === "Other") {
      totalFloors = Math.max(1, parseInt(customForm.customFloors, 10) || 1);
    }

    const additionalPercentage = Math.max(0, totalFloors - 2) * 10;
    const additionalFloorCharge = Math.round(basePrice * (additionalPercentage / 100));
    const adjustedPrice = basePrice + additionalFloorCharge;

    let appliedPercent = 0;
    let offerBase = fullBase;
    if (appliedCoupon) {
      if (appliedCoupon.type === "fixed") {
        offerBase = fullBase - appliedCoupon.value;
      } else {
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
      setCouponFeedback({ valid: false, message: "Please enter a coupon code." });
      return;
    }
    const builtIn2K27 = COUPONS_CONFIG.find(c => c.code === "2K27");
    const coupon = couponsList.find(c => c.code.toUpperCase() === code) || (code === "2K27" ? builtIn2K27 : null);
    if (!coupon) {
      setAppliedCoupon(null);
      setCouponFeedback({ valid: false, message: "Invalid coupon code. Please check and try again." });
      return;
    }
    if (!coupon.active) {
      setAppliedCoupon(null);
      setCouponFeedback({ valid: false, message: "This coupon code is currently inactive." });
      return;
    }
    if (coupon.expiresAt && new Date(coupon.expiresAt) < new Date()) {
      setAppliedCoupon(null);
      setCouponFeedback({ valid: false, message: "This coupon code has expired." });
      return;
    }
    if (coupon.minOrder && pricingBreakdown.adjustedPrice < Number(coupon.minOrder)) {
      setAppliedCoupon(null);
      setCouponFeedback({ valid: false, message: `Minimum order value of ₹${coupon.minOrder} required for this coupon.` });
      return;
    }
    setAppliedCoupon(coupon);
    if (coupon.type === "tiered-package") {
      setCouponFeedback({
        valid: true,
        message: `Code "2K27" applied — discount reflected in your price breakdown.`
      });
    } else {
      setCouponFeedback({ valid: true, message: `Coupon "${coupon.code}" applied successfully.` });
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
    const finalFacing = customForm.facing === "Other" ? customForm.customFacing.trim() : customForm.facing;
    const floorsLabel = customForm.floorOption === "Other" ? `${pricingBreakdown.totalFloors} Floors` : customForm.floorOption;
    const url = buildCustomWhatsAppUrl({
      customerName: customForm.customerName.trim(),
      length: l,
      width: w,
      area: pricingBreakdown.area,
      facing: finalFacing,
      floorsLabel,
      packageName: pricingBreakdown.packageName,
      couponCode: appliedCoupon ? appliedCoupon.code : null,
      requirements: customForm.requirements,
      basePrice: pricingBreakdown.basePrice,
      additionalFloorCharge: pricingBreakdown.additionalFloorCharge,
      discountAmount: pricingBreakdown.discountAmount,
      finalPrice: pricingBreakdown.finalPrice
    });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleSelectPackageFromHome = id => {
    if (window.ubShowNavLoader) window.ubShowNavLoader("Opening Calculator…");
    location.href = "custom-plan.html?pkg=" + id;
  };

  const navigateTo = (page, slug = null) => {
    if (window.ubShowNavLoader) {
      const labels = {
        "custom-plan": "Opening Calculator…",
        "ready-made-plans": "Loading Plans…",
        "ready-made-detail": "Loading Plan Details…",
        portfolio: "Loading Portfolio…",
        services: "Loading Services…",
        contact: "Opening Contact…"
      };
      window.ubShowNavLoader(labels[page] || "Opening Page…");
    }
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
        message: "Code " + c.code + " applied. Discount reflected in your breakdown."
      });
    }
  }, []);

  const NAV_ITEMS = [
    { id: "home", label: "Home" },
    { id: "custom-plan", label: "Custom Calculator" },
    { id: "ready-made-plans", label: "Ready-Made Plans" },
    { id: "services", label: "Services" },
    { id: "portfolio", label: "Portfolio" },
    { id: "how-it-works", label: "How It Works" },
    { id: "reviews", label: "Reviews" },
    { id: "faqs", label: "FAQs" },
    { id: "contact", label: "Contact" },
    { id: "terms-and-conditions", label: "Terms" }
  ];

  // ======================================================================
  // HEADER (CRISP EDITORIAL NAVIGATION)
  // ======================================================================
  const renderHeader = () =>
    h(
      "header",
      { className: "sticky top-0 z-40 bg-[#F6F3EC]/95 backdrop-blur-md border-b border-[#12201B]/12" },
      h(
        "div",
        { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3" },
        h(
          "button",
          {
            type: "button",
            onClick: () => navigateTo("home"),
            className: "text-left focus:outline-none"
          },
          h(UdaanBaseLogo, { lightText: false })
        ),
        h(
          "nav",
          { className: "hidden lg:flex items-center gap-1" },
          NAV_ITEMS.slice(0, 6).map(item => {
            const isActive = activePage === item.id;
            return h(
              "button",
              {
                type: "button",
                key: item.id,
                onClick: () => navigateTo(item.id),
                className: `px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  isActive
                    ? "bg-[#12201B] text-white"
                    : "text-[#52605A] hover:text-[#12201B] hover:bg-[#12201B]/5"
                }`
              },
              item.label
            );
          }),
          h(
            "button",
            {
              type: "button",
              onClick: () => setMobileMenuOpen(!mobileMenuOpen),
              className: "px-3 py-1.5 rounded-lg text-xs font-semibold text-[#52605A] hover:text-[#12201B] hover:bg-[#12201B]/5 flex items-center gap-1"
            },
            h("span", null, "More"),
            h(LucideIcon, { name: "chevron-down", className: "w-3.5 h-3.5" })
          )
        ),
        h(
          "div",
          { className: "flex items-center gap-2" },
          h(
            "a",
            {
              href: BRAND_CONFIG.contact.whatsappUrl,
              target: "_blank",
              rel: "noopener noreferrer",
              className: "inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-lg bg-[#1F5E4B] hover:bg-[#174839] text-white text-xs font-bold transition-colors"
            },
            h(LucideIcon, { name: "phone", className: "w-3.5 h-3.5" }),
            h("span", { className: "hidden sm:inline" }, "WhatsApp")
          ),
          h(
            "button",
            {
              type: "button",
              onClick: () => setMobileMenuOpen(!mobileMenuOpen),
              "aria-label": "Toggle Menu",
              "aria-expanded": mobileMenuOpen,
              className: "lg:hidden p-2 rounded-lg border border-[#12201B]/15 bg-white text-[#12201B]"
            },
            h(LucideIcon, { name: mobileMenuOpen ? "x" : "menu", className: "w-5 h-5" })
          )
        )
      ),
      mobileMenuOpen &&
        h(
          "div",
          { className: "border-t border-[#12201B]/10 bg-white px-4 py-4 shadow-lg" },
          h(
            "div",
            { className: "max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2" },
            NAV_ITEMS.map(item => {
              const isActive = activePage === item.id;
              return h(
                "button",
                {
                  type: "button",
                  key: item.id,
                  onClick: () => navigateTo(item.id),
                  className: `px-3 py-2.5 rounded-lg text-left text-xs font-semibold flex items-center justify-between transition-colors ${
                    isActive
                      ? "bg-[#12201B] text-white"
                      : "bg-[#F6F3EC] text-[#12201B] hover:bg-[#EDE8DC]"
                  }`
                },
                h("span", null, item.label),
                h(LucideIcon, { name: "arrow-right", className: "w-3.5 h-3.5 opacity-60" })
              );
            })
          )
        )
    );

  // ======================================================================
  // CUSTOM PLAN CALCULATOR
  // ======================================================================
  const renderCustomPlanPage = () => {
    const plotL = Math.max(10, Math.min(100, Number(customForm.length) || 40));
    const plotW = Math.max(10, Math.min(100, Number(customForm.width) || 30));
    const maxDim = Math.max(plotL, plotW);
    const boxW = Math.round((plotL / maxDim) * 165);
    const boxH = Math.round((plotW / maxDim) * 110);
    const presets = [
      { label: "20×30", l: "30", w: "20" },
      { label: "25×40", l: "40", w: "25" },
      { label: "30×40", l: "40", w: "30" },
      { label: "30×50", l: "50", w: "30" },
      { label: "40×60", l: "60", w: "40" }
    ];

    return h(
      "section",
      { className: "py-8 sm:py-14 bg-[#F6F3EC] bg-draft-grid min-h-[85vh]" },
      h(
        "div",
        { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" },
        h(
          "div",
          { className: "mb-6 sm:mb-10 max-w-2xl" },
          h("span", { className: "text-[11px] font-bold uppercase tracking-widest text-[#D46514]" }, "Custom House Plan Studio"),
          h("h1", { className: "font-display text-3xl sm:text-5xl font-extrabold text-[#12201B] mt-1" }, "Calculate Your Custom Plan"),
          h("p", { className: "mt-2 text-sm sm:text-base text-[#52605A]" }, "Enter your plot dimensions and floors for an instant transparent estimate. First 2 revisions are free.")
        ),
        // Mobile Sticky Live Estimate Bar
        h(
          "div",
          { className: "lg:hidden sticky top-16 z-30 rounded-xl px-4 py-2.5 mb-5 bg-[#12201B] text-white flex items-center justify-between shadow-md" },
          h("div", null,
            h("div", { className: "text-[10px] uppercase tracking-wider text-white/65" }, `${pricingBreakdown.area.toLocaleString("en-IN")} sq.ft. · ${pricingBreakdown.totalFloors}F`),
            h("div", { className: "text-xs font-semibold text-white truncate max-w-[180px]" }, pricingBreakdown.packageName)
          ),
          h("div", { className: "text-right" },
            h("div", { className: "text-[10px] uppercase tracking-wider text-white/65" }, "Estimate"),
            h("div", { className: "font-display text-xl font-extrabold text-[#F59E56]" }, h(AnimatedPrice, { value: pricingBreakdown.finalPrice }))
          )
        ),
        h(
          "div",
          { className: "grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" },
          h(
            "div",
            { className: "lg:col-span-7" },
            h(
              "form",
              { onSubmit: handleCustomWhatsAppSubmit, className: "studio-card rounded-2xl p-5 sm:p-8 space-y-6" },
              customFormError &&
                h("div", { className: "p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700 flex items-center gap-2" },
                  h(LucideIcon, { name: "alert-circle", className: "w-4 h-4 shrink-0" }),
                  h("span", null, customFormError)
                ),
              // Quick Presets
              h(
                "div",
                null,
                h("span", { className: "block text-[11px] font-bold uppercase tracking-wider text-[#52605A] mb-2" }, "Quick Plot Presets (ft)"),
                h(
                  "div",
                  { className: "flex flex-wrap gap-2" },
                  presets.map(p => {
                    const active = customForm.length === p.l && customForm.width === p.w;
                    return h("button", {
                      type: "button",
                      key: p.label,
                      onClick: () => setCustomForm({ ...customForm, length: p.l, width: p.w }),
                      className: `px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                        active ? "bg-[#12201B] text-white border-[#12201B]" : "bg-[#F6F3EC] text-[#12201B] border-[#12201B]/15 hover:border-[#12201B]/40"
                      }`
                    }, p.label);
                  })
                )
              ),
              h(
                "div",
                null,
                h("label", { className: "block text-xs font-bold uppercase tracking-wider text-[#12201B] mb-1.5" },
                  "1. Customer Name ", h("span", { className: "text-[#D46514]" }, "*")
                ),
                h("input", {
                  type: "text",
                  required: true,
                  placeholder: "Enter your full name",
                  value: customForm.customerName,
                  onChange: e => setCustomForm({ ...customForm, customerName: e.target.value }),
                  className: "w-full px-4 py-3 rounded-xl bg-[#F6F3EC] border border-[#12201B]/20 text-[#12201B] placeholder-[#52605A]/60 text-sm focus:outline-none focus:border-[#D46514]"
                })
              ),
              h(
                "div",
                { className: "grid grid-cols-2 gap-4" },
                h(
                  "div",
                  null,
                  h("label", { className: "block text-xs font-bold uppercase tracking-wider text-[#12201B] mb-1.5" },
                    "2. Length (ft) ", h("span", { className: "text-[#D46514]" }, "*")
                  ),
                  h("input", {
                    type: "number",
                    min: "1",
                    step: "any",
                    required: true,
                    value: customForm.length,
                    onChange: e => setCustomForm({ ...customForm, length: e.target.value }),
                    className: "w-full px-4 py-3 rounded-xl bg-[#F6F3EC] border border-[#12201B]/20 text-[#12201B] text-sm font-bold tabular-nums focus:outline-none focus:border-[#D46514]"
                  })
                ),
                h(
                  "div",
                  null,
                  h("label", { className: "block text-xs font-bold uppercase tracking-wider text-[#12201B] mb-1.5" },
                    "3. Width (ft) ", h("span", { className: "text-[#D46514]" }, "*")
                  ),
                  h("input", {
                    type: "number",
                    min: "1",
                    step: "any",
                    required: true,
                    value: customForm.width,
                    onChange: e => setCustomForm({ ...customForm, width: e.target.value }),
                    className: "w-full px-4 py-3 rounded-xl bg-[#F6F3EC] border border-[#12201B]/20 text-[#12201B] text-sm font-bold tabular-nums focus:outline-none focus:border-[#D46514]"
                  })
                )
              ),
              h(
                "div",
                { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" },
                h(
                  "div",
                  null,
                  h("label", { className: "block text-xs font-bold uppercase tracking-wider text-[#12201B] mb-1.5" }, "4. Plot Facing"),
                  h(
                    "select",
                    {
                      value: customForm.facing,
                      onChange: e => setCustomForm({ ...customForm, facing: e.target.value }),
                      className: "w-full px-4 py-3 rounded-xl bg-[#F6F3EC] border border-[#12201B]/20 text-[#12201B] text-sm font-semibold focus:outline-none focus:border-[#D46514]"
                    },
                    ["North", "South", "East", "West", "Other"].map(dir => h("option", { key: dir, value: dir }, dir))
                  ),
                  customForm.facing === "Other" &&
                    h("input", {
                      type: "text",
                      required: true,
                      placeholder: "Specify facing (e.g. North-East)",
                      value: customForm.customFacing,
                      onChange: e => setCustomForm({ ...customForm, customFacing: e.target.value }),
                      className: "mt-2.5 w-full px-4 py-2.5 rounded-xl bg-[#F6F3EC] border border-[#12201B]/20 text-[#12201B] text-sm"
                    })
                ),
                h(
                  "div",
                  null,
                  h("label", { className: "block text-xs font-bold uppercase tracking-wider text-[#12201B] mb-1.5" }, "5. Number of Floors"),
                  h(
                    "select",
                    {
                      value: customForm.floorOption,
                      onChange: e => setCustomForm({ ...customForm, floorOption: e.target.value }),
                      className: "w-full px-4 py-3 rounded-xl bg-[#F6F3EC] border border-[#12201B]/20 text-[#12201B] text-sm font-semibold focus:outline-none focus:border-[#D46514]"
                    },
                    ["Ground Floor", "G+1", "G+2", "G+3", "G+4", "Other"].map(fl => h("option", { key: fl, value: fl }, fl))
                  ),
                  customForm.floorOption === "Other" &&
                    h("input", {
                      type: "number",
                      min: "1",
                      step: "1",
                      required: true,
                      placeholder: "Total floors (e.g. 6)",
                      value: customForm.customFloors,
                      onChange: e => setCustomForm({ ...customForm, customFloors: e.target.value }),
                      className: "mt-2.5 w-full px-4 py-2.5 rounded-xl bg-[#F6F3EC] border border-[#12201B]/20 text-[#12201B] text-sm font-semibold"
                    })
                )
              ),
              h(
                "div",
                null,
                h("label", { className: "block text-xs font-bold uppercase tracking-wider text-[#12201B] mb-2" }, "6. Select Package"),
                h(
                  "div",
                  { className: "grid grid-cols-1 sm:grid-cols-3 gap-3" },
                  packagesList.map(pkg => {
                    const selected = customForm.packageId === pkg.id;
                    return h(
                      "button",
                      {
                        type: "button",
                        key: pkg.id,
                        onClick: () => setCustomForm({ ...customForm, packageId: pkg.id }),
                        className: `p-4 rounded-xl border-2 text-left transition-all ${
                          selected
                            ? "border-[#D46514] bg-[#D46514]/8"
                            : "border-[#12201B]/12 bg-[#F6F3EC]/60 hover:border-[#12201B]/30"
                        }`
                      },
                      pkg.popular &&
                        h("span", { className: "inline-block px-2 py-0.5 rounded bg-[#D46514] text-white text-[10px] font-bold uppercase mb-1.5" }, "Popular"),
                      h("div", { className: "text-sm font-bold text-[#12201B]" }, pkg.shortName),
                      h("div", { className: "text-lg font-extrabold text-[#1F5E4B] mt-1 tabular-nums" }, `₹${pkg.rate}/sq.ft.`),
                      h("div", { className: "text-[11px] text-[#52605A] mt-0.5 tabular-nums" }, `₹${pkg.minPrice.toLocaleString("en-IN")} – ₹${pkg.maxPrice.toLocaleString("en-IN")}`)
                    );
                  })
                )
              ),
              h(
                "div",
                null,
                h("label", { className: "block text-xs font-bold uppercase tracking-wider text-[#12201B] mb-1.5" }, "7. Special Requirements (Optional)"),
                h("textarea", {
                  rows: 3,
                  placeholder: "Parking preference, pooja room, staircase placement, open courtyard...",
                  value: customForm.requirements,
                  onChange: e => setCustomForm({ ...customForm, requirements: e.target.value }),
                  className: "w-full px-4 py-3 rounded-xl bg-[#F6F3EC] border border-[#12201B]/20 text-[#12201B] placeholder-[#52605A]/60 text-sm focus:outline-none focus:border-[#D46514]"
                })
              ),
              h(
                "div",
                { className: "p-4 rounded-xl bg-[#F6F3EC] border border-[#12201B]/12 space-y-2.5" },
                h("label", { className: "flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#12201B]" },
                  h(LucideIcon, { name: "tag", className: "w-3.5 h-3.5 text-[#D46514]" }),
                  " Promotional Coupon Code"
                ),
                h(
                  "div",
                  { className: "flex flex-col sm:flex-row gap-2" },
                  h("input", {
                    type: "text",
                    placeholder: "Enter code (e.g. 2K27)",
                    value: couponInput,
                    onChange: e => setCouponInput(e.target.value),
                    className: "flex-1 px-4 py-2.5 rounded-lg bg-white border border-[#12201B]/20 text-[#12201B] text-sm uppercase focus:outline-none focus:border-[#D46514]"
                  }),
                  appliedCoupon
                    ? h("button", {
                        type: "button",
                        onClick: handleRemoveCoupon,
                        className: "px-4 py-2.5 rounded-lg bg-[#12201B]/10 hover:bg-[#12201B]/20 text-[#12201B] text-xs font-bold"
                      }, "Remove")
                    : h("button", {
                        type: "button",
                        onClick: handleApplyCoupon,
                        className: "px-5 py-2.5 rounded-lg bg-[#12201B] hover:bg-[#1F5E4B] text-white text-xs font-bold transition-colors"
                      }, "Apply Code")
                ),
                couponFeedback &&
                  h("p", { className: `text-xs font-semibold ${couponFeedback.valid ? "text-[#1F5E4B]" : "text-red-600"}` }, couponFeedback.message)
              ),
              h(
                "button",
                {
                  type: "submit",
                  className: "w-full py-4 px-6 rounded-xl bg-[#1F5E4B] hover:bg-[#174839] text-white font-bold text-base flex items-center justify-center gap-2.5 transition-colors"
                },
                h(LucideIcon, { name: "phone", className: "w-5 h-5" }),
                h("span", null, "Continue to WhatsApp")
              )
            )
          ),
          // Right Column: Live Breakdown & 3D Massing
          h(
            "div",
            { className: "lg:col-span-5" },
            h(
              "div",
              { className: "studio-card draft-frame rounded-2xl p-5 sm:p-7 space-y-5 lg:sticky lg:top-24" },
              h(
                "div",
                { className: "flex items-center justify-between border-b border-[#12201B]/10 pb-4" },
                h("div", null,
                  h("span", { className: "text-[11px] font-bold uppercase tracking-widest text-[#D46514]" }, "Live Estimate"),
                  h("h2", { className: "font-display text-xl font-extrabold text-[#12201B]" }, "Price Breakdown")
                ),
                h("span", { className: "px-3 py-1 rounded-lg bg-[#EDE8DC] text-[#12201B] text-xs font-bold tabular-nums" },
                  `${pricingBreakdown.area.toLocaleString("en-IN")} sq.ft.`
                )
              ),
              h(House3D, { l: plotL, w: plotW, floors: pricingBreakdown.totalFloors }),
              h(
                "div",
                { className: "rounded-xl bg-[#F6F3EC] border border-[#12201B]/12 p-4 flex flex-col items-center justify-center min-h-[150px]" },
                h("div", { className: "text-[10px] font-bold text-[#52605A] mb-2 uppercase tracking-widest" },
                  `Plot Footprint · ${customForm.facing === "Other" ? customForm.customFacing || "Custom" : customForm.facing} Facing`
                ),
                h(
                  "div",
                  {
                    className: "border-2 border-[#1F5E4B] bg-white rounded flex items-center justify-center transition-all duration-200",
                    style: { width: `${boxW}px`, height: `${boxH}px` }
                  },
                  h("div", { className: "text-center px-2" },
                    h("div", { className: "text-xs font-extrabold text-[#12201B] tabular-nums" }, `${customForm.length || 0}×${customForm.width || 0} ft`),
                    h("div", { className: "text-[10px] text-[#D46514] font-bold" }, `${pricingBreakdown.totalFloors} Floor${pricingBreakdown.totalFloors > 1 ? "s" : ""}`)
                  )
                )
              ),
              h(
                "div",
                { className: "space-y-2.5 text-sm" },
                h("div", { className: "flex justify-between text-[#52605A]" },
                  h("span", null, "Plot Area"),
                  h("strong", { className: "text-[#12201B] tabular-nums" }, `${pricingBreakdown.area.toLocaleString("en-IN")} sq.ft.`)
                ),
                h("div", { className: "flex justify-between text-[#52605A]" },
                  h("span", null, "Package"),
                  h("strong", { className: "text-[#12201B] text-right" }, pricingBreakdown.packageName)
                ),
                h("div", { className: "flex justify-between text-[#52605A]" },
                  h("span", null, `Base Price (₹${pricingBreakdown.rate}/sq.ft.)`),
                  h("strong", { className: "text-[#12201B] tabular-nums" }, `₹${pricingBreakdown.basePrice.toLocaleString("en-IN")}`)
                ),
                h("div", { className: "flex justify-between text-[#52605A]" },
                  h("span", null, `Additional Floor Charge ${pricingBreakdown.additionalPercentage > 0 ? `(+${pricingBreakdown.additionalPercentage}%)` : "(0%)"}`),
                  h("strong", { className: "text-[#12201B] tabular-nums" }, `₹${pricingBreakdown.additionalFloorCharge.toLocaleString("en-IN")}`)
                ),
                appliedCoupon && pricingBreakdown.discountAmount === 0 &&
                  h("p", { className: "text-xs text-[#52605A]" }, "Offer applied on full area price; still above package maximum cap."),
                pricingBreakdown.discountAmount > 0 &&
                  h("div", { className: "flex justify-between text-[#1F5E4B] font-bold" },
                    h("span", null, `Coupon (${appliedCoupon?.code})`),
                    h("span", { className: "tabular-nums" }, `-₹${pricingBreakdown.discountAmount.toLocaleString("en-IN")}`)
                  )
              ),
              h(
                "div",
                { className: "pt-4 border-t border-[#12201B]/12 flex items-baseline justify-between" },
                h("span", { className: "text-xs font-bold text-[#52605A] uppercase tracking-wider" }, "Final Estimate"),
                h("span", { className: "font-display text-3xl sm:text-4xl font-extrabold text-[#D46514]" },
                  h(AnimatedPrice, { value: pricingBreakdown.finalPrice })
                )
              ),
              h(
                "div",
                { className: "p-3.5 rounded-xl bg-[#F6F3EC] text-xs text-[#52605A] space-y-1" },
                h("p", { className: "font-bold text-[#12201B]" }, "Included with every custom plan:"),
                h("p", null, "• First 2 revisions free · No hidden charges"),
                h("p", null, `• Direct support on WhatsApp (${BRAND_CONFIG.contact.whatsappDisplay})`)
              )
            )
          )
        )
      )
    );
  };

  // ======================================================================
  // READY-MADE PLANS PAGE
  // ======================================================================
  const renderReadyMadePlansPage = () => {
    const filtered = facingFilter === "All" ? readyMadeList : readyMadeList.filter(p => p.facing === facingFilter);
    const sorted = [...filtered].sort((a, b) => {
      if (sortBy === "price-asc") return a.price2D - b.price2D;
      if (sortBy === "area-desc") return b.plotLength * b.plotWidth - a.plotLength * a.plotWidth;
      return 0;
    });

    return h(
      "section",
      { className: "py-10 sm:py-14 bg-[#F6F3EC] min-h-[85vh]" },
      h(
        "div",
        { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" },
        h(
          "div",
          { className: "flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-6" },
          h("div", null,
            h("span", { className: "text-[11px] font-bold uppercase tracking-widest text-[#D46514]" }, "Fixed-Price Collection · 24h Delivery"),
            h("h1", { className: "font-display text-3xl sm:text-5xl font-extrabold text-[#12201B] mt-1" }, "Ready-Made House Plans"),
            h("p", { className: "mt-2 text-[#52605A] max-w-2xl text-sm sm:text-base" }, "Pre-designed Vastu-conscious 2D layouts and 3D front elevations ready for immediate WhatsApp delivery.")
          ),
          h(
            "div",
            { className: "flex flex-wrap items-center gap-2" },
            ["All", "East", "North", "West", "South"].map(dir =>
              h("button", {
                key: dir,
                type: "button",
                onClick: () => setFacingFilter(dir),
                className: `px-3.5 py-2 rounded-lg text-xs font-bold border transition-colors ${
                  facingFilter === dir
                    ? "bg-[#12201B] text-white border-[#12201B]"
                    : "bg-white text-[#12201B] border-[#12201B]/15 hover:border-[#12201B]/40"
                }`
              }, dir === "All" ? "All Facings" : dir)
            ),
            h(
              "select",
              {
                value: sortBy,
                onChange: e => setSortBy(e.target.value),
                "aria-label": "Sort plans",
                className: "px-3 py-2 rounded-lg bg-white border border-[#12201B]/15 text-xs font-semibold text-[#12201B]"
              },
              h("option", { value: "featured" }, "Sort: Featured"),
              h("option", { value: "price-asc" }, "Price: Low to High"),
              h("option", { value: "area-desc" }, "Plot Size: Largest")
            )
          )
        ),
        h(
          "div",
          { className: "mb-7 p-3.5 rounded-xl bg-[#EDE8DC] border border-[#12201B]/12 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#12201B]" },
          h("span", null, "Ready-made designs are delivered strictly as shown. Need plot or room changes?"),
          h("button", {
            type: "button",
            onClick: () => navigateTo("custom-plan"),
            className: "font-bold text-[#D46514] hover:underline"
          }, "Switch to Custom Calculator →")
        ),
        h(
          "div",
          { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" },
          sorted.map(plan =>
            h(
              "article",
              { key: plan.id, className: "studio-card studio-card-hover rounded-2xl overflow-hidden flex flex-col justify-between" },
              h(
                "div",
                null,
                h(
                  "div",
                  { className: "relative bg-[#EDE8DC] cursor-pointer", onClick: () => navigateTo("ready-made-detail", plan.slug) },
                  h(ArchitecturalVisual, { type: "3d", plan, className: "aspect-[4/5]" }),
                  h("span", { className: "absolute top-3 left-3 px-2.5 py-1 rounded bg-[#12201B]/90 text-white text-[11px] font-bold" }, `${plan.facing} Facing`),
                  h("span", { className: "absolute top-3 right-3 px-2.5 py-1 rounded bg-white/95 text-[#12201B] text-[11px] font-bold tabular-nums" }, `${plan.plotLength}×${plan.plotWidth} ft`)
                ),
                h(
                  "div",
                  { className: "p-5" },
                  h("div", { className: "flex items-center justify-between text-[11px] font-bold text-[#52605A] uppercase tracking-wider mb-1" },
                    h("span", null, plan.id),
                    h("span", null, `${plan.floors} · ${(plan.plotLength * plan.plotWidth).toLocaleString("en-IN")} sq.ft.`)
                  ),
                  h("h2", { className: "font-display text-lg font-bold text-[#12201B]" }, plan.name),
                  h("p", { className: "text-xs text-[#52605A] mt-2 line-clamp-2" }, plan.description)
                )
              ),
              h(
                "div",
                { className: "px-5 pb-5 pt-3 border-t border-[#12201B]/10 flex items-center justify-between" },
                h("div", null,
                  h("span", { className: "text-[11px] text-[#52605A] block" }, "Starting from"),
                  h("span", { className: "font-display text-xl font-extrabold text-[#D46514] tabular-nums" }, `₹${plan.price2D.toLocaleString("en-IN")}`)
                ),
                h(
                  "button",
                  {
                    type: "button",
                    onClick: () => navigateTo("ready-made-detail", plan.slug),
                    className: "px-4 py-2.5 rounded-lg bg-[#12201B] hover:bg-[#1F5E4B] text-white text-xs font-bold transition-colors flex items-center gap-1.5"
                  },
                  h("span", null, "Inspect Plan"),
                  h(LucideIcon, { name: "arrow-right", className: "w-3.5 h-3.5" })
                )
              )
            )
          )
        )
      )
    );
  };

  // ======================================================================
  // READY-MADE PLAN DETAIL PAGE
  // ======================================================================
  const renderReadyMadeDetailPage = () => {
    const plan = readyMadeList.find(p => p.slug === selectedPlanSlug) || readyMadeList[0];
    const pkgOptions = [
      { id: "2d", label: "Only 2D Plan", price: plan.price2D, desc: "2D Floor Layout PDF with dimensions" },
      { id: "2d-3d", label: "2D + 3D Elevation", price: plan.price2D3D, desc: "2D Floor Plan + 3D Front Exterior Render" },
      { id: "complete", label: "2D + 3D + Structural", price: plan.priceComplete, desc: "Complete construction-ready structural set" }
    ];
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

    return h(
      "section",
      { className: "py-8 sm:py-12 bg-[#F6F3EC] min-h-[85vh]" },
      h(
        "div",
        { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" },
        h(
          "button",
          {
            type: "button",
            onClick: () => navigateTo("ready-made-plans"),
            className: "inline-flex items-center gap-1.5 text-xs font-bold text-[#12201B] hover:text-[#D46514] mb-5"
          },
          h(LucideIcon, { name: "chevron-left", className: "w-4 h-4" }),
          "Back to Ready-Made Plans"
        ),
        h(
          "div",
          { className: "grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" },
          h(
            "div",
            { className: "lg:col-span-7 space-y-4" },
            h(
              "div",
              { className: "studio-card rounded-2xl overflow-hidden" },
              h(
                "div",
                { className: "p-3 sm:p-4 bg-[#EDE8DC]/60 border-b border-[#12201B]/10 flex flex-wrap items-center justify-between gap-2" },
                h(
                  "div",
                  { className: "inline-flex rounded-lg bg-white p-1 border border-[#12201B]/12" },
                  h("button", {
                    type: "button",
                    onClick: () => setRmViewMode("3d"),
                    className: `px-3.5 py-1.5 rounded-md text-xs font-bold transition-colors ${rmViewMode === "3d" ? "bg-[#12201B] text-white" : "text-[#52605A]"}`
                  }, "3D Elevation"),
                  h("button", {
                    type: "button",
                    onClick: () => setRmViewMode("2d"),
                    className: `px-3.5 py-1.5 rounded-md text-xs font-bold transition-colors ${rmViewMode === "2d" ? "bg-[#12201B] text-white" : "text-[#52605A]"}`
                  }, "2D Floor Plan")
                ),
                h(
                  "button",
                  {
                    type: "button",
                    onClick: () => { setLightboxZoom(1); setLightboxOpen(true); },
                    className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#12201B]/15 text-xs font-bold text-[#12201B] hover:border-[#12201B]/40"
                  },
                  h(LucideIcon, { name: "maximize-2", className: "w-3.5 h-3.5 text-[#D46514]" }),
                  h("span", null, "Zoom")
                )
              ),
              h(
                "div",
                {
                  onClick: () => { setLightboxZoom(1); setLightboxOpen(true); },
                  className: "cursor-zoom-in flex justify-center bg-[#F6F3EC] p-3 sm:p-5"
                },
                h("div", { className: "w-full max-w-[380px] rounded-xl overflow-hidden border border-[#12201B]/12" },
                  h(ArchitecturalVisual, { type: rmViewMode, plan, className: "aspect-[3/4]", priority: true })
                )
              ),
              h(
                "div",
                { className: "p-3 sm:p-4 bg-white border-t border-[#12201B]/10 grid grid-cols-2 gap-3" },
                h("button", {
                  type: "button",
                  onClick: () => setRmViewMode("3d"),
                  className: `rounded-xl overflow-hidden border-2 text-left transition-all ${rmViewMode === "3d" ? "border-[#D46514]" : "border-[#12201B]/12 opacity-75"}`
                },
                  h(ArchitecturalVisual, { type: "3d", plan, className: "aspect-[4/3]" }),
                  h("div", { className: "px-2.5 py-1.5 text-[11px] font-bold text-[#12201B]" }, "3D Front Elevation")
                ),
                h("button", {
                  type: "button",
                  onClick: () => setRmViewMode("2d"),
                  className: `rounded-xl overflow-hidden border-2 text-left transition-all ${rmViewMode === "2d" ? "border-[#D46514]" : "border-[#12201B]/12 opacity-75"}`
                },
                  h(ArchitecturalVisual, { type: "2d", plan, className: "aspect-[4/3]" }),
                  h("div", { className: "px-2.5 py-1.5 text-[11px] font-bold text-[#12201B]" }, "2D Floor Layout")
                )
              )
            )
          ),
          h(
            "div",
            { className: "lg:col-span-5" },
            h(
              "div",
              { className: "studio-card draft-frame rounded-2xl p-5 sm:p-7 space-y-6" },
              h("div", null,
                h("div", { className: "flex items-center gap-2 text-xs font-bold text-[#D46514] uppercase tracking-wider" },
                  h("span", null, plan.id),
                  h("span", null, "·"),
                  h("span", null, `${plan.facing} Facing`)
                ),
                h("h1", { className: "font-display text-2xl font-extrabold text-[#12201B] mt-1" }, plan.name),
                h("p", { className: "text-sm text-[#52605A] mt-2" }, plan.description),
                h(
                  "div",
                  { className: "mt-4 grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-[#F6F3EC] border border-[#12201B]/10 text-xs" },
                  h("div", null,
                    h("span", { className: "text-[#52605A] block" }, "Plot Dimensions"),
                    h("strong", { className: "text-[#12201B] text-sm tabular-nums" }, `${plan.plotLength} ft × ${plan.plotWidth} ft`)
                  ),
                  h("div", null,
                    h("span", { className: "text-[#52605A] block" }, "Delivery"),
                    h("strong", { className: "text-[#1F5E4B] text-sm" }, "Within 24 hours")
                  )
                )
              ),
              h(
                "div",
                null,
                h("label", { className: "block text-xs font-bold uppercase tracking-wider text-[#12201B] mb-2.5" }, "Choose Package Option"),
                h(
                  "div",
                  { className: "space-y-2.5" },
                  pkgOptions.map(opt => {
                    const active = rmSelectedPkg === opt.id;
                    return h(
                      "button",
                      {
                        type: "button",
                        key: opt.id,
                        onClick: () => setRmSelectedPkg(opt.id),
                        className: `w-full p-3.5 rounded-xl border-2 text-left flex items-center justify-between transition-all ${
                          active ? "border-[#D46514] bg-[#D46514]/8" : "border-[#12201B]/12 bg-[#F6F3EC]/50 hover:border-[#12201B]/30"
                        }`
                      },
                      h("div", null,
                        h("div", { className: "font-bold text-sm text-[#12201B]" }, opt.label),
                        h("div", { className: "text-xs text-[#52605A]" }, opt.desc)
                      ),
                      h("div", { className: "text-base font-extrabold text-[#1F5E4B] ml-3 shrink-0 tabular-nums" }, `₹${opt.price.toLocaleString("en-IN")}`)
                    );
                  })
                )
              ),
              h(
                "form",
                { onSubmit: handleReadyMadeOrder, className: "space-y-4 pt-4 border-t border-[#12201B]/10" },
                rmError && h("p", { className: "text-xs font-semibold text-red-700 bg-red-50 p-3 rounded-xl border border-red-200" }, rmError),
                h("div", null,
                  h("label", { className: "block text-xs font-bold uppercase tracking-wider text-[#12201B] mb-1.5" },
                    "Your Full Name ", h("span", { className: "text-[#D46514]" }, "*")
                  ),
                  h("input", {
                    type: "text",
                    required: true,
                    placeholder: "Enter your name to order",
                    value: rmCustomerName,
                    onChange: e => setRmCustomerName(e.target.value),
                    className: "w-full px-4 py-3 rounded-xl bg-[#F6F3EC] border border-[#12201B]/20 text-[#12201B] text-sm focus:outline-none focus:border-[#D46514]"
                  })
                ),
                h("div", { className: "flex items-center justify-between py-1" },
                  h("span", { className: "text-sm font-bold text-[#52605A]" }, "Fixed Plan Price"),
                  h("span", { className: "font-display text-3xl font-extrabold text-[#D46514]" }, h(AnimatedPrice, { value: activeOption.price }))
                ),
                h("button", {
                  type: "submit",
                  className: "w-full py-4 px-6 rounded-xl bg-[#1F5E4B] hover:bg-[#174839] text-white font-bold text-base flex items-center justify-center gap-2.5 transition-colors"
                },
                  h(LucideIcon, { name: "phone", className: "w-5 h-5" }),
                  h("span", null, "Order on WhatsApp")
                )
              )
            )
          )
        )
      ),
      lightboxOpen &&
        h(
          "div",
          { className: "fixed inset-0 z-50 bg-[#12201B]/95 flex flex-col" },
          h(
            "div",
            { className: "p-4 flex items-center justify-between text-white border-b border-white/10" },
            h("div", { className: "font-bold text-sm" }, `${plan.id} — ${rmViewMode === "3d" ? "3D Elevation" : "2D Floor Plan"}`),
            h(
              "div",
              { className: "flex items-center gap-2" },
              h("button", { type: "button", onClick: () => setLightboxZoom(z => Math.max(1, z - 0.25)), className: "p-2 rounded-lg bg-white/10 hover:bg-white/20" }, h(LucideIcon, { name: "zoom-out", className: "w-5 h-5" })),
              h("span", { className: "text-xs font-bold px-2 tabular-nums" }, `${Math.round(lightboxZoom * 100)}%`),
              h("button", { type: "button", onClick: () => setLightboxZoom(z => Math.min(2.5, z + 0.25)), className: "p-2 rounded-lg bg-white/10 hover:bg-white/20" }, h(LucideIcon, { name: "zoom-in", className: "w-5 h-5" })),
              h("button", { type: "button", onClick: () => setLightboxOpen(false), className: "ml-2 p-2 rounded-lg bg-[#D46514] text-white" }, h(LucideIcon, { name: "x", className: "w-5 h-5" }))
            )
          ),
          h(
            "div",
            { className: "flex-1 overflow-auto flex items-center justify-center p-4" },
            h("div", { style: { transform: `scale(${lightboxZoom})`, transformOrigin: "center center" }, className: "w-full max-w-[440px] transition-transform duration-150 rounded-xl overflow-hidden bg-white" },
              h(ArchitecturalVisual, { type: rmViewMode, plan, className: "aspect-[3/4]" })
            )
          )
        )
    );
  };

  // ======================================================================
  // SERVICES, HOW IT WORKS, PORTFOLIO, REVIEWS, FAQS, CONTACT
  // ======================================================================
  const renderServicesSection = () =>
    h(
      "section",
      { className: "py-12 sm:py-16 bg-[#F6F3EC] min-h-[80vh]" },
      h(
        "div",
        { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" },
        h("div", { className: "max-w-2xl mb-10" },
          h("span", { className: "text-[11px] font-bold uppercase tracking-widest text-[#D46514]" }, "Architectural Deliverables"),
          h("h1", { className: "font-display text-3xl sm:text-5xl font-extrabold text-[#12201B] mt-1" }, "Our Services"),
          h("p", { className: "mt-2 text-sm sm:text-base text-[#52605A]" }, "Practical, construction-ready residential planning tailored for Indian plots and local site execution.")
        ),
        h(
          "div",
          { className: "grid grid-cols-1 md:grid-cols-3 gap-6" },
          [
            { icon: "compass", title: "2D Floor Planning", points: ["Complete Floor Layout", "Functional Room Arrangement", "Accurate Wall & Room Dimensions", "Vastu-Conscious Spatial Flow"] },
            { icon: "box", title: "3D Front Elevation", points: ["Realistic Exterior Visualization", "Modern Architectural Elevation", "2D Floor Plan Included", "Color & Facade Material Concept"] },
            { icon: "layers", title: "Structural Drawings", points: ["Complete Structural Drawing Set", "2D Floor Plan Included", "3D Front Elevation Included", "Column, Footing, Beam & Slab Details"] }
          ].map(srv =>
            h(
              "div",
              { key: srv.title, className: "studio-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between" },
              h("div", null,
                h("div", { className: "w-11 h-11 rounded-xl bg-[#EDE8DC] text-[#12201B] flex items-center justify-center mb-5" }, h(LucideIcon, { name: srv.icon, className: "w-5 h-5" })),
                h("h2", { className: "font-display text-xl font-bold text-[#12201B] mb-4" }, srv.title),
                h("ul", { className: "space-y-2.5 text-sm text-[#52605A]" },
                  srv.points.map(pt =>
                    h("li", { key: pt, className: "flex items-start gap-2" },
                      h(LucideIcon, { name: "check", className: "w-4 h-4 text-[#1F5E4B] mt-0.5 shrink-0" }),
                      h("span", null, pt)
                    )
                  )
                )
              ),
              h("button", {
                type: "button",
                onClick: () => navigateTo("custom-plan"),
                className: "mt-6 w-full py-3 px-4 rounded-xl bg-[#12201B] hover:bg-[#1F5E4B] text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5"
              },
                h("span", null, "Calculate Custom Price"),
                h(LucideIcon, { name: "arrow-right", className: "w-3.5 h-3.5" })
              )
            )
          )
        )
      )
    );

  const renderHowItWorksSection = () => {
    const steps = [
      { step: "01", title: "Share Plot Details", desc: "Enter your plot length, width, facing, and number of floors." },
      { step: "02", title: "Select Package", desc: "Choose Basic 2D Plan, 3D Design, or Complete Structural." },
      { step: "03", title: "Review Price", desc: "See transparent per-sq.ft. calculation and floor charges immediately." },
      { step: "04", title: "Apply Coupon", desc: "Apply an active UdaanBase promotional code if available." },
      { step: "05", title: "Continue to WhatsApp", desc: "Open WhatsApp with your pre-filled summary in one tap." },
      { step: "06", title: "Confirm Order", desc: "Send the message and finalize your drawings directly with our team." }
    ];
    return h(
      "section",
      { className: "py-12 sm:py-16 bg-[#F6F3EC] min-h-[80vh]" },
      h(
        "div",
        { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" },
        h("div", { className: "max-w-2xl mb-10" },
          h("span", { className: "text-[11px] font-bold uppercase tracking-widest text-[#D46514]" }, "Simple 6-Step Process"),
          h("h1", { className: "font-display text-3xl sm:text-5xl font-extrabold text-[#12201B] mt-1" }, "How It Works")
        ),
        h(
          "div",
          { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" },
          steps.map(s =>
            h(
              "div",
              { key: s.step, className: "studio-card rounded-2xl p-6" },
              h("span", { className: "inline-block text-xs font-extrabold text-[#D46514] tracking-widest mb-2" }, `STEP ${s.step}`),
              h("h2", { className: "font-display text-lg font-bold text-[#12201B]" }, s.title),
              h("p", { className: "text-sm text-[#52605A] mt-1.5" }, s.desc)
            )
          )
        )
      )
    );
  };

  const renderPortfolioSection = () =>
    h(
      "section",
      { className: "py-12 sm:py-16 bg-[#F6F3EC] min-h-[80vh]" },
      h(
        "div",
        { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" },
        h("div", { className: "max-w-2xl mb-10" },
          h("span", { className: "text-[11px] font-bold uppercase tracking-widest text-[#D46514]" }, "Selected Works"),
          h("h1", { className: "font-display text-3xl sm:text-5xl font-extrabold text-[#12201B] mt-1" }, "Architectural Portfolio")
        ),
        h(
          "div",
          { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" },
          portfolioItems.map((item, idx) =>
            h(
              "div",
              { key: item.id || idx, className: "studio-card studio-card-hover rounded-2xl overflow-hidden" },
              item.imageUrl &&
                h("div", { className: "aspect-[4/5] w-full bg-[#EDE8DC] overflow-hidden" },
                  h("img", { src: item.imageUrl, alt: item.title, loading: "lazy", decoding: "async", className: "w-full h-full object-cover" })
                ),
              h("div", { className: "p-5" },
                h("span", { className: "text-[11px] font-bold uppercase tracking-wider text-[#1F5E4B]" }, item.category),
                h("h2", { className: "font-display text-lg font-bold text-[#12201B] mt-1" }, item.title),
                item.description && h("p", { className: "text-xs text-[#52605A] mt-1" }, item.description)
              )
            )
          )
        )
      )
    );

  const renderReviewsSection = () =>
    h(
      "section",
      { className: "py-12 sm:py-16 bg-[#F6F3EC]" },
      h(
        "div",
        { className: "max-w-5xl mx-auto px-4 sm:px-6 lg:px-8" },
        h("div", { className: "text-center max-w-xl mx-auto mb-10" },
          h("span", { className: "text-[11px] font-bold uppercase tracking-widest text-[#D46514]" }, "Client Trust"),
          h("h1", { className: "font-display text-3xl sm:text-5xl font-extrabold text-[#12201B] mt-1" }, "Customer Reviews")
        ),
        reviewsList.length > 0
          ? h("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" },
              reviewsList.map((rev, idx) =>
                h("div", { key: rev.id || idx, className: "studio-card rounded-2xl p-6" },
                  h("p", { className: "text-sm text-[#12201B] italic" }, `"${rev.feedback}"`),
                  h("div", { className: "mt-4 text-xs font-bold text-[#52605A]" }, rev.customerName)
                )
              )
            )
          : h(
              "div",
              { className: "studio-card rounded-2xl p-8 text-center max-w-xl mx-auto" },
              h("h2", { className: "font-display text-xl font-bold text-[#12201B]" }, "Verified Homeowner Feedback"),
              h("p", { className: "text-sm text-[#52605A] mt-2" }, "We publish only genuine reviews and project feedback shared with permission.")
            )
      )
    );

  const renderFaqsSection = () =>
    h(
      "section",
      { className: "py-12 sm:py-16 bg-[#F6F3EC] min-h-[80vh]" },
      h(
        "div",
        { className: "max-w-3xl mx-auto px-4 sm:px-6 lg:px-8" },
        h("div", { className: "mb-10" },
          h("span", { className: "text-[11px] font-bold uppercase tracking-widest text-[#D46514]" }, "Answers"),
          h("h1", { className: "font-display text-3xl sm:text-5xl font-extrabold text-[#12201B] mt-1" }, "Frequently Asked Questions")
        ),
        h(
          "div",
          { className: "space-y-2.5" },
          FAQS_DATA.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return h(
              "div",
              { key: faq.question, className: "studio-card rounded-xl overflow-hidden" },
              h(
                "button",
                {
                  type: "button",
                  onClick: () => setOpenFaqIndex(isOpen ? -1 : idx),
                  className: "w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-bold text-[#12201B] hover:text-[#D46514]"
                },
                h("span", { className: "text-sm sm:text-base" }, faq.question),
                h(LucideIcon, { name: isOpen ? "chevron-up" : "chevron-down", className: "w-4 h-4 shrink-0" })
              ),
              isOpen && h("div", { className: "px-5 pb-4 text-sm text-[#52605A] leading-relaxed border-t border-[#12201B]/8 pt-3" }, faq.answer)
            );
          })
        )
      )
    );

  const renderContactSection = () => {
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
    return h(
      "section",
      { className: "py-12 sm:py-16 bg-[#F6F3EC] min-h-[80vh]" },
      h(
        "div",
        { className: "max-w-5xl mx-auto px-4 sm:px-6 lg:px-8" },
        h("div", { className: "mb-10" },
          h("span", { className: "text-[11px] font-bold uppercase tracking-widest text-[#D46514]" }, "Direct Support"),
          h("h1", { className: "font-display text-3xl sm:text-5xl font-extrabold text-[#12201B] mt-1" }, "Contact UdaanBase")
        ),
        h(
          "div",
          { className: "grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" },
          h(
            "div",
            { className: "lg:col-span-5 studio-card rounded-2xl p-6 space-y-5" },
            h("div", null,
              h("h2", { className: "font-display text-xl font-bold text-[#12201B]" }, "Get in Touch"),
              h("p", { className: "text-xs text-[#52605A] mt-1" }, "Serving homeowners across India with online house planning.")
            ),
            h(
              "div",
              { className: "space-y-2.5" },
              h("span", { className: "text-[11px] font-bold uppercase tracking-wider text-[#52605A] block" }, "Team Members"),
              BRAND_CONFIG.teamMembers.map(member =>
                h(
                  "div",
                  { key: member.phone, className: "flex items-center justify-between gap-2 p-3 rounded-xl bg-[#F6F3EC]" },
                  h("div", null,
                    h("div", { className: "text-sm font-bold text-[#12201B]" }, member.name),
                    h("a", { href: `tel:+91${member.phone}`, className: "text-xs font-semibold text-[#52605A] hover:text-[#12201B] tabular-nums" }, member.display)
                  ),
                  h(
                    "div",
                    { className: "flex items-center gap-1.5" },
                    h("a", {
                      href: `tel:+91${member.phone}`,
                      "aria-label": `Call ${member.name}`,
                      className: "p-2 rounded-lg bg-white border border-[#12201B]/12 text-[#12201B] hover:border-[#12201B]/40"
                    }, h(LucideIcon, { name: "phone", className: "w-3.5 h-3.5" })),
                    h("a", {
                      href: member.whatsappUrl,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      "aria-label": `WhatsApp ${member.name}`,
                      className: "px-2.5 py-1.5 rounded-lg bg-[#1F5E4B] hover:bg-[#174839] text-white text-[11px] font-bold"
                    }, "WhatsApp")
                  )
                )
              )
            ),
            h(
              "a",
              {
                href: `mailto:${BRAND_CONFIG.contact.email}`,
                className: "flex items-center gap-3 p-3.5 rounded-xl bg-[#F6F3EC] hover:bg-[#EDE8DC] transition-colors"
              },
              h("div", { className: "w-10 h-10 rounded-lg bg-[#12201B] text-white flex items-center justify-center shrink-0" }, h(LucideIcon, { name: "mail", className: "w-4 h-4" })),
              h("div", null,
                h("span", { className: "text-[11px] text-[#52605A] block" }, "Official Email"),
                h("strong", { className: "text-sm text-[#12201B]" }, BRAND_CONFIG.contact.email)
              )
            ),
            h("div", { className: "pt-3 border-t border-[#12201B]/10 text-xs text-[#52605A] space-y-1" },
              h("p", null, "Instagram & Facebook: ", h("strong", { className: "text-[#12201B]" }, BRAND_CONFIG.contact.instagramHandle)),
              h("p", null, "YouTube: ", h("strong", { className: "text-[#12201B]" }, BRAND_CONFIG.contact.youtubeChannel))
            )
          ),
          h(
            "form",
            { onSubmit: handleContactSubmit, className: "lg:col-span-7 studio-card rounded-2xl p-6 sm:p-8 space-y-4" },
            h("h2", { className: "font-display text-lg font-bold text-[#12201B]" }, "Send a Quick WhatsApp Message"),
            contactError && h("p", { className: "text-xs font-bold text-red-700 bg-red-50 p-3 rounded-xl border border-red-200" }, contactError),
            h("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4" },
              h("div", null,
                h("label", { className: "block text-xs font-bold text-[#12201B] mb-1" }, "Your Name *"),
                h("input", {
                  type: "text",
                  required: true,
                  placeholder: "Enter your name",
                  value: contactForm.name,
                  onChange: e => setContactForm({ ...contactForm, name: e.target.value }),
                  className: "w-full px-4 py-2.5 rounded-xl bg-[#F6F3EC] border border-[#12201B]/20 text-sm text-[#12201B]"
                })
              ),
              h("div", null,
                h("label", { className: "block text-xs font-bold text-[#12201B] mb-1" }, "Phone (Optional)"),
                h("input", {
                  type: "tel",
                  placeholder: "Your phone number",
                  value: contactForm.phone,
                  onChange: e => setContactForm({ ...contactForm, phone: e.target.value }),
                  className: "w-full px-4 py-2.5 rounded-xl bg-[#F6F3EC] border border-[#12201B]/20 text-sm text-[#12201B]"
                })
              )
            ),
            h("div", null,
              h("label", { className: "block text-xs font-bold text-[#12201B] mb-1" }, "Your Enquiry *"),
              h("textarea", {
                rows: 4,
                required: true,
                placeholder: "Tell us about your plot size or question...",
                value: contactForm.message,
                onChange: e => setContactForm({ ...contactForm, message: e.target.value }),
                className: "w-full px-4 py-2.5 rounded-xl bg-[#F6F3EC] border border-[#12201B]/20 text-sm text-[#12201B]"
              })
            ),
            h("button", {
              type: "submit",
              className: "w-full py-3.5 px-6 rounded-xl bg-[#1F5E4B] hover:bg-[#174839] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors"
            },
              h(LucideIcon, { name: "phone", className: "w-4 h-4" }),
              h("span", null, "Send Message on WhatsApp")
            )
          )
        )
      )
    );
  };

  // ======================================================================
  // LEGAL PAGES
  // ======================================================================
  const renderTermsPage = () =>
    h(
      "section",
      { className: "py-12 bg-[#F6F3EC] min-h-[80vh]" },
      h(
        "div",
        { className: "max-w-3xl mx-auto px-4 sm:px-6" },
        h(
          "div",
          { className: "studio-card rounded-2xl p-6 sm:p-10 space-y-5" },
          h("div", null,
            h("span", { className: "text-[11px] font-bold uppercase tracking-wider text-[#D46514]" }, "Legal Information"),
            h("h1", { className: "font-display text-3xl font-extrabold text-[#12201B] mt-1" }, "Terms & Conditions")
          ),
          h("div", { className: "space-y-4 text-sm text-[#52605A] leading-relaxed" },
            h("div", null, h("h2", { className: "font-bold text-[#12201B] mb-1" }, "1. Order Confirmation & Payment Process"), h("p", null, "All enquiries and orders initiated through the UdaanBase website are coordinated directly via WhatsApp (+91 7061570522). Work begins only after formal order confirmation and mutual agreement on payment terms.")),
            h("div", null, h("h2", { className: "font-bold text-[#12201B] mb-1" }, "2. Revision Policy & Additional Charges"), h("p", null, "Custom house plan packages include your first 2 revisions free of charge. Additional revisions beyond the first two incur an extra 5–10% fee depending on scope and complexity.")),
            h("div", null, h("h2", { className: "font-bold text-[#12201B] mb-1" }, "3. Delivery Timelines"), h("p", null, "Estimated delivery timelines are up to 2 days for Basic 2D Plan, up to 5 days for 3D Design Package, up to 7 days for Complete Structural Package, and within 24 hours for Ready-Made Plans.")),
            h("div", null, h("h2", { className: "font-bold text-[#12201B] mb-1" }, "4. Ready-Made Plan Restrictions"), h("p", null, "Ready-made house plans are supplied strictly as shown without dimension or layout modifications.")),
            h("div", null, h("h2", { className: "font-bold text-[#12201B] mb-1" }, "5. Local Building Regulations & Approvals"), h("p", null, "Customers are responsible for verifying local municipal bylaws, setbacks, and obtaining statutory approvals prior to on-site construction."))
          )
        )
      )
    );

  const renderPrivacyPage = () =>
    h(
      "section",
      { className: "py-12 bg-[#F6F3EC] min-h-[80vh]" },
      h(
        "div",
        { className: "max-w-3xl mx-auto px-4 sm:px-6" },
        h(
          "div",
          { className: "studio-card rounded-2xl p-6 sm:p-10 space-y-5" },
          h("div", null,
            h("span", { className: "text-[11px] font-bold uppercase tracking-wider text-[#D46514]" }, "Data & Privacy"),
            h("h1", { className: "font-display text-3xl font-extrabold text-[#12201B] mt-1" }, "Privacy Policy")
          ),
          h("div", { className: "space-y-4 text-sm text-[#52605A] leading-relaxed" },
            h("div", null, h("h2", { className: "font-bold text-[#12201B] mb-1" }, "1. Information Collected"), h("p", null, "We collect only the details you voluntarily enter in our forms and calculators.")),
            h("div", null, h("h2", { className: "font-bold text-[#12201B] mb-1" }, "2. WhatsApp Communication"), h("p", null, "Messages are prepared in WhatsApp and sent only when you manually submit them.")),
            h("div", null, h("h2", { className: "font-bold text-[#12201B] mb-1" }, "3. Customer Image & Review Permission"), h("p", null, "We never publish customer details or screenshots without explicit permission.")),
            h("div", null, h("h2", { className: "font-bold text-[#12201B] mb-1" }, "4. Requests for Data Removal"), h("p", null, "Contact us at udaanbase@gmail.com or +91 7061570522 to request removal of shared details."))
          )
        )
      )
    );

  // ======================================================================
  // HOMEPAGE (EDITORIAL ARCHITECTURAL STUDIO)
  // ======================================================================
  const renderHomePage = () => {
    const compareSamples = [readyMadeList[3], readyMadeList[0], readyMadeList[1]];
    const activeSample = compareSamples[homeCompareIdx] || compareSamples[0];

    return h(
      "div",
      null,
      // 1. HERO SECTION (MOBILE-FIRST ABOVE THE FOLD)
      h(
        "section",
        { className: "bg-[#F6F3EC] bg-draft-grid pt-8 pb-12 sm:pt-14 sm:pb-20 border-b border-[#12201B]/10" },
        h(
          "div",
          { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center" },
          h(
            "div",
            { className: "lg:col-span-7 space-y-5" },
            h("p", { className: "hero-enter text-[11px] font-bold uppercase tracking-[0.18em] text-[#D46514]" },
              "Residential Architecture · India"
            ),
            h("h1", { className: "hero-enter hero-enter-delay-1 font-display text-4xl sm:text-6xl font-extrabold text-[#12201B] leading-[1.06]" },
              "Strong Base.",
              h("br", null),
              h("span", { className: "text-[#1F5E4B]" }, "Limitless Udaan.")
            ),
            h("p", { className: "hero-enter hero-enter-delay-2 text-base sm:text-lg text-[#52605A] max-w-xl leading-relaxed" },
              "Practical, Vastu-conscious 2D floor plans (Ghar ka Naksha), 3D front elevations, and structural drawings crafted for Indian plot sizes."
            ),
            h(
              "div",
              { className: "hero-enter hero-enter-delay-2 flex flex-col sm:flex-row gap-3 pt-1" },
              h(
                "button",
                {
                  type: "button",
                  onClick: () => navigateTo("custom-plan"),
                  className: "px-6 py-4 rounded-xl bg-[#D46514] hover:bg-[#b8540e] text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-colors"
                },
                h("span", null, "Calculate Custom Plan"),
                h(LucideIcon, { name: "arrow-right", className: "w-4 h-4" })
              ),
              h(
                "button",
                {
                  type: "button",
                  onClick: () => navigateTo("ready-made-plans"),
                  className: "px-6 py-4 rounded-xl bg-white hover:bg-[#EDE8DC] border border-[#12201B]/20 text-[#12201B] font-bold text-sm sm:text-base flex items-center justify-center gap-2 transition-colors"
                },
                h("span", null, "Browse Ready-Made Plans")
              )
            ),
            // Studio Spec Strip
            h(
              "div",
              { className: "hero-enter hero-enter-delay-3 grid grid-cols-3 gap-3 pt-4 border-t border-[#12201B]/12 max-w-lg" },
              h("div", null,
                h("div", { className: "font-display text-xl sm:text-2xl font-extrabold text-[#12201B] tabular-nums" }, `₹${PACKAGES_DATA[0].rate}/sq.ft.`),
                h("div", { className: "text-[11px] text-[#52605A]" }, "2D Naksha starts")
              ),
              h("div", null,
                h("div", { className: "font-display text-xl sm:text-2xl font-extrabold text-[#12201B]" }, "24h – 7d"),
                h("div", { className: "text-[11px] text-[#52605A]" }, "Digital delivery")
              ),
              h("div", null,
                h("div", { className: "font-display text-xl sm:text-2xl font-extrabold text-[#12201B]" }, "2 Free"),
                h("div", { className: "text-[11px] text-[#52605A]" }, "Plan revisions")
              )
            )
          ),
          h(
            "div",
            { className: "lg:col-span-5 hero-enter hero-enter-delay-2" },
            h(
              "div",
              { className: "studio-card draft-frame rounded-2xl p-2.5 max-w-[380px] mx-auto" },
              h(ArchitecturalVisual, {
                type: "3d",
                customImageUrl: SITE_MEDIA.heroImage,
                className: "aspect-[4/5] rounded-xl",
                priority: true
              }),
              h("div", { className: "px-2 pt-2.5 pb-1 flex items-center justify-between text-xs" },
                h("span", { className: "font-bold text-[#12201B]" }, "Featured 3D Elevation"),
                h("span", { className: "text-[#52605A] font-medium" }, "Vastu-Conscious")
              )
            )
          )
        )
      ),

      // 2. SWIPEABLE READY-MADE PLANS STRIP (MOBILE-FIRST DISCOVERY)
      h(
        Reveal,
        null,
        h(
          "section",
          { className: "py-12 sm:py-16 bg-white border-b border-[#12201B]/10" },
          h(
            "div",
            { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" },
            h("div", { className: "flex items-end justify-between gap-4 mb-6" },
              h("div", null,
                h("span", { className: "text-[11px] font-bold uppercase tracking-widest text-[#D46514]" }, "24-Hour Express Delivery"),
                h("h2", { className: "font-display text-2xl sm:text-3xl font-extrabold text-[#12201B] mt-0.5" }, "Popular Ready-Made Plans")
              ),
              h("button", {
                type: "button",
                onClick: () => navigateTo("ready-made-plans"),
                className: "text-xs font-bold text-[#1F5E4B] hover:underline shrink-0"
              }, "View all 10 →")
            ),
            h(
              "div",
              { className: "snap-strip" },
              readyMadeList.slice(0, 6).map(plan =>
                h(
                  "a",
                  {
                    key: plan.id,
                    href: `plan.html?plan=${encodeURIComponent(plan.slug)}`,
                    className: "snap-item w-[230px] sm:w-[250px] studio-card studio-card-hover rounded-xl overflow-hidden block"
                  },
                  h("div", { className: "relative bg-[#EDE8DC]" },
                    h(ArchitecturalVisual, { type: "3d", plan, className: "aspect-[4/5]" }),
                    h("span", { className: "absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-[#12201B]/90 text-white text-[10px] font-bold" }, plan.facing)
                  ),
                  h("div", { className: "p-3.5" },
                    h("div", { className: "text-[11px] font-bold text-[#52605A] tabular-nums" }, `${plan.plotLength}×${plan.plotWidth} ft · ${plan.floors}`),
                    h("div", { className: "font-display text-sm font-bold text-[#12201B] mt-0.5 truncate" }, plan.name),
                    h("div", { className: "mt-2 flex items-center justify-between text-xs" },
                      h("span", { className: "font-extrabold text-[#D46514] tabular-nums" }, `From ₹${plan.price2D}`),
                      h("span", { className: "font-semibold text-[#1F5E4B]" }, "Inspect →")
                    )
                  )
                )
              )
            )
          )
        )
      ),

      // 3. INTERACTIVE 2D NAKSHA <-> 3D ELEVATION STUDIO
      h(
        Reveal,
        null,
        h(
          "section",
          { className: "py-14 sm:py-20 bg-[#EDE8DC]/60 border-b border-[#12201B]/10" },
          h(
            "div",
            { className: "max-w-5xl mx-auto px-4 sm:px-6 lg:px-8" },
            h("div", { className: "text-center max-w-xl mx-auto mb-8" },
              h("span", { className: "text-[11px] font-bold uppercase tracking-widest text-[#D46514]" }, "Interactive Preview"),
              h("h2", { className: "font-display text-2xl sm:text-4xl font-extrabold text-[#12201B] mt-1" }, "From 2D Naksha to 3D Ghar"),
              h("div", { className: "mt-4 flex flex-wrap justify-center gap-2" },
                compareSamples.map((s, idx) =>
                  h("button", {
                    type: "button",
                    key: s.id,
                    onClick: () => setHomeCompareIdx(idx),
                    className: `px-3.5 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                      homeCompareIdx === idx
                        ? "bg-[#12201B] text-white border-[#12201B]"
                        : "bg-white text-[#12201B] border-[#12201B]/15"
                    }`
                  }, `${s.plotLength}×${s.plotWidth} ${s.facing}`)
                )
              )
            ),
            h(Compare, { plan: activeSample, title: null })
          )
        )
      ),

      // 4. TWO WAYS TO BUILD
      h(
        Reveal,
        null,
        h(
          "section",
          { className: "py-14 sm:py-20 bg-[#F6F3EC] border-b border-[#12201B]/10" },
          h(
            "div",
            { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" },
            h("div", { className: "max-w-xl mb-10" },
              h("span", { className: "text-[11px] font-bold uppercase tracking-widest text-[#D46514]" }, "Choose Your Path"),
              h("h2", { className: "font-display text-2xl sm:text-4xl font-extrabold text-[#12201B] mt-1" }, "Two Ways to Plan Your Home")
            ),
            h(
              "div",
              { className: "grid grid-cols-1 md:grid-cols-2 gap-6" },
              h(
                "div",
                { className: "studio-card studio-card-hover rounded-2xl p-6 sm:p-8 flex flex-col justify-between" },
                h("div", null,
                  h("span", { className: "text-[11px] font-bold uppercase tracking-wider text-[#1F5E4B]" }, "Tailored to Your Plot"),
                  h("h3", { className: "font-display text-2xl font-extrabold text-[#12201B] mt-1" }, "Custom House Plan"),
                  h("ul", { className: "mt-4 space-y-2.5 text-sm text-[#52605A]" },
                    ["Customized for your exact plot dimensions", "Live 3D massing & footprint calculator", "Flexible 2D, 3D & Structural packages", "First 2 revisions free"].map(pt =>
                      h("li", { key: pt, className: "flex items-center gap-2" },
                        h(LucideIcon, { name: "check", className: "w-4 h-4 text-[#1F5E4B] shrink-0" }),
                        h("span", null, pt)
                      )
                    )
                  )
                ),
                h("button", {
                  type: "button",
                  onClick: () => navigateTo("custom-plan"),
                  className: "mt-7 w-full py-3.5 px-5 rounded-xl bg-[#12201B] hover:bg-[#1F5E4B] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors"
                },
                  h("span", null, "Launch Custom Calculator"),
                  h(LucideIcon, { name: "arrow-right", className: "w-4 h-4" })
                )
              ),
              h(
                "div",
                { className: "studio-card studio-card-hover rounded-2xl p-6 sm:p-8 flex flex-col justify-between" },
                h("div", null,
                  h("span", { className: "text-[11px] font-bold uppercase tracking-wider text-[#D46514]" }, "24-Hour Express Delivery"),
                  h("h3", { className: "font-display text-2xl font-extrabold text-[#12201B] mt-1" }, "Ready-Made House Plans"),
                  h("ul", { className: "mt-4 space-y-2.5 text-sm text-[#52605A]" },
                    ["Curated Vastu-conscious residential designs", "Transparent fixed prices across 3 options", "Interactive 2D & 3D elevation preview", "Fast WhatsApp ordering within 24 hours"].map(pt =>
                      h("li", { key: pt, className: "flex items-center gap-2" },
                        h(LucideIcon, { name: "check", className: "w-4 h-4 text-[#D46514] shrink-0" }),
                        h("span", null, pt)
                      )
                    )
                  )
                ),
                h("button", {
                  type: "button",
                  onClick: () => navigateTo("ready-made-plans"),
                  className: "mt-7 w-full py-3.5 px-5 rounded-xl bg-[#D46514] hover:bg-[#b8540e] text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors"
                },
                  h("span", null, "Explore Ready-Made Plans"),
                  h(LucideIcon, { name: "arrow-right", className: "w-4 h-4" })
                )
              )
            )
          )
        )
      ),

      // 5. CUSTOM PACKAGES (ARCHITECTURAL SPEC CARDS)
      h(
        Reveal,
        null,
        h(
          "section",
          { className: "py-14 sm:py-20 bg-white" },
          h(
            "div",
            { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" },
            h("div", { className: "max-w-xl mb-10" },
              h("span", { className: "text-[11px] font-bold uppercase tracking-widest text-[#D46514]" }, "Transparent Per-Sq.Ft. Rates"),
              h("h2", { className: "font-display text-2xl sm:text-4xl font-extrabold text-[#12201B] mt-1" }, "Custom Planning Packages")
            ),
            h(
              "div",
              { className: "grid grid-cols-1 lg:grid-cols-3 gap-6" },
              packagesList.map(pkg =>
                h(
                  "div",
                  {
                    key: pkg.id,
                    className: `studio-card-hover rounded-2xl p-6 sm:p-7 flex flex-col justify-between border ${
                      pkg.popular ? "border-2 border-[#D46514] bg-[#F6F3EC]" : "border-[#12201B]/12 bg-[#F6F3EC]/50"
                    }`
                  },
                  h("div", null,
                    h("div", { className: "flex items-center justify-between gap-2" },
                      h("span", { className: "text-[11px] font-bold uppercase tracking-wider text-[#1F5E4B]" }, pkg.badge),
                      pkg.popular && h("span", { className: "px-2 py-0.5 rounded bg-[#D46514] text-white text-[10px] font-bold uppercase" }, "Most Popular")
                    ),
                    h("h3", { className: "font-display text-xl font-extrabold text-[#12201B] mt-2" }, pkg.name),
                    h("div", { className: "mt-3 flex items-baseline gap-1" },
                      h("span", { className: "font-display text-4xl font-extrabold text-[#12201B] tabular-nums" }, `₹${pkg.rate}`),
                      h("span", { className: "text-xs font-bold text-[#52605A]" }, "/ sq.ft.")
                    ),
                    h("div", { className: "mt-1.5 text-xs font-semibold text-[#52605A] tabular-nums" },
                      `Min ₹${pkg.minPrice.toLocaleString("en-IN")} · Max ₹${pkg.maxPrice.toLocaleString("en-IN")} · ${pkg.delivery}`
                    ),
                    h("p", { className: "mt-3 text-sm text-[#52605A]" }, pkg.description),
                    h("ul", { className: "mt-5 space-y-2.5 border-t border-[#12201B]/10 pt-5 text-sm text-[#12201B]" },
                      pkg.features.map(feat =>
                        h("li", { key: feat, className: "flex items-start gap-2" },
                          h(LucideIcon, { name: "check", className: "w-4 h-4 text-[#1F5E4B] mt-0.5 shrink-0" }),
                          h("span", null, feat)
                        )
                      )
                    )
                  ),
                  h("button", {
                    type: "button",
                    onClick: () => handleSelectPackageFromHome(pkg.id),
                    className: `mt-7 w-full py-3.5 px-5 rounded-xl font-bold text-sm transition-colors ${
                      pkg.popular ? "bg-[#D46514] hover:bg-[#b8540e] text-white" : "bg-[#12201B] hover:bg-[#1F5E4B] text-white"
                    }`
                  }, "Select Package")
                )
              )
            )
          )
        )
      )
    );
  };

  // ======================================================================
  // FOOTER & MOBILE BOTTOM BAR
  // ======================================================================
  const renderFooter = () =>
    h(
      "footer",
      { className: "bg-[#12201B] text-white/75 pt-12 pb-24 lg:pb-12 border-t border-white/10" },
      h(
        "div",
        { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" },
        h(
          "div",
          { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-white/10" },
          h("div", { className: "space-y-3" },
            h(UdaanBaseLogo, { lightText: true }),
            h("p", { className: "text-xs text-white/65 leading-relaxed" }, "Affordable, practical, modern and Vastu-conscious residential house planning, 3D elevations, and structural drawings across India.")
          ),
          h("div", null,
            h("h3", { className: "text-white font-bold text-xs uppercase tracking-wider mb-3" }, "Quick Links"),
            h("ul", { className: "space-y-2 text-xs" },
              ["home", "custom-plan", "ready-made-plans", "how-it-works", "portfolio", "reviews", "faqs"].map(id =>
                h("li", { key: id },
                  h("button", { type: "button", onClick: () => navigateTo(id), className: "hover:text-white capitalize transition-colors" }, id.replace(/-/g, " "))
                )
              )
            )
          ),
          h("div", null,
            h("h3", { className: "text-white font-bold text-xs uppercase tracking-wider mb-3" }, "Services & Legal"),
            h("ul", { className: "space-y-2 text-xs" },
              h("li", null, h("button", { type: "button", onClick: () => navigateTo("services"), className: "hover:text-white" }, "2D Floor Planning")),
              h("li", null, h("button", { type: "button", onClick: () => navigateTo("services"), className: "hover:text-white" }, "3D Front Elevation")),
              h("li", null, h("button", { type: "button", onClick: () => navigateTo("services"), className: "hover:text-white" }, "Structural Drawings")),
              h("li", { className: "pt-2 border-t border-white/10" }, h("button", { type: "button", onClick: () => navigateTo("terms-and-conditions"), className: "hover:text-white" }, "Terms & Conditions")),
              h("li", null, h("button", { type: "button", onClick: () => navigateTo("privacy-policy"), className: "hover:text-white" }, "Privacy Policy"))
            )
          ),
          h("div", null,
            h("h3", { className: "text-white font-bold text-xs uppercase tracking-wider mb-3" }, "Team & Connect"),
            h("ul", { className: "space-y-2 text-xs" },
              BRAND_CONFIG.teamMembers.map(member =>
                h("li", { key: member.phone },
                  h("a", { href: `tel:+91${member.phone}`, className: "hover:text-white font-semibold tabular-nums" }, `${member.name}: ${member.display}`)
                )
              ),
              h("li", { className: "pt-1 border-t border-white/10" }, h("a", { href: `mailto:${BRAND_CONFIG.contact.email}`, className: "hover:text-white" }, `Email: ${BRAND_CONFIG.contact.email}`)),
              h("li", null, "Instagram: ", h("span", { className: "text-white" }, BRAND_CONFIG.contact.instagramHandle)),
              h("li", null, "YouTube: ", h("span", { className: "text-white" }, BRAND_CONFIG.contact.youtubeChannel))
            )
          )
        ),
        h("div", { className: "pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60" },
          h("p", null, `© ${new Date().getFullYear()} UdaanBase. All rights reserved.`),
          h("p", { className: "text-white/80 font-semibold" }, "Strong Base. Limitless Udaan.")
        )
      )
    );

  const renderMobileBottomBar = () =>
    h(
      "nav",
      {
        "aria-label": "Mobile quick navigation",
        className: "lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#12201B]/12 mobile-bottom-nav"
      },
      h(
        "div",
        { className: "grid grid-cols-4 h-14" },
        [
          { id: "home", icon: "home", label: "Home" },
          { id: "ready-made-plans", icon: "layout-grid", label: "Plans" },
          { id: "custom-plan", icon: "sliders", label: "Calculator" }
        ].map(tab => {
          const active = activePage === tab.id || (tab.id === "ready-made-plans" && activePage === "ready-made-detail");
          return h(
            "button",
            {
              key: tab.id,
              type: "button",
              onClick: () => navigateTo(tab.id),
              className: `flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold ${
                active ? "text-[#D46514]" : "text-[#52605A]"
              }`
            },
            h(LucideIcon, { name: tab.icon, className: "w-4 h-4" }),
            h("span", null, tab.label)
          );
        }),
        h(
          "a",
          {
            href: BRAND_CONFIG.contact.whatsappUrl,
            target: "_blank",
            rel: "noopener noreferrer",
            className: "flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold text-[#1F5E4B]"
          },
          h(LucideIcon, { name: "phone", className: "w-4 h-4" }),
          h("span", null, "WhatsApp")
        )
      )
    );

  return h(
    "div",
    { className: "min-h-screen flex flex-col bg-[#F6F3EC] text-[#12201B]" },
    SHOW_OFFER_BANNER && h(OfferBanner),
    renderHeader(),
    h(
      "main",
      { className: "flex-1" },
      activePage === "home" && renderHomePage(),
      activePage === "custom-plan" && renderCustomPlanPage(),
      activePage === "ready-made-plans" && renderReadyMadePlansPage(),
      activePage === "ready-made-detail" && renderReadyMadeDetailPage(),
      activePage === "ready-made-detail" &&
        h("section", { className: "py-10 bg-white border-t border-[#12201B]/10 px-4" },
          h(Compare, { plan: readyMadeList.find(p => p.slug === selectedPlanSlug) || readyMadeList[0] })
        ),
      activePage === "services" && renderServicesSection(),
      activePage === "portfolio" && renderPortfolioSection(),
      activePage === "how-it-works" && renderHowItWorksSection(),
      activePage === "reviews" && renderReviewsSection(),
      activePage === "reviews" && h(ReviewForm),
      activePage === "faqs" && renderFaqsSection(),
      activePage === "contact" && renderContactSection(),
      activePage === "terms-and-conditions" && renderTermsPage(),
      activePage === "privacy-policy" && renderPrivacyPage()
    ),
    renderFooter(),
    renderMobileBottomBar()
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(h(App, null));
