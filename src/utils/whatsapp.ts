export const WHATSAPP_NUMBER = '918368868993';
export const DISPLAY_PHONE = '+91 83688 68993';
export const TEL_HREF = 'tel:+918368868993';
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const FACEBOOK_PAGE_URL =
  'https://www.facebook.com/profile.php?id=61597680080745';
export const WEBSITE_URL = 'https://arogyanshayurvedic.com/';
export const SUPPORT_EMAIL = 'arogyansh.ayurvedic.official@gmail.com';
export const DELIVERY_COVERAGE = 'Arogyansh Ayurvedic · Delivering across India';
export const SUPPORT_HOURS = 'Mon–Sat, 10:00 AM – 7:00 PM';
export const COMPLIANCE_DISCLAIMER =
  'These products are Ayurvedic dietary supplements and are not intended to diagnose, treat, cure or prevent any disease. Consult your physician before use, especially if pregnant, nursing or on medication. For adults (18+) only.';

export function buildWhatsAppUrl(message?: string): string {
  if (!message || !message.trim()) {
    return WHATSAPP_BASE_URL;
  }
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

export function buildDirectProductWhatsAppUrl(product: {
  name: string;
  packLabel: string;
  price: number;
  slug: string;
}): string {
  const lines = [
    'Namaste Arogyansh Ayurvedic!',
    'I would like to order:',
    `Product: ${product.name}`,
    `Pack: ${product.packLabel}`,
    `Price: ₹${product.price.toLocaleString('en-IN')}`,
    `Product Link: https://arogyanshayurvedic.com/${product.slug}`,
    '',
    'Please share delivery details (Cash on Delivery / UPI).',
  ];
  return buildWhatsAppUrl(lines.join('\n'));
}

export function buildCartCheckoutWhatsAppMessage(params: {
  orderId: string;
  items: { name: string; packLabel: string; quantity: number; price: number }[];
  subtotal: number;
  promoDiscount: number;
  shippingFee: number;
  finalTotal: number;
  paymentMethod: string;
  fullName: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
}): string {
  const itemLines = params.items.map(
    (item, idx) =>
      `${idx + 1}. ${item.name} (${item.packLabel}) x ${item.quantity} = ₹${(
        item.price * item.quantity
      ).toLocaleString('en-IN')}`
  );

  const lines = [
    `*New Order — Arogyansh Ayurvedic*`,
    `Order Ref: #${params.orderId}`,
    '',
    `*Products:*`,
    ...itemLines,
    '',
    `Subtotal: ₹${params.subtotal.toLocaleString('en-IN')}`,
    ...(params.promoDiscount > 0
      ? [`Promo (AROGYA10): -₹${params.promoDiscount.toLocaleString('en-IN')}`]
      : []),
    `Shipping: ${params.shippingFee === 0 ? 'FREE' : `₹${params.shippingFee}`}`,
    `*Total Payable: ₹${params.finalTotal.toLocaleString('en-IN')}*`,
    `Payment Method: ${params.paymentMethod}`,
    '',
    `*Delivery Details:*`,
    `Name: ${params.fullName}`,
    `Mobile: ${params.phone}`,
    `Address: ${params.address}`,
    `City: ${params.city}`,
    `PIN Code: ${params.pincode}`,
  ];

  return lines.join('\n');
}

export function buildTrackOrderWhatsAppUrl(query?: string): string {
  const trimmed = query?.trim();
  const message = trimmed
    ? `Namaste Arogyansh Ayurvedic! Please help me track my order. Order ID / Mobile: ${trimmed}`
    : 'Namaste Arogyansh Ayurvedic! I would like to track my order status.';
  return buildWhatsAppUrl(message);
}
