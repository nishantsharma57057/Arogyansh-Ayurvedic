import React, { useState } from 'react';
import {
  X,
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  Truck,
  CheckCircle2,
  ShieldCheck,
  Tag,
  MessageCircle,
  Copy,
  Check,
} from 'lucide-react';
import { OrderRecord } from '../data/storeData';
import {
  buildCartCheckoutWhatsAppMessage,
  buildWhatsAppUrl,
  DISPLAY_PHONE,
} from '../utils/whatsapp';
import { trackInitiateCheckout, trackLead } from '../utils/metaPixel';

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  packLabel: string;
  price: number;
  mrp: number;
  image: string;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onOrderPlaced: (order: OrderRecord) => void;
}

const FREE_SHIPPING_THRESHOLD = 999;

type PaymentOption = 'Cash on Delivery' | 'UPI (payment link WhatsApp par milega)';

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onOrderPlaced,
}) => {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [promoInput, setPromoInput] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState('');

  // Checkout fields
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentOption>('Cash on Delivery');
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(
    null
  );
  const [lastOrderMessage, setLastOrderMessage] = useState('');
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const mrpTotal = items.reduce(
    (sum, item) => sum + item.mrp * item.quantity,
    0
  );
  const promoDiscount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const shippingFee =
    subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 79;
  const finalTotal = Math.max(0, subtotal - promoDiscount + shippingFee);
  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - subtotal
  );
  const progressPct = Math.min(
    100,
    Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoInput.trim().toUpperCase() === 'AROGYA10') {
      setPromoApplied(true);
      setPromoError('');
    } else {
      setPromoApplied(false);
      setPromoError('Try code AROGYA10 for 10% instant savings.');
    }
  };

  const handleProceedToCheckout = () => {
    trackInitiateCheckout({
      contentIds: items.map((i) => i.productId),
      numItems: items.reduce((s, i) => s + i.quantity, 0),
      value: finalTotal,
    });
    setStep('checkout');
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/\D/g, '');
    const cleanPin = pincode.replace(/\D/g, '');

    if (
      !fullName.trim() ||
      cleanPhone.length < 10 ||
      !address.trim() ||
      !city.trim() ||
      cleanPin.length < 6
    ) {
      setFormError(
        'Please complete your name, 10-digit mobile number, delivery address, city, and 6-digit PIN code.'
      );
      return;
    }

    const orderNumber = `ARG-${Math.floor(100000 + Math.random() * 900000)}`;
    const message = buildCartCheckoutWhatsAppMessage({
      orderId: orderNumber,
      items: items.map((i) => ({
        name: i.name,
        packLabel: i.packLabel,
        quantity: i.quantity,
        price: i.price,
      })),
      subtotal,
      promoDiscount,
      shippingFee,
      finalTotal,
      paymentMethod,
      fullName: fullName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      city: city.trim(),
      pincode: pincode.trim(),
    });
    const whatsappUrl = buildWhatsAppUrl(message);

    // Fire Meta Pixel Lead event on Confirm Order on WhatsApp
    trackLead({
      contentName: 'Confirm Order on WhatsApp',
      contentIds: items.map((i) => i.productId),
      value: finalTotal,
    });

    const newOrder: OrderRecord = {
      id: orderNumber,
      date: new Date().toLocaleDateString('en-IN', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      status: 'Sent on WhatsApp — Pending Confirmation',
      paymentMethod,
      total: finalTotal,
      customerName: fullName.trim(),
      city: city.trim(),
      items: items.map((i) => ({
        name: i.name,
        packLabel: i.packLabel,
        quantity: i.quantity,
        price: i.price,
      })),
      whatsappUrl,
    };

    setFormError('');
    setLastOrderMessage(message);
    setConfirmedOrder(newOrder);
    onOrderPlaced(newOrder);
    setStep('confirmed');

    // Trigger opening WhatsApp via synthetic anchor click (respects noreferrer and works cleanly on mobile/desktop)
    const link = document.createElement('a');
    link.href = whatsappUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyMessage = async () => {
    if (!lastOrderMessage) return;
    try {
      await navigator.clipboard.writeText(lastOrderMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored silently if clipboard unavailable
    }
  };

  const handleCloseDrawer = () => {
    if (step === 'confirmed') {
      setStep('cart');
      setConfirmedOrder(null);
      setPromoApplied(false);
      setPromoInput('');
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0B2214]/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div
        className="flex-1"
        onClick={handleCloseDrawer}
        aria-hidden="true"
      />
      <div className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl">
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-[#E5E8DD] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#133A22]" />
            <h2 className="text-[17px] font-bold text-[#133A22]">
              {step === 'cart' && 'Your Wellness Bag'}
              {step === 'checkout' && 'WhatsApp Order & Delivery'}
              {step === 'confirmed' && 'Order Ready on WhatsApp'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleCloseDrawer}
            aria-label="Close bag"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#526356] hover:bg-[#F6F7F2] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step 1: Cart Items */}
        {step === 'cart' && (
          <>
            {items.length > 0 && (
              <div className="px-6 py-3 bg-[#F6F7F2] border-b border-[#E5E8DD]">
                <div className="flex items-center gap-2 text-[12.5px] font-semibold text-[#133A22]">
                  <Truck className="w-4 h-4 text-[#B8933C] shrink-0" />
                  {remainingForFreeShipping === 0 ? (
                    <span>You unlocked FREE Shipping across India!</span>
                  ) : (
                    <span>
                      Add{' '}
                      <strong className="tabular-nums">
                        ₹{remainingForFreeShipping.toLocaleString('en-IN')}
                      </strong>{' '}
                      more for FREE shipping
                    </span>
                  )}
                </div>
                <div className="mt-2 h-1.5 w-full bg-[#E2E5DA] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#133A22] transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-14">
                  <div className="w-16 h-16 rounded-full bg-[#F6F7F2] flex items-center justify-center text-[#6B7540]">
                    <ShoppingBag className="w-7 h-7" />
                  </div>
                  <h3 className="mt-4 text-[16px] font-bold text-[#133A22]">
                    Your wellness bag is empty
                  </h3>
                  <p className="mt-1.5 text-[13.5px] text-[#526356] max-w-xs">
                    Explore our nano-formulated Ayurvedic capsules, herbal oils,
                    and wellness combos.
                  </p>
                  <button
                    type="button"
                    onClick={handleCloseDrawer}
                    className="mt-6 px-6 py-2.5 rounded-md bg-[#133A22] text-white text-[13px] font-semibold hover:bg-[#1B4D2E] transition-colors cursor-pointer"
                  >
                    Browse Formulations
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.key}
                    className="flex gap-4 pb-4 border-b border-[#EFF1EA]"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-20 h-20 rounded-lg object-cover bg-[#F6F7F2] border border-[#E5E8DD] shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-[14px] font-bold text-[#13261A] leading-snug">
                            {item.name}
                          </h3>
                          <p className="text-[12px] text-[#6B7540] mt-0.5">
                            {item.packLabel}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`Remove ${item.name}`}
                          className="text-[#88948B] hover:text-[#8F4B2C] p-1 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#D9DDD0] rounded-md">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, -1)}
                            aria-label="Decrease quantity"
                            className="w-7 h-7 flex items-center justify-center text-[#133A22] hover:bg-[#F6F7F2] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-[13px] font-semibold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, 1)}
                            aria-label="Increase quantity"
                            className="w-7 h-7 flex items-center justify-center text-[#133A22] hover:bg-[#F6F7F2] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="text-right tabular-nums">
                          <div className="text-[14.5px] font-bold text-[#133A22]">
                            ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                          </div>
                          <div className="text-[11px] line-through text-[#88948B]">
                            ₹{(item.mrp * item.quantity).toLocaleString('en-IN')}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="px-6 py-5 border-t border-[#E5E8DD] bg-[#FBFBF9] space-y-4">
                <form onSubmit={handleApplyPromo} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-[#6B7540] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Promo code (AROGYA10)"
                      className="w-full h-9 pl-8 pr-3 rounded-md border border-[#D9DDD0] bg-white text-[12.5px] uppercase tracking-wider focus:outline-none focus:border-[#133A22]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="h-9 px-3.5 rounded-md bg-[#F6F7F2] border border-[#133A22]/25 text-[12px] font-semibold text-[#133A22] hover:bg-[#EBF0E5] cursor-pointer"
                  >
                    Apply
                  </button>
                </form>
                {promoApplied && (
                  <p className="text-[12px] font-semibold text-[#133A22]">
                    Code AROGYA10 applied — extra 10% savings!
                  </p>
                )}
                {promoError && (
                  <p className="text-[12px] text-[#8F4B2C]">{promoError}</p>
                )}

                <div className="space-y-1.5 text-[13.5px] tabular-nums">
                  <div className="flex justify-between text-[#526356]">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  {promoDiscount > 0 && (
                    <div className="flex justify-between text-[#9C7A2B] font-medium">
                      <span>Promo (AROGYA10)</span>
                      <span>-₹{promoDiscount.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#526356]">
                    <span>Shipping</span>
                    <span className="text-[#133A22] font-medium">
                      {shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}
                    </span>
                  </div>
                  <div className="pt-2 border-t border-[#E5E8DD] flex justify-between text-[16px] font-extrabold text-[#133A22]">
                    <span>Total Payable</span>
                    <span>₹{finalTotal.toLocaleString('en-IN')}</span>
                  </div>
                  <p className="text-[11.5px] text-[#6B7540]">
                    You save ₹
                    {(mrpTotal - subtotal + promoDiscount).toLocaleString(
                      'en-IN'
                    )}{' '}
                    on this order (incl. all taxes).
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleProceedToCheckout}
                  className="w-full h-12 rounded-md bg-[#133A22] text-white text-[14px] font-bold hover:bg-[#1B4D2E] transition-colors cursor-pointer"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </>
        )}

        {/* Step 2: WhatsApp Checkout Form */}
        {step === 'checkout' && (
          <form
            onSubmit={handlePlaceOrder}
            className="flex-1 flex flex-col overflow-hidden"
          >
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              <div className="p-3.5 rounded-lg bg-[#F6F7F2] border border-[#E5E8DD] flex items-center justify-between text-[13px]">
                <span className="text-[#526356]">
                  Order Total ({items.reduce((s, i) => s + i.quantity, 0)}{' '}
                  items)
                </span>
                <span className="font-extrabold text-[#133A22] tabular-nums">
                  ₹{finalTotal.toLocaleString('en-IN')}
                </span>
              </div>

              <div>
                <label className="block text-[12px] font-semibold text-[#2A3C30] mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full h-10 px-3.5 rounded-md border border-[#D9DDD0] text-[13.5px] focus:outline-none focus:border-[#133A22]"
                />
              </div>

              <div>
                <label className="block text-[12px] font-semibold text-[#2A3C30] mb-1">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="w-full h-10 px-3.5 rounded-md border border-[#D9DDD0] text-[13.5px] focus:outline-none focus:border-[#133A22]"
                />
              </div>

              <div>
                <label className="block text-[12px] font-semibold text-[#2A3C30] mb-1">
                  Delivery Address
                </label>
                <textarea
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House/Flat no., Street, Landmark"
                  className="w-full px-3.5 py-2 rounded-md border border-[#D9DDD0] text-[13.5px] focus:outline-none focus:border-[#133A22]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[12px] font-semibold text-[#2A3C30] mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="City"
                    className="w-full h-10 px-3.5 rounded-md border border-[#D9DDD0] text-[13.5px] focus:outline-none focus:border-[#133A22]"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-semibold text-[#2A3C30] mb-1">
                    PIN Code
                  </label>
                  <input
                    type="text"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="6-digit PIN"
                    className="w-full h-10 px-3.5 rounded-md border border-[#D9DDD0] text-[13.5px] focus:outline-none focus:border-[#133A22]"
                  />
                </div>
              </div>

              <div>
                <span className="block text-[12px] font-semibold text-[#2A3C30] mb-2">
                  Payment Method
                </span>
                <div className="space-y-2">
                  {(
                    [
                      'Cash on Delivery',
                      'UPI (payment link WhatsApp par milega)',
                    ] as const
                  ).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`w-full px-3.5 py-2.5 rounded-md border text-left text-[13px] font-semibold transition-colors cursor-pointer ${
                        paymentMethod === method
                          ? 'bg-[#133A22] text-white border-[#133A22]'
                          : 'bg-white text-[#2A3C30] border-[#D9DDD0] hover:border-[#133A22]'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>

              {formError && (
                <p className="text-[12.5px] font-medium text-[#8F4B2C]">
                  {formError}
                </p>
              )}

              <div className="flex items-start gap-2 text-[12px] text-[#526356] pt-1">
                <ShieldCheck className="w-4 h-4 text-[#6B7540] shrink-0 mt-0.5" />
                <span>
                  Clicking below opens your pre-filled order directly on our
                  official WhatsApp desk ({DISPLAY_PHONE}).
                </span>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-[#E5E8DD] bg-[#FBFBF9] flex gap-2.5">
              <button
                type="button"
                onClick={() => setStep('cart')}
                className="h-12 px-4 rounded-md border border-[#D9DDD0] text-[13px] font-semibold text-[#2A3C30] hover:bg-[#F6F7F2] cursor-pointer shrink-0"
              >
                Back
              </button>
              <button
                type="submit"
                className="flex-1 h-12 px-3 rounded-md bg-[#16823F] hover:bg-[#126C34] text-white text-[13.5px] font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                Confirm Order on WhatsApp · ₹{finalTotal.toLocaleString('en-IN')}
              </button>
            </div>
          </form>
        )}

        {/* Step 3: WhatsApp Order Confirmation Fallback & Summary */}
        {step === 'confirmed' && confirmedOrder && (
          <div className="flex-1 overflow-y-auto px-6 py-7 flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-[#EBF1EB] flex items-center justify-center text-[#16823F]">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h3 className="mt-4 text-[20px] font-extrabold text-[#133A22]">
              Order #{confirmedOrder.id} Ready
            </h3>
            <p className="mt-1.5 text-[13.5px] text-[#526356]">
              Send the pre-filled WhatsApp message to{' '}
              <strong className="text-[#133A22]">{DISPLAY_PHONE}</strong> to
              finalize your delivery to {confirmedOrder.city}.
            </p>

            <a
              href={confirmedOrder.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 w-full h-12 rounded-md bg-[#16823F] hover:bg-[#126C34] text-white text-[14px] font-bold inline-flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Open WhatsApp to Send Order
            </a>

            <button
              type="button"
              onClick={handleCopyMessage}
              className="mt-2.5 w-full h-10 rounded-md border border-[#D9DDD0] text-[#133A22] text-[12.5px] font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-[#F6F7F2] cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#16823F]" />
                  Order Details Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy Order Details
                </>
              )}
            </button>

            <div className="mt-5 w-full text-left p-4 rounded-xl bg-[#F6F7F2] border border-[#E5E8DD] space-y-2 text-[13px]">
              <div className="flex justify-between gap-2">
                <span className="text-[#526356]">Payment</span>
                <span className="font-semibold text-[#13261A] text-right">
                  {confirmedOrder.paymentMethod}
                </span>
              </div>
              <div className="pt-2 border-t border-[#E2E5DA] space-y-1.5">
                {confirmedOrder.items.map((it, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between text-[12.5px] text-[#2A3C30]"
                  >
                    <span>
                      {it.name} ({it.packLabel}) × {it.quantity}
                    </span>
                    <span className="font-semibold tabular-nums">
                      ₹{(it.price * it.quantity).toLocaleString('en-IN')}
                    </span>
                  </div>
                ))}
              </div>
              <div className="pt-2 border-t border-[#E2E5DA] flex justify-between font-extrabold text-[#133A22] tabular-nums">
                <span>Total</span>
                <span>₹{confirmedOrder.total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCloseDrawer}
              className="mt-6 w-full h-11 rounded-md bg-[#133A22] text-white text-[14px] font-bold hover:bg-[#1B4D2E] cursor-pointer"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
