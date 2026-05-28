// ============================================================
//  LUXE — Product & Content Data
// ============================================================

const PRODUCTS = [
  // WATCHES
  {
    id: 1, name: "Apex Chrono", category: "watches", price: 2400, oldPrice: null,
    emoji: "⌚", rating: 4.9, reviews: 342, badge: "featured",
    bg: "linear-gradient(135deg,#f5c842,#e8860e)",
    description: "Swiss movement, sapphire crystal glass, 72-hour power reserve. A statement piece that honors horological tradition.",
    features: ["Swiss ETA movement", "Sapphire crystal glass", "72h power reserve", "Water resistant 100m", "5-year warranty"]
  },
  {
    id: 2, name: "Noir Perpetual", category: "watches", price: 5800, oldPrice: null,
    emoji: "🕰️", rating: 4.8, reviews: 189, badge: "new",
    bg: "linear-gradient(135deg,#1a1a2e,#16213e)",
    description: "Perpetual calendar mechanism, titanium case, midnight dial. For those who command time.",
    features: ["Perpetual calendar", "Titanium case", "Midnight dial", "Anti-reflective coating", "Certificate of authenticity"]
  },
  {
    id: 3, name: "Soleil GMT", category: "watches", price: 1890, oldPrice: 2200,
    emoji: "🌐", rating: 4.7, reviews: 512, badge: "sale",
    bg: "linear-gradient(135deg,#f9a825,#ff6f00)",
    description: "Track two time zones simultaneously with this elegant GMT masterpiece.",
    features: ["GMT complication", "Stainless steel bracelet", "Date display", "Luminous hands", "2-year warranty"]
  },
  // BAGS
  {
    id: 4, name: "Aria Tote", category: "bags", price: 890, oldPrice: null,
    emoji: "👜", rating: 4.9, reviews: 678, badge: "featured",
    bg: "linear-gradient(135deg,#8b5cf6,#ec4899)",
    description: "Full-grain vegetable-tanned leather. Hand-stitched in Florence by artisans with 30 years of craft.",
    features: ["Full-grain leather", "Hand-stitched", "Suede interior", "Brass hardware", "Dust bag included"]
  },
  {
    id: 5, name: "Muse Clutch", category: "bags", price: 440, oldPrice: null,
    emoji: "💼", rating: 4.6, reviews: 234, badge: "new",
    bg: "linear-gradient(135deg,#f43f5e,#fb923c)",
    description: "An evening essential. Satin-lined with magnetic closure and concealed card slots.",
    features: ["Satin lining", "Magnetic closure", "Card slots", "Gold chain strap", "Velvet pouch"]
  },
  {
    id: 6, name: "Summit Backpack", category: "bags", price: 620, oldPrice: 780,
    emoji: "🎒", rating: 4.8, reviews: 445, badge: "sale",
    bg: "linear-gradient(135deg,#0ea5e9,#6366f1)",
    description: "Waxed canvas meets premium leather trim. Built for the modern explorer.",
    features: ["Waxed canvas", "Leather trim", "Laptop sleeve 15\"", "YKK zippers", "Lifetime repair"]
  },
  // EYEWEAR
  {
    id: 7, name: "Eclipse Aviator", category: "eyewear", price: 340, oldPrice: null,
    emoji: "🕶️", rating: 4.7, reviews: 891, badge: "featured",
    bg: "linear-gradient(135deg,#10b981,#0891b2)",
    description: "Polarized mineral glass lenses in a hand-bent titanium frame. UV400 protection.",
    features: ["Polarized lenses", "Titanium frame", "UV400 protection", "Scratch-resistant", "Case & cloth included"]
  },
  {
    id: 8, name: "Paradiso Round", category: "eyewear", price: 280, oldPrice: null,
    emoji: "👓", rating: 4.5, reviews: 367, badge: "new",
    bg: "linear-gradient(135deg,#f59e0b,#d97706)",
    description: "Italian acetate round frames with gradient tint. The intellectual's statement piece.",
    features: ["Italian acetate", "Gradient lenses", "Spring hinges", "Handcrafted", "2-year optical guarantee"]
  },
  // TECH
  {
    id: 9, name: "Folio Pro Case", category: "tech", price: 195, oldPrice: 240,
    emoji: "📱", rating: 4.8, reviews: 1203, badge: "sale",
    bg: "linear-gradient(135deg,#6366f1,#8b5cf6)",
    description: "Full-grain leather folio case with card slots and stand. MagSafe compatible.",
    features: ["MagSafe compatible", "Card slots", "Stand function", "Full-grain leather", "Screen protection"]
  },
  {
    id: 10, name: "Lumina Speaker", category: "tech", price: 580, oldPrice: null,
    emoji: "🔊", rating: 4.9, reviews: 298, badge: "new",
    bg: "linear-gradient(135deg,#ec4899,#f43f5e)",
    description: "Premium portable speaker with 360° audio and 30-hour battery life. Walnut wood finish.",
    features: ["360° audio", "30h battery", "Walnut wood finish", "Bluetooth 5.2", "IPX5 water resistant"]
  },
  {
    id: 11, name: "Keystrike Keyboard", category: "tech", price: 320, oldPrice: null,
    emoji: "⌨️", rating: 4.7, reviews: 512, badge: "featured",
    bg: "linear-gradient(135deg,#0f172a,#1e293b)",
    description: "Mechanical keyboard with custom aluminium chassis and Cherry MX switches. A tactile masterpiece.",
    features: ["Cherry MX switches", "Aluminium chassis", "PBT keycaps", "USB-C & wireless", "Programmable RGB"]
  },
  // JEWELRY
  {
    id: 12, name: "Solstice Ring", category: "jewelry", price: 1200, oldPrice: null,
    emoji: "💍", rating: 4.9, reviews: 167, badge: "featured",
    bg: "linear-gradient(135deg,#fbbf24,#f59e0b)",
    description: "18k gold band set with ethically sourced diamonds. Designed for eternity.",
    features: ["18k gold", "Ethically sourced diamonds", "Hallmarked", "Sizing service", "Velvet presentation box"]
  },
  {
    id: 13, name: "Cascade Necklace", category: "jewelry", price: 680, oldPrice: 850,
    emoji: "📿", rating: 4.6, reviews: 234, badge: "sale",
    bg: "linear-gradient(135deg,#a78bfa,#c084fc)",
    description: "Sterling silver chain with cascading freshwater pearls. Timeless feminine elegance.",
    features: ["Sterling silver", "Freshwater pearls", "Adjustable length", "Anti-tarnish coating", "Gift box"]
  },
  // FRAGRANCE
  {
    id: 14, name: "Noir Absolut", category: "fragrance", price: 320, oldPrice: null,
    emoji: "🕯️", rating: 4.8, reviews: 445, badge: "new",
    bg: "linear-gradient(135deg,#1c1c2e,#2d1b69)",
    description: "Oud, sandalwood, and black amber. A dark, mysterious evening scent that lingers.",
    features: ["Top: Bergamot, Cardamom", "Heart: Oud, Iris", "Base: Sandalwood, Amber", "100ml EDP", "Refillable bottle"]
  },
  {
    id: 15, name: "Lumière Blanc", category: "fragrance", price: 260, oldPrice: null,
    emoji: "🌸", rating: 4.7, reviews: 378, badge: "featured",
    bg: "linear-gradient(135deg,#fdf4ff,#fce7f3)",
    description: "White tea, jasmine, and musk. A luminous, effortless daytime fragrance.",
    features: ["Top: White tea, Peony", "Heart: Jasmine, Magnolia", "Base: Musk, Cedar", "75ml EDP", "Handblown bottle"]
  },
  {
    id: 16, name: "Forêt Verte", category: "fragrance", price: 195, oldPrice: 240,
    emoji: "🌿", rating: 4.5, reviews: 189, badge: "sale",
    bg: "linear-gradient(135deg,#065f46,#134e4a)",
    description: "Vetiver, pine, and green moss. A walk through an ancient forest in a bottle.",
    features: ["Top: Pine, Fern", "Heart: Vetiver, Cedar", "Base: Moss, Amber", "50ml EDP", "Eco packaging"]
  }
];

const TEAM = [
  { name: "Isabelle Morel", role: "Founder & CEO", initials: "IM", color: "#C9A84C" },
  { name: "Kenji Tanaka", role: "Creative Director", initials: "KT", color: "#7C3AED" },
  { name: "Sofia Russo", role: "Head of Curation", initials: "SR", color: "#EC4899" },
  { name: "Marcus Webb", role: "CTO", initials: "MW", color: "#10B981" },
  { name: "Amara Diallo", role: "Brand Experience", initials: "AD", color: "#0EA5E9" },
  { name: "Luca Ferrari", role: "Head of Craft", initials: "LF", color: "#F59E0B" }
];

const TIMELINE = [
  { year: "2010", title: "The Founding", desc: "Isabelle Morel opens the first LUXE atelier in Milan with just 12 handpicked products." },
  { year: "2013", title: "Tokyo Opens", desc: "Our first Asian flagship opens in Aoyama, bringing the LUXE philosophy to Japan." },
  { year: "2016", title: "Digital Launch", desc: "Luxe.com launches, democratizing access to curated luxury worldwide." },
  { year: "2019", title: "Sustainability Pledge", desc: "We commit to carbon-neutral operations and 100% ethically sourced supply chains." },
  { year: "2022", title: "1 Million Members", desc: "The LUXE Inner Circle community reaches one million discerning members globally." },
  { year: "2025", title: "The New Era", desc: "LUXE enters its next chapter — expanding into immersive retail experiences worldwide." }
];