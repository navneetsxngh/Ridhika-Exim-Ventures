import Image from "@/components/compat/Image";
import Link from "@/components/compat/Link";
import { motion } from "motion/react";
import {
  ChevronRight,
  MessageCircle,
  Package,
  CheckCircle2,
  Info,
  Settings,
  ShieldCheck,
  Truck,
  Sparkles,
} from "lucide-react";
import { generateWhatsAppUrl } from "@/lib/whatsapp";
import type { Product } from "@/lib/products";
import ProductCard from "@/components/ui/ProductCard";

interface ProductPageContentProps {
  product: Product;
  relatedProducts: Product[];
}

export default function ProductPageContent({
  product,
  relatedProducts,
}: ProductPageContentProps) {
  const whatsappUrl = generateWhatsAppUrl(product.name);

  return (
    <div className="bg-background pt-24 pb-16">
      {/* Breadcrumb */}
      <div className="border-b border-border bg-card/50 py-4 mb-8">
        <div className="container-default">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/products/" className="hover:text-primary transition-colors">
              Products
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-foreground font-medium truncate max-w-[200px] sm:max-w-none">
              {product.name}
            </span>
          </nav>
        </div>
      </div>

      <div className="container-default">
        {/* Product Hero Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12">
          {/* Left Column: Product Image */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="relative aspect-square w-full rounded-2xl overflow-hidden border border-border bg-card shadow-sm group"
            >
              <Image
                src={product.imagePath}
                alt={product.name}
                fill
                priority
                sizes="(max-w: 768px) 100vw, 40vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4">
                <span className="bg-primary/90 text-white text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-sm shadow-sm">
                  {product.category}
                </span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Key Details */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-accent/10 text-accent-dark text-xs font-semibold uppercase tracking-wider mb-4 border border-accent/20">
                <Sparkles className="w-3.5 h-3.5" />
                Premium Export Quality
              </span>
              <h1 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
                {product.name}
              </h1>
              <p className="text-muted-foreground text-sm uppercase font-semibold tracking-wider mb-6">
                Category: {product.category}
              </p>
              <div className="h-1 w-20 bg-primary rounded mb-6" />
              <p className="text-lg text-foreground mb-6 leading-relaxed font-light">
                {product.description}
              </p>
              <div className="bg-card border border-border rounded-xl p-5 mb-8">
                <h3 className="font-heading font-semibold text-foreground mb-2 flex items-center gap-2">
                  <Info className="w-4 h-4 text-primary" />
                  Product Overview
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {product.overview}
                </p>
              </div>

              {/* Primary Call to Action */}
              <div className="flex flex-wrap gap-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20BD5A] text-white font-semibold px-6 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
                >
                  <MessageCircle className="w-5 h-5" />
                  Get Bulk Pricing Quote
                </a>
                <Link
                  href="/contact/"
                  className="inline-flex items-center gap-2 bg-card border border-border hover:border-primary/30 hover:bg-muted/50 text-foreground font-semibold px-6 py-3.5 rounded-xl shadow-sm transition-all duration-300"
                >
                  Contact Export Team
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Specifications and details */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-16">
          {/* Left: Specifications Table */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              className="bg-card border border-border rounded-2xl p-6 md:p-8 h-full shadow-sm"
            >
              <h2 className="font-heading font-bold text-xl md:text-2xl text-foreground mb-6 flex items-center gap-2.5">
                <Settings className="w-5 h-5 text-primary" />
                Technical Specifications
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border bg-muted/40">
                      <th className="py-3 px-4 text-left font-semibold text-foreground w-1/3">Parameter</th>
                      <th className="py-3 px-4 text-left font-semibold text-foreground w-2/3">Specification Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(product.specifications).map(([key, val], idx) => (
                      <tr
                        key={key}
                        className={`border-b border-border/60 transition-colors hover:bg-muted/35 ${
                          idx % 2 === 0 ? "bg-card" : "bg-muted/20"
                        }`}
                      >
                        <td className="py-3.5 px-4 font-medium text-foreground">{key}</td>
                        <td className="py-3.5 px-4 text-muted-foreground">{val}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>

          {/* Right: Packaging & Applications */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Packaging Options */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-sm flex-1"
            >
              <h2 className="font-heading font-bold text-xl text-foreground mb-5 flex items-center gap-2.5">
                <Package className="w-5 h-5 text-primary" />
                Packaging Solutions
              </h2>
              <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                We provide premium moisture-barrier packaging to ensure complete product freshness and integrity during global transit.
              </p>
              <ul className="space-y-3">
                {product.packaging.map((pack) => (
                  <li key={pack} className="flex items-start gap-3 text-sm text-foreground">
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>{pack}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Applications */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-sm flex-1"
            >
              <h2 className="font-heading font-bold text-xl text-foreground mb-5 flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-primary" />
                Industrial Applications
              </h2>
              <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                This export product is highly versatile and serves critical requirements in various target industries:
              </p>
              <div className="flex flex-wrap gap-2">
                {product.applications.map((app) => (
                  <span
                    key={app}
                    className="bg-muted text-foreground text-xs font-medium px-3 py-1.5 rounded-lg border border-border"
                  >
                    {app}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Bulk Supply Capabilities (Static Info Card) */}
        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-primary-dark via-primary to-secondary text-white rounded-3xl p-8 md:p-12 shadow-md relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-[url('/images/pattern-overlay.svg')] opacity-5" />
            <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex flex-col gap-2">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center mb-2">
                  <Package className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-heading font-semibold text-lg">Flexible MOQs</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  We support customizable Minimum Order Quantities (MOQs) starting from LCL (Less than Container Load) to FCL shipments.
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center mb-2">
                  <ShieldCheck className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-heading font-semibold text-lg">Quality Guaranteed</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  All shipments are certified with SGS/Eurofins testing, Phytosanitary certificates, COA, and custom packaging tags.
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center mb-2">
                  <Truck className="w-5 h-5 text-accent" />
                </div>
                <h3 className="font-heading font-semibold text-lg">On-Time Logistics</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  Direct shipping options under FOB, CIF, or CFR terms to major international ports worldwide.
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="border-t border-border pt-12">
            <h2 className="font-heading font-bold text-2xl text-foreground mb-8 text-center md:text-left">
              Related Export Products
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((prod, index) => (
                <ProductCard key={prod.slug} product={prod} index={index} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
