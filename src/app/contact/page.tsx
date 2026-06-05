import type { Metadata } from "next";
import ContactContent from "@/components/contact/ContactContent";

export const metadata: Metadata = {
  title: "Contact Us — Get in Touch for Export Inquiries",
  description:
    "Contact Ridhika Exim Ventures for bulk export inquiries, product pricing, samples, and partnership opportunities. Reach us via WhatsApp or email.",
  openGraph: {
    title: "Contact Ridhika Exim Ventures",
    description:
      "Get in touch for export inquiries, product pricing, and partnership opportunities.",
    url: "https://ridhikaexim.com/contact/",
  },
  alternates: {
    canonical: "https://ridhikaexim.com/contact/",
  },
};

export default function ContactPage() {
  return <ContactContent />;
}
