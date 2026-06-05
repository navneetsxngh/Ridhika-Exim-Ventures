import { useRef } from "react";
import Link from "@/components/compat/Link";
import Image from "@/components/compat/Image";
import { motion, useInView } from "motion/react";
import type { Category } from "@/lib/products";

interface CategoryCardProps {
  category: Category;
  index?: number;
}

export default function CategoryCard({ category, index = 0 }: CategoryCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
    >
      <Link
        href={`/products/?category=${category.slug}`}
        className="group relative block rounded-xl overflow-hidden h-64 md:h-72"
      >
        {/* Background Image */}
        <Image
          src={category.imagePath}
          alt={category.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent group-hover:from-black/80 transition-colors duration-300" />

        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-end p-5 md:p-6">
          <span className="inline-block w-fit px-2.5 py-1 bg-accent/90 text-foreground text-xs font-semibold rounded-md mb-2">
            {category.productCount} Products
          </span>
          <h3 className="font-heading font-bold text-white text-xl md:text-2xl mb-1.5">
            {category.name}
          </h3>
          <p className="text-white/70 text-sm line-clamp-2">{category.description}</p>
        </div>
      </Link>
    </motion.div>
  );
}
