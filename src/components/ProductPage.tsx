import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Heart,
  Leaf,
  MessageCircle,
  ShieldCheck,
  ShoppingBag,
  Truck,
  Banknote,
} from 'lucide-react';
import { Product, PRODUCTS } from '../data/storeData';
import {
  buildDirectProductWhatsAppUrl,
  COMPLIANCE_DISCLAIMER,
} from '../utils/whatsapp';
import { trackContact, trackViewContent } from '../utils/metaPixel';

interface ProductPageProps {
  product: Product;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onAddToCartWithPack: (product: Product, packIndex: number) => void;
  onNavigate: (path: string) => void;
}

export const ProductPage: React.FC<ProductPageProps> = ({
  product,
  wishlistIds,
  onToggleWishlist,
  onAddToCartWithPack,
  onNavigate,
}) => {
  const [selectedPackIndex, setSelectedPackIndex] = useState(0);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setSelectedPackIndex(0);
    setAddedFeedback(false);
    trackViewContent({
      id: product.id,
      name: product.name,
      price: product.price,
    });
  }, [product.id, product.name, product.price]);

  const activePack =
    product.packOptions[selectedPackIndex] ?? product.packOptions[0];
  const discountPct = Math.round(
    ((activePack.mrp - activePack.price) / activePack.mrp) * 100
  );
  const isWishlisted = wishlistIds.includes(product.id);
  const whatsappBuyUrl = buildDirectProductWhatsAppUrl({
    name: product.name,
    packLabel: activePack.label,
    price: activePack.price,
    slug: product.slug,
  });

  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(
    0,
    4
  );

  const handleAdd = () => {
    onAddToCartWithPack(product, selectedPackIndex);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1200);
  };

  return (
    <div className="bg-white">
      {/* Breadcrumb Bar */}
      <div className="bg-[#F6F7F2] border-b border-[#E6E8DF]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-3 text-[13px]">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[#526356]">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="hover:text-[#133A22] font-medium"
            >
              Home
            </a>
            <span aria-hidden="true">/</span>
            <a
              href="/#products"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
                window.setTimeout(() => {
                  document
                    .getElementById('products')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }, 60);
              }}
              className="hover:text-[#133A22] font-medium"
            >
              Formulations
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-[#133A22] font-semibold">{product.name}</span>
          </nav>

          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#133A22] hover:text-[#9C7A2B]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Storefront
          </a>
        </div>
      </div>

      {/* Main Product Split View */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Product Media */}
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#F6F7F2] border border-[#E5E8DD] shadow-sm">
              <img
                src={product.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover ${
                  product.imageClassName ?? 'object-center'
                }`}
              />
              {product.badge && (
                <span className="absolute top-4 left-4 px-3 py-1 rounded-sm bg-[#133A22] text-[#F5E6C4] text-[11px] font-bold uppercase tracking-wider shadow-sm">
                  {product.badge}
                </span>
              )}
              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label={
                  isWishlisted ? 'Remove from saved items' : 'Save formulation'
                }
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/95 shadow-sm flex items-center justify-center text-[#133A22] hover:scale-105 transition-transform cursor-pointer"
              >
                <Heart
                  className={`w-5 h-5 ${
                    isWishlisted
                      ? 'fill-[#B8933C] text-[#B8933C]'
                      : 'text-[#4B5B4F]'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Right Contiguous Purchase Module */}
          <div className="lg:col-span-7">
            <div className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-[#B8933C]">
              {product.brand} · {product.netQuantity}
            </div>

            <h1 className="mt-2 text-[30px] sm:text-[38px] font-extrabold text-[#133A22] leading-[1.12] tracking-tight">
              {product.name}
            </h1>

            <p className="mt-4 text-[15.5px] leading-[1.7] text-[#3B4B3F] max-w-2xl">
              {product.shortDescription}
            </p>

            {/* Price Block */}
            <div className="mt-6 pb-6 border-b border-[#E5E8DD] flex flex-wrap items-baseline gap-3 tabular-nums">
              <span className="text-[32px] font-extrabold text-[#133A22] leading-none">
                ₹{activePack.price.toLocaleString('en-IN')}
              </span>
              <span className="text-[16px] line-through text-[#88948B]">
                ₹{activePack.mrp.toLocaleString('en-IN')}
              </span>
              <span className="text-[13px] font-bold text-[#9C7A2B]">
                {discountPct}% OFF
              </span>
              <span className="text-[12px] text-[#6B7540]">
                (Inclusive of all taxes)
              </span>
            </div>

            {/* Pack Selector */}
            <div className="mt-6">
              <div className="text-[12px] font-bold uppercase tracking-wider text-[#2A3C30] mb-2.5">
                Select Pack Size
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {product.packOptions.map((pack, idx) => {
                  const active = idx === selectedPackIndex;
                  return (
                    <button
                      key={pack.label}
                      type="button"
                      onClick={() => setSelectedPackIndex(idx)}
                      className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                        active
                          ? 'border-[#133A22] bg-[#F6F7F2] ring-1 ring-[#133A22]'
                          : 'border-[#E2E5DA] hover:border-[#B8933C]'
                      }`}
                    >
                      <div className="text-[13.5px] font-bold text-[#133A22]">
                        {pack.label}
                      </div>
                      <div className="text-[12px] text-[#6B766D]">
                        {pack.supply}
                      </div>
                      <div className="mt-2 text-[15px] font-extrabold text-[#13261A] tabular-nums">
                        ₹{pack.price.toLocaleString('en-IN')}
                      </div>
                      {pack.savingsNote && (
                        <div className="mt-0.5 text-[11px] font-semibold text-[#9C7A2B]">
                          {pack.savingsNote}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <button
                type="button"
                onClick={handleAdd}
                className={`h-13 px-6 rounded-lg text-[14.5px] font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  addedFeedback
                    ? 'bg-[#B8933C] text-white'
                    : 'bg-[#133A22] text-white hover:bg-[#1B4D2E]'
                }`}
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" />
                    Added to Bag
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4 text-[#E6CB83]" />
                    Add to Cart — ₹{activePack.price.toLocaleString('en-IN')}
                  </>
                )}
              </button>

              <a
                href={whatsappBuyUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackContact(
                    `Buy on WhatsApp PDP: ${product.name} (${activePack.label})`
                  )
                }
                className="h-13 px-6 rounded-lg bg-[#16823F] hover:bg-[#126C34] text-white text-[14.5px] font-bold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Buy on WhatsApp
              </a>
            </div>

            {/* Trust Points Strip */}
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-xl bg-[#F6F7F2] border border-[#E5E8DD]">
              <div className="flex items-center gap-2 text-[12px] font-semibold text-[#133A22]">
                <Leaf className="w-4 h-4 text-[#6B7540] shrink-0" />
                <span>100% Plant Based</span>
              </div>
              <div className="flex items-center gap-2 text-[12px] font-semibold text-[#133A22]">
                <ShieldCheck className="w-4 h-4 text-[#6B7540] shrink-0" />
                <span>FSSAI Certified</span>
              </div>
              <div className="flex items-center gap-2 text-[12px] font-semibold text-[#133A22]">
                <Banknote className="w-4 h-4 text-[#B8933C] shrink-0" />
                <span>Cash on Delivery</span>
              </div>
              <div className="flex items-center gap-2 text-[12px] font-semibold text-[#133A22]">
                <Truck className="w-4 h-4 text-[#B8933C] shrink-0" />
                <span>Free Ship ₹999+</span>
              </div>
            </div>

            {/* Key Ingredients & Usage */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#E5E8DD]">
              <div>
                <h2 className="text-[13px] font-bold uppercase tracking-wider text-[#133A22]">
                  Key Ayurvedic Herbs
                </h2>
                <ul className="mt-3 space-y-2">
                  {product.keyIngredients.map((herb) => (
                    <li
                      key={herb}
                      className="flex items-center gap-2 text-[14px] text-[#3B4B3F]"
                    >
                      <Check className="w-4 h-4 text-[#6B7540] shrink-0" />
                      <span>{herb}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-[13px] font-bold uppercase tracking-wider text-[#133A22]">
                  Suggested Use
                </h2>
                <p className="mt-3 text-[14px] leading-relaxed text-[#3B4B3F]">
                  {product.dosage}
                </p>
                <p className="mt-3 text-[12px] leading-relaxed text-[#6B766D]">
                  {COMPLIANCE_DISCLAIMER}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* More Formulations */}
      <section className="py-14 bg-[#F6F7F2] border-t border-[#E6E8DF]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-[22px] sm:text-[26px] font-extrabold text-[#133A22]">
              Explore More Formulations
            </h2>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="text-[13px] font-semibold text-[#133A22] hover:text-[#B8933C]"
            >
              View All
            </a>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {relatedProducts.map((item) => {
              const path = `/${item.slug}`;
              return (
                <a
                  key={item.id}
                  href={path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(path);
                  }}
                  className="group bg-white rounded-xl border border-[#E5E8DD] overflow-hidden hover:border-[#CBB089] hover:shadow-sm transition-all flex flex-col"
                >
                  <div className="aspect-square bg-[#F6F7F2] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ${
                        item.imageClassName ?? 'object-center'
                      }`}
                    />
                  </div>
                  <div className="p-4 flex flex-col flex-1">
                    <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#6B7540]">
                      {item.netQuantity}
                    </div>
                    <h3 className="mt-1 text-[15px] font-bold text-[#13261A] group-hover:text-[#133A22]">
                      {item.name}
                    </h3>
                    <div className="mt-auto pt-3 flex items-baseline gap-2 tabular-nums">
                      <span className="text-[17px] font-extrabold text-[#133A22]">
                        ₹{item.price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-[12px] line-through text-[#88948B]">
                        ₹{item.mrp.toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
