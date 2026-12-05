import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ProductMedia } from '@/components/ProductMedia';
import { categoryTiles, type CategorySlug } from '@/data/catalog';

interface CategoryStripProps {
  onSelectCategory: (cat: CategorySlug, brand?: string) => void;
}

export function CategoryStrip({ onSelectCategory }: CategoryStripProps) {
  const rowRef = useRef<HTMLDivElement>(null);

  const scrollRow = (dir: -1 | 1) => {
    const el = rowRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({
      left: dir * 320,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      id="most-wanted"
      className="bm-section bm-container"
      aria-labelledby="most-wanted-heading"
    >
      <div className="bm-section-head">
        <h2 id="most-wanted-heading">Shop our most wanted</h2>
        <div className="bm-carousel-btns">
          <button
            type="button"
            className="bm-circle-btn"
            onClick={() => scrollRow(-1)}
            aria-label="Scroll categories left"
          >
            <ChevronLeft size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="bm-circle-btn bm-circle-btn-dark"
            onClick={() => scrollRow(1)}
            aria-label="Scroll categories right"
          >
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div ref={rowRef} className="bm-wanted-row">
        {categoryTiles.map((tile) => (
          <button
            key={tile.label}
            type="button"
            className="bm-wanted-card"
            onClick={() => onSelectCategory(tile.category, tile.brandFilter)}
          >
            <div className={`bm-wanted-box ${tile.isFlashDeal ? 'is-flash' : ''}`}>
              {tile.isFlashDeal ? (
                <div className="bm-flash-stencil" aria-hidden="true">
                  <span>FLASH</span>
                  <span>DEAL</span>
                </div>
              ) : (
                <ProductMedia
                  src={tile.image}
                  alt=""
                  fit={tile.imageFit}
                  artKind={tile.artKind}
                  size="sm"
                />
              )}
            </div>
            <span className="bm-wanted-label">{tile.label}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
