import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  ArrowRight,
  ChevronRight,
  Flower2,
  Heart,
  Leaf,
  Mail,
  MapPin,
  Menu,
  Phone,
  Recycle,
  Star,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useInView } from "./hooks/useInView";

// ─── Lotus Divider ────────────────────────────────────────────────────────────
function LotusDivider() {
  return (
    <div className="flex items-center justify-center gap-3 my-6">
      <div className="h-px flex-1 max-w-[120px] bg-tan" />
      <span className="text-2xl" role="img" aria-label="lotus">
        🪷
      </span>
      <div className="h-px flex-1 max-w-[120px] bg-tan" />
    </div>
  );
}

// ─── Section Wrapper ──────────────────────────────────────────────────────────
function SectionWrapper({
  id,
  children,
  className = "",
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
}) {
  const { ref, isInView } = useInView<HTMLElement>();
  return (
    <section
      id={id}
      ref={ref}
      className={`relative overflow-hidden ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </section>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Our Aim", href: "#our-aim" },
  { label: "What We Do", href: "#what-we-do" },
  { label: "Products", href: "#products" },
  { label: "Who We Serve", href: "#who-we-serve" },
  { label: "Why Choose Us", href: "#why-choose-us" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-[0_2px_20px_rgba(0,0,0,0.08)]"
          : "bg-white/90 backdrop-blur-sm"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a
            href="#home"
            className="flex items-center gap-2 group"
            data-ocid="nav.link"
          >
            <span className="text-2xl">🛕</span>
            <span className="font-playfair font-bold text-xl text-forest">
              ManMandiraa
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-ocid="nav.link"
                className="text-sm font-medium text-bark hover:text-saffron transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-3">
            <a href="#products" className="hidden sm:block">
              <Button
                data-ocid="nav.primary_button"
                className="bg-saffron hover:bg-saffron-dark text-white rounded-full px-5 py-2 text-sm font-semibold shadow-spiritual transition-all hover:scale-105"
              >
                Shop Now
              </Button>
            </a>
            <button
              type="button"
              className="lg:hidden p-2 rounded-lg text-bark hover:bg-parchment transition-colors"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
              data-ocid="nav.toggle"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden overflow-hidden border-t border-tan"
            >
              <div className="py-4 flex flex-col gap-3">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    data-ocid="nav.link"
                    className="text-sm font-medium text-bark hover:text-saffron px-2 py-1.5 rounded transition-colors"
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </a>
                ))}
                <Button
                  data-ocid="nav.primary_button"
                  className="w-full bg-saffron hover:bg-saffron-dark text-white rounded-full text-sm font-semibold"
                  onClick={() => {
                    setOpen(false);
                    window.location.href = "#products";
                  }}
                >
                  Shop Now
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}

// ─── Hero Section ─────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-ivory pt-16"
    >
      {/* Mandala watermark */}
      <div
        className="absolute inset-0 flex items-center justify-end pointer-events-none"
        aria-hidden="true"
      >
        <img
          src="/assets/generated/mandala-bg-transparent.dim_800x800.png"
          alt=""
          className="w-[600px] h-[600px] object-contain opacity-[0.04] mr-8"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="relative order-2 lg:order-1"
          >
            {/* Decorative garland strip */}
            <div className="absolute -left-3 top-0 bottom-0 w-6 flex flex-col items-center justify-around gap-1 z-10">
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                <span key={i} className="text-lg" aria-hidden="true">
                  🌼
                </span>
              ))}
            </div>

            <div className="rounded-2xl overflow-hidden shadow-[0_8px_40px_rgba(208,122,45,0.2)] ml-6">
              <img
                src="/assets/generated/hero-temple.dim_1200x700.jpg"
                alt="Beautiful Indian temple with marigold garlands"
                className="w-full h-[460px] object-cover"
              />
              {/* Subtle saffron overlay */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-saffron/20 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 right-4 bg-white rounded-2xl px-4 py-3 shadow-card flex items-center gap-2">
              <span className="text-2xl">♻️</span>
              <div>
                <p className="text-xs font-semibold text-forest">
                  Eco-Friendly
                </p>
                <p className="text-xs text-bark">100% Natural</p>
              </div>
            </div>
          </motion.div>

          {/* Right: Text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
            className="order-1 lg:order-2 relative z-10"
          >
            <div className="inline-flex items-center gap-2 bg-saffron/10 text-saffron rounded-full px-4 py-1.5 text-sm font-medium mb-6">
              <span>🪷</span> Divine &amp; Sustainable
            </div>

            <h1 className="font-playfair font-bold text-4xl sm:text-5xl lg:text-[52px] leading-tight text-foreground mb-6">
              ManMandiraa &ndash;{" "}
              <span className="text-saffron italic">Reviving</span> Temple
              Flowers, <span className="text-forest">Preserving</span> Tradition
            </h1>

            <p className="text-bark text-lg leading-relaxed mb-8">
              We recycle temple nirmalya (flower offerings) into dhoop,
              agarbatti, and eco-friendly products — bringing divinity to your
              home while protecting our planet.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#products">
                <Button
                  data-ocid="hero.primary_button"
                  className="bg-saffron hover:bg-saffron-dark text-white rounded-full px-8 py-3 text-base font-semibold shadow-spiritual transition-all hover:scale-105 flex items-center gap-2"
                >
                  Explore Our Collection
                  <ArrowRight size={16} />
                </Button>
              </a>
              <a href="#our-aim">
                <Button
                  data-ocid="hero.secondary_button"
                  variant="outline"
                  className="border-forest text-forest hover:bg-forest/5 rounded-full px-8 py-3 text-base font-semibold"
                >
                  Learn More
                </Button>
              </a>
            </div>

            {/* Stats row */}
            <div className="mt-10 flex flex-wrap gap-6">
              {[
                { icon: "🛕", value: "50+", label: "Temple Partners" },
                { icon: "🌿", value: "1000+", label: "kg Flowers Recycled" },
                { icon: "🏠", value: "500+", label: "Happy Homes" },
              ].map((stat) => (
                <div key={stat.label} className="flex items-center gap-2">
                  <span className="text-xl">{stat.icon}</span>
                  <div>
                    <p className="text-lg font-bold text-foreground">
                      {stat.value}
                    </p>
                    <p className="text-xs text-bark">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Our Aim Section ──────────────────────────────────────────────────────────
function OurAimSection() {
  const { ref, isInView } = useInView<HTMLDivElement>();
  return (
    <SectionWrapper id="our-aim" className="bg-parchment py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-4">
          <h2 className="font-playfair font-bold text-3xl sm:text-4xl text-foreground">
            Our Aim
          </h2>
        </div>
        <LotusDivider />

        <div ref={ref} className="grid lg:grid-cols-2 gap-12 items-center mt-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <p className="text-bark text-lg leading-[1.85] mb-6">
              To reduce temple waste, preserve ancient traditions, and provide
              eco-friendly products that bring spirituality into every home —
              one sacred flower at a time.
            </p>
            <p className="text-bark text-base leading-relaxed mb-8">
              At ManMandiraa, we believe that the flowers offered to the divine
              carry a sacred energy that should not be wasted. By transforming
              nirmalya into beautiful products, we honor both nature and our
              cultural heritage.
            </p>
            <div className="space-y-3">
              {[
                {
                  icon: Leaf,
                  text: "Reduce nirmalya waste in rivers and landfills",
                },
                { icon: Heart, text: "Preserve century-old temple traditions" },
                {
                  icon: Flower2,
                  text: "Create livelihood for artisan communities",
                },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-forest/10 flex items-center justify-center flex-shrink-0">
                    <Icon size={16} className="text-forest" />
                  </div>
                  <span className="text-sm text-bark">{text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-card">
              <img
                src="/assets/generated/our-aim-hands.dim_600x400.jpg"
                alt="Spiritual hands holding flower offerings"
                className="w-full h-[360px] object-cover"
              />
            </div>
            {/* Decorative diya accents */}
            <div className="absolute -top-3 -right-3 bg-white rounded-full w-12 h-12 flex items-center justify-center shadow-card">
              <span className="text-2xl">🪔</span>
            </div>
            <div className="absolute -bottom-3 -left-3 bg-saffron/10 rounded-2xl px-4 py-3 shadow-card">
              <p className="text-xs font-semibold text-saffron">
                Sacred Purpose
              </p>
              <p className="text-xs text-bark">Every flower matters 🌸</p>
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}

// ─── What We Do Section ───────────────────────────────────────────────────────
const processSteps = [
  {
    icon: "🌸",
    title: "Flowers Collected",
    desc: "Temple committees collect used marigolds, roses, and other floral offerings.",
  },
  {
    icon: "🚚",
    title: "Eco Collection",
    desc: "Our team picks up nirmalya from partner temples regularly.",
  },
  {
    icon: "⚗️",
    title: "Natural Processing",
    desc: "Flowers are cleaned, dried, and transformed into dhoop, agarbatti, and powders.",
  },
  {
    icon: "🏠",
    title: "Delivered to Homes",
    desc: "Pure, fragrant, eco-friendly products reach households nationwide.",
  },
];

function WhatWeDoSection() {
  const { ref, isInView } = useInView<HTMLDivElement>();
  return (
    <SectionWrapper id="what-we-do" className="bg-ivory py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-4">
          <h2 className="font-playfair font-bold text-3xl sm:text-4xl text-foreground">
            What We Do
          </h2>
        </div>
        <LotusDivider />
        <p className="text-center text-bark max-w-2xl mx-auto mt-2 mb-12 text-base leading-relaxed">
          We partner with temple committees to collect used flowers and recycle
          them into dhoop sticks, agarbatti, and other eco-friendly offerings
          for households.
        </p>

        <div ref={ref} className="relative">
          {/* Dotted connecting line — desktop only */}
          <div
            className="hidden lg:block absolute top-[52px] left-[12.5%] right-[12.5%] h-0.5 border-t-2 border-dashed border-tan"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="flex flex-col items-center text-center"
              >
                {/* Circle icon */}
                <div className="relative z-10 w-[72px] h-[72px] rounded-full flex items-center justify-center text-3xl bg-white shadow-card border-2 border-tan mb-4">
                  <span>{step.icon}</span>
                </div>

                {/* Step number */}
                <div className="text-xs font-semibold text-bark/60 mb-1">
                  STEP {i + 1}
                </div>

                <h3 className="font-playfair font-bold text-lg text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-bark leading-relaxed">{step.desc}</p>

                {/* Arrow for mobile */}
                {i < processSteps.length - 1 && (
                  <div className="lg:hidden mt-4 text-tan" aria-hidden="true">
                    <ChevronRight size={24} />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

// ─── Products Section ─────────────────────────────────────────────────────────
const products = [
  {
    id: 1,
    image: "/assets/generated/product-dhoop.dim_400x400.jpg",
    name: "Dhoop Sticks",
    badge: "Best Seller",
    desc: "Thick, long-burning dhoop sticks crafted from recycled temple marigolds. Natural, fragrant, and soothing for your daily puja.",
    price: "₹ 120",
    tag: "Natural Fragrance",
  },
  {
    id: 2,
    image: "/assets/generated/product-agarbatti.dim_400x400.jpg",
    name: "Agarbatti",
    badge: "Eco-Friendly",
    desc: "Slender, aromatic agarbatti made from sacred flower extracts. Free from synthetic chemicals — pure temple fragrance in every stick.",
    price: "₹ 80",
    tag: "Chemical-Free",
  },
  {
    id: 3,
    image: "/assets/generated/product-flower-powder.dim_400x400.jpg",
    name: "Flower Powders",
    badge: "Premium",
    desc: "Vibrant natural powders from dried temple flowers — perfect for rangoli, puja thalis, and Holi celebrations. 100% organic.",
    price: "₹ 60",
    tag: "100% Organic",
  },
];

function ProductCard({
  product,
  index,
}: {
  product: (typeof products)[0];
  index: number;
}) {
  const { ref, isInView } = useInView<HTMLDivElement>();
  return (
    <motion.div
      ref={ref}
      data-ocid={`products.item.${index}`}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-spiritual transition-all duration-300 hover:-translate-y-1 group"
    >
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3">
          <span className="bg-saffron text-white text-xs font-semibold px-3 py-1 rounded-full">
            {product.badge}
          </span>
        </div>
        <div className="absolute top-3 right-3 bg-white/90 rounded-full px-3 py-1">
          <span className="text-sm font-bold text-saffron">
            {product.price}
          </span>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-center gap-2 mb-2">
          <h3 className="font-playfair font-bold text-xl text-foreground flex-1">
            {product.name}
          </h3>
          <span className="text-xs bg-forest/10 text-forest rounded-full px-2 py-0.5">
            {product.tag}
          </span>
        </div>
        <p className="text-sm text-bark leading-relaxed mb-4">{product.desc}</p>
        <Button
          data-ocid={`products.item.${index}`}
          className="w-full bg-saffron hover:bg-saffron-dark text-white rounded-full text-sm font-semibold shadow-spiritual transition-all hover:scale-[1.02]"
        >
          Order Now
        </Button>
      </div>
    </motion.div>
  );
}

function ProductsSection() {
  return (
    <SectionWrapper id="products" className="bg-parchment py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-4">
          <h2 className="font-playfair font-bold text-3xl sm:text-4xl text-foreground">
            Our Products
          </h2>
        </div>
        <LotusDivider />
        <p className="text-center text-bark max-w-xl mx-auto mb-12 text-base">
          Crafted with devotion from sacred temple flowers. Pure, natural, and
          spiritually enriching.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i + 1} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

// ─── Who We Serve Section ─────────────────────────────────────────────────────
function WhoWeServeSection() {
  const { ref, isInView } = useInView<HTMLDivElement>();
  return (
    <SectionWrapper id="who-we-serve" className="bg-ivory py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-4">
          <h2 className="font-playfair font-bold text-3xl sm:text-4xl text-foreground">
            Our Customers
          </h2>
        </div>
        <LotusDivider />
        <p className="text-center text-bark max-w-2xl mx-auto mb-12 text-base leading-relaxed">
          We work directly with temple committees for collection and serve
          households with high-quality, spiritual eco-friendly products.
        </p>

        <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Temple Committees */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="bg-gradient-to-br from-parchment to-[#EFE0C5] rounded-2xl p-8 border border-tan shadow-card group hover:shadow-spiritual transition-all"
          >
            <div className="flex items-start gap-5">
              <div className="w-14 h-14 rounded-2xl bg-saffron/15 flex items-center justify-center text-3xl flex-shrink-0 group-hover:bg-saffron/25 transition-colors">
                🛕
              </div>
              <div>
                <h3 className="font-playfair font-bold text-xl text-foreground mb-2">
                  Temple Committees
                </h3>
                <p className="text-bark text-sm leading-relaxed mb-4">
                  We partner directly with temple trusts and management
                  committees for systematic nirmalya collection. Transparent,
                  respectful, and hassle-free.
                </p>
                <ul className="space-y-2">
                  {[
                    "Regular pickup schedules",
                    "Respectful handling of sacred materials",
                    "Transparency in recycling process",
                    "Certificates of eco-contribution",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-bark"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-saffron flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Households */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="bg-gradient-to-br from-parchment to-[#EFE0C5] rounded-2xl p-8 border border-tan shadow-card group hover:shadow-spiritual transition-all"
          >
            <div className="flex items-start gap-5">
              <div className="w-14 h-14 rounded-2xl bg-forest/10 flex items-center justify-center text-3xl flex-shrink-0 group-hover:bg-forest/20 transition-colors">
                🏠
              </div>
              <div>
                <h3 className="font-playfair font-bold text-xl text-foreground mb-2">
                  Households
                </h3>
                <p className="text-bark text-sm leading-relaxed mb-4">
                  Families and devotees who want pure, natural puja essentials.
                  Our products fill your home with sacred fragrance and the
                  positive energy of temple flowers.
                </p>
                <ul className="space-y-2">
                  {[
                    "100% natural ingredients",
                    "No synthetic chemicals",
                    "Long-lasting fragrance",
                    "Delivered to your doorstep",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-bark"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-forest flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}

// ─── Why Choose Us Section ────────────────────────────────────────────────────
const whyFeatures = [
  {
    emoji: "♻️",
    title: "Eco-Friendly & Sustainable",
    desc: "Every product is made from recycled temple flowers, reducing waste and environmental impact while preserving sacred materials.",
    bg: "bg-forest/10",
  },
  {
    emoji: "🛕",
    title: "Preserves Temple Traditions",
    desc: "We honor the sanctity of nirmalya by transforming it meaningfully — keeping ancient practices alive in a modern, sustainable way.",
    bg: "bg-saffron/10",
  },
  {
    emoji: "⭐",
    title: "High-Quality Spiritual Products",
    desc: "Our artisan craftsmanship ensures premium fragrance, longer burn times, and a genuinely spiritual experience in every product.",
    bg: "bg-golden/20",
  },
  {
    emoji: "🌿",
    title: "Chemical-Free & Safe",
    desc: "Zero synthetic binders, dyes, or fragrances. Safe for children, elders, and anyone with sensitivities.",
    bg: "bg-forest/10",
  },
  {
    emoji: "🤝",
    title: "Community-Driven",
    desc: "We create local employment for artisans and support self-help groups — each purchase empowers a community member.",
    bg: "bg-saffron/10",
  },
  {
    emoji: "🪷",
    title: "Sacred Energy in Every Product",
    desc: "Temple flowers carry prayerful energy. We believe our products carry that divine vibration into your home.",
    bg: "bg-golden/20",
  },
];

function WhyChooseUsSection() {
  const { ref, isInView } = useInView<HTMLDivElement>();
  return (
    <SectionWrapper id="why-choose-us" className="bg-parchment py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-4">
          <h2 className="font-playfair font-bold text-3xl sm:text-4xl text-foreground">
            Why Choose ManMandiraa?
          </h2>
        </div>
        <LotusDivider />

        <div
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8"
        >
          {whyFeatures.map((feat, i) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-card hover:shadow-spiritual transition-all duration-300 hover:-translate-y-0.5"
            >
              <div
                className={`w-12 h-12 rounded-2xl ${feat.bg} flex items-center justify-center text-2xl mb-4`}
              >
                {feat.emoji}
              </div>
              <h3 className="font-playfair font-bold text-lg text-foreground mb-2">
                {feat.title}
              </h3>
              <p className="text-sm text-bark leading-relaxed">{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

// ─── Contact Section ──────────────────────────────────────────────────────────
function ContactSection() {
  const { ref, isInView } = useInView<HTMLDivElement>();
  return (
    <SectionWrapper id="contact" className="bg-ivory py-20">
      {/* Mandala watermark */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        aria-hidden="true"
      >
        <img
          src="/assets/generated/mandala-bg-transparent.dim_800x800.png"
          alt=""
          className="w-[500px] h-[500px] object-contain opacity-[0.03]"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-4">
          <h2 className="font-playfair font-bold text-3xl sm:text-4xl text-foreground">
            Get in Touch
          </h2>
        </div>
        <LotusDivider />
        <p className="text-center text-bark max-w-xl mx-auto mb-12 text-base">
          Have questions about our products or want to partner with us? Reach
          out and we&apos;ll respond with love 🪷
        </p>

        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <h3 className="font-playfair font-bold text-2xl text-foreground mb-6">
              Connect With Us
            </h3>

            <div className="space-y-5 mb-8">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-saffron/10 flex items-center justify-center">
                  <Mail size={18} className="text-saffron" />
                </div>
                <div>
                  <p className="text-xs text-bark/70 font-medium">Email Us</p>
                  <a
                    href="mailto:manmandiraa@gmail.com"
                    className="text-sm font-semibold text-foreground hover:text-saffron transition-colors"
                  >
                    manmandiraa@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-forest/10 flex items-center justify-center">
                  <Phone size={18} className="text-forest" />
                </div>
                <div>
                  <p className="text-xs text-bark/70 font-medium">Call Us</p>
                  <a
                    href="tel:+9191234567xx"
                    className="text-sm font-semibold text-foreground hover:text-forest transition-colors"
                  >
                    +91 91234 567xx
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-parchment rounded-2xl p-6 border border-tan">
              <p className="text-sm font-semibold text-saffron mb-1">
                🪔 Working Hours
              </p>
              <p className="text-sm text-bark">
                Monday – Saturday: 9 AM – 6 PM IST
              </p>
              <p className="text-xs text-bark/70 mt-2">
                We typically respond within 24 hours. For bulk orders or temple
                partnerships, please mention in your message.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {[
                "🛕 Temple Partnership",
                "🏠 Home Delivery",
                "🎁 Bulk Orders",
              ].map((tag) => (
                <span
                  key={tag}
                  className="text-xs bg-saffron/10 text-saffron rounded-full px-3 py-1.5 font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <form
              data-ocid="contact.panel"
              className="bg-white rounded-2xl p-8 shadow-card border border-tan"
              onSubmit={(e) => e.preventDefault()}
            >
              <h3 className="font-playfair font-bold text-xl text-foreground mb-6">
                Send Us a Message
              </h3>
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="text-xs font-semibold text-bark uppercase tracking-wide mb-1.5 block"
                  >
                    Your Name
                  </label>
                  <Input
                    id="contact-name"
                    data-ocid="contact.input"
                    placeholder="e.g. Priya Sharma"
                    className="border-tan focus:border-saffron rounded-xl"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="text-xs font-semibold text-bark uppercase tracking-wide mb-1.5 block"
                  >
                    Email Address
                  </label>
                  <Input
                    id="contact-email"
                    data-ocid="contact.input"
                    type="email"
                    placeholder="you@example.com"
                    className="border-tan focus:border-saffron rounded-xl"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-message"
                    className="text-xs font-semibold text-bark uppercase tracking-wide mb-1.5 block"
                  >
                    Your Message
                  </label>
                  <Textarea
                    id="contact-message"
                    data-ocid="contact.textarea"
                    placeholder="Tell us about your needs or question..."
                    rows={4}
                    className="border-tan focus:border-saffron rounded-xl resize-none"
                  />
                </div>
                <Button
                  type="submit"
                  data-ocid="contact.submit_button"
                  className="w-full bg-saffron hover:bg-saffron-dark text-white rounded-full font-semibold shadow-spiritual transition-all hover:scale-[1.02] flex items-center justify-center gap-2"
                >
                  Send Message
                  <ArrowRight size={16} />
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-[#1a1208] text-[#c8b89a] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🛕</span>
              <span className="font-playfair font-bold text-xl text-white">
                ManMandiraa
              </span>
            </div>
            <p className="text-sm leading-relaxed opacity-80">
              Reviving temple flowers, preserving tradition, and bringing sacred
              fragrance into every home.
            </p>
            <div className="flex gap-2 mt-4">
              {["🌸", "🪷", "🪔", "🌿"].map((emoji) => (
                <span key={emoji} className="text-lg">
                  {emoji}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    data-ocid="nav.link"
                    className="text-sm opacity-80 hover:opacity-100 hover:text-golden transition-all"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              Our Products
            </h4>
            <ul className="space-y-2">
              {[
                "Dhoop Sticks",
                "Agarbatti",
                "Flower Powders",
                "Temple Collections",
              ].map((p) => (
                <li key={p}>
                  <a
                    href="#products"
                    data-ocid="nav.link"
                    className="text-sm opacity-80 hover:opacity-100 hover:text-golden transition-all flex items-center gap-1.5"
                  >
                    <span className="text-saffron">›</span> {p}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs opacity-60">
            © {year} ManMandiraa. All rights reserved. 🪷
          </p>
          <p className="text-xs opacity-60">
            Built with <span className="text-saffron">♥</span> using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== "undefined" ? window.location.hostname : "",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-golden transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── App Root ─────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <OurAimSection />
        <WhatWeDoSection />
        <ProductsSection />
        <WhoWeServeSection />
        <WhyChooseUsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
