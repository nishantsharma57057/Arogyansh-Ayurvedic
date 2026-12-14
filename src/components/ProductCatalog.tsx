import React, { useState } from 'react';
import { Heart, Plus, Check, RotateCcw, MessageCircle } from 'lucide-react';
import { ConcernId, CONCERNS, Product } from '../data/storeData';
import { buildDirectProductWhatsAppUrl } from '../utils/whatsapp';
import { trackContact } from '../utils/metaPixel';

interface ProductCatalogProps {
  products: Product[];
  selectedConcern: ConcernId;
  onSelectConcern: (concern: ConcernId) => void;
  searchQuery: string;
  onClearSearch: () => void;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onNavigate: (path: string) => void;
}

const BADGE_STYLES: Record<NonNullable<Product['badgeVariant']>, string> = {
  gold: 'bg-[#B8933C] text-white',
  forest: 'bg-[#133A22] text-[#F5E6C4]',
  terracotta: 'bg-[#8F4B2C] text-white',
  olive: 'bg-[#6B7540] text-white',
};

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  products,
  selectedConcern,
  onSelectConcern,
  searchQuery,
  onClearSearch,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
  onNavigate,
}) => {
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const handleQuickAdd = (product: Product) => {
    onAddToCart(product);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === product.id ? null : prev));
    }, 1100);
  };

  const activeConcernObj = CONCERNS.find((c) => c.id === selectedConcern);

  return (
    <section
      id="products"
      className="py-16 lg:py-22 bg-white scroll-mt-[110px]"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#B8933C]">
            Our Formulations
          </p>
          <h2 className="mt-2 text-[32px] sm:text-[38px] font-extrabold tracking-tight text-[#133A22]">
            Ayurvedic Best Sellers
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#526356]">
            Explore our 100% plant-based, nano-formulated Ayurvedic dietary
            supplements, herbal oils, and soothing sprays. Order easily on
            WhatsApp with Cash on Delivery across India.
          </p>
        </div>

        {/* Interactive Concern Filter Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => onSelectConcern('all')}
            className={`px-4 py-2 text-[13px] font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              selectedConcern === 'all'
                ? 'bg-[#133A22] text-white'
                : 'bg-[#F6F7F2] text-[#2A3C30] hover:bg-[#EBF0E5]'
            }`}
          >
            All Formulations
          </button>
          {CONCERNS.map((concern) => (
            <button
              key={concern.id}
              type="button"
              onClick={() => onSelectConcern(concern.id)}
              className={`px-4 py-2 text-[13px] font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                selectedConcern === concern.id
                  ? 'bg-[#133A22] text-white'
                  : 'bg-[#F6F7F2] text-[#2A3C30] hover:bg-[#EBF0E5]'
              }`}
            >
              {concern.title}
            </button>
          ))}
        </div>

        {/* Active Search / Filter Notice */}
        {(searchQuery.trim() !== '' || selectedConcern !== 'all') && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-lg bg-[#F6F7F2] border border-[#E5E8DD] text-[13px] text-[#2A3C30]">
            <div>
              Showing <strong className="tabular-nums">{products.length}</strong>{' '}
              formulation{products.length === 1 ? '' : 's'}
              {activeConcernObj && (
                <>
                  {' '}
                  for{' '}
                  <strong className="text-[#133A22]">
                    {activeConcernObj.title}
                  </strong>
                </>
              )}
              {searchQuery.trim() !== '' && (
                <>
                  {' '}
                  matching{' '}
                  <strong className="text-[#133A22]">
                    &ldquo;{searchQuery}&rdquo;
                  </strong>
                </>
              )}
            </div>
            <button
              type="button"
              onClick={() => {
                onSelectConcern('all');
                onClearSearch();
              }}
              className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#133A22] hover:text-[#B8933C] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Filters
            </button>
          </div>
        )}

        {/* Product Grid */}
        {products.length === 0 ? (
          <div className="mt-10 py-16 text-center rounded-xl border border-[#E5E8DD] bg-[#F6F7F2]">
            <p className="text-[16px] font-semibold text-[#133A22]">
              No Ayurvedic formulations matched your filter.
            </p>
            <p className="mt-1.5 text-[14px] text-[#526356]">
              Try clearing your search or exploring all formulations.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectConcern('all');
                onClearSearch();
              }}
              className="mt-5 px-5 py-2.5 rounded-md bg-[#133A22] text-white text-[13px] font-semibold hover:bg-[#1B4D2E] transition-colors cursor-pointer"
            >
              View All Formulations
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {products.map((product) => {
              const isWishlisted = wishlistIds.includes(product.id);
              const isAdded = recentlyAddedId === product.id;
              const productPath = `/${product.slug}`;
              const defaultPack = product.packOptions[0];
              const whatsappUrl = buildDirectProductWhatsAppUrl({
                name: product.name,
                packLabel: defaultPack.label,
                price: defaultPack.price,
                slug: product.slug,
              });

              return (
                <article
                  key={product.id}
                  className="group flex flex-col bg-white rounded-xl border border-[#E5E8DD] overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-[#CBB089]"
                >
                  {/* Product Media linking to dedicated URL */}
                  <div className="relative aspect-square bg-[#F6F7F2] overflow-hidden">
                    <a
                      href={productPath}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(productPath);
                      }}
                      className="block w-full h-full focus-visible:outline-none"
                      aria-label={`View details for ${product.name}`}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                          product.imageClassName ?? 'object-center'
                        }`}
                      />
                    </a>

                    {/* Top-Left Corner Tag (Best Seller / Popular allowed) */}
                    {product.badge && (
                      <span
                        className={`absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-sm text-[10px] font-bold uppercase tracking-wider shadow-sm pointer-events-none ${
                          BADGE_STYLES[product.badgeVariant ?? 'forest']
                        }`}
                      >
                        {product.badge}
                      </span>
                    )}

                    {/* Top-Right Wishlist Button */}
                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product.id)}
                      aria-label={
                        isWishlisted
                          ? `Remove ${product.name} from saved items`
                          : `Save ${product.name} to wishlist`
                      }
                      className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/95 backdrop-blur-sm shadow-sm flex items-center justify-center text-[#133A22] hover:scale-105 transition-transform cursor-pointer"
                    >
                      <Heart
                        className={`w-4 h-4 transition-colors ${
                          isWishlisted
                            ? 'fill-[#B8933C] text-[#B8933C]'
                            : 'text-[#4B5B4F]'
                        }`}
                      />
                    </button>
                  </div>

                  {/* Card Body */}
                  <div className="p-4 flex flex-col flex-1">
                    <div className="text-[10.5px] font-bold tracking-[0.12em] uppercase text-[#6B7540]">
                      {product.brand} · {product.netQuantity}
                    </div>

                    <a
                      href={productPath}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(productPath);
                      }}
                      className="mt-1.5 text-[16px] font-bold text-[#13261A] group-hover:text-[#133A22] leading-snug line-clamp-2"
                    >
                      {product.name}
                    </a>

                    <p className="mt-2 text-[12.5px] leading-relaxed text-[#526356] line-clamp-2">
                      {product.shortDescription}
                    </p>

                    {/* Price Row */}
                    <div className="mt-4 pt-3 border-t border-[#EFF1EA] flex items-baseline justify-between gap-2 tabular-nums">
                      <div className="flex items-baseline gap-2">
                        <span className="text-[20px] font-extrabold text-[#133A22] leading-none">
                          ₹{product.price.toLocaleString('en-IN')}
                        </span>
                        <span className="text-[12px] line-through text-[#88948B]">
                          ₹{product.mrp.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <span className="text-[11.5px] font-bold text-[#9C7A2B]">
                        {product.discountPercent}% OFF
                      </span>
                    </div>

                    {/* Action Buttons: Add to Cart + Green Buy on WhatsApp */}
                    <div className="mt-auto pt-3.5 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => handleQuickAdd(product)}
                        className={`h-10 px-3 rounded-md text-[12px] font-semibold inline-flex items-center justify-center gap-1 transition-colors whitespace-nowrap cursor-pointer ${
                          isAdded
                            ? 'bg-[#B8933C] text-white'
                            : 'bg-[#133A22] text-white hover:bg-[#1B4D2E]'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5 shrink-0" />
                            Added
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5 shrink-0" />
                            Add to Cart
                          </>
                        )}
                      </button>

                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackContact(`Buy on WhatsApp: ${product.name}`)
                        }
                        className="h-10 px-2.5 rounded-md bg-[#16823F] hover:bg-[#126C34] text-white text-[12px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                        Buy on WhatsApp
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
