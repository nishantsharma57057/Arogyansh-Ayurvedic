import React, { useState } from 'react';
import { Star, CheckCircle2, Mail } from 'lucide-react';
import { CUSTOMER_REVIEWS } from '../data/storeData';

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
    <>
      {/* Customer Reviews Section */}
      <section
        id="reviews"
        className="py-16 lg:py-22 bg-white scroll-mt-[100px]"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#B8933C]">
              Customer Reviews
            </p>
            <h2 className="mt-2 text-[32px] sm:text-[38px] font-extrabold tracking-tight text-[#133A22]">
              Join 50,000+ satisfied customers
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#526356]">
              Real stories from individuals and families across India who have
              experienced the Arogyansh Ayurvedic difference.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CUSTOMER_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="flex flex-col p-6 rounded-xl bg-white border border-[#E5E8DD] hover:border-[#CBB089] transition-colors"
              >
                <div
                  className="flex items-center gap-0.5"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 fill-[#C49B3E] text-[#C49B3E]"
                    />
                  ))}
                </div>

                <p className="mt-4 text-[14px] leading-[1.68] text-[#2A3C30] italic flex-1">
                  &ldquo;{review.quote}&rdquo;
                </p>

                <div className="mt-4 text-[12px] font-semibold text-[#6B7540]">
                  {review.productName}
                </div>

                <div className="mt-4 pt-4 border-t border-[#EFF1EA] flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#133A22] text-[#E6CB83] text-[12px] font-bold flex items-center justify-center shrink-0">
                    {review.initials}
                  </div>
                  <div>
                    <div className="text-[13.5px] font-bold text-[#13261A] leading-tight">
                      {review.author}
                    </div>
                    <div className="mt-0.5 flex items-center gap-1.5 text-[11.5px] text-[#5A6A5E]">
                      <span>{review.city}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 text-[#133A22] font-medium">
                        <CheckCircle2 className="w-3 h-3 text-[#6B7540]" />
                        Verified Buyer
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Stay Updated Newsletter Band */}
      <section className="py-16 lg:py-20 bg-[#133A22] text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#D0AC54]">
            Stay Updated
          </p>
          <h2 className="mt-3 text-[28px] sm:text-[36px] font-extrabold leading-tight tracking-tight text-white">
            Get Wellness Tips &amp; Exclusive Offers
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#D4E0D7] max-w-xl mx-auto">
            Subscribe for Ayurvedic routines, seasonal herbal guides, new
            product launches, and subscriber-only savings delivered to your
            inbox.
          </p>

          {subscribed ? (
            <div className="mt-8 inline-flex flex-col sm:flex-row items-center gap-3 px-6 py-4 rounded-xl bg-[#1A4B2D] border border-[#D0AC54]/50 text-[#F5F2E8]">
              <CheckCircle2 className="w-5 h-5 text-[#E6CB83] shrink-0" />
              <span className="text-[14px]">
                Welcome to Arogyansh Ayurvedic! Use code{' '}
                <strong className="text-[#E6CB83] font-bold tracking-wider">
                  AROGYA10
                </strong>{' '}
                at checkout for 10% off your first order.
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
    </>
  );
};
