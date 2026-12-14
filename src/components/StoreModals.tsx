import React, { useState } from 'react';
import {
  X,
  Heart,
  Package,
  ShoppingBag,
  Trash2,
  MessageCircle,
  ExternalLink,
} from 'lucide-react';
import { OrderRecord, Product } from '../data/storeData';
import {
  buildTrackOrderWhatsAppUrl,
  DISPLAY_PHONE,
} from '../utils/whatsapp';
import { trackContact } from '../utils/metaPixel';

/* ---------------- Wishlist Drawer ---------------- */
interface WishlistDrawerProps {
  open: boolean;
  onClose: () => void;
  products: Product[];
  onRemove: (productId: string) => void;
  onMoveToCart: (product: Product) => void;
  onNavigate: (path: string) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  open,
  onClose,
  products,
  onRemove,
  onMoveToCart,
  onNavigate,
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
                <a
                  href={`/${product.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onClose();
                    onNavigate(`/${product.slug}`);
                  }}
                  className="shrink-0"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-20 h-20 rounded-lg object-cover bg-[#F6F7F2] border border-[#E5E8DD]"
                  />
                </a>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <a
                      href={`/${product.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onClose();
                        onNavigate(`/${product.slug}`);
                      }}
                      className="text-[14px] font-bold text-[#13261A] hover:text-[#133A22] leading-snug"
                    >
                      {product.name}
                    </a>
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

/* ---------------- Track Orders Modal (WhatsApp Based — No Fake Orders) ---------------- */
interface AccountModalProps {
  open: boolean;
  onClose: () => void;
  sessionOrders: OrderRecord[];
}

export const AccountModal: React.FC<AccountModalProps> = ({
  open,
  onClose,
  sessionOrders,
}) => {
  const [lookupInput, setLookupInput] = useState('');

  if (!open) return null;

  const trackWhatsAppUrl = buildTrackOrderWhatsAppUrl(lookupInput);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B2214]/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Track Orders"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 w-full max-w-md bg-white rounded-2xl shadow-2xl border border-[#E5E8DD] overflow-hidden">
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
          <div className="p-4 rounded-xl bg-[#F6F7F2] border border-[#E5E8DD]">
            <p className="text-[14.5px] font-semibold text-[#133A22] leading-relaxed">
              Apna order track karne ke liye Order ID ya mobile number WhatsApp
              par bhejiye.
            </p>
            <p className="mt-1.5 text-[12.5px] text-[#526356]">
              Official WhatsApp Care: <strong>{DISPLAY_PHONE}</strong>
            </p>
          </div>

          <div>
            <label className="block text-[12px] font-semibold text-[#2A3C30] mb-1.5">
              Order ID or Mobile Number (Optional)
            </label>
            <input
              type="text"
              value={lookupInput}
              onChange={(e) => setLookupInput(e.target.value)}
              placeholder="e.g. ARG-123456 or 98XXXXXXXX"
              className="w-full h-10 px-3.5 rounded-md border border-[#D9DDD0] text-[13.5px] focus:outline-none focus:border-[#133A22]"
            />
          </div>

          <a
            href={trackWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackContact('Track Orders on WhatsApp')}
            className="w-full h-12 rounded-md bg-[#16823F] hover:bg-[#126C34] text-white text-[14px] font-bold inline-flex items-center justify-center gap-2 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Track on WhatsApp
          </a>

          {sessionOrders.length > 0 && (
            <div className="pt-4 border-t border-[#EFF1EA] space-y-3">
              <div className="text-[11.5px] font-bold uppercase tracking-wider text-[#6B7540]">
                Orders Placed in This Session
              </div>
              {sessionOrders.map((order) => (
                <div
                  key={order.id}
                  className="p-3.5 rounded-xl bg-[#F6F7F2] border border-[#E5E8DD] space-y-1.5 text-[12.5px]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-extrabold text-[#133A22] tabular-nums">
                      #{order.id}
                    </span>
                    <span className="font-semibold text-[#9C7A2B] tabular-nums">
                      ₹{order.total.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="text-[#526356]">
                    {order.date} · {order.paymentMethod}
                  </div>
                  <a
                    href={order.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#16823F] font-semibold hover:underline"
                  >
                    Re-open WhatsApp Message
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
