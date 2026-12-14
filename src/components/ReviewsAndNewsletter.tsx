import React, { useState } from 'react';
import { CheckCircle2, Mail } from 'lucide-react';

export const ReviewsAndNewsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@') || !trimmed.includes('.')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    setErrorMsg('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section className="py-16 lg:py-20 bg-[#133A22] text-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#D0AC54]">
          Stay Updated
        </p>
        <h2 className="mt-3 text-[28px] sm:text-[36px] font-extrabold leading-tight tracking-tight text-white">
          Get Wellness Tips &amp; Exclusive Offers
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-[#D4E0D7] max-w-xl mx-auto">
          Subscribe for Ayurvedic routines, seasonal herbal guides, new product
          launches, and subscriber-only savings delivered to your inbox.
        </p>

        {subscribed ? (
          <div className="mt-8 inline-flex flex-col sm:flex-row items-center gap-3 px-6 py-4 rounded-xl bg-[#1A4B2D] border border-[#D0AC54]/50 text-[#F5F2E8]">
            <CheckCircle2 className="w-5 h-5 text-[#E6CB83] shrink-0" />
            <span className="text-[14px]">
              Welcome to Arogyansh Ayurvedic! Use code{' '}
              <strong className="text-[#E6CB83] font-bold tracking-wider">
                AROGYA10
              </strong>{' '}
              in your bag for 10% off your first order.
            </span>
          </div>
        ) : (
          <form
            onSubmit={handleSubscribe}
            className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 max-w-lg mx-auto"
            noValidate
          >
            <div className="relative flex-1">
              <Mail className="w-4 h-4 text-[#C6D5CA] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="Enter your email address..."
                aria-label="Email address for wellness tips and exclusive offers"
                className="w-full h-12 pl-11 pr-4 rounded-md bg-[#1B4D2E] border border-[#2D6E46] text-[14px] text-white placeholder:text-[#A9BFB0] focus:outline-none focus:border-[#D0AC54]"
              />
            </div>
            <button
              type="submit"
              className="h-12 px-7 rounded-md bg-[#F6F7F2] text-[#133A22] text-[14px] font-bold hover:bg-[#E6CB83] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Subscribe
            </button>
          </form>
        )}

        {errorMsg && (
          <p className="mt-2.5 text-[12.5px] text-[#F5C6A5]">{errorMsg}</p>
        )}
      </div>
    </section>
  );
};
