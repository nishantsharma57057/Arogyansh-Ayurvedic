import React from 'react';
import { Atom, Droplet, Target, Leaf } from 'lucide-react';
import { SCIENCE_PILLARS, SCIENCE_HIGHLIGHTS } from '../data/storeData';

const PILLAR_ICONS = {
  atom: Atom,
  droplet: Droplet,
  target: Target,
  leaf: Leaf,
};

export const ScienceSection: React.FC = () => {
  return (
    <section
      id="science"
      className="py-18 lg:py-24 bg-[#133A22] text-white scroll-mt-[100px]"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Science Copy + 4 Mechanism Rows */}
          <div className="lg:col-span-6">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-[#D0AC54]">
              Our Science
            </span>

            <h2 className="mt-3 text-[32px] sm:text-[40px] font-extrabold leading-[1.15] tracking-tight text-white">
              BioEnhance™{' '}
              <span className="text-[#D0AC54] font-serif italic font-semibold">
                Nano Formula
              </span>
            </h2>

            <p className="mt-4 text-[15px] leading-[1.7] text-[#D4E0D7] max-w-xl">
              Nano-formulated for better absorption. Our BioEnhance™ aqueous
              process refines classical Ayurvedic herbs into ultra-fine plant
              particles designed to support daily energy, strength, and active
              living without synthetic fillers.
            </p>

            <div className="mt-8 space-y-3.5">
              {SCIENCE_PILLARS.map((pillar) => {
                const Icon = PILLAR_ICONS[pillar.icon];
                return (
                  <div
                    key={pillar.title}
                    className="flex items-start gap-4 p-4 rounded-xl bg-[#1A4B2D] border border-[#28633F]/70 transition-colors hover:border-[#D0AC54]/50"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#133A22] border border-[#D0AC54]/30 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[#D0AC54]" />
                    </div>
                    <div>
                      <h3 className="text-[15px] font-bold text-white tracking-wide">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-[13px] leading-relaxed text-[#C6D5CA]">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Visual Emblem Panel + 2x2 Compliant Highlights */}
          <div className="lg:col-span-6 space-y-4">
            <div className="p-8 sm:p-10 rounded-2xl bg-[#1A4B2D] border border-[#28633F]/80 text-center flex flex-col items-center justify-center min-h-[240px]">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#D0AC54]/30 to-[#6B7540]/30 border border-[#D0AC54]/50 flex items-center justify-center shadow-inner">
                <Leaf className="w-9 h-9 text-[#E6CB83]" />
              </div>
              <h3 className="mt-6 text-[19px] sm:text-[21px] font-bold text-white max-w-md leading-snug">
                Classical Ayurvedic herbs refined with nano-formulation for
                better absorption
              </h3>
              <p className="mt-2 text-[13px] font-medium text-[#D0AC54] tracking-wide">
                100% Plant Based · FSSAI Certified
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {SCIENCE_HIGHLIGHTS.map((stat) => (
                <div
                  key={stat.label}
                  className="p-6 rounded-xl bg-[#1A4B2D] border border-[#28633F]/80 text-center"
                >
                  <div className="text-[28px] sm:text-[32px] font-extrabold text-[#E6CB83] tracking-tight leading-none">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-[12px] font-medium text-[#C6D5CA] tracking-wide">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
