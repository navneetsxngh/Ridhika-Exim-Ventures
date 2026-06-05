import type { Metadata } from "next";
import AboutAnimatedSections from "@/components/about/AboutAnimatedSections";

export const metadata: Metadata = {
  title: "About Us — Premium Agricultural Exporter from India",
  description:
    "Learn about Ridhika Exim Ventures — a trusted Indian export house supplying premium Aloe Vera products, herbal powders, spices, pulses, chickpeas, beans, and cocopeat to global markets.",
  openGraph: {
    title: "About Ridhika Exim Ventures — Premium Agricultural Exporter",
    description:
      "A trusted Indian export house dedicated to supplying premium agricultural, herbal, and sustainable products to businesses worldwide.",
    url: "https://ridhikaexim.com/about/",
  },
  alternates: {
    canonical: "https://ridhikaexim.com/about/",
  },
};

export default function AboutPage() {
  return <AboutAnimatedSections />;
}
