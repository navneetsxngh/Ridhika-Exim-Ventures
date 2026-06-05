"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import {
  Container,
  FileCheck,
  Package,
  Boxes,
  Settings2,
  Scale,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

interface CapabilityItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

const capabilities: CapabilityItem[] = [
  {
    icon: Package,
    title: "HDPE Bags",
    description:
      "High-density polyethylene bags for moisture-resistant, durable packaging suitable for grains, powders, and spices.",
  },
  {
    icon: Boxes,
    title: "PP Bags",
    description:
      "Polypropylene woven bags in 25kg and 50kg options, ideal for bulk agricultural products and pulses.",
  },
  {
    icon: Container,
    title: "Bulk Packaging",
    description:
      "IBC containers, FIBC jumbo bags, and drum packaging for large-scale industrial shipments.",
  },
  {
    icon: Scale,
    title: "Container Loading",
    description:
      "Efficient 20ft and 40ft container loading with optimized packing for maximum utilization.",
  },
  {
    icon: FileCheck,
    title: "Export Documentation",
    description:
      "Complete documentation support including phytosanitary certificates, COA, and customs clearance.",
  },
  {
    icon: Settings2,
    title: "Flexible MOQ",
    description:
      "Adaptable minimum order quantities to suit both trial orders and large-scale procurement needs.",
  },
];

export default function ExportCapability() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="section-padding bg-muted/50" ref={ref}>
      <div className="container-default">
        <SectionHeading
          title="Export Capabilities"
          subtitle="Professional packaging and logistics solutions for every order size"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {capabilities.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 28 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }
                }
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: "easeOut",
                }}
                className="flex gap-4 p-5 md:p-6 rounded-xl bg-card border border-border/60 hover:border-primary/30 hover:shadow-md transition-all duration-300"
              >
                {/* Icon */}
                <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-primary" />
                </div>

                {/* Content */}
                <div>
                  <h3 className="font-heading font-semibold text-base text-foreground mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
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
