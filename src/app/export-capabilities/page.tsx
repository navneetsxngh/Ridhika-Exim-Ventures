import type { Metadata } from "next";
import ExportCapabilitiesContent from "@/components/export/ExportCapabilitiesContent";

export const metadata: Metadata = {
  title: "Export Capabilities — Packaging, Documentation & Shipping",
  description:
    "Explore Ridhika Exim Ventures' end-to-end export capabilities — packaging solutions, container loading, export documentation, quality assurance, and global shipping from India.",
  openGraph: {
    title: "Export Capabilities — Ridhika Exim Ventures",
    description:
      "Packaging, documentation, quality assurance, and global shipping for premium Indian agricultural products.",
    url: "https://ridhikaexim.com/export-capabilities/",
  },
  alternates: {
    canonical: "https://ridhikaexim.com/export-capabilities/",
  },
};

export default function ExportCapabilitiesPage() {
  return <ExportCapabilitiesContent />;
}
