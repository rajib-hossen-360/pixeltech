import { type CategorySlug } from '@/data/catalog';

interface HeroSectionProps {
  onShopCategory: (cat: CategorySlug) => void;
}

export function HeroSection({ onShopCategory }: HeroSectionProps) {
  return (
    <section className="bm-hero" aria-label="Holiday tech deals promotion">
      <div className="bm-container bm-hero-grid">
        <div className="bm-hero-copy">
          <h1>
            Blow their minds,
            <br />
            for less.
          </h1>

          <p className="bm-hero-lead">
            Gift all the tech they keep asking for, for way less than new.
          </p>

          <button
            type="button"
            className="bm-btn bm-btn-dark bm-hero-cta"
            onClick={() => onShopCategory('Great deals')}
          >
            Take the hint
          </button>
        </div>

        <div className="bm-hero-mosaic" aria-hidden="true">
          <div className="bm-mosaic-ribbon" />
          <div className="bm-mosaic-col bm-mosaic-col-a">
            <div className="bm-mosaic-tile bm-tile-mint">
              <img src="/products/iphone-13.jpg" alt="" />
            </div>
            <div className="bm-mosaic-tile bm-tile-sky">
              <img src="/products/macbook-air-m2.jpg" alt="" />
            </div>
          </div>
          <div className="bm-mosaic-col bm-mosaic-col-b">
            <div className="bm-mosaic-tile bm-tile-lavender">
              <img src="/products/sony-wh-1000xm5.jpg" alt="" />
            </div>
            <div className="bm-mosaic-tile bm-tile-peach">
              <img src="/products/apple-watch-series-9.jpg" alt="" />
            </div>
          </div>
          <div className="bm-mosaic-col bm-mosaic-col-c">
            <div className="bm-mosaic-tile bm-tile-sand">
              <img src="/products/switch-oled.jpg" alt="" />
            </div>
            <div className="bm-mosaic-tile bm-tile-white">
              <img src="/products/ipad-air-5.png" alt="" className="is-contain" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
