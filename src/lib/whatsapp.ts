// WhatsApp Business Number (replace with actual number)
const WHATSAPP_NUMBER = "919024625001";

export function generateWhatsAppUrl(productName?: string): string {
  let message: string;

  if (productName) {
    message = `Hello Ridhika Exim Ventures,

I am interested in *${productName}*.

Please share:
• MOQ
• Pricing
• Packaging Options
• Export Availability

Country:
Required Quantity:

Thank You.`;
  } else {
    message = `Hello Ridhika Exim Ventures,

I would like to inquire about your export products.

Please share:
• Product Catalog
• MOQ Details
• Pricing
• Export Terms

Country:
Company Name:

Thank You.`;
  }

  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
}

export function getWhatsAppNumber(): string {
  return WHATSAPP_NUMBER;
}
