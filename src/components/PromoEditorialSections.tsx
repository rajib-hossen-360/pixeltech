import { useRef } from 'react';
import {
  ArrowRight,
  Award,
  BadgeCheck,
  CalendarClock,
  ChevronLeft,
  ChevronRight,
  ListChecks,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import {
  brandPartners,
  customerReviews,
  lifestyleImages,
  pressMentions,
  products,
  serviceCards,
  type CategorySlug,
  type Product,
} from '@/data/catalog';

interface PromoEditorialSectionsProps {
  onSelectCategory: (cat: CategorySlug, brand?: string) => void;
  onSelectBrand: (brand: string) => void;
  onOpenProduct: (product: Product) => void;
  onOpenHelp: () => void;
  onOpenTopic: (topic: 'about' | 'summit' | 'plastic-cat' | 'repair') => void;
}

const promiseItems = [
  { icon: ShieldCheck, text: '1-year warranty' },
  { icon: ListChecks, text: 'Up to 100-point quality inspection' },
  { icon: CalendarClock, text: '30-day return policy extended until Jan 31' },
  { icon: Sparkles, text: 'Professionally refurbished' },
];

export function PromoEditorialSections({
  onSelectCategory,
  onSelectBrand,
  onOpenProduct,
  onOpenHelp,
  onOpenTopic,
}: PromoEditorialSectionsProps) {
  const servicesTrackRef = useRef<HTMLDivElement>(null);
  const reviewsTrackRef = useRef<HTMLDivElement>(null);
  const pressTrackRef = useRef<HTMLDivElement>(null);

  const scrollHorizontal = (el: HTMLDivElement | null, dir: -1 | 1, amount: number) => {
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({
      left: dir * amount,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  const openProductBySlug = (slug: string) => {
    const match = products.find((p) => p.slug === slug);
    if (match) onOpenProduct(match);
  };

  return (
    <>
      {/* 1. Full-Width Pixel Holiday Lime Banner */}
      <section className="bm-section bm-container" aria-label="Google Pixel holiday deal">
        <div className="bm-pixel-banner">
          <div className="bm-pixel-copy">
            <h2>Gift Pixel and save up to $170.</h2>
            <p>
              Take up to $170 off Google Pixel smartphones that fit right under the tree.
            </p>
            <button
              type="button"
              className="bm-btn bm-btn-dark bm-btn-sm"
              onClick={() => onSelectCategory('Smartphones', 'Google')}
            >
              Shop now
            </button>
          </div>

          <div className="bm-pixel-stage">
            <img
              src="/products/pixel-8-pro.jpg"
              alt="Google Pixel 8 Pro refurbished smartphones"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* 2. The Back Market Promise: Refurbished without the risk */}
      <section id="promise" className="bm-section bm-container" aria-labelledby="promise-heading">
        <div className="bm-section-head">
          <h2 id="promise-heading">
            The Back Market Promise: Refurbished without the risk
          </h2>
          <button
            type="button"
            className="bm-btn bm-btn-dark bm-btn-sm"
            onClick={() => onOpenTopic('about')}
          >
            <span>Our commitment</span>
            <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>

        <div className="bm-promise-grid">
          {promiseItems.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.text} className="bm-promise-card">
                <span className="bm-promise-icon" aria-hidden="true">
                  <Icon size={18} />
                </span>
                <p>{item.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Two-Column Gift Headphones & Super Duolingo */}
      <section className="bm-section bm-container bm-partner-duo" aria-label="Seasonal gifts and learning perks">
        <article className="bm-partner-card">
          <div className="bm-partner-visual bm-visual-lilac">
            <img
              src="/products/sony-wh-1000xm5.jpg"
              alt="Refurbished wireless noise-canceling headphones"
              loading="lazy"
            />
          </div>

          <div className="bm-partner-body">
            <h3>Give Mom peace on Earth.</h3>
            <p>Make her Christmas merry, bright, and way quieter.</p>
            <button
              type="button"
              className="bm-btn bm-btn-dark bm-btn-sm"
              onClick={() => onSelectCategory('Audio')}
            >
              Shop AirPods Max &amp; Audio
            </button>
          </div>
        </article>

        <article className="bm-partner-card">
          <div className="bm-partner-visual bm-visual-duolingo">
            <img
              src="/products/macbook-air-m2.jpg"
              alt="Refurbished MacBook Air paired with Super Duolingo"
              loading="lazy"
            />
          </div>

          <div className="bm-partner-body">
            <div className="bm-lockup-row">
              <BrandMark />
              <span className="bm-lockup-sep" aria-hidden="true">·</span>
              <span className="bm-duolingo-wordmark">duolingo</span>
            </div>

            <h3>Merci. Danke. Thank you.</h3>
            <p>
              Pick up your gifts with 1 free month of Super Duolingo when you purchase a laptop
              or tablet.
            </p>
            <button
              type="button"
              className="bm-btn bm-btn-dark bm-btn-sm"
              onClick={() => onSelectCategory('Laptops')}
            >
              Gift now
            </button>
          </div>
        </article>
      </section>

      {/* 4. Three-Column Services (Protect your tech / Repair DIY / Express Replacement) */}
      <section id="services" className="bm-section bm-container" aria-label="Back Market services">
        <div ref={servicesTrackRef} className="bm-services-rail">
          {serviceCards.map((card) => (
            <article key={card.id} className="bm-service-card">
              <div className="bm-service-copy">
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <button
                  type="button"
                  className="bm-btn bm-btn-dark bm-btn-sm"
                  onClick={() => {
                    if (card.action === 'repair') onOpenTopic('repair');
                    else onOpenHelp();
                  }}
                >
                  {card.cta}
                </button>
              </div>
              <div className="bm-service-media">
                <img src={card.image} alt={card.imageAlt} loading="lazy" />
              </div>
            </article>
          ))}
        </div>

        <div className="bm-rail-arrows-right">
          <button
            type="button"
            className="bm-circle-btn"
            onClick={() => scrollHorizontal(servicesTrackRef.current, -1, 360)}
            aria-label="Previous service"
          >
            <ChevronLeft size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="bm-circle-btn bm-circle-btn-dark"
            onClick={() => scrollHorizontal(servicesTrackRef.current, 1, 360)}
            aria-label="Next service"
          >
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* 5. Top Brands, Refurbished (Apple, dyson, NINJA, Shark) */}
      <section className="bm-section bm-container" aria-labelledby="brands-heading">
        <div className="bm-section-head">
          <h2 id="brands-heading">Top brands, refurbished</h2>
        </div>

        <div className="bm-brand-four">
          {brandPartners.map((brand) => (
            <button
              key={brand.name}
              type="button"
              className={`bm-brand-box ${brand.styleClass}`}
              onClick={() => onSelectBrand(brand.name)}
              aria-label={`Shop refurbished ${brand.name}`}
            >
              {brand.name === 'Apple' ? (
                <span className="bm-apple-glyph" aria-label="Apple">
                  
                </span>
              ) : (
                <span>{brand.display}</span>
              )}
            </button>
          ))}
        </div>
      </section>

      {/* 6. Dark Editorial Summit & Tribeca Short Film Cards */}
      <section id="tech-journal" className="bm-section bm-container bm-editorial-duo" aria-label="Back Market stories and events">
        <article className="bm-dark-story-card">
          <img
            src={lifestyleImages.workspace}
            alt="Back Market Slow Tech Summit keynote setup"
            loading="lazy"
          />
          <div className="bm-dark-story-overlay">
            <div className="bm-summit-kicker">
              <span>» Back Market</span>
              <strong>slow tech summit</strong>
            </div>
            <h3>Discover what went down at this year&apos;s event</h3>
            <button
              type="button"
              className="bm-btn bm-btn-white bm-btn-sm"
              onClick={() => onOpenTopic('summit')}
            >
              Find out more
            </button>
          </div>
        </article>

        <article className="bm-dark-story-card">
          <img
            src={lifestyleImages.plasticCat}
            alt="Orange tabby cat from the Silly Little Plastic Cat short documentary"
            loading="lazy"
          />
          <div className="bm-dark-story-overlay">
            <div className="bm-tribeca-laurel">
              <Award size={15} aria-hidden="true" />
              <span>TRIBECA 2026 · OFFICIAL SELECTION</span>
            </div>
            <h3>Silly Little Plastic Cat</h3>
            <p>Behind this peculiar mystery lies a much heavier truth.</p>
            <button
              type="button"
              className="bm-btn bm-btn-white bm-btn-sm"
              onClick={() => onOpenTopic('plastic-cat')}
            >
              Watch now
            </button>
          </div>
        </article>
      </section>

      {/* 7. Customer Photo-Reviews Carousel ("Don't just take our word for it — See what 17M+ people say") */}
      <section id="reviews" className="bm-section bm-container" aria-labelledby="reviews-heading">
        <div className="bm-section-head">
          <h2 id="reviews-heading">
            Don&apos;t just take our word for it — See what 17M+ people say
          </h2>
          <div className="bm-carousel-btns">
            <button
              type="button"
              className="bm-circle-btn"
              onClick={() => scrollHorizontal(reviewsTrackRef.current, -1, 320)}
              aria-label="Previous customer reviews"
            >
              <ChevronLeft size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="bm-circle-btn bm-circle-btn-dark"
              onClick={() => scrollHorizontal(reviewsTrackRef.current, 1, 320)}
              aria-label="Next customer reviews"
            >
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div ref={reviewsTrackRef} className="bm-reviews-rail">
          {customerReviews.map((review) => (
            <article key={review.id} className="bm-photo-review-card">
              <div className="bm-photo-review-visual">
                <img src={review.photo} alt={review.device} loading="lazy" />
                <span className="bm-reviewer-pill">
                  {review.author}{' '}
                  <BadgeCheck size={12} aria-hidden="true" />
                </span>
                <div className="bm-photo-review-quote">
                  <p>{review.quote}</p>
                  <div className="bm-review-stars-line">
                    <span className="bm-stars-inline" aria-hidden="true">
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star key={idx} size={11} fill="currentColor" />
                      ))}
                    </span>
                    <span>{review.rating}/5</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="bm-review-product-foot"
                onClick={() => openProductBySlug(review.productSlug)}
              >
                <img src={review.thumb} alt="" loading="lazy" />
                <span>{review.device}</span>
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* 8. As seen in (WIRED, TIME, Forbes) */}
      <section className="bm-section bm-container bm-press-section" aria-labelledby="press-heading">
        <div className="bm-section-head">
          <h2 id="press-heading">As seen in</h2>
          <div className="bm-carousel-btns">
            <button
              type="button"
              className="bm-circle-btn"
              onClick={() => scrollHorizontal(pressTrackRef.current, -1, 360)}
              aria-label="Previous press quote"
            >
              <ChevronLeft size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="bm-circle-btn bm-circle-btn-dark"
              onClick={() => scrollHorizontal(pressTrackRef.current, 1, 360)}
              aria-label="Next press quote"
            >
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div ref={pressTrackRef} className="bm-press-rail">
          {pressMentions.map((item) => (
            <article key={item.id} className="bm-press-card">
              <div className={`bm-press-logo is-${item.outlet.toLowerCase()}`}>
                {item.outlet}
              </div>
              <p className="bm-press-quote">{item.quote}</p>
              <span className="bm-press-date">{item.date}</span>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
