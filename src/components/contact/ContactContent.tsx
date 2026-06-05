"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import {
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  Sparkles,
  Phone,
  Globe,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { generateWhatsAppUrl, getWhatsAppNumber } from "@/lib/whatsapp";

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

export default function ContactContent() {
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
                Get in Touch
              </span>
            </AnimatedDiv>
            <AnimatedDiv delay={0.1}>
              <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-6">
                Contact Us
              </h1>
            </AnimatedDiv>
            <AnimatedDiv delay={0.2}>
              <p className="max-w-3xl mx-auto text-lg md:text-xl text-white/75 leading-relaxed">
                Ready to source premium Indian agricultural products? Our
                export team is here to assist you with product inquiries,
                pricing, and order processing.
              </p>
            </AnimatedDiv>
          </div>
        </div>
        <div className="h-16 bg-background rounded-t-[2.5rem] mt-8" />
      </section>

      {/* WhatsApp CTA — Primary Conversion */}
      <section className="section-padding bg-background">
        <div className="container-default max-w-4xl">
          <AnimatedDiv>
            <div className="relative bg-gradient-to-br from-[#25D366]/10 via-[#25D366]/5 to-transparent rounded-2xl border-2 border-[#25D366]/30 p-8 md:p-12 text-center overflow-hidden">
              {/* Decorative circles */}
              <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-[#25D366]/5" />
              <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-[#25D366]/5" />

              <div className="relative">
                <div className="w-20 h-20 rounded-2xl bg-[#25D366] flex items-center justify-center mx-auto mb-6 shadow-lg whatsapp-pulse">
                  <MessageCircle className="w-10 h-10 text-white" />
                </div>
                <h2 className="font-heading font-bold text-2xl md:text-3xl text-foreground mb-3">
                  Chat With Us on WhatsApp
                </h2>
                <p className="text-muted-foreground text-base md:text-lg max-w-xl mx-auto mb-8 leading-relaxed">
                  The fastest way to reach us. Get instant responses on product
                  availability, pricing, MOQs, and export terms. Available
                  Monday through Saturday.
                </p>
                <a
                  href={generateWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#20BD5A] text-white font-semibold px-10 py-5 rounded-xl text-lg shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <MessageCircle className="w-6 h-6" />
                  Start WhatsApp Chat
                </a>
                <p className="mt-4 text-sm text-muted-foreground">
                  Or save our number:{" "}
                  <span className="font-medium text-foreground">
                    +{getWhatsAppNumber().replace(/(\d{2})(\d{5})(\d{5})/, "$1 $2 $3")}
                  </span>
                </p>
              </div>
            </div>
          </AnimatedDiv>
        </div>
      </section>

      {/* Contact Details & Business Hours */}
      <section className="section-padding bg-muted">
        <div className="container-default max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {/* Contact Details */}
            <AnimatedDiv>
              <div className="bg-card rounded-xl border border-border p-6 md:p-8 h-full">
                <h2 className="font-heading font-semibold text-xl text-foreground mb-6">
                  Contact Details
                </h2>
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Email</p>
                      <a
                        href="mailto:pragya.singh8892@gmail.com"
                        className="font-medium text-foreground hover:text-primary transition-colors"
                      >
                        pragya.singh8892@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">WhatsApp</p>
                      <a
                        href={generateWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-foreground hover:text-primary transition-colors"
                      >
                        +{getWhatsAppNumber().replace(/(\d{2})(\d{5})(\d{5})/, "$1 $2 $3")}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Location</p>
                      <p className="font-medium text-foreground">India</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Globe className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Website</p>
                      <p className="font-medium text-foreground">
                        ridhikaexim.com
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedDiv>

            {/* Business Hours */}
            <AnimatedDiv delay={0.1}>
              <div className="bg-card rounded-xl border border-border p-6 md:p-8 h-full">
                <h2 className="font-heading font-semibold text-xl text-foreground mb-6">
                  Business Hours
                </h2>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-accent/15 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-accent-dark" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    All times in Indian Standard Time (IST)
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between py-2.5 border-b border-border">
                    <span className="text-sm text-foreground font-medium">
                      Monday – Friday
                    </span>
                    <span className="text-sm text-primary font-semibold">
                      9:00 AM – 6:00 PM
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2.5 border-b border-border">
                    <span className="text-sm text-foreground font-medium">
                      Saturday
                    </span>
                    <span className="text-sm text-primary font-semibold">
                      9:00 AM – 2:00 PM
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2.5">
                    <span className="text-sm text-foreground font-medium">
                      Sunday
                    </span>
                    <span className="text-sm text-muted-foreground">Closed</span>
                  </div>
                </div>

                <div className="mt-6 bg-muted rounded-lg p-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    <span className="font-medium text-foreground">
                      Response Time:
                    </span>{" "}
                    WhatsApp inquiries are typically responded to within 2–4
                    hours during business days. Email inquiries within 24 hours.
                  </p>
                </div>
              </div>
            </AnimatedDiv>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="section-padding bg-gradient-to-br from-primary-dark via-primary to-secondary">
        <div className="container-default text-center">
          <AnimatedDiv>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-white mb-4">
              Let&apos;s Build a Partnership
            </h2>
          </AnimatedDiv>
          <AnimatedDiv delay={0.1}>
            <p className="max-w-2xl mx-auto text-white/75 text-lg mb-8 leading-relaxed">
              Whether you&apos;re a distributor, wholesaler, food processor, or
              retailer — we&apos;re ready to supply the products you need at
              competitive prices.
            </p>
          </AnimatedDiv>
          <AnimatedDiv delay={0.2}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={generateWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20BD5A] text-white font-semibold px-8 py-4 rounded-xl text-lg shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp Us
              </a>
              <a
                href="mailto:pragya.singh8892@gmail.com"
                className="inline-flex items-center gap-2.5 bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-xl text-lg border border-white/20 transition-all duration-300"
              >
                <Mail className="w-5 h-5" />
                Send Email
              </a>
            </div>
          </AnimatedDiv>
        </div>
      </section>
    </>
  );
}
