import React, { useState } from 'react';
import {
  Search,
  User,
  Heart,
  ShoppingBag,
  Menu,
  X,
  ArrowRight,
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
    { label: 'Formulations', target: 'products', resetFilter: true },
    { label: 'Dosha Finder', target: 'wellness-finder' },
    { label: 'Our Science', target: 'science' },
    { label: 'Health Goals', target: 'concerns' },
    { label: 'Reviews', target: 'reviews' },
  ];

  return (
    <div className="sticky top-0 z-40 w-full">
      {/* Slim Refined Top Bar */}
      <div className="hidden sm:block bg-[#0F2F1B] text-[#F5EFE1] border-b border-[#B8933C]/25">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between text-[12px] font-medium tracking-wide">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <Leaf className="w-3.5 h-3.5 text-[#D0AC54] shrink-0" />
              Classical Ayurveda · Modern Nano-Bioavailability
            </span>
            <span className="hidden lg:inline text-[#D0AC54]/35" aria-hidden="true">
              ·
            </span>
            <span className="hidden lg:inline text-[#D7E2DA] whitespace-nowrap">
              Use code <strong className="text-[#E6CB83] font-semibold">AROGYA10</strong> for 10% off your first order
            </span>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigateSection('products')}
              className="inline-flex items-center gap-1 text-[#E6CB83] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              Free Shipping ₹999+
              <ArrowRight className="w-3 h-3" />
            </button>
            <span className="text-[#D0AC54]/35" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              onClick={onOpenAccount}
              className="text-[#F5EFE1] hover:text-[#E6CB83] transition-colors whitespace-nowrap cursor-pointer"
            >
              Track Orders
            </button>
          </div>
        </div>
      </div>

      {/* Main White Luxury Header */}
      <header className="bg-white/95 backdrop-blur-md border-b border-[#E7E5DB]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-[76px] flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Brand Logo */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#133A22] rounded-md"
            aria-label="Arogyansh Ayurvedic Home"
          >
            <img
              src={BRAND_LOGO_URL}
              alt="Arogyansh Ayurvedic"
              referrerPolicy="no-referrer"
              className="h-14 w-auto object-contain"
            />
          </a>

          {/* Zone 2: Clean Single-Line Editorial Links */}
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
                className="text-[13.5px] font-semibold tracking-[0.01em] text-[#283B2E] hover:text-[#133A22] relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#B8933C] hover:after:w-full after:transition-all"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: Search & Storefront Utilities */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <form
              onSubmit={handleSearchSubmit}
              className="hidden md:flex items-center relative w-52 lg:w-64"
            >
              <Search className="w-4 h-4 text-[#6B7540] absolute left-3.5 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search herbs or goals..."
                aria-label="Search Ayurvedic formulations"
                className="w-full h-10 pl-10 pr-8 rounded-lg bg-[#F7F6F0] border border-[#E5E3D8] text-[13px] text-[#13261A] placeholder:text-[#747E73] focus:outline-none focus:border-[#133A22] focus:bg-white transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 text-[#747E73] hover:text-[#133A22] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </form>

            <button
              type="button"
              onClick={onOpenAccount}
              aria-label="Account and track orders"
              className="w-10 h-10 rounded-lg flex items-center justify-center text-[#133A22] hover:bg-[#F7F6F0] transition-colors cursor-pointer"
            >
              <User className="w-[18px] h-[18px]" />
            </button>

            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label={`Saved items (${wishlistCount})`}
              className="relative w-10 h-10 rounded-lg flex items-center justify-center text-[#133A22] hover:bg-[#F7F6F0] transition-colors cursor-pointer"
            >
              <Heart className="w-[18px] h-[18px]" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 min-w-[16px] h-[16px] px-1 rounded-full bg-[#B8933C] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Shopping bag (${cartCount} items)`}
              className="relative h-10 px-3.5 rounded-lg flex items-center gap-2 bg-[#133A22] text-white hover:bg-[#1B4D2E] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-[16px] h-[16px] text-[#E6CB83]" />
              <span className="text-[13px] font-semibold tabular-nums">
                Bag ({cartCount})
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="xl:hidden w-10 h-10 rounded-lg flex items-center justify-center text-[#133A22] hover:bg-[#F7F6F0] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-[#E7E5DB] bg-white px-4 py-4 space-y-4">
            <form onSubmit={handleSearchSubmit} className="relative md:hidden">
              <Search className="w-4 h-4 text-[#6B7540] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search herbs or goals..."
                className="w-full h-10 pl-10 pr-4 rounded-lg bg-[#F7F6F0] border border-[#E5E3D8] text-sm text-[#13261A] focus:outline-none focus:border-[#133A22]"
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
                  className="text-left px-3 py-2.5 rounded-lg text-[15px] font-medium text-[#13261A] hover:bg-[#F7F6F0] transition-colors cursor-pointer"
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
                className="text-left px-3 py-2.5 rounded-lg text-[15px] font-medium text-[#9C7A2B] hover:bg-[#F7F6F0] transition-colors cursor-pointer"
              >
                Track Orders
              </button>
            </div>
          </div>
        )}
      </header>
    </div>
  );
};
