import { useState, type FormEvent } from 'react';
import { Award, CheckCircle2, Mail, ShieldCheck } from 'lucide-react';
import type { CategorySlug } from '@/data/catalog';

interface FooterProps {
  onSelectCategory: (cat: CategorySlug) => void;
  onOpenTradeIn: () => void;
  onOpenHelp: () => void;
  onOpenCompare: () => void;
  onOpenInfoModal: (
    topic:
      | 'about'
      | 'privacy'
      | 'terms'
      | 'bcorp'
      | 'business'
      | 'app-download'
  ) => void;
}

export function Footer({
  onSelectCategory,
  onOpenTradeIn,
  onOpenHelp,
  onOpenCompare,
  onOpenInfoModal,
}: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    setSubscribedEmail(trimmed);
    setEmail('');
  };

  return (
    <footer className="bm-footer" id="footer">
      <div className="bm-container">
        {/* Newsletter Band matching Back Market US light footer */}
        <div className="bm-footer-newsletter">
          <div className="bm-nl-copy">
            <h2>Stay in the loop with hot drops</h2>
            <p>
              Be the first to know about new arrivals, exclusive deals, and tech news that
              matters.
            </p>
          </div>

          <div className="bm-nl-form-wrap">
            {subscribedEmail ? (
              <div className="bm-nl-success" role="status">
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>
                  Subscribed! Welcome drop alerts will go to <strong>{subscribedEmail}</strong>.
                </span>
              </div>
            ) : (
              <form className="bm-nl-form" onSubmit={handleSubmit}>
                <div className="bm-nl-input-box">
                  <Mail size={16} aria-hidden="true" />
                  <label htmlFor="footer-newsletter-email" className="visually-hidden">
                    Email address
                  </label>
                  <input
                    id="footer-newsletter-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                    aria-describedby="newsletter-error"
                  />
                </div>
                <button type="submit" className="bm-btn bm-btn-dark bm-nl-submit">
                  Sign up
                </button>
                <span id="newsletter-error" className="bm-field-error">
                  Enter a valid email address like you@example.com.
                </span>
              </form>
            )}

            <details className="bm-nl-learn-more">
              <summary>Learn more</summary>
              <p>
                By signing up you agree to receive personalized deals and tech updates.
                Unsubscribe anytime in one click.
              </p>
            </details>
          </div>
        </div>

        {/* 5-Column Sitemap + Certifications */}
        <div className="bm-footer-sitemap">
          <div>
            <h3>About</h3>
            <ul>
              <li><button type="button" onClick={() => onOpenInfoModal('about')}>About us</button></li>
              <li><button type="button" onClick={() => onOpenInfoModal('about')}>Press</button></li>
              <li><a href="#promise">Our impact</a></li>
              <li><button type="button" onClick={() => onOpenInfoModal('about')}>Accessibility statement</button></li>
              <li><button type="button" onClick={() => onOpenInfoModal('about')}>We&apos;re hiring!</button></li>
              <li><a href="#tech-journal">Tech Journal</a></li>
            </ul>
            <div className="bm-social-row" aria-label="Social media">
              <a href="#footer" aria-label="Instagram">IG</a>
              <a href="#footer" aria-label="TikTok">TT</a>
              <a href="#footer" aria-label="YouTube">YT</a>
              <a href="#footer" aria-label="LinkedIn">in</a>
            </div>
          </div>

          <div>
            <h3>Help</h3>
            <ul>
              <li><button type="button" onClick={onOpenHelp}>Contact us</button></li>
              <li><button type="button" onClick={onOpenHelp}>Help Center</button></li>
              <li><button type="button" onClick={onOpenHelp}>Shipping</button></li>
              <li><button type="button" onClick={onOpenHelp}>Returns and refunds</button></li>
            </ul>
          </div>

          <div>
            <h3>Services</h3>
            <ul>
              <li><button type="button" onClick={() => onOpenInfoModal('about')}>Refer a friend</button></li>
              <li><button type="button" onClick={onOpenHelp}>1-year warranty</button></li>
              <li><a href="#services">Protection plan</a></li>
              <li><button type="button" onClick={onOpenTradeIn}>Trade-in</button></li>
              <li><button type="button" onClick={() => onOpenInfoModal('about')}>Student and Educator Offer</button></li>
              <li><button type="button" onClick={() => onOpenInfoModal('about')}>Military program</button></li>
              <li><button type="button" onClick={() => onOpenInfoModal('business')}>Back Market for Business</button></li>
              <li><button type="button" onClick={() => onOpenInfoModal('business')}>Seller portal</button></li>
            </ul>
            <div className="bm-secured-payments">
              <span>Payments 100% secured</span>
              <div className="bm-payment-pills">
                <span>VISA</span>
                <span>MC</span>
                <span>AMEX</span>
                <span>PayPal</span>
                <span>Apple Pay</span>
                <span>Affirm</span>
              </div>
            </div>
          </div>

          <div>
            <h3>Resources</h3>
            <ul>
              <li><a href="#tech-journal">Tech Journal</a></li>
              <li><button type="button" onClick={onOpenCompare}>Compare devices</button></li>
              <li><a href="#reviews">All customer reviews</a></li>
              <li><button type="button" onClick={() => onSelectCategory('Great deals')}>Gift ideas</button></li>
              <li><button type="button" onClick={() => onSelectCategory('Great deals')}>Black Friday</button></li>
            </ul>
          </div>

          <div>
            <h3>Law and order</h3>
            <ul>
              <li><button type="button" onClick={() => onOpenInfoModal('terms')}>Terms of service</button></li>
              <li><button type="button" onClick={() => onOpenInfoModal('terms')}>Trade-in Terms and Conditions</button></li>
              <li><button type="button" onClick={() => onOpenInfoModal('privacy')}>Cookies</button></li>
              <li><button type="button" onClick={() => onOpenInfoModal('privacy')}>Don&apos;t sell or share my personal information</button></li>
              <li><button type="button" onClick={() => onOpenInfoModal('privacy')}>Privacy Policy</button></li>
              <li><button type="button" onClick={() => onOpenInfoModal('terms')}>Report illicit content</button></li>
            </ul>
          </div>

          <div className="bm-cert-column">
            <button
              type="button"
              className="bm-cert-badge"
              onClick={() => onOpenInfoModal('bcorp')}
              aria-label="Certified B Corporation details"
            >
              <span className="bm-b-circle">B</span>
              <div>
                <strong>Certified</strong>
                <span>Corporation</span>
              </div>
            </button>
            <div className="bm-cert-badge">
              <ShieldCheck size={20} aria-hidden="true" />
              <div>
                <strong>BBB</strong>
                <span>Accredited A+</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & App Store Badges */}
        <div className="bm-footer-bottom">
          <span>© 2026 Back Market</span>

          <div className="bm-app-badges">
            <button
              type="button"
              className="bm-store-btn"
              onClick={() => onOpenInfoModal('app-download')}
            >
              <Award size={15} aria-hidden="true" />
              <span>GET IT ON <strong>Google Play</strong></span>
            </button>
            <button
              type="button"
              className="bm-store-btn"
              onClick={() => onOpenInfoModal('app-download')}
            >
              <span>Download on the <strong>App Store</strong></span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
