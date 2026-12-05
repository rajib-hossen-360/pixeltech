import { useMemo, useState } from 'react';
import { CheckCircle2, Scale, X } from 'lucide-react';
import {
  products,
  type CategorySlug,
  type Product,
} from '@/data/catalog';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { CategoryStrip } from '@/components/CategoryStrip';
import { TopPartnerBanners } from '@/components/TopPartnerBanners';
import { CatalogSection, type SortOption } from '@/components/CatalogSection';
import { PromoEditorialSections } from '@/components/PromoEditorialSections';
import { Footer } from '@/components/Footer';
import { ProductModal, type SelectedProductConfig } from '@/components/ProductModal';
import { CartDrawer, type CartItem } from '@/components/CartDrawer';
import { TradeInModal } from '@/components/TradeInModal';
import { CompareModal } from '@/components/CompareModal';
import {
  AccountModal,
  HelpModal,
  InfoTopicModal,
  MobileNavDialog,
  type InfoTopicKey,
} from '@/components/InfoDrawers';

function App() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategorySlug>('All tech');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [onlyPriceDrop, setOnlyPriceDrop] = useState(false);
  const [onlyBestSellers, setOnlyBestSellers] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('popular');

  const [likedIds, setLikedIds] = useState<number[]>([]);
  const [compareIds, setCompareIds] = useState<number[]>([]);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isTradeInOpen, setIsTradeInOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [infoTopic, setInfoTopic] = useState<InfoTopicKey | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 2600);
  };

  const searchSuggestions = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return [];
    return products.filter((p) =>
      `${p.name} ${p.brand} ${p.category} ${p.specs.chip}`.toLowerCase().includes(normalized)
    );
  }, [query]);

  const availableBrands = useMemo(() => {
    const subset = products.filter((p) => {
      if (activeCategory === 'All tech') return true;
      if (activeCategory === 'Great deals') return Boolean(p.isGoodDeal);
      return p.category === activeCategory;
    });
    return Array.from(new Set(subset.map((p) => p.brand)));
  }, [activeCategory]);

  const filteredProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const list = products.filter((p) => {
      const matchesQuery =
        !normalized ||
        `${p.name} ${p.brand} ${p.category} ${p.specs.chip}`.toLowerCase().includes(normalized);
      const matchesCategory =
        activeCategory === 'All tech'
          ? true
          : activeCategory === 'Great deals'
            ? Boolean(p.isGoodDeal)
            : p.category === activeCategory;
      const matchesBrand = selectedBrand === 'All' || p.brand === selectedBrand;
      const matchesDrop = !onlyPriceDrop || Boolean(p.isPriceDrop);
      const matchesBest = !onlyBestSellers || p.badge === 'Best seller';
      return matchesQuery && matchesCategory && matchesBrand && matchesDrop && matchesBest;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.basePrice - b.basePrice;
      if (sortBy === 'price-desc') return b.basePrice - a.basePrice;
      if (sortBy === 'savings') {
        const savA = (a.newPrice - a.basePrice) / a.newPrice;
        const savB = (b.newPrice - b.basePrice) / b.newPrice;
        return savB - savA;
      }
      return a.popularOrder - b.popularOrder;
    });
  }, [activeCategory, onlyBestSellers, onlyPriceDrop, query, selectedBrand, sortBy]);

  const likedProducts = useMemo(
    () => products.filter((p) => likedIds.includes(p.id)),
    [likedIds]
  );

  const comparedProducts = useMemo(
    () => products.filter((p) => compareIds.includes(p.id)),
    [compareIds]
  );

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const handleSelectCategory = (cat: CategorySlug, brand?: string) => {
    setActiveCategory(cat);
    setSelectedBrand(brand ?? 'All');
    setOnlyPriceDrop(false);
    setOnlyBestSellers(false);
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSelectBrandFromStrip = (brand: string) => {
    setActiveCategory('All tech');
    setSelectedBrand(brand);
    setOnlyPriceDrop(false);
    setOnlyBestSellers(false);
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleClearAllFilters = () => {
    setQuery('');
    setActiveCategory('All tech');
    setSelectedBrand('All');
    setOnlyPriceDrop(false);
    setOnlyBestSellers(false);
    setSortBy('popular');
  };

  const toggleLike = (id: number) => {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleCompare = (id: number) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        showToast('You can compare up to 3 devices at a time.');
        return prev;
      }
      return [...prev, id];
    });
  };

  const addConfiguredToCart = (config: SelectedProductConfig) => {
    const configKey = `${config.product.id}-${config.condition.grade}-${config.storage.label}-${config.color.name}-${config.newBattery ? 'nb' : 'std'}`;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.configKey === configKey);
      if (existing) {
        return prev.map((item) =>
          item.configKey === configKey
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          configKey,
          product: config.product,
          conditionGrade: config.condition.grade,
          storage: config.storage,
          color: config.color,
          newBattery: config.newBattery,
          unitPrice: config.unitPrice,
          quantity: 1,
        },
      ];
    });

    setSelectedProduct(null);
    showToast(`Added ${config.product.name} (${config.condition.grade}) to cart`);
  };

  const quickAddProduct = (product: Product) => {
    const condition = product.conditions[0];
    const storage = product.storages[0];
    const color = product.colors[0];
    const unitPrice = product.basePrice + condition.priceDelta + storage.priceDelta;

    addConfiguredToCart({
      product,
      condition,
      storage,
      color,
      newBattery: false,
      unitPrice,
    });
  };

  const updateCartQty = (configKey: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.configKey === configKey
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeCartItem = (configKey: string) => {
    setCartItems((prev) => prev.filter((item) => item.configKey !== configKey));
  };

  return (
    <div className="bm-app" id="top">
      <a href="#main-content" className="bm-skip-link">
        Skip to main content
      </a>

      <Header
        query={query}
        onQueryChange={setQuery}
        suggestions={searchSuggestions}
        onSelectSuggestion={(p) => setSelectedProduct(p)}
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
        cartCount={cartCount}
        likedCount={likedIds.length}
        compareCount={compareIds.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenTradeIn={() => setIsTradeInOpen(true)}
        onOpenHelp={() => setIsHelpOpen(true)}
        onOpenAccount={() => setIsAccountOpen(true)}
        onOpenCompare={() => setIsCompareOpen(true)}
        onOpenBusiness={() => setInfoTopic('business')}
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
      />

      <main id="main-content">
        <HeroSection onShopCategory={handleSelectCategory} />

        <CategoryStrip onSelectCategory={handleSelectCategory} />

        <TopPartnerBanners
          onOpenTopic={setInfoTopic}
          onSelectCategory={handleSelectCategory}
        />

        <CatalogSection
          products={filteredProducts}
          activeCategory={activeCategory}
          selectedBrand={selectedBrand}
          onSelectBrand={setSelectedBrand}
          availableBrands={availableBrands}
          onlyPriceDrop={onlyPriceDrop}
          onTogglePriceDrop={() => setOnlyPriceDrop((v) => !v)}
          onlyBestSellers={onlyBestSellers}
          onToggleBestSellers={() => setOnlyBestSellers((v) => !v)}
          sortBy={sortBy}
          onSortChange={setSortBy}
          query={query}
          onClearAllFilters={handleClearAllFilters}
          likedIds={likedIds}
          compareIds={compareIds}
          onToggleLike={toggleLike}
          onToggleCompare={toggleCompare}
          onOpenProduct={setSelectedProduct}
          onQuickAdd={quickAddProduct}
          onOpenCompareModal={() => setIsCompareOpen(true)}
        />

        <PromoEditorialSections
          onSelectCategory={handleSelectCategory}
          onSelectBrand={handleSelectBrandFromStrip}
          onOpenProduct={setSelectedProduct}
          onOpenHelp={() => setIsHelpOpen(true)}
          onOpenTopic={setInfoTopic}
        />
      </main>

      <Footer
        onSelectCategory={handleSelectCategory}
        onOpenTradeIn={() => setIsTradeInOpen(true)}
        onOpenHelp={() => setIsHelpOpen(true)}
        onOpenCompare={() => setIsCompareOpen(true)}
        onOpenInfoModal={setInfoTopic}
      />

      {compareIds.length > 0 && (
        <div className="bm-floating-compare" role="region" aria-label="Device comparison bar">
          <div className="bm-floating-compare-inner">
            <span>
              <Scale size={16} aria-hidden="true" />
              <strong>{compareIds.length} / 3</strong> devices selected to compare
            </span>
            <div className="bm-floating-compare-actions">
              <button
                type="button"
                className="bm-btn bm-btn-sm bm-btn-lime"
                onClick={() => setIsCompareOpen(true)}
              >
                Compare now
              </button>
              <button
                type="button"
                className="bm-clear-compare-btn"
                onClick={() => setCompareIds([])}
                aria-label="Clear comparison list"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}

      {toastMessage && (
        <div className="bm-toast" role="status" aria-live="polite">
          <CheckCircle2 size={16} aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addConfiguredToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={updateCartQty}
        onRemoveItem={removeCartItem}
        onClearCart={() => setCartItems([])}
      />

      <TradeInModal
        isOpen={isTradeInOpen}
        onClose={() => setIsTradeInOpen(false)}
      />

      <CompareModal
        isOpen={isCompareOpen}
        products={comparedProducts}
        onClose={() => setIsCompareOpen(false)}
        onRemoveProduct={(id) => toggleCompare(id)}
        onOpenProduct={(p) => setSelectedProduct(p)}
      />

      <HelpModal
        isOpen={isHelpOpen}
        onClose={() => setIsHelpOpen(false)}
      />

      <AccountModal
        isOpen={isAccountOpen}
        likedProducts={likedProducts}
        onClose={() => setIsAccountOpen(false)}
        onToggleLike={toggleLike}
        onSelectProduct={(p) => setSelectedProduct(p)}
      />

      <InfoTopicModal
        topic={infoTopic}
        onClose={() => setInfoTopic(null)}
      />

      <MobileNavDialog
        isOpen={isMobileMenuOpen}
        activeCategory={activeCategory}
        onClose={() => setIsMobileMenuOpen(false)}
        onSelectCategory={handleSelectCategory}
        onOpenTradeIn={() => setIsTradeInOpen(true)}
        onOpenHelp={() => setIsHelpOpen(true)}
        onOpenAccount={() => setIsAccountOpen(true)}
      />
    </div>
  );
}

export default App;
