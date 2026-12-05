import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { ProductMedia } from '@/components/ProductMedia';
import type { Product } from '@/data/catalog';

interface DealsCarouselProps {
  deals: Product[];
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export function DealsCarousel({ deals, onSelectProduct, onQuickAdd }: DealsCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [announcement, setAnnouncement] = useState('');

  const syncFromScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track || track.children.length === 0) return;

    const firstChild = track.children[0] as HTMLElement;
    const stepWidth = firstChild.offsetWidth + 16;
    const nextIdx = Math.min(
      deals.length - 1,
      Math.max(0, Math.round(track.scrollLeft / stepWidth))
    );

    setActiveIndex((prev) => {
      if (prev !== nextIdx) {
        setAnnouncement(`Deal ${nextIdx + 1} of ${deals.length}: ${deals[nextIdx].name}`);
      }
      return nextIdx;
    });
  }, [deals]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let timer: number | undefined;
    const onScrollEnd = () => syncFromScroll();
    const onScrollFallback = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(syncFromScroll, 120);
    };

    if ('onscrollend' in window) {
      track.addEventListener('scrollend', onScrollEnd);
      return () => track.removeEventListener('scrollend', onScrollEnd);
    }

    track.addEventListener('scroll', onScrollFallback, { passive: true });
    return () => {
      track.removeEventListener('scroll', onScrollFallback);
      window.clearTimeout(timer);
    };
  }, [syncFromScroll]);

  const scrollTrack = (direction: 'previous' | 'next') => {
    const track = trackRef.current;
    if (!track || track.children.length === 0) return;

    const cardWidth = (track.children[0] as HTMLElement).offsetWidth + 16;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const delta = direction === 'next' ? cardWidth * 2 : -cardWidth * 2;

    if (direction === 'previous' && track.scrollLeft <= 8) {
      track.scrollTo({
        left: track.scrollWidth,
        behavior: prefersReduced ? 'auto' : 'smooth',
      });
      return;
    }

    if (
      direction === 'next' &&
      track.scrollLeft + track.clientWidth >= track.scrollWidth - 8
    ) {
      track.scrollTo({ left: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
      return;
    }

    track.scrollBy({
      left: delta,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      className="bm-section bm-container"
      aria-roledescription="carousel"
      aria-label="Hot drops and featured refurbished deals"
    >
      <div className="bm-section-head">
        <div>
          <p className="bm-eyebrow bm-eyebrow-hot">
            Hot drops &amp; flash deals
          </p>
          <h2>Refurbished bestsellers with up to 55% off</h2>
        </div>

        <div className="bm-carousel-btns">
          <button
            type="button"
            className="bm-circle-btn"
            onClick={() => scrollTrack('previous')}
            aria-label="Previous deals"
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="bm-circle-btn"
            onClick={() => scrollTrack('next')}
            aria-label="Next deals"
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="bm-carousel-track"
        tabIndex={0}
        role="group"
        aria-label="Trending deals slides"
      >
        {deals.map((deal, idx) => {
          const savingPct = Math.round(((deal.newPrice - deal.basePrice) / deal.newPrice) * 100);
          const defaultColor = deal.colors[0];

          return (
            <article
              key={deal.id}
              className="bm-deal-slide"
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} of ${deals.length}: ${deal.name}`}
            >
              <div
                className="bm-deal-visual"
                style={{ backgroundColor: defaultColor?.accentBg ?? '#f2f3f0' }}
              >
                <span className="bm-saving-pill bm-deal-saving-tag">Save {savingPct}%</span>
                <ProductMedia
                  src={deal.image}
                  alt={deal.name}
                  fit={deal.imageFit}
                  artKind={deal.artKind}
                  colorHex={defaultColor?.hex}
                  finishHex={defaultColor?.finishHex}
                  size="md"
                />
              </div>

              <div className="bm-deal-body">
                <div className="bm-deal-rating">
                  <Star size={12} fill="currentColor" aria-hidden="true" />
                  <span>{deal.rating}</span>
                  <span className="bm-muted">({deal.reviews.toLocaleString()})</span>
                </div>

                <h3>
                  <button
                    type="button"
                    className="bm-card-title-btn"
                    onClick={() => onSelectProduct(deal)}
                  >
                    {deal.name}
                  </button>
                </h3>
                <p className="bm-deal-sub">
                  {deal.storages[0]?.label} · {deal.carrierNote ?? '1-year warranty'}
                </p>

                <div className="bm-price-row">
                  <strong>${deal.basePrice.toFixed(2)}</strong>
                  <s>${deal.newPrice.toFixed(2)}</s>
                </div>

                <div className="bm-deal-actions">
                  <button
                    type="button"
                    className="bm-btn bm-btn-sm bm-btn-dark"
                    onClick={() => onSelectProduct(deal)}
                  >
                    Configure
                  </button>
                  <button
                    type="button"
                    className="bm-btn bm-btn-sm bm-btn-ghost"
                    onClick={() => onQuickAdd(deal)}
                  >
                    Quick add
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="bm-carousel-dots" aria-hidden="true">
        {deals.map((deal, idx) => (
          <span
            key={deal.id}
            className={`bm-dot ${idx === activeIndex ? 'is-active' : ''}`}
          />
        ))}
      </div>

      <p className="visually-hidden" role="status" aria-live="polite">
        {announcement}
      </p>
    </section>
  );
}
