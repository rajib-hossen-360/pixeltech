import { Music } from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import type { CategorySlug } from '@/data/catalog';

interface TopPartnerBannersProps {
  onOpenTopic: (topic: 'spotify' | 'mobile-plans') => void;
  onSelectCategory: (cat: CategorySlug) => void;
}

export function TopPartnerBanners({
  onOpenTopic,
  onSelectCategory,
}: TopPartnerBannersProps) {
  return (
    <section className="bm-section bm-container bm-partner-duo" aria-label="Partner holiday offers">
      {/* Left: Spotify Premium Promo */}
      <article className="bm-partner-card">
        <div className="bm-partner-visual bm-visual-spotify">
          <div className="bm-gift-ribbon" aria-hidden="true" />
          <img
            src="/products/airpods-pro-2.jpg"
            alt="Refurbished AirPods Pro wrapped as a holiday gift"
            loading="lazy"
          />
        </div>

        <div className="bm-partner-body">
          <div className="bm-lockup-row">
            <BrandMark />
            <span className="bm-lockup-sep" aria-hidden="true">|</span>
            <span className="bm-partner-badge">
              <Music size={14} aria-hidden="true" /> Premium
            </span>
          </div>

          <h3>Holiday hits on us.</h3>
          <p>Wrap up 4 free months of Spotify Premium with whatever you buy.</p>
          <small className="bm-partner-legal">
            Your Spotify code will arrive in your inbox after you place your order. Limited
            eligibility. T&amp;Cs apply.
          </small>

          <button
            type="button"
            className="bm-btn bm-btn-dark bm-btn-sm"
            onClick={() => onOpenTopic('spotify')}
          >
            Turn it up
          </button>
        </div>
      </article>

      {/* Right: Mobile Plans Promo */}
      <article id="mobile-plans" className="bm-partner-card">
        <div className="bm-partner-visual bm-visual-mobile">
          <img
            src="/products/iphone-15-pro.jpg"
            alt="Unlocked refurbished smartphone ready for mobile plans"
            loading="lazy"
          />
        </div>

        <div className="bm-partner-body">
          <div className="bm-carrier-badges" aria-label="Partner wireless carriers">
            <span className="bm-carrier-pill bm-carrier-blue">visible</span>
            <span className="bm-carrier-pill bm-carrier-teal">tello</span>
            <span className="bm-carrier-pill bm-carrier-dark">noble</span>
          </div>

          <h3>The gift that keeps on calling.</h3>
          <p>
            Pair a refurbished phone with a mobile plan for less, only on Back Market.
          </p>

          <div className="bm-partner-actions">
            <button
              type="button"
              className="bm-btn bm-btn-dark bm-btn-sm"
              onClick={() => onOpenTopic('mobile-plans')}
            >
              Learn more
            </button>
            <button
              type="button"
              className="bm-btn bm-btn-ghost bm-btn-sm"
              onClick={() => onSelectCategory('Smartphones')}
            >
              Shop unlocked phones
            </button>
          </div>
        </div>
      </article>
    </section>
  );
}
