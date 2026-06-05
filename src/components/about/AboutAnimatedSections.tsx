import { useRef } from "react";
import Link from "@/components/compat/Link";
import { motion, useInView } from "motion/react";
import {
  ShieldCheck,
  Handshake,
  Users,
  Leaf,
  ArrowRight,
  MessageCircle,
  Sparkles,
  Globe,
  Phone,
  Mail,
  UserRound,
  Code2,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { getAllCategories } from "@/lib/products";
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

const owners = [
  { name: "Ashok Singh", phone: "+91 9414480835", tel: "+919414480835" },
  { name: "Pragya Singh", phone: "+91 9024625001", tel: "+919024625001" },
];

const values = [
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    description:
      "Every product undergoes rigorous testing and quality checks before export, ensuring compliance with international food safety and quality standards.",
  },
  {
    icon: Handshake,
    title: "Reliability",
    description:
      "Consistent supply, on-time delivery, and transparent communication form the foundation of our long-term partnerships with global buyers.",
  },
  {
    icon: Users,
    title: "Customer Focus",
    description:
      "We tailor our offerings to meet each buyer's unique specifications — from custom packaging and private labeling to flexible MOQs.",
  },
  {
    icon: Leaf,
    title: "Sustainability",
    description:
      "Working directly with farming communities across India, we promote sustainable agricultural practices and ethical sourcing at every stage.",
  },
];

export default function AboutAnimatedSections() {
  const categories = getAllCategories();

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
                Premium Indian Agricultural Exports
              </span>
            </AnimatedDiv>
            <AnimatedDiv delay={0.1}>
              <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-6">
                About Ridhika Exim Ventures
              </h1>
            </AnimatedDiv>
            <AnimatedDiv delay={0.2}>
              <p className="max-w-3xl mx-auto text-lg md:text-xl text-white/75 leading-relaxed">
                A trusted Indian export house dedicated to supplying premium
                agricultural, herbal, and sustainable products to businesses
                worldwide — with unwavering commitment to quality and
                reliability.
              </p>
            </AnimatedDiv>
          </div>
        </div>
        {/* Decorative bottom curve */}
        <div className="h-16 bg-background rounded-t-[2.5rem] mt-8" />
      </section>

      {/* Our Mission */}
      <section className="section-padding bg-background">
        <div className="container-default">
          <SectionHeading
            title="Our Mission"
            subtitle="Bridging Indian agriculture with global markets through excellence in quality, packaging, and service."
          />
          <AnimatedDiv className="max-w-4xl mx-auto">
            <div className="bg-card rounded-2xl border border-border p-8 md:p-12">
              <div className="flex items-start gap-5">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Globe className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-foreground text-base md:text-lg leading-relaxed mb-4">
                    At Ridhika Exim Ventures, our mission is to connect the rich
                    agricultural heritage of India with buyers across the globe.
                    We source directly from farming communities and processing
                    units across India&apos;s most productive regions — from the
                    spice plantations of Kerala to the pulse fields of Madhya
                    Pradesh.
                  </p>
                  <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
                    We believe every shipment represents a promise — a promise of
                    consistent quality, transparent pricing, and timely delivery.
                    Our deep-rooted relationships with farmers and manufacturers
                    allow us to offer competitive pricing while maintaining the
                    highest standards of product integrity.
                  </p>
                </div>
              </div>
            </div>
          </AnimatedDiv>
        </div>
      </section>

      {/* Leadership / Owners */}
      <section className="section-padding bg-muted">
        <div className="container-default">
          <SectionHeading
            title="Our Leadership"
            subtitle="Meet the people behind Ridhika Exim Ventures."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8 max-w-3xl mx-auto">
            {owners.map((owner, index) => (
              <AnimatedDiv key={owner.name} delay={index * 0.1}>
                <div className="bg-card rounded-xl border border-border p-6 md:p-8 h-full text-center hover:shadow-md hover:border-primary/20 transition-all duration-300">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
                    <UserRound className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-heading font-semibold text-lg text-foreground mb-1">
                    {owner.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">Owner</p>
                  <a
                    href={`tel:${owner.tel}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-dark transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    {owner.phone}
                  </a>
                </div>
              </AnimatedDiv>
            ))}
          </div>

          {/* Developer Credit */}
          <AnimatedDiv delay={0.2} className="max-w-3xl mx-auto mt-8">
            <div className="bg-card rounded-xl border border-border p-6 md:p-7">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0">
                    <Code2 className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-0.5">
                      Website Developed By
                    </p>
                    <h3 className="font-heading font-semibold text-foreground">
                      Navneet Singh
                    </h3>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 sm:ml-auto">
                  <a
                    href="tel:+916377308345"
                    className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-dark transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    +91 6377308345
                  </a>
                  <a
                    href="mailto:singhnavneet2587@gmail.com"
                    className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-dark transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    singhnavneet2587@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </AnimatedDiv>
        </div>
      </section>

      {/* Our Values */}
      <section className="section-padding bg-muted">
        <div className="container-default">
          <SectionHeading
            title="Our Values"
            subtitle="The principles that guide every partnership and every shipment."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {values.map((value, index) => (
              <AnimatedDiv key={value.title} delay={index * 0.1}>
                <div className="bg-card rounded-xl border border-border p-6 md:p-8 h-full hover:shadow-md hover:border-primary/20 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                    <value.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-heading font-semibold text-lg text-foreground mb-3">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </AnimatedDiv>
            ))}
          </div>
        </div>
      </section>

      {/* What We Export */}
      <section className="section-padding bg-background">
        <div className="container-default">
          <SectionHeading
            title="What We Export"
            subtitle="A diverse portfolio of premium Indian agricultural and sustainable products."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 max-w-5xl mx-auto">
            {categories.map((category, index) => (
              <AnimatedDiv key={category.slug} delay={index * 0.08}>
                <Link
                  href="/products/"
                  className="group block bg-card rounded-xl border border-border p-6 hover:shadow-md hover:border-primary/20 transition-all duration-300"
                >
                  <h3 className="font-heading font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-3 leading-relaxed">
                    {category.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-primary bg-primary/10 px-2.5 py-1 rounded-md">
                      {category.productCount} Products
                    </span>
                    <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all duration-200" />
                  </div>
                </Link>
              </AnimatedDiv>
            ))}
          </div>
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="section-padding bg-gradient-to-br from-primary-dark via-primary to-secondary">
        <div className="container-default text-center">
          <AnimatedDiv>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-white mb-4">
              Ready to Partner With Us?
            </h2>
          </AnimatedDiv>
          <AnimatedDiv delay={0.1}>
            <p className="max-w-2xl mx-auto text-white/75 text-lg mb-8 leading-relaxed">
              Connect with our export team to discuss your requirements,
              request samples, or get a customized quote for your business.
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
              Chat With Us on WhatsApp
            </a>
          </AnimatedDiv>
        </div>
      </section>
    </>
  );
}
