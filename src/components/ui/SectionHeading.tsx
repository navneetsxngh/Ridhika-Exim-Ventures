"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
  light?: boolean;
}

export default function SectionHeading({
  title,
  subtitle,
  className = "",
  light = false,
}: SectionHeadingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`text-center mb-12 md:mb-16 ${className}`}
    >
      <h2
        className={`font-heading font-bold text-3xl md:text-4xl lg:text-[2.75rem] leading-tight mb-4 ${
          light ? "text-white" : "text-foreground"
        }`}
      >
        {title}
      </h2>
      {/* Accent underline */}
      <div className="flex justify-center mb-5">
        <div className="w-16 h-1 rounded-full bg-accent" />
      </div>
      {subtitle && (
        <p
          className={`max-w-2xl mx-auto text-base md:text-lg leading-relaxed ${
            light ? "text-white/70" : "text-muted-foreground"
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
