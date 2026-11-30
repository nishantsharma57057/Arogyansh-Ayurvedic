import React, { useState } from 'react';
import {
  Search,
  User,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ArrowRight,
  Star,
  Leaf,
} from 'lucide-react';
import { BRAND_LOGO_URL } from '../data/storeData';

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenAccount: () => void;
  onNavigateSection: (sectionId: string) => void;
  onResetFilters: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  searchQuery,
  onSearchChange,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenAccount,
  onNavigateSection,
  onResetFilters,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigateSection('products');
  };

  const navLinks = [
    { label: 'Shop All', target: 'products', resetFilter: true },
    { label: 'Shop by Concern', target: 'concerns' },
    { label: 'Our Science', target: 'science' },
    { label: 'Why Arogyansh', target: 'why-arogyansh' },
    { label: 'Reviews', target: 'reviews' },
  ];

  return (
    <div className="sticky top-0 z-40 w-full">
      {/* Slim Top Announcement Bar (hidden on narrow mobile to keep sticky header <= 15% viewport) */}
      <div className="hidden sm:block bg-[#133A22] text-[#F5F2E8] border-b border-[#1E5233]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-center gap-x-5 text-[12px] font-medium tracking-wide">
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <Leaf className="w-3.5 h-3.5 text-[#D0AC54] shrink-0" />
            India&apos;s 1st Nano Formulated Ayurvedic Brand
          </span>
          <span className="text-[#D0AC54]/40" aria-hidden="true">
            |
          </span>
          <span className="hidden lg:inline-flex items-center gap-1.5 whitespace-nowrap tabular-nums">
            <Star className="w-3.5 h-3.5 fill-[#D0AC54] text-[#D0AC54] shrink-0" />
            4.8 Rating (50,000+ Customers)
          </span>
          <span className="hidden lg:inline text-[#D0AC54]/40" aria-hidden="true">
            |
          </span>
          <button
            type="button"
            onClick={() => onNavigateSection('products')}
            className="inline-flex items-center gap-1 text-[#E6CB83] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
          >
            Free Shipping Above ₹999
            <ArrowRight className="w-3 h-3" />
          </button>
          <span className="text-[#D0AC54]/40" aria-hidden="true">
            |
          </span>
          <button
            type="button"
            onClick={onOpenAccount}
            className="inline-flex items-center gap-1.5 text-[#F5F2E8] hover:text-[#E6CB83] transition-colors whitespace-nowrap cursor-pointer"
          >
            Sign In / Track Orders
          </button>
        </div>
      </div>

      {/* Main White Navigation Header */}
      <header className="bg-white/95 backdrop-blur-md border-b border-[#E6E8DF]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Brand Logo */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#133A22] rounded-md"
            aria-label="Arogyansh Ayurvedic Home"
          >
            <img
              src={BRAND_LOGO_URL}
              alt="Arogyansh Ayurvedic"
              referrerPolicy="no-referrer"
              className="h-14 w-auto object-contain"
            />
          </a>

          {/* Zone 2: Primary Navigation Links */}
          <nav
            aria-label="Main navigation"
            className="hidden xl:flex items-center gap-7"
          >
            {navLinks.map((link) => (
              <button
                key={link.target}
                type="button"
                onClick={() => {
                  if (link.resetFilter) onResetFilters();
                  onNavigateSection(link.target);
                }}
                className="text-[14px] font-medium text-[#2A3C30] hover:text-[#133A22] relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#B8933C] hover:after:w-full after:transition-all"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: Search & Interactive Store Utilities */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <form
              onSubmit={handleSearchSubmit}
              className="hidden md:flex items-center relative w-56 lg:w-72"
            >
              <Search className="w-4 h-4 text-[#6B7540] absolute left-3.5 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search Ayurvedic formulations..."
                aria-label="Search Ayurvedic formulations"
                className="w-full h-10 pl-10 pr-8 rounded-full bg-[#F6F7F2] border border-[#E2E5DA] text-[13px] text-[#13261A] placeholder:text-[#6B766D] focus:outline-none focus:border-[#133A22] focus:bg-white transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="absolute right-3 text-[#6B766D] hover:text-[#133A22] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </form>

            <button
              type="button"
              onClick={onOpenAccount}
              aria-label="Account and track orders"
              className="w-10 h-10 rounded-full flex items-center justify-center text-[#133A22] hover:bg-[#F6F7F2] transition-colors cursor-pointer"
            >
              <User className="w-[19px] h-[19px]" />
            </button>

            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label={`Saved items (${wishlistCount})`}
              className="relative w-10 h-10 rounded-full flex items-center justify-center text-[#133A22] hover:bg-[#F6F7F2] transition-colors cursor-pointer"
            >
              <Heart className="w-[19px] h-[19px]" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#B8933C] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Shopping bag (${cartCount} items)`}
              className="relative h-10 px-3 rounded-full flex items-center gap-2 bg-[#133A22] text-white hover:bg-[#1B4D2E] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-[17px] h-[17px]" />
              <span className="text-[13px] font-semibold tabular-nums">
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="xl:hidden w-10 h-10 rounded-full flex items-center justify-center text-[#133A22] hover:bg-[#F6F7F2] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Slide-Down Menu */}
        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-[#E6E8DF] bg-white px-4 py-4 space-y-4">
            <form onSubmit={handleSearchSubmit} className="relative md:hidden">
              <Search className="w-4 h-4 text-[#6B7540] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search Ayurvedic formulations..."
                className="w-full h-10 pl-10 pr-4 rounded-full bg-[#F6F7F2] border border-[#E2E5DA] text-sm text-[#13261A] focus:outline-none focus:border-[#133A22]"
              />
            </form>
            <div className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <button
                  key={link.target}
                  type="button"
                  onClick={() => {
                    if (link.resetFilter) onResetFilters();
                    onNavigateSection(link.target);
                    setMobileMenuOpen(false);
                  }}
                  className="text-left px-3 py-2.5 rounded-lg text-[15px] font-medium text-[#13261A] hover:bg-[#F6F7F2] transition-colors cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  onOpenAccount();
                  setMobileMenuOpen(false);
                }}
                className="text-left px-3 py-2.5 rounded-lg text-[15px] font-medium text-[#B8933C] hover:bg-[#F6F7F2] transition-colors cursor-pointer"
              >
                Sign In / Track Orders
              </button>
            </div>
          </div>
        )}
      </header>
    </div>
  );
};
