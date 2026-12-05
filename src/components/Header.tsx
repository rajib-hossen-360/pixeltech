import { useState, type FormEvent } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Flame,
  Menu,
  RefreshCw,
  Scale,
  Search,
  ShoppingBag,
  Smartphone,
  User,
  Wrench,
  X,
} from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import {
  navCategories,
  topFlashDeals,
  type CategorySlug,
  type Product,
} from '@/data/catalog';

interface HeaderProps {
  query: string;
  onQueryChange: (val: string) => void;
  suggestions: Product[];
  onSelectSuggestion: (product: Product) => void;
  activeCategory: CategorySlug;
  onSelectCategory: (cat: CategorySlug) => void;
  cartCount: number;
  likedCount: number;
  compareCount: number;
  onOpenCart: () => void;
  onOpenTradeIn: () => void;
  onOpenHelp: () => void;
  onOpenAccount: () => void;
  onOpenCompare: () => void;
  onOpenBusiness: () => void;
  onOpenMobileMenu: () => void;
}

export function Header({
  query,
  onQueryChange,
  suggestions,
  onSelectSuggestion,
  activeCategory,
  onSelectCategory,
  cartCount,
  likedCount,
  compareCount,
  onOpenCart,
  onOpenTradeIn,
  onOpenHelp,
  onOpenAccount,
  onOpenCompare,
  onOpenBusiness,
  onOpenMobileMenu,
}: HeaderProps) {
  const [flashIndex, setFlashIndex] = useState(0);
  const [searchFocused, setSearchFocused] = useState(false);

  const currentFlash = topFlashDeals[flashIndex];

  const cycleFlash = (dir: -1 | 1) => {
    setFlashIndex((prev) => (prev + dir + topFlashDeals.length) % topFlashDeals.length);
  };

  const handleSearchSubmit = (event: FormEvent) => {
    event.preventDefault();
    setSearchFocused(false);
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Top Lime Flash Deal Bar */}
      <div className="bm-flash-bar">
        <div className="bm-container bm-flash-inner">
          <button
            type="button"
            className="bm-flash-arrow"
            onClick={() => cycleFlash(-1)}
            aria-label="Previous announcement"
          >
            <ChevronLeft size={14} aria-hidden="true" />
          </button>

          <p className="bm-flash-copy">
            {currentFlash.text}{' '}
            <button
              type="button"
              className="bm-flash-link"
              onClick={() => onSelectCategory(currentFlash.category)}
            >
              {currentFlash.linkLabel}
            </button>
          </p>

          <button
            type="button"
            className="bm-flash-arrow"
            onClick={() => cycleFlash(1)}
            aria-label="Next announcement"
          >
            <ChevronRight size={14} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Slim White Sub-utility Strip */}
      <div className="bm-sub-utility">
        <div className="bm-container bm-sub-utility-inner">
          <div className="bm-sub-links">
            <a href="#promise">• The Back Market Promise</a>
            <button type="button" onClick={() => onSelectCategory('Great deals')}>
              End-of-year deals
            </button>
            <a href="#tech-journal">Tech Journal</a>
          </div>
          <div className="bm-locale-pill" aria-label="Region and language">
            <span aria-hidden="true">🇺🇸</span>
            <span>English (US)</span>
            <ChevronDown size={13} aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* Sticky Main Header */}
      <header className="bm-header">
        <div className="bm-container bm-header-top">
          <button
            type="button"
            className="bm-mobile-menu-btn"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
          >
            <Menu size={22} aria-hidden="true" />
          </button>

          <a
            href="#top"
            className="bm-logo-link"
            aria-label="Pixeltech Home"
            onClick={() => onSelectCategory('All tech')}
          >
            <BrandMark />
          </a>

          <search className="bm-search-wrap">
            <form
              className={`bm-search-form ${searchFocused ? 'is-focused' : ''}`}
              onSubmit={handleSearchSubmit}
              role="search"
            >
              <Search size={17} className="bm-search-icon" aria-hidden="true" />
              <label htmlFor="global-search" className="visually-hidden">
                Search for iPhone or refurbished tech
              </label>
              <input
                id="global-search"
                type="search"
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 160)}
                placeholder="Search for iPhone"
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
              />
              {query && (
                <button
                  type="button"
                  className="bm-clear-btn"
                  onClick={() => onQueryChange('')}
                  aria-label="Clear search"
                >
                  <X size={15} aria-hidden="true" />
                </button>
              )}
            </form>

            {searchFocused && query.trim().length > 0 && suggestions.length > 0 && (
              <div className="bm-search-dropdown" role="region" aria-label="Search suggestions">
                <p className="bm-dropdown-label">Matching refurbished devices</p>
                <ul>
                  {suggestions.slice(0, 5).map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onMouseDown={() => onSelectSuggestion(item)}
                        className="bm-suggestion-item"
                      >
                        <div>
                          <strong>{item.name}</strong>
                          <span>
                            {item.category} · {item.brand}
                          </span>
                        </div>
                        <span className="bm-suggestion-price">${item.basePrice}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </search>

          <nav className="bm-header-actions" aria-label="Customer links">
            <button type="button" className="bm-text-nav-btn" onClick={onOpenHelp}>
              Need help?
            </button>
            <button type="button" className="bm-text-nav-btn" onClick={onOpenBusiness}>
              For business
            </button>

            {compareCount > 0 && (
              <button
                type="button"
                className="bm-compare-header-btn"
                onClick={onOpenCompare}
                aria-label={`Compare ${compareCount} devices`}
              >
                <Scale size={16} aria-hidden="true" />
                <span>({compareCount})</span>
              </button>
            )}

            <button
              type="button"
              className="bm-icon-action-btn"
              onClick={onOpenAccount}
              aria-label={`Account and ${likedCount} saved favorites`}
            >
              <User size={20} aria-hidden="true" />
              {likedCount > 0 && <span className="bm-mini-badge">{likedCount}</span>}
            </button>

            <button
              type="button"
              className="bm-icon-action-btn"
              onClick={onOpenCart}
              aria-label={`Shopping cart with ${cartCount} items`}
            >
              <ShoppingBag size={20} aria-hidden="true" />
              {cartCount > 0 && <span className="bm-mini-badge is-dark">{cartCount}</span>}
            </button>
          </nav>
        </div>

        <nav className="bm-cat-nav" aria-label="Primary categories and services">
          <div className="bm-container bm-cat-row">
            <div className="bm-cat-left">
              {navCategories.map((cat) => {
                const isActive = activeCategory === cat;
                const isDeals = cat === 'Great deals';
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => onSelectCategory(cat)}
                    className={`bm-cat-tab ${isDeals ? 'is-deals' : ''} ${isActive ? 'is-active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {isDeals && <Flame size={14} aria-hidden="true" />}
                    <span>{cat}</span>
                  </button>
                );
              })}
            </div>

            <div className="bm-cat-right">
              <button type="button" className="bm-service-tab" onClick={onOpenTradeIn}>
                <RefreshCw size={13} aria-hidden="true" />
                <span>Trade-in</span>
              </button>
              <a href="#services" className="bm-service-tab">
                <Wrench size={13} aria-hidden="true" />
                <span>Services</span>
              </a>
              <a href="#mobile-plans" className="bm-service-tab">
                <Smartphone size={13} aria-hidden="true" />
                <span>Mobile plans</span>
              </a>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}
