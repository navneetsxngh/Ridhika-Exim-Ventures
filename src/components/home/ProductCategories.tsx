"use client";

import { categories } from "@/lib/products";
import SectionHeading from "@/components/ui/SectionHeading";
import CategoryCard from "@/components/ui/CategoryCard";

export default function ProductCategories() {
  return (
    <section className="section-padding bg-background">
      <div className="container-default">
        <SectionHeading
          title="Our Product Range"
          subtitle="Explore our diverse range of premium export products"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {categories.slice(0, 6).map((category, index) => (
            <CategoryCard
              key={category.slug}
              category={category}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
