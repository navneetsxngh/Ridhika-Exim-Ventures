"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Globe, Layers } from "lucide-react";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

export default function StatisticsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="py-16 md:py-20 px-4 md:px-6 lg:px-8"
      style={{
        background:
          "linear-gradient(135deg, #2E7D32 0%, #1B5E20 50%, #2E7D32 100%)",
      }}
    >
      <div className="container-default">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12"
        >
          {/* Stat 1 — Products */}
          <div className="text-center">
            <div className="flex justify-center mb-3">
              <div className="w-14 h-14 rounded-xl bg-white/15 flex items-center justify-center">
                <Layers className="w-7 h-7 text-white" />
              </div>
            </div>
            <AnimatedCounter
              target={20}
              suffix="+"
              className="block font-heading font-bold text-4xl md:text-5xl text-white mb-2"
            />
            <p className="text-white/75 text-sm md:text-base font-medium">
              Export Products
            </p>
          </div>

          {/* Stat 2 — Global Reach */}
          <div className="text-center">
            <div className="flex justify-center mb-3">
              <div className="w-14 h-14 rounded-xl bg-white/15 flex items-center justify-center">
                <Globe className="w-7 h-7 text-white" />
              </div>
            </div>
            <span className="block font-heading font-bold text-4xl md:text-5xl text-white mb-2">
              Global
            </span>
            <p className="text-white/75 text-sm md:text-base font-medium">
              Export Reach
            </p>
          </div>

          {/* Stat 3 — Bulk Orders */}
          <div className="text-center">
            <div className="flex justify-center mb-3">
              <div className="w-14 h-14 rounded-xl bg-white/15 flex items-center justify-center">
                <Layers className="w-7 h-7 text-white" />
              </div>
            </div>
            <span className="block font-heading font-bold text-4xl md:text-5xl text-white mb-2">
              Bulk
            </span>
            <p className="text-white/75 text-sm md:text-base font-medium">
              Orders Supported
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
