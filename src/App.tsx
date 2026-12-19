/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ConcernId,
  getProductBySlug,
  OrderRecord,
  Product,
  PRODUCTS,
} from './data/storeData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProductCatalog } from './components/ProductCatalog';
import { ScienceSection } from './components/ScienceSection';
import { ConcernsAndPromise } from './components/ConcernsAndPromise';
import { ReviewsAndNewsletter } from './components/ReviewsAndNewsletter';
import { Footer } from './components/Footer';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { AccountModal, WishlistDrawer } from './components/StoreModals';
import { ProductPage } from './components/ProductPage';
import { PolicyPages, PolicyRoute } from './components/PolicyPages';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { WEBSITE_URL } from './utils/whatsapp';
import { trackAddToCart, trackPageView } from './utils/metaPixel';

const POLICY_ROUTES: PolicyRoute[] = [
  '/privacy-policy',
  '/terms',
  '/refund-policy',
  '/shipping',
  '/contact',
];

const POLICY_TITLES: Record<PolicyRoute, string> = {
  '/privacy-policy': 'Privacy Policy — Arogyansh Ayurvedic',
  '/terms': 'Terms of Service — Arogyansh Ayurvedic',
  '/refund-policy': 'Returns & Refunds Policy — Arogyansh Ayurvedic',
  '/shipping': 'Shipping Information — Arogyansh Ayurvedic',
  '/contact': 'Contact Us — Arogyansh Ayurvedic',
};

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned || '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedConcern, setSelectedConcern] = useState<ConcernId>('all');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [sessionOrders, setSessionOrders] = useState<OrderRecord[]>([]);

  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const isFirstRender = useRef(true);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((path: string) => {
    const normalized = normalizePath(path);
    if (normalized !== normalizePath(window.location.pathname)) {
      window.history.pushState({}, '', normalized);
    }
    setCurrentPath(normalized);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const activePolicyRoute = useMemo<PolicyRoute | null>(() => {
    return POLICY_ROUTES.includes(currentPath as PolicyRoute)
      ? (currentPath as PolicyRoute)
      : null;
  }, [currentPath]);

  const activeProduct = useMemo<Product | null>(() => {
    if (currentPath === '/' || activePolicyRoute) return null;
    const slug = currentPath.slice(1);
    return getProductBySlug(slug) ?? null;
  }, [currentPath, activePolicyRoute]);

  // Update page metadata and fire Meta Pixel PageView on SPA navigation
  useEffect(() => {
    if (activeProduct) {
      document.title = `${activeProduct.name} — Arogyansh Ayurvedic`;
    } else if (activePolicyRoute) {
      document.title = POLICY_TITLES[activePolicyRoute];
    } else {
      document.title = 'Arogyansh Ayurvedic — Healthy Life, Live Strong';
    }

    document.querySelector('meta[property="og:url"]')?.setAttribute(
      'content',
      new URL(activeProduct ? activeProduct.slug : activePolicyRoute ? activePolicyRoute.slice(1) : '', WEBSITE_URL).href
    );

    if (isFirstRender.current) {
      isFirstRender.current = false;
    } else {
      trackPageView();
    }
  }, [currentPath, activeProduct, activePolicyRoute]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesConcern =
        selectedConcern === 'all' ||
        product.concerns.includes(selectedConcern);

      const matchesSearch =
        query === '' ||
        product.name.toLowerCase().includes(query) ||
        product.shortDescription.toLowerCase().includes(query) ||
        product.keyIngredients.some((ing) => ing.toLowerCase().includes(query));

      return matchesConcern && matchesSearch;
    });
  }, [searchQuery, selectedConcern]);

  const wishlistProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlistIds.includes(p.id)),
    [wishlistIds]
  );

  const totalCartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const scrollToSection = useCallback(
    (sectionId: string) => {
      if (currentPath !== '/') {
        window.history.pushState({}, '', '/');
        setCurrentPath('/');
        window.setTimeout(() => {
          document
            .getElementById(sectionId)
            ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
        return;
      }
      document
        .getElementById(sectionId)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    [currentPath]
  );

  const handleSelectConcernAndScroll = useCallback(
    (concern: ConcernId) => {
      setSelectedConcern(concern);
      scrollToSection('products');
    },
    [scrollToSection]
  );

  const handleAddToCartWithPack = useCallback(
    (product: Product, packIndex = 0) => {
      const pack = product.packOptions[packIndex] ?? product.packOptions[0];
      const itemKey = `${product.id}__${pack.label}`;

      trackAddToCart({
        id: product.id,
        name: `${product.name} (${pack.label})`,
        price: pack.price,
        quantity: 1,
      });

      setCartItems((prev) => {
        const existing = prev.find((item) => item.key === itemKey);
        if (existing) {
          return prev.map((item) =>
            item.key === itemKey
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        }
        return [
          ...prev,
          {
            key: itemKey,
            productId: product.id,
            name: product.name,
            packLabel: pack.label,
            price: pack.price,
            mrp: pack.mrp,
            image: product.image,
            quantity: 1,
          },
        ];
      });
    },
    []
  );

  const handleUpdateQty = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleOrderPlaced = (newOrder: OrderRecord) => {
    setSessionOrders((prev) => [newOrder, ...prev]);
    setCartItems([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#13261A]">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={(val) => {
          setSearchQuery(val);
          if (currentPath !== '/' && val.trim() !== '') {
            navigate('/');
          }
        }}
        cartCount={totalCartCount}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
        onNavigateSection={scrollToSection}
        onNavigate={navigate}
        onResetFilters={() => {
          setSelectedConcern('all');
          setSearchQuery('');
        }}
      />

      <main className="flex-1">
        {activeProduct ? (
          <ProductPage
            product={activeProduct}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onAddToCartWithPack={(product, packIdx) => {
              handleAddToCartWithPack(product, packIdx);
              setCartOpen(true);
            }}
            onNavigate={navigate}
          />
        ) : activePolicyRoute ? (
          <PolicyPages route={activePolicyRoute} onNavigate={navigate} />
        ) : (
          <>
            <HeroSection
              onShopNow={() => scrollToSection('products')}
              onExploreScience={() => scrollToSection('science')}
            />

            <ProductCatalog
              products={filteredProducts}
              selectedConcern={selectedConcern}
              onSelectConcern={setSelectedConcern}
              searchQuery={searchQuery}
              onClearSearch={() => setSearchQuery('')}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
              onAddToCart={(product) => handleAddToCartWithPack(product, 0)}
              onNavigate={navigate}
            />

            <ScienceSection />

            <ConcernsAndPromise
              selectedConcern={selectedConcern}
              onSelectConcernAndScroll={handleSelectConcernAndScroll}
            />

            <ReviewsAndNewsletter />
          </>
        )}
      </main>

      <Footer
        onSelectConcernAndScroll={handleSelectConcernAndScroll}
        onNavigateSection={scrollToSection}
        onNavigate={navigate}
      />

      {/* Floating WhatsApp Button visible on every page */}
      <FloatingWhatsApp />

      {/* Interactive Drawers & Track Order Modal */}
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveCartItem}
        onOrderPlaced={handleOrderPlaced}
      />

      <WishlistDrawer
        open={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        products={wishlistProducts}
        onRemove={handleToggleWishlist}
        onMoveToCart={(product) => {
          handleAddToCartWithPack(product, 0);
          setCartOpen(true);
        }}
        onNavigate={navigate}
      />

      <AccountModal
        open={accountOpen}
        onClose={() => setAccountOpen(false)}
        sessionOrders={sessionOrders}
      />
    </div>
  );
}
