import React from 'react';
import {
  ShieldCheck,
  Leaf,
  Truck,
  Sparkles,
  Star,
  CheckCircle2,
} from 'lucide-react';
import { HERO_IMAGE_URL } from '../data/storeData';

interface HeroSectionProps {
  onShopNow: () => void;
  onExploreScience: () => void;
}

const TRUST_GUARANTEES = [
  { label: 'FSSAI & GMP Certified', icon: ShieldCheck },
  { label: 'Zero Artificial Additives', icon: Leaf },
  { label: 'Free Shipping Above ₹999', icon: Truck },
  { label: 'BioEnhance Nano Technology', icon: Sparkles },
];

const MARQUEE_ITEMS = [
  '4.8 Rating',
  '50,000+ Happy Customers',
  '100% Plant Based',
  'FSSAI Certified',
  'Nano Formulated',
  'Zero Artificial Additives',
  'WHO-GMP Certified',
  'AYUSH Heritage Formulas',
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onShopNow,
  onExploreScience,
}) => {
  return (
    <section id="top" className="relative bg-[#F6F7F2] overflow-hidden">
      {/* Main Split Hero */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Editorial Headline + CTAs + KPIs */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="mb-5">
              <span className="inline-block bg-[#133A22] text-[#E9D18C] text-[11px] font-semibold tracking-[0.14em] uppercase px-3.5 py-1.5 rounded-sm">
                Plant Based &amp; Nano Formulated
              </span>
            </div>

            <h1 className="text-[42px] sm:text-[56px] lg:text-[62px] font-extrabold leading-[1.06] tracking-[-0.025em] text-[#133A22]">
              Healthy Life
              <span className="block text-[#B8933C] font-serif italic font-semibold mt-1">
                Live Strong
              </span>
            </h1>

            <p className="mt-6 text-[16px] sm:text-[17px] leading-[1.68] text-[#3B4B3F] max-w-[540px]">
              India&apos;s pioneering Nano-formulated Ayurvedic nutraceutical
              house. Experience up to{' '}
              <strong className="font-semibold text-[#133A22]">
                5X better absorption
              </strong>{' '}
              with our BioEnhance™ aqueous extraction — pure classical herbs,
              smarter modern science.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onShopNow}
                className="h-12 px-7 rounded-md bg-[#133A22] text-white text-[14px] font-semibold tracking-wide hover:bg-[#1B4D2E] transition-colors cursor-pointer whitespace-nowrap shrink-0 shadow-sm"
              >
                Shop Now
              </button>
              <button
                type="button"
                onClick={onExploreScience}
                className="h-12 px-7 rounded-md bg-white text-[#133A22] border border-[#133A22]/25 text-[14px] font-semibold tracking-wide hover:border-[#133A22] hover:bg-[#F6F7F2] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Explore Science
              </button>
            </div>

            {/* 3 Hero Metric Callouts */}
            <div className="mt-10 pt-7 border-t border-[#E2E5DA] grid grid-cols-3 gap-6 max-w-[440px]">
              <div>
                <div className="text-[26px] sm:text-[30px] font-extrabold text-[#133A22] tracking-tight tabular-nums leading-none">
                  50K+
                </div>
                <div className="mt-1.5 text-[12px] font-medium text-[#5A6A5E]">
                  Happy Customers
                </div>
              </div>
              <div>
                <div className="text-[26px] sm:text-[30px] font-extrabold text-[#B8933C] tracking-tight tabular-nums leading-none">
                  5X
                </div>
                <div className="mt-1.5 text-[12px] font-medium text-[#5A6A5E]">
                  Higher Bioavailability
                </div>
              </div>
              <div>
                <div className="text-[26px] sm:text-[30px] font-extrabold text-[#133A22] tracking-tight tabular-nums leading-none inline-flex items-center gap-1">
                  4.8
                  <Star className="w-5 h-5 fill-[#B8933C] text-[#B8933C]" />
                </div>
                <div className="mt-1.5 text-[12px] font-medium text-[#5A6A5E]">
                  Avg Rating
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Showcase Photography */}
          <div className="lg:col-span-6 relative flex">
            <div className="relative w-full rounded-2xl overflow-hidden bg-[#133A22] shadow-lg border border-[#E2E5DA] min-h-[340px] sm:min-h-[420px] lg:min-h-[470px]">
              <img
                src={HERO_IMAGE_URL}
                alt="Arogyansh Ayurvedic Nutraceutical Capsules and Herbal Active Spray with fresh Tulsi leaves, Ashwagandha roots, saffron, and brass mortar"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              {/* Subtle vignette scrim for corner trust labels */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#0B2214]/35 via-transparent to-[#0B2214]/20 pointer-events-none" />

              {/* Top-Right Certification Callout */}
              <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-3.5 py-2 rounded-md shadow-md border border-[#E6E8DF] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#133A22] shrink-0" />
                <span className="text-[12px] font-semibold text-[#133A22] whitespace-nowrap">
                  FSSAI &amp; GMP Certified
                </span>
              </div>

              {/* Bottom-Left Shipping Callout */}
              <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm px-3.5 py-2 rounded-md shadow-md border border-[#E6E8DF] flex items-center gap-2">
                <Truck className="w-4 h-4 text-[#B8933C] shrink-0" />
                <span className="text-[12px] font-semibold text-[#133A22] whitespace-nowrap">
                  Free Shipping ₹999+
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Deep Forest Green Trust Feature Bar */}
      <div className="bg-[#133A22] text-white border-t border-[#1D4F30]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {TRUST_GUARANTEES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center justify-center gap-2.5 text-[12px] sm:text-[13px] font-medium text-[#F5F2E8]"
                >
                  <Icon className="w-4 h-4 text-[#D0AC54] shrink-0" />
                  <span className="whitespace-nowrap">{item.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Soft Botanical Gold-Tinted Trust Ticker */}
      <div className="bg-[#F2EFE4] border-b border-[#E5DFC8] py-2.5 overflow-hidden">
        <div className="animate-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className="flex items-center gap-2 mx-6 text-[12px] font-semibold text-[#133A22] whitespace-nowrap"
            >
              <Star className="w-3.5 h-3.5 fill-[#B8933C] text-[#B8933C] shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
