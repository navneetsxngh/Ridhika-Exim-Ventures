"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { MessageCircle, ArrowRight } from "lucide-react";
import { generateWhatsAppUrl } from "@/lib/whatsapp";

export default function ContactCTA() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="section-padding bg-gradient-to-br from-primary/[0.06] via-muted to-accent/[0.06]"
    >
      <div className="container-default">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center max-w-2xl mx-auto"
        >
          {/* Icon */}
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
            <MessageCircle className="w-8 h-8 text-primary" />
          </div>

          {/* Heading */}
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-[2.75rem] leading-tight text-foreground mb-4">
            Start Your Export Inquiry Today
          </h2>

          {/* Accent underline */}
          <div className="flex justify-center mb-5">
            <div className="w-16 h-1 rounded-full bg-accent" />
          </div>

          {/* Subtitle */}
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-8 max-w-xl mx-auto">
            Send us your requirements via WhatsApp and receive a detailed
            quotation within 24 hours. Our team is ready to assist with product
            specifications, pricing, and logistics.
          </p>

          {/* CTA Button */}
          <a
            href={generateWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#25D366] hover:bg-[#20BD5A] text-white font-semibold rounded-xl transition-colors duration-300 text-base md:text-lg shadow-lg shadow-[#25D366]/25"
          >
            <MessageCircle className="w-5 h-5" />
            Chat on WhatsApp
            <ArrowRight className="w-5 h-5" />
          </a>

          {/* Trust note */}
          <p className="text-xs text-muted-foreground mt-5">
            No spam • Direct business inquiry • Quick response guaranteed
          </p>
        </motion.div>
      </div>
    </section>
  );
}
