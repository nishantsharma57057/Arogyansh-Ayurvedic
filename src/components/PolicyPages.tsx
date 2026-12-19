import React from 'react';
import {
  ArrowLeft,
  Check,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Clock,
  ExternalLink,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  DELIVERY_COVERAGE,
  SUPPORT_HOURS,
  COMPLIANCE_DISCLAIMER,
  DISPLAY_PHONE,
  FACEBOOK_PAGE_URL,
  SUPPORT_EMAIL,
  TEL_HREF,
  WEBSITE_URL,
} from '../utils/whatsapp';
import { trackContact } from '../utils/metaPixel';

export type PolicyRoute =
  | '/privacy-policy'
  | '/terms'
  | '/refund-policy'
  | '/shipping'
  | '/contact';

interface PolicyPagesProps {
  route: PolicyRoute;
  onNavigate: (path: string) => void;
}

const POLICY_NAV: { path: PolicyRoute; label: string }[] = [
  { path: '/contact', label: 'Contact Us' },
  { path: '/shipping', label: 'Shipping Info' },
  { path: '/refund-policy', label: 'Returns & Refunds' },
  { path: '/privacy-policy', label: 'Privacy Policy' },
  { path: '/terms', label: 'Terms of Service' },
];

export const PolicyPages: React.FC<PolicyPagesProps> = ({
  route,
  onNavigate,
}) => {
  const whatsappChatUrl = buildWhatsAppUrl(
    'Namaste Arogyansh Ayurvedic! I need help regarding your products or my order.'
  );
  const refundWhatsAppUrl = buildWhatsAppUrl(
    'Namaste Arogyansh Ayurvedic! I would like assistance with a return or replacement.'
  );

  return (
    <div className="bg-[#F6F7F2] min-h-[70vh]">
      {/* Sub-navigation bar */}
      <div className="bg-white border-b border-[#E6E8DF]">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#133A22] hover:text-[#9C7A2B]"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </a>

          <div className="flex flex-wrap items-center gap-2">
            {POLICY_NAV.map((item) => {
              const active = item.path === route;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.path);
                  }}
                  className={`px-3 py-1.5 rounded-md text-[12.5px] font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#133A22] text-white'
                      : 'text-[#3B4B3F] hover:bg-[#F6F7F2] hover:text-[#133A22]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Page Body */}
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="bg-white rounded-2xl border border-[#E5E8DD] p-6 sm:p-10 lg:p-12 shadow-sm">
          {route === '/contact' && (
            <div className="space-y-8">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#B8933C]">
                  Customer Care
                </p>
                <h1 className="mt-2 text-[30px] sm:text-[36px] font-extrabold text-[#133A22]">
                  Contact Arogyansh Ayurvedic
                </h1>
                <p className="mt-3 text-[15px] leading-relaxed text-[#526356] max-w-2xl">
                  Have questions about our Ayurvedic supplements, dosage,
                  Cash on Delivery orders, or order tracking? Reach our care
                  team directly on WhatsApp or phone.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="p-6 rounded-xl bg-[#F6F7F2] border border-[#E5E8DD] space-y-4">
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#133A22] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[12px] font-bold uppercase tracking-wider text-[#6B7540]">
                        WhatsApp &amp; Helpline
                      </div>
                      <a
                        href={TEL_HREF}
                        onClick={() => trackContact('Contact Page Phone Call')}
                        className="mt-1 inline-block text-[18px] font-extrabold text-[#133A22] hover:text-[#9C7A2B] tabular-nums"
                      >
                        {DISPLAY_PHONE}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#133A22] shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <div className="text-[12px] font-bold uppercase tracking-wider text-[#6B7540]">
                        Email Support
                      </div>
                      <a
                        href={`mailto:${SUPPORT_EMAIL}`}
                        className="mt-1 inline-block break-all text-[15px] font-semibold text-[#13261A] hover:text-[#133A22]"
                      >
                        {SUPPORT_EMAIL}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#133A22] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[12px] font-bold uppercase tracking-wider text-[#6B7540]">
                        Support Hours
                      </div>
                      <p className="mt-1 text-[14px] text-[#3B4B3F]">
                        {SUPPORT_HOURS}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-xl bg-[#F6F7F2] border border-[#E5E8DD] flex flex-col justify-between space-y-5">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#133A22] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[12px] font-bold uppercase tracking-wider text-[#6B7540]">
                        Delivery Coverage
                      </div>
                      <p className="mt-1 text-[14.5px] leading-relaxed text-[#2A3C30]">
                        {DELIVERY_COVERAGE}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <a
                      href={whatsappChatUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackContact('Contact Page Chat on WhatsApp')}
                      className="h-11 px-5 rounded-lg bg-[#16823F] hover:bg-[#126C34] text-white text-[14px] font-bold inline-flex items-center gap-2 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Chat on WhatsApp
                    </a>
                    <a
                      href={FACEBOOK_PAGE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-11 px-4 rounded-lg bg-white border border-[#D9DDD0] text-[#133A22] hover:border-[#133A22] text-[13.5px] font-semibold inline-flex items-center gap-1.5 transition-colors"
                    >
                      Facebook Page
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {route === '/shipping' && (
            <div className="space-y-6">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#B8933C]">
                  Delivery Across India
                </p>
                <h1 className="mt-2 text-[30px] sm:text-[36px] font-extrabold text-[#133A22]">
                  Shipping Information
                </h1>
              </div>

              <div className="p-4 rounded-xl bg-[#F6F7F2] border border-[#E5E8DD] text-[15px] font-bold text-[#133A22]">
                Cash on Delivery available across India.
              </div>

              <ul className="space-y-3 text-[15px] leading-relaxed text-[#3B4B3F]">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#B8933C] shrink-0 mt-1" />
                  <span>
                    <strong>Free Shipping Above ₹999:</strong> All orders of
                    ₹999 or above qualify for free standard delivery across
                    India. Orders below ₹999 carry a flat ₹79 shipping charge.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#B8933C] shrink-0 mt-1" />
                  <span>
                    <strong>Fast Dispatch:</strong> Orders confirmed on WhatsApp
                    before 2:00 PM IST are processed and packed the same
                    business day in tamper-evident packaging.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#B8933C] shrink-0 mt-1" />
                  <span>
                    <strong>Estimated Delivery Time:</strong> Metro cities
                    typically receive orders within 2–4 business days; other
                    Indian PIN codes within 4–7 business days.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#B8933C] shrink-0 mt-1" />
                  <span>
                    <strong>Order Tracking:</strong> Share your Order ID or
                    registered mobile number on WhatsApp at{' '}
                    <a
                      href={whatsappChatUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackContact('Shipping Page WhatsApp')}
                      className="font-bold text-[#133A22] underline"
                    >
                      {DISPLAY_PHONE}
                    </a>{' '}
                    for live courier updates.
                  </span>
                </li>
              </ul>
            </div>
          )}

          {route === '/refund-policy' && (
            <div className="space-y-6">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#B8933C]">
                  Customer Assurance
                </p>
                <h1 className="mt-2 text-[30px] sm:text-[36px] font-extrabold text-[#133A22]">
                  Returns &amp; Refunds Policy
                </h1>
              </div>

              <div className="p-5 rounded-xl bg-[#F6F7F2] border border-[#E5E8DD] flex flex-wrap items-center justify-between gap-4">
                <p className="text-[15px] font-bold text-[#133A22]">
                  Return ya replacement ke liye WhatsApp: {DISPLAY_PHONE}
                </p>
                <a
                  href={refundWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackContact('Refund Policy WhatsApp')}
                  className="h-10 px-4 rounded-lg bg-[#16823F] hover:bg-[#126C34] text-white text-[13px] font-bold inline-flex items-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Support
                </a>
              </div>

              <ul className="space-y-3 text-[15px] leading-relaxed text-[#3B4B3F]">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#B8933C] shrink-0 mt-1" />
                  <span>
                    <strong>7-Day Return Window:</strong> Unopened, unused
                    products in their original sealed packaging are eligible for
                    return within 7 days of delivery.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#B8933C] shrink-0 mt-1" />
                  <span>
                    <strong>Damaged or Wrong Item:</strong> If you receive a
                    damaged bottle, broken seal, or incorrect item, share an
                    unboxing photo/video on WhatsApp within 48 hours for a free
                    replacement.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#B8933C] shrink-0 mt-1" />
                  <span>
                    <strong>Refund Processing:</strong> Approved refunds for
                    prepaid UPI orders or eligible COD returns are transferred
                    via UPI/bank transfer within 5–7 business days after
                    inspection.
                  </span>
                </li>
              </ul>
            </div>
          )}

          {route === '/privacy-policy' && (
            <div className="space-y-6">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#B8933C]">
                  Data &amp; Privacy
                </p>
                <h1 className="mt-2 text-[30px] sm:text-[36px] font-extrabold text-[#133A22]">
                  Privacy Policy
                </h1>
                <p className="mt-2 text-[13px] text-[#6B766D]">
                  Effective for {WEBSITE_URL} · Arogyansh Ayurvedic
                </p>
              </div>

              <div className="space-y-4 text-[14.5px] leading-[1.75] text-[#3B4B3F]">
                <p>
                  Arogyansh Ayurvedic respects your privacy and is committed to
                  safeguarding the personal details you share while browsing our
                  website or placing orders via WhatsApp.
                </p>
                <h2 className="text-[17px] font-bold text-[#133A22] pt-2">
                  1. Information We Collect
                </h2>
                <p>
                  When you submit an order or inquiry on WhatsApp or subscribe
                  to our newsletter, we collect only the details necessary to
                  fulfill your request—such as your name, mobile number,
                  shipping address, PIN code, and email address.
                </p>
                <h2 className="text-[17px] font-bold text-[#133A22] pt-2">
                  2. How We Use Your Information
                </h2>
                <p>
                  We use your information strictly to confirm and ship your
                  orders, provide Cash on Delivery or UPI payment support on
                  WhatsApp, share delivery tracking updates, and answer product
                  questions. We never sell or rent your contact details to third
                  parties.
                </p>
                <h2 className="text-[17px] font-bold text-[#133A22] pt-2">
                  3. Cookies &amp; Analytics
                </h2>
                <p>
                  Our website uses standard browser tools including Meta Pixel
                  to measure website performance and improve relevance of our
                  informational advertisements. You can manage cookies anytime
                  through your browser settings.
                </p>
                <h2 className="text-[17px] font-bold text-[#133A22] pt-2">
                  4. Contact for Privacy Requests
                </h2>
                <p>
                  For any data deletion or privacy inquiry, contact us at{' '}
                  <strong>{SUPPORT_EMAIL}</strong> or WhatsApp{' '}
                  <strong>{DISPLAY_PHONE}</strong>.
                </p>
              </div>
            </div>
          )}

          {route === '/terms' && (
            <div className="space-y-6">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#B8933C]">
                  Legal Information
                </p>
                <h1 className="mt-2 text-[30px] sm:text-[36px] font-extrabold text-[#133A22]">
                  Terms of Service
                </h1>
                <p className="mt-2 text-[13px] text-[#6B766D]">
                  Applies to all visits and orders placed via {WEBSITE_URL}
                </p>
              </div>

              <div className="space-y-4 text-[14.5px] leading-[1.75] text-[#3B4B3F]">
                <h2 className="text-[17px] font-bold text-[#133A22]">
                  1. Dietary Supplement Notice
                </h2>
                <p>{COMPLIANCE_DISCLAIMER}</p>

                <h2 className="text-[17px] font-bold text-[#133A22] pt-2">
                  2. Ordering &amp; Payment
                </h2>
                <p>
                  Orders are placed through our official WhatsApp order desk (
                  {DISPLAY_PHONE}) with Cash on Delivery (COD) or UPI payment
                  links shared directly on WhatsApp. All listed product prices
                  are in Indian Rupees (INR) and inclusive of applicable GST.
                </p>

                <h2 className="text-[17px] font-bold text-[#133A22] pt-2">
                  3. Eligibility
                </h2>
                <p>
                  By placing an order with Arogyansh Ayurvedic, you confirm that
                  you are at least 18 years of age and are providing accurate
                  delivery contact details.
                </p>

                <h2 className="text-[17px] font-bold text-[#133A22] pt-2">
                  4. Support &amp; Jurisdiction
                </h2>
                <p>
                  For questions about these terms, reach out at{' '}
                  <strong>{SUPPORT_EMAIL}</strong> or WhatsApp{' '}
                  <strong>{DISPLAY_PHONE}</strong>. All disputes are subject to
                  applicable Indian laws.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
