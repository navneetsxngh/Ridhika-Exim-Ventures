"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import {
  Shield,
  Package,
  Globe,
  BadgeDollarSign,
  Box,
  Truck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface TrustItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

const trustItems: TrustItem[] = [
  {
    icon: Shield,
    title: "Quality Focused",
    description:
      "Stringent quality checks at every stage to ensure premium export-grade products.",
  },
  {
    icon: Package,
    title: "Bulk Supply Capability",
    description:
      "Ready to fulfill large-volume orders with consistent quality and timely dispatch.",
  },
  {
    icon: Globe,
    title: "Global Shipping Support",
    description:
      "End-to-end logistics support for seamless export to destinations worldwide.",
  },
  {
    icon: BadgeDollarSign,
    title: "Competitive Pricing",
    description:
      "Direct sourcing from farms and producers ensures the best value for buyers.",
  },
  {
    icon: Box,
    title: "Custom Packaging",
    description:
      "Flexible packaging options including private labeling and buyer-specific formats.",
  },
  {
    icon: Truck,
    title: "Reliable Delivery",
    description:
      "Committed delivery schedules with real-time tracking and documentation support.",
  },
];

export default function TrustSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="section-padding bg-card" ref={ref}>
      <div className="container-default">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {trustItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 28 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: "easeOut",
                }}
                className="group relative p-6 md:p-7 rounded-xl bg-background border border-border/60 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
              >
                {/* Icon */}
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/15 transition-colors duration-300">
                  <Icon className="w-6 h-6 text-primary" />
                </div>

                {/* Content */}
                <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
