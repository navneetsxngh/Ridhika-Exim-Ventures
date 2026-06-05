import { useRef, useState, useEffect } from "react";
import Link from "@/components/compat/Link";
import Image from "@/components/compat/Image";
import { motion, useInView, AnimatePresence } from "motion/react";
import { ArrowRight, MessageCircle, Leaf, Sprout, Wheat } from "lucide-react";
import AuroraBackground from "@/components/ui/AuroraBackground";
import { generateWhatsAppUrl } from "@/lib/whatsapp";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
} as const;

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
} as const;

const slideshowImages = [
  { src: "/images/categories/spices.jpg", label: "Premium Spices", desc: "Indian Turmeric, Black Pepper & Cumin" },
  { src: "/images/categories/aloe-vera.jpg", label: "Aloe Vera Products", desc: "Organically Sourced Gel, Juice & Powders" },
  { src: "/images/categories/herbal-powders.jpg", label: "Herbal Powders", desc: "Pure Moringa, Orange Peel & Garlic" },
  { src: "/images/categories/pulses.jpg", label: "Nutritious Pulses", desc: "Red, Green & Yellow Lentils" },
  { src: "/images/categories/chickpeas-beans.jpg", label: "Chickpeas & Beans", desc: "Premium Kabuli & Red Kidney Beans" },
  { src: "/images/categories/cocopeat.jpg", label: "Cocopeat Solutions", desc: "Compressed Horticultural Mediums" },
];

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slideshowImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      ref={ref}
      className="relative min-h-[85vh] flex items-center pt-20 overflow-hidden bg-background"
    >
      {/* Aurora background effect */}
      <AuroraBackground />

      <div className="container-default w-full section-padding relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="max-w-2xl"
          >
            {/* Badge */}
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <Leaf className="w-4 h-4" />
                Premium Export Quality from India
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              variants={itemVariants}
              className="font-heading font-bold text-4xl md:text-5xl lg:text-[3.25rem] xl:text-[3.5rem] leading-[1.15] text-foreground mb-6"
            >
              Premium Agricultural, Herbal &amp; Sustainable Products{" "}
              <span className="text-primary">Exporter From India</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 max-w-xl"
            >
              Supplying Aloe Vera Products, Herbal Powders, Spices, Pulses and
              Cocopeat Solutions to Global Markets.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href={generateWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-primary hover:bg-primary-dark text-primary-foreground font-semibold rounded-xl transition-colors duration-300 text-base shadow-lg shadow-primary/20"
              >
                <MessageCircle className="w-5 h-5" />
                Request Bulk Quote
              </a>
              <Link
                href="/products/"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-card hover:bg-muted text-foreground font-semibold rounded-xl transition-colors duration-300 text-base border border-border"
              >
                Explore Products
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>

            {/* Trust indicators mini */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-10 pt-8 border-t border-border/60"
            >
              {[
                "Quality Focused",
                "Bulk Supply",
                "Global Shipping",
              ].map((item) => (
                <span
                  key={item}
                  className="flex items-center gap-1.5 text-sm text-muted-foreground"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  {item}
                </span>
              ))}
            </motion.div>
          </motion.div>

          {/* Right decorative area - Slideshow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 40 }}
            animate={
              isInView
                ? { opacity: 1, scale: 1, x: 0 }
                : { opacity: 0, scale: 0.9, x: 40 }
            }
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="hidden lg:flex items-center justify-center"
          >
            <div className="relative w-full max-w-lg aspect-square">
              {/* Decorative ring */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary/15 animate-[spin_60s_linear_infinite]" />
              <div className="absolute inset-6 rounded-full border border-primary/10" />

              {/* Center circle (Slideshow Viewport) */}
              <div className="absolute inset-12 rounded-full overflow-hidden border-4 border-white shadow-xl bg-card flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.8 }}
                    className="absolute inset-0 w-full h-full"
                  >
                    <Image
                      src={slideshowImages[currentSlide].src}
                      alt={slideshowImages[currentSlide].label}
                      fill
                      priority
                      className="object-cover"
                    />
                    {/* Dark gradient overlay for readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  </motion.div>
                </AnimatePresence>

                {/* Overlaid Branding Badge & Slide Text */}
                <div className="relative z-10 text-center px-6 text-white flex flex-col items-center justify-center h-full pt-16">
                  {/* Floating wheat icon for continuity */}
                  <div className="w-12 h-12 mb-2 rounded-xl bg-primary/95 text-white flex items-center justify-center shadow-md">
                    <Wheat className="w-6 h-6" />
                  </div>
                  
                  <span className="text-xs font-semibold tracking-wider text-accent uppercase mb-1 drop-shadow-md">
                    {slideshowImages[currentSlide].label}
                  </span>
                  
                  <p className="text-[10px] text-white/85 max-w-[200px] mb-3 line-clamp-1 italic drop-shadow-sm">
                    {slideshowImages[currentSlide].desc}
                  </p>

                  <div className="border-t border-white/20 pt-2">
                    <p className="font-heading font-extrabold text-2xl tracking-tight leading-none text-white drop-shadow-lg">
                      20+
                    </p>
                    <p className="text-[10px] uppercase tracking-wider text-white/70">
                      Export Products
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating icons */}
              <div className="absolute top-8 right-12 w-14 h-14 rounded-xl bg-card shadow-lg shadow-primary/10 flex items-center justify-center border border-border/50 z-20">
                <Leaf className="w-7 h-7 text-primary animate-pulse" />
              </div>
              <div className="absolute bottom-12 left-6 w-14 h-14 rounded-xl bg-card shadow-lg shadow-accent/10 flex items-center justify-center border border-border/50 z-20">
                <Sprout className="w-7 h-7 text-secondary" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
