import React from 'react';
import { Phone, Mail, MessageCircle } from 'lucide-react';
import { BRAND_LOGO_URL, ConcernId } from '../data/storeData';

interface FooterProps {
  onSelectConcernAndScroll: (concern: ConcernId) => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenPolicyModal: (topic: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectConcernAndScroll,
  onNavigateSection,
  onOpenPolicyModal,
}) => {
  return (
    <footer className="bg-[#0B2214] text-[#C6D5CA] border-t border-[#1A4B2D]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Column 1: Brand Lockup & Philosophy */}
          <div className="lg:col-span-4">
            <div className="inline-flex items-center bg-white rounded-xl px-4 py-2.5 shadow-sm">
              <img
                src={BRAND_LOGO_URL}
                alt="Arogyansh Ayurvedic"
                referrerPolicy="no-referrer"
                className="h-14 w-auto object-contain"
              />
            </div>

            <p className="mt-5 text-[13.5px] leading-[1.7] text-[#A9BFB0] max-w-xs">
              Healthy Life, Live Strong. We unite classical Indian Ayurvedic
              formulations with modern nano-bioavailability science for safe,
              transparent daily wellness.
            </p>

            <div className="mt-5 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => onOpenPolicyModal('Contact Us')}
                aria-label="WhatsApp Support"
                className="w-9 h-9 rounded-md bg-[#133A22] border border-[#235938] flex items-center justify-center text-[#E6CB83] hover:bg-[#1B4D2E] transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenPolicyModal('Contact Us')}
                aria-label="Call Support"
                className="w-9 h-9 rounded-md bg-[#133A22] border border-[#235938] flex items-center justify-center text-[#E6CB83] hover:bg-[#1B4D2E] transition-colors cursor-pointer"
              >
                <Phone className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenPolicyModal('Contact Us')}
                aria-label="Email Support"
                className="w-9 h-9 rounded-md bg-[#133A22] border border-[#235938] flex items-center justify-center text-[#E6CB83] hover:bg-[#1B4D2E] transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4" />
              </button>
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
                  Best Sellers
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

          {/* Column 3: Support */}
          <div className="lg:col-span-3">
            <h3 className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#E6CB83]">
              Support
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
                <button
                  type="button"
                  onClick={() => onOpenPolicyModal('Shipping Info')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Shipping Info
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicyModal('Returns Policy')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Returns &amp; Refunds
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenPolicyModal('Contact Us')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Secure Payments */}
          <div className="lg:col-span-3">
            <h3 className="text-[13px] font-bold uppercase tracking-[0.14em] text-[#E6CB83]">
              Contact
            </h3>
            <div className="mt-4 space-y-2 text-[13.5px] text-[#A9BFB0]">
              <p>Mon–Sat, 9:00 AM – 6:00 PM IST</p>
              <p>care@arogyanshayurvedic.com</p>
              <button
                type="button"
                onClick={() => onOpenPolicyModal('Contact Us')}
                className="inline-flex items-center gap-1.5 text-[#E6CB83] font-medium hover:underline cursor-pointer"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Chat on WhatsApp Support
              </button>
            </div>

            <div className="mt-6">
              <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8DA494]">
                Secure Payments
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {['UPI', 'NetBanking', 'Razorpay', 'COD'].map((method) => (
                  <span
                    key={method}
                    className="px-2.5 py-1 rounded bg-[#133A22] border border-[#235938] text-[11px] font-semibold text-[#E2EAE4]"
                  >
                    {method}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 pt-6 border-t border-[#184429] flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#8DA494]">
          <p>© 2026 Arogyansh Ayurvedic. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenPolicyModal('Terms of Service')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
            <button
              type="button"
              onClick={() => onOpenPolicyModal('Privacy Policy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
