"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import {
  Search,
  FileText,
  ClipboardCheck,
  Package,
  Ship,
  CheckCircle,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

interface ProcessStep {
  icon: LucideIcon;
  title: string;
  description: string;
}

const steps: ProcessStep[] = [
  {
    icon: Search,
    title: "Inquiry",
    description:
      "Share your product requirements, target quantity, and destination. We respond within 24 hours.",
  },
  {
    icon: FileText,
    title: "Quotation",
    description:
      "Receive a detailed quotation with pricing, MOQ, packaging options, and estimated delivery timeline.",
  },
  {
    icon: ClipboardCheck,
    title: "Order Confirmation",
    description:
      "Finalize terms, confirm your order, and we initiate procurement from our verified supply network.",
  },
  {
    icon: Package,
    title: "Packaging",
    description:
      "Products are quality-tested, graded, and packed in your chosen packaging format before dispatch.",
  },
  {
    icon: Ship,
    title: "Shipment",
    description:
      "Complete export documentation, customs clearance, and shipment arranged to your destination port.",
  },
  {
    icon: CheckCircle,
    title: "Delivery",
    description:
      "Goods delivered on schedule with tracking support. Post-delivery assistance always available.",
  },
];

export default function ExportProcess() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section className="section-padding bg-background" ref={ref}>
      <div className="container-default">
        <SectionHeading
          title="Our Export Process"
          subtitle="Simple and transparent process from inquiry to delivery"
        />

        <div className="max-w-3xl mx-auto">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isLast = index === steps.length - 1;

            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: -30 }}
                animate={
                  isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }
                }
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                  ease: "easeOut",
                }}
                className="relative flex gap-5 md:gap-7"
              >
                {/* Timeline column */}
                <div className="flex flex-col items-center">
                  {/* Circle with number/icon */}
                  <div className="relative z-10 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0 shadow-md shadow-primary/20">
                    <Icon className="w-5 h-5" />
                  </div>

                  {/* Connecting line */}
                  {!isLast && (
                    <div className="w-0.5 flex-1 bg-gradient-to-b from-primary/40 to-primary/10 my-1" />
                  )}
                </div>

                {/* Content */}
                <div className={`pb-10 ${isLast ? "pb-0" : ""}`}>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-semibold text-primary bg-primary/10 px-2.5 py-0.5 rounded-full">
                      Step {index + 1}
                    </span>
                  </div>
                  <h3 className="font-heading font-semibold text-lg text-foreground mb-1.5">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed max-w-md">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
