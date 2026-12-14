import React from 'react';
import {
  Zap,
  Brain,
  Bone,
  Shield,
  Flower2,
  Microscope,
  Sprout,
  BadgeCheck,
  Droplets,
  FileCheck,
  MessageCircle,
} from 'lucide-react';
import {
  CONCERNS,
  ConcernId,
  PRODUCTS,
  WHY_AROGYANSH,
} from '../data/storeData';

interface ConcernsAndPromiseProps {
  selectedConcern: ConcernId;
  onSelectConcernAndScroll: (concern: ConcernId) => void;
}

const CONCERN_ICONS = {
  zap: Zap,
  brain: Brain,
  bone: Bone,
  shield: Shield,
  flower: Flower2,
};

const PROMISE_ICONS = {
  microscope: Microscope,
  sprout: Sprout,
  'badge-check': BadgeCheck,
  droplets: Droplets,
  'file-check': FileCheck,
  message: MessageCircle,
};

export const ConcernsAndPromise: React.FC<ConcernsAndPromiseProps> = ({
  selectedConcern,
  onSelectConcernAndScroll,
}) => {
  return (
    <>
      {/* Shop by Concern Section */}
      <section
        id="concerns"
        className="py-16 lg:py-22 bg-white scroll-mt-[100px]"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#B8933C]">
              Health Goals
            </p>
            <h2 className="mt-2 text-[32px] sm:text-[38px] font-extrabold tracking-tight text-[#13261A]">
              Shop by <span className="text-[#133A22]">Concern</span>
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#526356]">
              Select your daily wellness goal to discover targeted
              nano-formulated Ayurvedic supplements and herbal blends.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {CONCERNS.map((concern) => {
              const Icon = CONCERN_ICONS[concern.iconName];
              const isSelected = selectedConcern === concern.id;
              const actualCount = PRODUCTS.filter((p) =>
                p.concerns.includes(concern.id)
              ).length;

              return (
                <button
                  key={concern.id}
                  type="button"
                  onClick={() => onSelectConcernAndScroll(concern.id)}
                  className={`group text-center p-6 rounded-xl border transition-all duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#133A22] ${
                    isSelected
                      ? 'bg-[#133A22] text-white border-[#133A22] shadow-md'
                      : 'bg-white border-[#E5E8DD] hover:border-[#B8933C] hover:shadow-sm'
                  }`}
                >
                  <div
                    className={`w-14 h-14 mx-auto rounded-full flex items-center justify-center transition-colors ${
                      isSelected
                        ? 'bg-[#1D5232] text-[#E6CB83]'
                        : 'bg-[#F6F7F2] text-[#133A22] group-hover:bg-[#F8F3E4] group-hover:text-[#9C7A2B]'
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3
                    className={`mt-4 text-[15px] font-bold ${
                      isSelected ? 'text-white' : 'text-[#13261A]'
                    }`}
                  >
                    {concern.title}
                  </h3>
                  <p
                    className={`mt-1 text-[12px] ${
                      isSelected ? 'text-[#C6D5CA]' : 'text-[#6B766D]'
                    }`}
                  >
                    {concern.subtitle}
                  </p>
                  <div
                    className={`mt-3 text-[12px] font-semibold tabular-nums ${
                      isSelected ? 'text-[#E6CB83]' : 'text-[#6B7540]'
                    }`}
                  >
                    {actualCount} Formulation{actualCount === 1 ? '' : 's'}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Arogyansh Section */}
      <section
        id="why-arogyansh"
        className="py-16 lg:py-22 bg-[#F6F7F2] border-y border-[#E6E8DF] scroll-mt-[100px]"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#B8933C]">
              Our Promise
            </p>
            <h2 className="mt-2 text-[32px] sm:text-[38px] font-extrabold tracking-tight text-[#13261A]">
              Why <span className="text-[#133A22]">Arogyansh</span>
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#526356]">
              We believe in transparent, plant-based Ayurvedic nutrition built
              around clean labels, FSSAI compliance, and accessible support.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_AROGYANSH.map((item) => {
              const Icon = PROMISE_ICONS[item.icon];
              return (
                <div
                  key={item.title}
                  className="bg-white p-7 rounded-xl border border-[#E5E8DD] text-center flex flex-col items-center transition-all duration-200 hover:border-[#CBB089] hover:shadow-sm"
                >
                  <div className="w-13 h-13 rounded-full bg-[#F6F7F2] border border-[#E5E8DD] flex items-center justify-center text-[#133A22]">
                    <Icon className="w-6 h-6 text-[#B8933C]" />
                  </div>
                  <h3 className="mt-4 text-[16px] font-bold text-[#133A22]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-[1.65] text-[#526356] max-w-xs">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
