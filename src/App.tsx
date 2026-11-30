/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useState } from 'react';
import {
  ConcernId,
  INITIAL_ORDERS,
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
import {
  AccountModal,
  PolicyModal,
  ProductModal,
  WishlistDrawer,
} from './components/StoreModals';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedConcern, setSelectedConcern] = useState<ConcernId>('all');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>(INITIAL_ORDERS);

  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [policyTopic, setPolicyTopic] = useState<string | null>(null);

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

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectConcernAndScroll = (concern: ConcernId) => {
    setSelectedConcern(concern);
    scrollToSection('products');
  };

  const handleAddToCartWithPack = (product: Product, packIndex = 0) => {
    const pack = product.packOptions[packIndex] ?? product.packOptions[0];
    const itemKey = `${product.id}__${pack.label}`;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === itemKey);
      if (existing) {
        return prev.map((item) =>
          item.key === itemKey ? { ...item, quantity: item.quantity + 1 } : item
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
  };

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
    setOrders((prev) => [newOrder, ...prev]);
    setCartItems([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#13261A]">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={totalCartCount}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
        onNavigateSection={scrollToSection}
        onResetFilters={() => {
          setSelectedConcern('all');
          setSearchQuery('');
        }}
      />

      <main className="flex-1">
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
          onOpenProduct={setActiveProduct}
        />

        <ScienceSection />

        <ConcernsAndPromise
          selectedConcern={selectedConcern}
          onSelectConcernAndScroll={handleSelectConcernAndScroll}
        />

        <ReviewsAndNewsletter />
      </main>

      <Footer
        onSelectConcernAndScroll={handleSelectConcernAndScroll}
        onNavigateSection={scrollToSection}
        onOpenPolicyModal={setPolicyTopic}
      />

      {/* Interactive Drawers & Modals */}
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
      />

      <ProductModal
        key={activeProduct?.id ?? 'none'}
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToCartWithPack={(product, packIdx) => {
          handleAddToCartWithPack(product, packIdx);
          setCartOpen(true);
        }}
      />

      <AccountModal
        open={accountOpen}
        onClose={() => setAccountOpen(false)}
        orders={orders}
      />

      <PolicyModal
        topic={policyTopic}
        onClose={() => setPolicyTopic(null)}
      />
    </div>
  );
}
