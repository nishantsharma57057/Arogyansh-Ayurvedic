import React from 'react';
import { Phone, Mail, MessageCircle, ExternalLink } from 'lucide-react';
import { BRAND_LOGO_URL, ConcernId } from '../data/storeData';
import {
  buildWhatsAppUrl,
  BUSINESS_ADDRESS,
  COMPLIANCE_DISCLAIMER,
  DISPLAY_PHONE,
  FACEBOOK_PAGE_URL,
  FSSAI_LICENSE_LABEL,
  SUPPORT_EMAIL,
  TEL_HREF,
} from '../utils/whatsapp';
import { trackContact } from '../utils/metaPixel';

interface FooterProps {
  onSelectConcernAndScroll: (concern: ConcernId) => void;
  onNavigateSection: (sectionId: string) => void;
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectConcernAndScroll,
  onNavigateSection,
  onNavigate,
}) => {
  const whatsappSupportUrl = buildWhatsAppUrl(
    'Namaste Arogyansh Ayurvedic! I would like support regarding your products.'
  );

  return (
    <footer className="bg-[#0B2214] text-[#C6D5CA] border-t border-[#1A4B2D]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Column 1: Brand Lockup & Philosophy */}
          <div className="lg:col-span-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-flex items-center bg-white rounded-xl px-4 py-2.5 shadow-sm"
            >
              <img
                src={BRAND_LOGO_URL}
                alt="Arogyansh Ayurvedic"
                referrerPolicy="no-referrer"
                className="h-14 w-auto object-contain"
              />
            </a>

            <p className="mt-5 text-[13.5px] leading-[1.7] text-[#A9BFB0] max-w-xs">
              Healthy Life, Live Strong. Classical Indian Ayurvedic botanicals
              combined with nano-formulation for everyday energy, strength, and
              active living.
            </p>

            <p className="mt-3 text-[12px] font-semibold text-[#E6CB83] tracking-wide">
              {FSSAI_LICENSE_LABEL}
            </p>

            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={whatsappSupportUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContact('Footer WhatsApp Icon')}
                aria-label="WhatsApp Support"
                className="w-9 h-9 rounded-md bg-[#133A22] border border-[#235938] flex items-center justify-center text-[#E6CB83] hover:bg-[#1B4D2E] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={TEL_HREF}
                onClick={() => trackContact('Footer Phone Icon')}
                aria-label="Call Support"
                className="w-9 h-9 rounded-md bg-[#133A22] border border-[#235938] flex items-center justify-center text-[#E6CB83] hover:bg-[#1B4D2E] transition-colors"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                aria-label="Email Support"
                className="w-9 h-9 rounded-md bg-[#133A22] border border-[#235938] flex items-center justify-center text-[#E6CB83] hover:bg-[#1B4D2E] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={FACEBOOK_PAGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Arogyansh Ayurvedic Facebook Page"
                className="h-9 px-3 rounded-md bg-[#133A22] border border-[#235938] inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#E6CB83] hover:bg-[#1B4D2E] transition-colors"
              >
                Facebook
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Column 2: Shop */}
          <div className="lg:col-span-2">
            <h3 className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#E6CB83]">
              Shop
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13.5px]">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectConcernAndScroll('all')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  All Formulations
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectConcernAndScroll('energy-fitness')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Energy &amp; Fitness
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectConcernAndScroll('brain-care')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Brain Care
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectConcernAndScroll('men-health')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Men Health
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectConcernAndScroll('women-health')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Women Health
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Support & Dedicated Policy Pages */}
          <div className="lg:col-span-3">
            <h3 className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#E6CB83]">
              Policies &amp; Support
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13.5px]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('why-arogyansh')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About Arogyansh
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateSection('science')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  BioEnhance™ Science
                </button>
              </li>
              <li>
                <a
                  href="/shipping"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/shipping');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Shipping Info
                </a>
              </li>
              <li>
                <a
                  href="/refund-policy"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/refund-policy');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Returns &amp; Refunds
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact');
                  }}
                  className="hover:text-white transition-colors"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Easy Ordering */}
          <div className="lg:col-span-3">
            <h3 className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#E6CB83]">
              Contact
            </h3>
            <div className="mt-4 space-y-2 text-[13.5px] text-[#A9BFB0]">
              <p>
                <a
                  href={TEL_HREF}
                  onClick={() => trackContact('Footer Phone Link')}
                  className="text-white font-semibold hover:text-[#E6CB83] tabular-nums"
                >
                  {DISPLAY_PHONE}
                </a>
              </p>
              <p>Mon–Sat, 9:00 AM – 6:00 PM IST</p>
              <p>{SUPPORT_EMAIL}</p>
              <p className="text-[12.5px] leading-relaxed text-[#8DA494]">
                {BUSINESS_ADDRESS}
              </p>
              <a
                href={whatsappSupportUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackContact('Footer Chat on WhatsApp Support')}
                className="inline-flex items-center gap-1.5 text-[#E6CB83] font-semibold hover:underline pt-1"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Chat on WhatsApp Support
              </a>
            </div>

            <div className="mt-6">
              <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8DA494]">
                Easy Ordering
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {['Order on WhatsApp', 'Cash on Delivery'].map((method) => (
                  <span
                    key={method}
                    className="px-2.5 py-1 rounded bg-[#133A22] border border-[#235938] text-[11.5px] font-semibold text-[#E2EAE4]"
                  >
                    {method}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Mandatory Dietary Supplement Compliance Disclaimer */}
        <div className="mt-10 p-4 rounded-xl bg-[#102E1C] border border-[#1E4F32] text-[12px] leading-relaxed text-[#A9BFB0]">
          <strong className="text-[#E6CB83] font-semibold">Disclaimer: </strong>
          {COMPLIANCE_DISCLAIMER}
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-8 pt-6 border-t border-[#184429] flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#8DA494]">
          <p>© 2026 Arogyansh Ayurvedic. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="/privacy-policy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/privacy-policy');
              }}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/terms');
              }}
              className="hover:text-white transition-colors"
            >
              Terms of Service
            </a>
            <a
              href="/refund-policy"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/refund-policy');
              }}
              className="hover:text-white transition-colors"
            >
              Refund Policy
            </a>
            <a
              href="/shipping"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/shipping');
              }}
              className="hover:text-white transition-colors"
            >
              Shipping
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
