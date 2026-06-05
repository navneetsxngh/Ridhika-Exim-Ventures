"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import {
  Users,
  TrendingDown,
  Layers,
  Package,
  CheckCircle2,
  Headphones,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

interface ValueProp {
  icon: LucideIcon;
  title: string;
  description: string;
}

const valueProps: ValueProp[] = [
  {
    icon: Users,
    title: "Trusted Supplier Network",
    description:
      "We work directly with verified farmers and processors across India, ensuring traceability and consistent product quality from source to shipment.",
  },
  {
    icon: TrendingDown,
    title: "Competitive Export Pricing",
    description:
      "Our direct procurement model eliminates unnecessary intermediaries, enabling us to offer competitive pricing without compromising on quality standards.",
  },
  {
    icon: Layers,
    title: "Bulk Order Fulfillment",
    description:
      "Equipped to handle large-volume orders with reliable supply chains. From container loads to custom quantities, we deliver on schedule.",
  },
  {
    icon: Package,
    title: "Flexible Packaging",
    description:
      "Choose from HDPE bags, PP bags, drums, retail packs, or fully custom branded packaging tailored to your market requirements.",
  },
  {
    icon: CheckCircle2,
    title: "Product Consistency",
    description:
      "Every shipment undergoes rigorous quality testing to ensure uniformity in grade, moisture, color, and purity across all batches.",
  },
  {
    icon: Headphones,
    title: "Dedicated Customer Support",
    description:
      "Our responsive team assists you through the entire export process — from initial inquiry and sampling to shipment tracking and documentation.",
  },
];

export default function WhyChooseUs() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="section-padding bg-muted/50" ref={ref}>
      <div className="container-default">
        <SectionHeading
          title="Why Choose Ridhika Exim Ventures"
          subtitle="Reliable sourcing, consistent quality, and seamless export support for global buyers"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {valueProps.map((prop, index) => {
            const Icon = prop.icon;
            return (
              <motion.div
                key={prop.title}
                initial={{ opacity: 0, y: 28 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }
                }
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: "easeOut",
                }}
                className="group p-6 md:p-7 rounded-xl bg-card border border-border/60 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
              >
                {/* Icon */}
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/15 transition-colors duration-300">
                  <Icon className="w-6 h-6 text-primary" />
                </div>

                {/* Content */}
                <h3 className="font-heading font-semibold text-lg text-foreground mb-3">
                  {prop.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {prop.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
