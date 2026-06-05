"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import {
  Package,
  Container,
  FileText,
  ShieldCheck,
  Ship,
  MessageCircle,
  Sparkles,
  Box,
  Tag,
  Ruler,
  Weight,
  ClipboardCheck,
  FlaskConical,
  BarChart3,
  Search,
  Globe,
  Anchor,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { generateWhatsAppUrl } from "@/lib/whatsapp";

function AnimatedDiv({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const packagingOptions = [
  {
    icon: Box,
    title: "HDPE Bags",
    description:
      "High-density polyethylene bags with inner food-grade liners, available in 25kg and 50kg sizes. Moisture-resistant and durable for long-distance transit.",
  },
  {
    icon: Package,
    title: "PP Bags",
    description:
      "Polypropylene woven bags with or without lamination, suitable for grains, pulses, and spices. Available with printed branding options.",
  },
  {
    icon: Container,
    title: "Bulk Packaging",
    description:
      "Jumbo bags (FIBCs), IBC containers, and HDPE drums for large-volume orders. Ideal for industrial and food processing buyers.",
  },
  {
    icon: Tag,
    title: "Custom Branding",
    description:
      "Private labeling and custom packaging design services available. We print your brand, logo, and specifications on all packaging formats.",
  },
];

const containerSpecs = [
  {
    title: "20ft Container",
    capacity: "~22-24 MT",
    dimensions: "5.9m × 2.35m × 2.39m",
    volume: "33.2 m³",
    details: [
      "Ideal for dense commodities (spices, pulses, beans)",
      "Palletized or floor-loaded options",
      "Up to 24 metric tons payload",
      "Standard or refrigerated available",
    ],
  },
  {
    title: "40ft Container",
    capacity: "~26-28 MT",
    dimensions: "12.03m × 2.35m × 2.39m",
    volume: "67.7 m³",
    details: [
      "Suitable for high-volume and lightweight products",
      "Cocopeat blocks, herbal powders, dried leaves",
      "Up to 28 metric tons payload",
      "40ft HC (High Cube) also available",
    ],
  },
];

const documents = [
  {
    icon: FileText,
    name: "Commercial Invoice",
    description: "Detailed invoice with product description, quantity, pricing, and trade terms (FOB/CIF/CFR).",
  },
  {
    icon: ClipboardCheck,
    name: "Packing List",
    description: "Complete breakdown of cargo — number of packages, gross/net weight, dimensions, and markings.",
  },
  {
    icon: FileText,
    name: "Certificate of Origin",
    description: "Issued by authorized chambers, certifying Indian origin for preferential tariff benefits.",
  },
  {
    icon: ShieldCheck,
    name: "Phytosanitary Certificate",
    description: "Issued by the Plant Quarantine Authority of India, confirming products are pest-free and safe for import.",
  },
  {
    icon: FlaskConical,
    name: "Certificate of Analysis",
    description: "Lab-tested quality report covering moisture, purity, contaminants, microbiological parameters, and more.",
  },
];

const qualitySteps = [
  {
    icon: Search,
    title: "Raw Material Inspection",
    description:
      "Every lot is inspected at the source for visual quality, moisture levels, and foreign matter before procurement.",
  },
  {
    icon: FlaskConical,
    title: "Laboratory Testing",
    description:
      "Comprehensive testing at NABL/FSSAI-accredited labs for pesticide residues, heavy metals, aflatoxin, and microbiology.",
  },
  {
    icon: BarChart3,
    title: "Consistency Checks",
    description:
      "Batch-to-batch consistency monitoring to ensure uniform quality across all shipments for repeat orders.",
  },
  {
    icon: ClipboardCheck,
    title: "Full Traceability",
    description:
      "Complete traceability from farm to port — every shipment can be traced back to its source region and processing unit.",
  },
];

export default function ExportCapabilitiesContent() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-dark via-primary to-secondary pt-24">
        <div className="absolute inset-0 bg-[url('/images/pattern-overlay.svg')] opacity-5" />
        <div className="relative section-padding">
          <div className="container-default text-center">
            <AnimatedDiv>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-white/80 text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                End-to-End Export Solutions
              </span>
            </AnimatedDiv>
            <AnimatedDiv delay={0.1}>
              <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-6">
                Export Capabilities
              </h1>
            </AnimatedDiv>
            <AnimatedDiv delay={0.2}>
              <p className="max-w-3xl mx-auto text-lg md:text-xl text-white/75 leading-relaxed">
                From packaging and quality testing to documentation and global
                shipping — we handle every aspect of the export process with
                precision and professionalism.
              </p>
            </AnimatedDiv>
          </div>
        </div>
        <div className="h-16 bg-background rounded-t-[2.5rem] mt-8" />
      </section>

      {/* Packaging Solutions */}
      <section className="section-padding bg-background">
        <div className="container-default">
          <SectionHeading
            title="Packaging Solutions"
            subtitle="Robust, food-safe packaging designed to protect product integrity during transit and storage."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {packagingOptions.map((option, index) => (
              <AnimatedDiv key={option.title} delay={index * 0.1}>
                <div className="bg-card rounded-xl border border-border p-6 md:p-8 h-full hover:shadow-md hover:border-primary/20 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                    <option.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-heading font-semibold text-lg text-foreground mb-3">
                    {option.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {option.description}
                  </p>
                </div>
              </AnimatedDiv>
            ))}
          </div>
        </div>
      </section>

      {/* Container Loading */}
      <section className="section-padding bg-muted">
        <div className="container-default">
          <SectionHeading
            title="Container Loading"
            subtitle="Optimized container loading for maximum efficiency and safe transportation."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {containerSpecs.map((spec, index) => (
              <AnimatedDiv key={spec.title} delay={index * 0.1}>
                <div className="bg-card rounded-xl border border-border p-6 md:p-8 h-full">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-12 h-12 rounded-xl bg-accent/15 flex items-center justify-center">
                      <Ruler className="w-6 h-6 text-accent-dark" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-lg text-foreground">
                        {spec.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Capacity: {spec.capacity}
                      </p>
                    </div>
                  </div>
                  <div className="bg-muted rounded-lg p-4 mb-5">
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <span className="text-muted-foreground">Dimensions</span>
                        <p className="font-medium text-foreground">{spec.dimensions}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Volume</span>
                        <p className="font-medium text-foreground">{spec.volume}</p>
                      </div>
                    </div>
                  </div>
                  <ul className="space-y-2">
                    {spec.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <Weight className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedDiv>
            ))}
          </div>
        </div>
      </section>

      {/* Export Documentation */}
      <section className="section-padding bg-background">
        <div className="container-default">
          <SectionHeading
            title="Export Documentation"
            subtitle="Complete export documentation prepared in-house, ensuring smooth customs clearance at every port."
          />
          <div className="max-w-4xl mx-auto space-y-4">
            {documents.map((doc, index) => (
              <AnimatedDiv key={doc.name} delay={index * 0.08}>
                <div className="bg-card rounded-xl border border-border p-5 md:p-6 flex items-start gap-4 hover:shadow-sm hover:border-primary/20 transition-all duration-300">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <doc.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-foreground mb-1">
                      {doc.name}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {doc.description}
                    </p>
                  </div>
                </div>
              </AnimatedDiv>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Assurance */}
      <section className="section-padding bg-muted">
        <div className="container-default">
          <SectionHeading
            title="Quality Assurance"
            subtitle="Multi-stage quality control ensuring every shipment meets international standards."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {qualitySteps.map((step, index) => (
              <AnimatedDiv key={step.title} delay={index * 0.1}>
                <div className="bg-card rounded-xl border border-border p-6 md:p-8 h-full hover:shadow-md hover:border-primary/20 transition-all duration-300">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <step.icon className="w-5 h-5 text-primary" />
                    </div>
                    <span className="text-xs font-bold text-primary/40 tracking-wider">
                      STEP {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </AnimatedDiv>
            ))}
          </div>
        </div>
      </section>

      {/* Global Shipping */}
      <section className="section-padding bg-background">
        <div className="container-default">
          <SectionHeading
            title="Global Shipping"
            subtitle="Reliable ocean freight from India's major ports to destinations worldwide."
          />
          <AnimatedDiv className="max-w-4xl mx-auto">
            <div className="bg-card rounded-2xl border border-border p-8 md:p-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Anchor className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-heading font-semibold text-foreground">
                      Origin Ports
                    </h3>
                  </div>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      Nhava Sheva (JNPT), Mumbai
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      Mundra Port, Gujarat
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      Chennai Port
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      Tuticorin Port
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      Kandla Port, Gujarat
                    </li>
                  </ul>
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-accent/15 flex items-center justify-center">
                      <Globe className="w-5 h-5 text-accent-dark" />
                    </div>
                    <h3 className="font-heading font-semibold text-foreground">
                      Destination Regions
                    </h3>
                  </div>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                      Middle East & GCC Countries
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                      Southeast Asia & East Asia
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                      Europe & United Kingdom
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                      North America
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                      Africa & South America
                    </li>
                  </ul>
                </div>
              </div>
              <div className="mt-8 pt-6 border-t border-border">
                <div className="flex items-start gap-3">
                  <Ship className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    We work with leading shipping lines and freight forwarders to
                    ensure competitive freight rates and reliable transit times.
                    Trade terms available: FOB, CIF, CFR, and DAP — tailored to
                    your requirements.
                  </p>
                </div>
              </div>
            </div>
          </AnimatedDiv>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="section-padding bg-gradient-to-br from-primary-dark via-primary to-secondary">
        <div className="container-default text-center">
          <AnimatedDiv>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-white mb-4">
              Need Export-Ready Products?
            </h2>
          </AnimatedDiv>
          <AnimatedDiv delay={0.1}>
            <p className="max-w-2xl mx-auto text-white/75 text-lg mb-8 leading-relaxed">
              Let us handle the packaging, documentation, and logistics.
              Reach out to discuss your requirements and get a detailed export
              quotation.
            </p>
          </AnimatedDiv>
          <AnimatedDiv delay={0.2}>
            <a
              href={generateWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20BD5A] text-white font-semibold px-8 py-4 rounded-xl text-lg shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <MessageCircle className="w-5 h-5" />
              Get Export Quotation
            </a>
          </AnimatedDiv>
        </div>
      </section>
    </>
  );
}
