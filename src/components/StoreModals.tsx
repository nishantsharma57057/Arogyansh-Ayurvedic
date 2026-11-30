import React, { useState } from 'react';
import {
  X,
  Heart,
  Star,
  Check,
  ShieldCheck,
  Leaf,
  Package,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { OrderRecord, Product } from '../data/storeData';

/* ---------------- Wishlist Drawer ---------------- */
interface WishlistDrawerProps {
  open: boolean;
  onClose: () => void;
  products: Product[];
  onRemove: (productId: string) => void;
  onMoveToCart: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  open,
  onClose,
  products,
  onRemove,
  onMoveToCart,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0B2214]/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Saved Items"
    >
      <div className="flex-1" onClick={onClose} aria-hidden="true" />
      <div className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl">
        <div className="px-6 py-4 border-b border-[#E5E8DD] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Heart className="w-5 h-5 text-[#B8933C]" />
            <h2 className="text-[17px] font-bold text-[#133A22]">
              Saved Formulations
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#526356] hover:bg-[#F6F7F2] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {products.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-full bg-[#F6F7F2] flex items-center justify-center text-[#B8933C]">
                <Heart className="w-6 h-6" />
              </div>
              <h3 className="mt-4 text-[15.5px] font-bold text-[#133A22]">
                No saved formulations yet
              </h3>
              <p className="mt-1.5 text-[13.5px] text-[#526356] max-w-xs">
                Tap the heart icon on any Arogyansh product to save it here for
                quick access.
              </p>
            </div>
          ) : (
            products.map((product) => (
              <div
                key={product.id}
                className="flex gap-4 pb-4 border-b border-[#EFF1EA]"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-20 h-20 rounded-lg object-cover bg-[#F6F7F2] border border-[#E5E8DD] shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-[14px] font-bold text-[#13261A] leading-snug">
                      {product.name}
                    </h3>
                    <button
                      type="button"
                      onClick={() => onRemove(product.id)}
                      aria-label={`Remove ${product.name} from wishlist`}
                      className="text-[#88948B] hover:text-[#8F4B2C] p-1 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="mt-1 text-[14px] font-extrabold text-[#133A22] tabular-nums">
                    ₹{product.price.toLocaleString('en-IN')}{' '}
                    <span className="text-[11.5px] font-normal line-through text-[#88948B] ml-1">
                      ₹{product.mrp.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onMoveToCart(product);
                      onClose();
                    }}
                    className="mt-3 h-8 px-3.5 rounded-md bg-[#133A22] text-white text-[12px] font-semibold inline-flex items-center gap-1.5 hover:bg-[#1B4D2E] cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    Move to Bag
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

/* ---------------- Product Detail Quick-View Modal ---------------- */
interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCartWithPack: (product: Product, packIndex: number) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAddToCartWithPack,
}) => {
  const [selectedPackIndex, setSelectedPackIndex] = useState(0);

  if (!product) return null;

  const activePack =
    product.packOptions[selectedPackIndex] ?? product.packOptions[0];
  const discountPct = Math.round(
    ((activePack.mrp - activePack.price) / activePack.mrp) * 100
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B2214]/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div
        className="fixed inset-0"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-[#E5E8DD] grid grid-cols-1 md:grid-cols-12">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/90 shadow-sm flex items-center justify-center text-[#133A22] hover:bg-[#F6F7F2] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left: Product Image */}
        <div className="md:col-span-5 bg-[#F6F7F2] p-6 flex items-center justify-center">
          <div className="w-full aspect-square rounded-xl overflow-hidden border border-[#E5E8DD] bg-white">
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className={`w-full h-full object-cover ${
                product.imageClassName ?? 'object-center'
              }`}
            />
          </div>
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col">
          <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#B8933C]">
            {product.brand} · {product.netQuantity}
          </div>
          <h2 className="mt-1.5 text-[24px] sm:text-[26px] font-extrabold text-[#133A22] leading-tight">
            {product.name}
          </h2>

          <div className="mt-2.5 flex items-center gap-2 text-[13px]">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="w-4 h-4 fill-[#C49B3E] text-[#C49B3E]"
                />
              ))}
            </div>
            <span className="font-semibold text-[#13261A] tabular-nums">
              {product.rating}
            </span>
            <span className="text-[#6B766D] tabular-nums">
              ({product.reviewCount.toLocaleString('en-IN')} verified reviews)
            </span>
          </div>

          <p className="mt-4 text-[14px] leading-relaxed text-[#3B4B3F]">
            {product.shortDescription}
          </p>

          {/* Pack Size Selector */}
          <div className="mt-5">
            <div className="text-[12px] font-bold uppercase tracking-wider text-[#2A3C30] mb-2">
              Select Pack Size
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {product.packOptions.map((pack, idx) => {
                const active = idx === selectedPackIndex;
                return (
                  <button
                    key={pack.label}
                    type="button"
                    onClick={() => setSelectedPackIndex(idx)}
                    className={`p-3 rounded-lg border text-left transition-all cursor-pointer ${
                      active
                        ? 'border-[#133A22] bg-[#F6F7F2] ring-1 ring-[#133A22]'
                        : 'border-[#E2E5DA] hover:border-[#B8933C]'
                    }`}
                  >
                    <div className="text-[13px] font-bold text-[#133A22]">
                      {pack.label}
                    </div>
                    <div className="text-[11.5px] text-[#6B766D]">
                      {pack.supply}
                    </div>
                    <div className="mt-1.5 text-[14px] font-extrabold text-[#13261A] tabular-nums">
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

          {/* Key Botanicals */}
          <div className="mt-5 pt-4 border-t border-[#EFF1EA]">
            <div className="text-[12px] font-bold uppercase tracking-wider text-[#2A3C30] mb-2">
              Key Ayurvedic Botanicals
            </div>
            <div className="grid grid-cols-2 gap-2">
              {product.keyIngredients.map((herb) => (
                <div
                  key={herb}
                  className="flex items-center gap-1.5 text-[12.5px] text-[#3B4B3F]"
                >
                  <Check className="w-3.5 h-3.5 text-[#6B7540] shrink-0" />
                  <span>{herb}</span>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[12.5px] text-[#526356]">
              <strong className="text-[#133A22]">Suggested Use:</strong>{' '}
              {product.dosage}
            </p>
          </div>

          {/* Price & Buy CTA */}
          <div className="mt-6 pt-5 border-t border-[#E5E8DD] flex flex-wrap items-center justify-between gap-4">
            <div className="tabular-nums">
              <div className="flex items-baseline gap-2.5">
                <span className="text-[26px] font-extrabold text-[#133A22]">
                  ₹{activePack.price.toLocaleString('en-IN')}
                </span>
                <span className="text-[14px] line-through text-[#88948B]">
                  ₹{activePack.mrp.toLocaleString('en-IN')}
                </span>
                <span className="text-[12.5px] font-bold text-[#9C7A2B]">
                  {discountPct}% OFF
                </span>
              </div>
              <div className="text-[11.5px] text-[#6B7540] flex items-center gap-3 mt-1">
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> FSSAI &amp; GMP
                </span>
                <span className="inline-flex items-center gap-1">
                  <Leaf className="w-3.5 h-3.5" /> 100% Plant Based
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onAddToCartWithPack(product, selectedPackIndex);
                onClose();
              }}
              className="h-12 px-7 rounded-md bg-[#133A22] text-white text-[14px] font-bold hover:bg-[#1B4D2E] transition-colors cursor-pointer whitespace-nowrap"
            >
              Add to Bag — ₹{activePack.price.toLocaleString('en-IN')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- Account & Track Orders Modal ---------------- */
interface AccountModalProps {
  open: boolean;
  onClose: () => void;
  orders: OrderRecord[];
}

export const AccountModal: React.FC<AccountModalProps> = ({
  open,
  onClose,
  orders,
}) => {
  const [lookupId, setLookupId] = useState('');

  if (!open) return null;

  const filteredOrders = lookupId.trim()
    ? orders.filter((o) =>
        o.id.toLowerCase().includes(lookupId.trim().toLowerCase())
      )
    : orders;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B2214]/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Track Orders"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-[#E5E8DD] overflow-hidden">
        <div className="px-6 py-4 bg-[#133A22] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Package className="w-5 h-5 text-[#E6CB83]" />
            <h2 className="text-[17px] font-bold">Track Arogyansh Orders</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order tracker"
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#C6D5CA] hover:bg-[#1B4D2E] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          <div>
            <label className="block text-[12px] font-semibold text-[#2A3C30] mb-1.5">
              Search by Order ID
            </label>
            <input
              type="text"
              value={lookupId}
              onChange={(e) => setLookupId(e.target.value)}
              placeholder="e.g. ARG-2026-8412"
              className="w-full h-10 px-3.5 rounded-md border border-[#D9DDD0] text-[13.5px] focus:outline-none focus:border-[#133A22]"
            />
          </div>

          <div className="space-y-3">
            <div className="text-[11.5px] font-bold uppercase tracking-wider text-[#6B7540]">
              Recent Orders ({filteredOrders.length})
            </div>

            {filteredOrders.length === 0 ? (
              <p className="text-[13.5px] text-[#526356] py-6 text-center bg-[#F6F7F2] rounded-lg">
                No order found matching &ldquo;{lookupId}&rdquo;.
              </p>
            ) : (
              filteredOrders.map((order) => (
                <div
                  key={order.id}
                  className="p-4 rounded-xl bg-[#F6F7F2] border border-[#E5E8DD] space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[14px] font-extrabold text-[#133A22] tabular-nums">
                      #{order.id}
                    </span>
                    <span className="text-[12px] font-semibold text-[#9C7A2B]">
                      {order.status}
                    </span>
                  </div>
                  <div className="text-[12px] text-[#526356]">
                    {order.date} · {order.customerName}, {order.city} ·{' '}
                    {order.paymentMethod}
                  </div>
                  <div className="pt-2 border-t border-[#E2E5DA] space-y-1">
                    {order.items.map((item, i) => (
                      <div
                        key={i}
                        className="flex justify-between text-[12.5px] text-[#2A3C30]"
                      >
                        <span>
                          {item.name} ({item.packLabel}) × {item.quantity}
                        </span>
                        <span className="font-semibold tabular-nums">
                          ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-1.5 flex justify-between text-[13.5px] font-bold text-[#133A22] tabular-nums">
                    <span>Order Total</span>
                    <span>₹{order.total.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ---------------- Policy / Support Info Modal ---------------- */
interface PolicyModalProps {
  topic: string | null;
  onClose: () => void;
}

const POLICY_COPY: Record<string, { summary: string; points: string[] }> = {
  'Shipping Info': {
    summary:
      'Every Arogyansh Ayurvedic formulation is packed in protective tamper-evident cartons and dispatched across India.',
    points: [
      'Free express shipping on all prepaid & COD orders above ₹999.',
      'Orders placed before 2:00 PM IST dispatch the same business day.',
      'Metro deliveries typically arrive within 2–4 business days; pan-India within 4–6 days.',
    ],
  },
  'Returns Policy': {
    summary:
      'Your wellness satisfaction comes first. Unopened products in original seal qualify for hassle-free returns.',
    points: [
      '7-day return window from the date of delivery for sealed bottles.',
      'Instant replacement for transit-damaged or incorrect items.',
      'Prepaid refunds are credited back within 5–7 business days.',
    ],
  },
  'Contact Us': {
    summary:
      'Speak directly with our Ayurvedic Wellness Advisors for product selection, dosage guidance, or order support.',
    points: [
      'Support Hours: Monday to Saturday, 9:00 AM – 6:00 PM IST.',
      'Email: care@arogyanshayurvedic.com',
      'WhatsApp & Helpline: +91 98100 00570 (Ayurvedic Care Desk)',
    ],
  },
  'Terms of Service': {
    summary:
      'Arogyansh Ayurvedic formulations are FSSAI-certified herbal nutraceuticals crafted to support daily wellness.',
    points: [
      'Consult your healthcare practitioner if pregnant, nursing, or on prescription medication.',
      'All prices displayed include applicable Indian GST.',
      'Promotional codes such as AROGYA10 apply to eligible cart items.',
    ],
  },
  'Privacy Policy': {
    summary:
      'We respect your privacy and protect every order and wellness consultation record.',
    points: [
      'Personal contact details are used solely for order fulfillment and requested wellness updates.',
      'Payments are processed through PCI-DSS compliant Indian gateways (UPI, Cards, NetBanking).',
      'We never sell or rent customer contact records to third parties.',
    ],
  },
};

export const PolicyModal: React.FC<PolicyModalProps> = ({ topic, onClose }) => {
  if (!topic) return null;
  const content = POLICY_COPY[topic] ?? POLICY_COPY['Contact Us'];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B2214]/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={topic}
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-md bg-white rounded-2xl shadow-2xl border border-[#E5E8DD] overflow-hidden">
        <div className="px-6 py-4 bg-[#133A22] text-white flex items-center justify-between">
          <h2 className="text-[17px] font-bold">{topic}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#C6D5CA] hover:bg-[#1B4D2E] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-6 space-y-4">
          <p className="text-[14px] leading-relaxed text-[#2A3C30]">
            {content.summary}
          </p>
          <ul className="space-y-2.5">
            {content.points.map((pt) => (
              <li
                key={pt}
                className="flex items-start gap-2.5 text-[13.5px] text-[#45564A]"
              >
                <Check className="w-4 h-4 text-[#B8933C] shrink-0 mt-0.5" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={onClose}
            className="w-full h-10 mt-2 rounded-md bg-[#133A22] text-white text-[13.5px] font-semibold hover:bg-[#1B4D2E] cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
