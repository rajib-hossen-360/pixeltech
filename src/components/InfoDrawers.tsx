import { useState, type FormEvent } from 'react';
import { Award, CheckCircle2, Heart, ShieldCheck, X } from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import { ProductMedia } from '@/components/ProductMedia';
import {
  helpFaqs,
  navCategories,
  type CategorySlug,
  type Product,
  type TechJournalArticle,
} from '@/data/catalog';
import { DIALOG_LIGHT_DISMISS, useModalDialog } from '@/utils/useModalDialog';

export function HelpModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const dialogRef = useModalDialog(isOpen, onClose);

  return (
    <dialog
      ref={dialogRef}
      className="bm-dialog bm-utility-dialog"
      {...DIALOG_LIGHT_DISMISS}
      aria-labelledby="help-modal-title"
    >
      <div className="bm-utility-shell">
        <div className="bm-utility-header">
          <div>
            <p className="bm-eyebrow">Back Market Support</p>
            <h1 id="help-modal-title">Help Center &amp; FAQs</h1>
          </div>
          <button
            type="button"
            className="bm-icon-circle"
            onClick={onClose}
            aria-label="Close help center"
            autoFocus
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="bm-faq-list">
          {helpFaqs.map((faq) => (
            <details key={faq.id} open={faq.id === 'warranty'}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>

        <div className="bm-help-note">
          <ShieldCheck size={18} aria-hidden="true" />
          <span>
            Need order assistance? US support is available 7 days a week with Express Replacement
            options inside your Back Market account.
          </span>
        </div>
      </div>
    </dialog>
  );
}

export function ArticleModal({
  article,
  onClose,
}: {
  article: TechJournalArticle | null;
  onClose: () => void;
}) {
  const dialogRef = useModalDialog(Boolean(article), onClose);

  if (!article) {
    return (
      <dialog ref={dialogRef} className="bm-dialog bm-utility-dialog" {...DIALOG_LIGHT_DISMISS} />
    );
  }

  return (
    <dialog
      ref={dialogRef}
      className="bm-dialog bm-utility-dialog"
      {...DIALOG_LIGHT_DISMISS}
      aria-labelledby="article-modal-title"
    >
      <div className="bm-utility-shell">
        <div className="bm-utility-header">
          <div>
            <p className="bm-eyebrow">
              {article.category} · {article.readTime}
            </p>
            <h1 id="article-modal-title">{article.title}</h1>
          </div>
          <button
            type="button"
            className="bm-icon-circle"
            onClick={onClose}
            aria-label="Close article"
            autoFocus
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <img className="bm-article-hero-img" src={article.image} alt={article.imageAlt} />

        <div className="bm-article-content">
          <div className="bm-takeaways-box">
            <strong>Key takeaways</strong>
            <ul>
              {article.takeaways.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
          {article.body.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </div>
      </div>
    </dialog>
  );
}

export function AccountModal({
  isOpen,
  likedProducts,
  onClose,
  onToggleLike,
  onSelectProduct,
}: {
  isOpen: boolean;
  likedProducts: Product[];
  onClose: () => void;
  onToggleLike: (id: number) => void;
  onSelectProduct: (p: Product) => void;
}) {
  const dialogRef = useModalDialog(isOpen, onClose);
  const [signedInEmail, setSignedInEmail] = useState<string | null>(null);
  const [emailInput, setEmailInput] = useState('');

  const handleSignIn = (e: FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setSignedInEmail(emailInput.trim());
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="bm-dialog bm-utility-dialog"
      {...DIALOG_LIGHT_DISMISS}
      aria-labelledby="account-modal-title"
    >
      <div className="bm-utility-shell">
        <div className="bm-utility-header">
          <div>
            <p className="bm-eyebrow">Back Market Account</p>
            <h1 id="account-modal-title">Saved favorites &amp; sign in</h1>
          </div>
          <button
            type="button"
            className="bm-icon-circle"
            onClick={onClose}
            aria-label="Close account modal"
            autoFocus
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="bm-account-section">
          {signedInEmail ? (
            <div className="bm-signed-in-banner">
              <CheckCircle2 size={18} aria-hidden="true" />
              <span>
                Signed in as <strong>{signedInEmail}</strong>
              </span>
              <button type="button" onClick={() => setSignedInEmail(null)}>
                Sign out
              </button>
            </div>
          ) : (
            <form className="bm-signin-form" onSubmit={handleSignIn}>
              <label htmlFor="account-email">Sign in with email (demo)</label>
              <div className="bm-signin-row">
                <input
                  id="account-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="you@example.com"
                />
                <button type="submit" className="bm-btn bm-btn-dark">
                  Continue
                </button>
              </div>
            </form>
          )}
        </div>

        <div className="bm-favorites-block">
          <h2>
            <Heart size={16} aria-hidden="true" /> Saved favorites ({likedProducts.length})
          </h2>
          {likedProducts.length === 0 ? (
            <p className="bm-muted">
              Tap the heart icon on any device to track prices and compare options later.
            </p>
          ) : (
            <ul className="bm-fav-list">
              {likedProducts.map((p) => (
                <li key={p.id} className="bm-fav-item">
                  <ProductMedia
                    src={p.image}
                    alt=""
                    fit={p.imageFit}
                    artKind={p.artKind}
                    size="sm"
                    lazy={false}
                    priority="low"
                  />
                  <div>
                    <strong>{p.name}</strong>
                    <span>From ${p.basePrice}</span>
                  </div>
                  <div className="bm-fav-actions">
                    <button
                      type="button"
                      className="bm-btn bm-btn-sm bm-btn-dark"
                      onClick={() => {
                        onClose();
                        onSelectProduct(p);
                      }}
                    >
                      View
                    </button>
                    <button
                      type="button"
                      className="bm-btn bm-btn-sm bm-btn-ghost"
                      onClick={() => onToggleLike(p.id)}
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </dialog>
  );
}

const infoCopy = {
  about: {
    eyebrow: 'About Back Market',
    title: 'Making refurbished tech the first choice',
    paragraphs: [
      'Founded to fight electronic waste and planned obsolescence, Back Market connects shoppers with vetted electronics refurbishers who test, clean, and certify every device across up to 100 quality points.',
      'Every purchase includes a 1-year warranty and a 30-day return policy (extended until Jan 31 for holiday gifting).',
    ],
  },
  bcorp: {
    eyebrow: 'B Corp Certified',
    title: 'Verified social and environmental accountability',
    paragraphs: [
      'As a Certified B Corporation, Back Market meets rigorous verified standards of social and environmental performance, public transparency, and legal accountability.',
      'Choosing refurbished extends device lifespans and cuts manufacturing carbon emissions by up to 80%.',
    ],
  },
  privacy: {
    eyebrow: 'Privacy & Cookies',
    title: 'Your data & cookie preferences',
    paragraphs: [
      'In this storefront clone, your favorites, comparison picks, and shopping cart stay strictly in your browser session with zero external tracking.',
    ],
  },
  terms: {
    eyebrow: 'Law and order',
    title: 'Marketplace & Trade-in Terms',
    paragraphs: [
      'All refurbished items include a 12-month limited hardware warranty and 30-day return period. Trade-in valuations are locked for 21 days upon quote confirmation.',
    ],
  },
  business: {
    eyebrow: 'Back Market for Business',
    title: 'Equip your team with certified refurbished fleets',
    paragraphs: [
      'Save up to 50% on MacBooks, ThinkPads, iPhones, and iPads for your company with dedicated account support, bulk invoicing, and 1-year warranty protection.',
    ],
  },
  spotify: {
    eyebrow: 'Back Market | Spotify Premium',
    title: '4 free months of Spotify Premium with your purchase',
    paragraphs: [
      'When you complete an eligible refurbished tech order on Back Market US, your unique 4-month Spotify Premium redemption code arrives straight in your order confirmation email.',
    ],
  },
  'mobile-plans': {
    eyebrow: 'Back Market Mobile Plans',
    title: 'Pair an unlocked phone with Visible, Tello, or Noble',
    paragraphs: [
      'All unlocked smartphones on Back Market work seamlessly with leading US eSIM & physical SIM plans from Visible, Tello, Noble, AT&T, Verizon, and T-Mobile.',
    ],
  },
  summit: {
    eyebrow: 'Back Market Slow Tech Summit',
    title: 'Inside this year’s circular tech gathering',
    paragraphs: [
      'Engineers, right-to-repair advocates, and refurbishers came together to design longer-lasting hardware, standardized battery replacements, and modular electronics.',
    ],
  },
  'plastic-cat': {
    eyebrow: 'Tribeca 2026 Official Selection',
    title: 'Silly Little Plastic Cat — Short Documentary',
    paragraphs: [
      'An investigative short exploring what happens to discarded gadgets, micro-plastics, and why extending the life of a single phone or laptop keeps e-waste out of landfills.',
    ],
  },
  repair: {
    eyebrow: 'Repair DIY',
    title: 'Keep your tech running stronger for longer',
    paragraphs: [
      'Explore guided teardown checklists, battery health care tips, and authentic spare parts insights so your smartphone, laptop, or appliance lasts years longer.',
    ],
  },
  'app-download': {
    eyebrow: 'Back Market Mobile App',
    title: 'Track flash deals & trade-ins on iOS and Android',
    paragraphs: [
      'Get instant price-drop alerts, manage your BackUp protection plan, and lock in trade-in payouts right from the Back Market app on Google Play and the App Store.',
    ],
  },
} as const;

export type InfoTopicKey = keyof typeof infoCopy;

export function InfoTopicModal({
  topic,
  onClose,
}: {
  topic: InfoTopicKey | null;
  onClose: () => void;
}) {
  const dialogRef = useModalDialog(Boolean(topic), onClose);
  if (!topic) {
    return (
      <dialog ref={dialogRef} className="bm-dialog bm-utility-dialog" {...DIALOG_LIGHT_DISMISS} />
    );
  }

  const content = infoCopy[topic];
  return (
    <dialog
      ref={dialogRef}
      className="bm-dialog bm-utility-dialog"
      {...DIALOG_LIGHT_DISMISS}
      aria-labelledby="info-modal-title"
    >
      <div className="bm-utility-shell">
        <div className="bm-utility-header">
          <div>
            <p className="bm-eyebrow">{content.eyebrow}</p>
            <h1 id="info-modal-title">{content.title}</h1>
          </div>
          <button
            type="button"
            className="bm-icon-circle"
            onClick={onClose}
            aria-label="Close dialog"
            autoFocus
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="bm-article-content">
          {topic === 'bcorp' && (
            <div className="bm-bcorp-highlight">
              <Award size={24} aria-hidden="true" />
              <span>Certified Circular Economy Marketplace</span>
            </div>
          )}
          {content.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </dialog>
  );
}

export function MobileNavDialog({
  isOpen,
  activeCategory,
  onClose,
  onSelectCategory,
  onOpenTradeIn,
  onOpenHelp,
  onOpenAccount,
}: {
  isOpen: boolean;
  activeCategory: CategorySlug;
  onClose: () => void;
  onSelectCategory: (cat: CategorySlug) => void;
  onOpenTradeIn: () => void;
  onOpenHelp: () => void;
  onOpenAccount: () => void;
}) {
  const dialogRef = useModalDialog(isOpen, onClose);

  return (
    <dialog
      ref={dialogRef}
      className="bm-dialog bm-nav-drawer"
      {...DIALOG_LIGHT_DISMISS}
      aria-label="Mobile navigation menu"
    >
      <div className="bm-nav-sheet">
        <div className="bm-nav-sheet-head">
          <BrandMark />
          <button
            type="button"
            className="bm-icon-circle"
            onClick={onClose}
            aria-label="Close navigation menu"
            autoFocus
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="bm-nav-sheet-body">
          <p className="bm-eyebrow">Shop categories</p>
          <ul className="bm-mobile-cat-list">
            {navCategories.map((cat) => (
              <li key={cat}>
                <button
                  type="button"
                  className={activeCategory === cat ? 'is-active' : ''}
                  onClick={() => {
                    onSelectCategory(cat);
                    onClose();
                  }}
                >
                  <span>{cat}</span>
                </button>
              </li>
            ))}
          </ul>

          <div className="bm-mobile-shortcuts">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenTradeIn();
              }}
            >
              Trade-in estimator
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenHelp();
              }}
            >
              Help Center &amp; Warranty
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenAccount();
              }}
            >
              Saved favorites &amp; Account
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
