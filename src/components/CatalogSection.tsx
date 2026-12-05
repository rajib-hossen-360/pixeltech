import { useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Scale,
  Search,
  Tag,
  X,
} from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import type { CategorySlug, Product } from '@/data/catalog';

export type SortOption = 'popular' | 'price-asc' | 'price-desc' | 'savings';

interface CatalogSectionProps {
  products: Product[];
  activeCategory: CategorySlug;
  selectedBrand: string;
  onSelectBrand: (brand: string) => void;
  availableBrands: string[];
  onlyPriceDrop: boolean;
  onTogglePriceDrop: () => void;
  onlyBestSellers: boolean;
  onToggleBestSellers: () => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  query: string;
  onClearAllFilters: () => void;
  likedIds: number[];
  compareIds: number[];
  onToggleLike: (id: number) => void;
  onToggleCompare: (id: number) => void;
  onOpenProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onOpenCompareModal: () => void;
}

export function CatalogSection({
  products,
  activeCategory,
  selectedBrand,
  onSelectBrand,
  availableBrands,
  onlyPriceDrop,
  onTogglePriceDrop,
  onlyBestSellers,
  onToggleBestSellers,
  sortBy,
  onSortChange,
  query,
  onClearAllFilters,
  likedIds,
  compareIds,
  onToggleLike,
  onToggleCompare,
  onOpenProduct,
  onQuickAdd,
  onOpenCompareModal,
}: CatalogSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const hasFilters =
    activeCategory !== 'All tech' ||
    selectedBrand !== 'All' ||
    onlyPriceDrop ||
    onlyBestSellers ||
    query.trim() !== '';

  const headingLabel =
    activeCategory === 'All tech' && !hasFilters
      ? 'Recommended for you'
      : activeCategory === 'Great deals'
        ? 'Great deals & December drops'
        : activeCategory === 'All tech'
          ? 'Matching refurbished tech'
          : activeCategory;

  const scrollTrack = (dir: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollBy({
      left: dir * 560,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      id="catalog"
      className="bm-section bm-container"
      aria-labelledby="recommended-heading"
    >
      <div className="bm-section-head">
        <div>
          <h2 id="recommended-heading">{headingLabel}</h2>
        </div>

        <div className="bm-section-right-tools">
          <div className="bm-sort-control">
            <label htmlFor="catalog-sort" className="visually-hidden">
              Sort products
            </label>
            <select
              id="catalog-sort"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
            >
              <option value="popular">Recommended</option>
              <option value="price-asc">Price: Low to high</option>
              <option value="price-desc">Price: High to low</option>
              <option value="savings">Biggest savings</option>
            </select>
          </div>

          <div className="bm-carousel-btns">
            <button
              type="button"
              className="bm-circle-btn"
              onClick={() => scrollTrack(-1)}
              aria-label="Previous recommended items"
            >
              <ChevronLeft size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="bm-circle-btn bm-circle-btn-dark"
              onClick={() => scrollTrack(1)}
              aria-label="Next recommended items"
            >
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div className="bm-filter-bar">
        <div className="bm-brand-pills" role="group" aria-label="Quick filters">
          <button
            type="button"
            className={`bm-chip-filter ${onlyPriceDrop ? 'is-active' : ''}`}
            onClick={onTogglePriceDrop}
            aria-pressed={onlyPriceDrop}
          >
            <Tag size={13} aria-hidden="true" />
            <span>Price drop</span>
          </button>

          <button
            type="button"
            className={`bm-chip-filter ${onlyBestSellers ? 'is-active' : ''}`}
            onClick={onToggleBestSellers}
            aria-pressed={onlyBestSellers}
          >
            <span>Best sellers</span>
          </button>

          <span className="bm-filter-divider" aria-hidden="true" />

          {['All', ...availableBrands].map((brand) => (
            <button
              key={brand}
              type="button"
              className={`bm-chip-filter ${selectedBrand === brand ? 'is-active' : ''}`}
              onClick={() => onSelectBrand(brand)}
              aria-pressed={selectedBrand === brand}
            >
              {brand === 'All' ? 'All brands' : brand}
            </button>
          ))}
        </div>

        <div className="bm-filter-meta">
          {compareIds.length > 0 && (
            <button
              type="button"
              className="bm-compare-inline-btn"
              onClick={onOpenCompareModal}
            >
              <Scale size={14} aria-hidden="true" />
              <span>Compare ({compareIds.length})</span>
            </button>
          )}

          {hasFilters && (
            <button
              type="button"
              className="bm-clear-filters-btn"
              onClick={onClearAllFilters}
            >
              <span>Reset filters</span>
              <X size={13} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {products.length > 0 ? (
        <div ref={trackRef} className="bm-recommended-rail">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isLiked={likedIds.includes(product.id)}
              isCompared={compareIds.includes(product.id)}
              onToggleLike={onToggleLike}
              onToggleCompare={onToggleCompare}
              onOpenProduct={onOpenProduct}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>
      ) : (
        <div className="bm-empty-catalog">
          <Search size={24} aria-hidden="true" />
          <div>
            <h3>No matching devices found</h3>
            <p>
              {query.trim()
                ? `We couldn’t find any matches for “${query.trim()}”.`
                : 'Try adjusting your active category or brand filters.'}
            </p>
          </div>
          <button
            type="button"
            className="bm-btn bm-btn-dark"
            onClick={onClearAllFilters}
          >
            Show all devices
          </button>
        </div>
      )}
    </section>
  );
}
