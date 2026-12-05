import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import { ProductMedia } from '@/components/ProductMedia';
import type { ColorOption, ConditionGrade, Product, StorageOption } from '@/data/catalog';
import { DIALOG_LIGHT_DISMISS, useModalDialog } from '@/utils/useModalDialog';

export interface CartItem {
  configKey: string;
  product: Product;
  conditionGrade: ConditionGrade;
  storage: StorageOption;
  color: ColorOption;
  newBattery: boolean;
  unitPrice: number;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (configKey: string, delta: number) => void;
  onRemoveItem: (configKey: string) => void;
  onClearCart: () => void;
}

const QA_FEE = 5.99;

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const dialogRef = useModalDialog(isOpen, onClose);
  const [promoInput, setPromoInput] = useState('');
  const [appliedCode, setAppliedCode] = useState<'BACK10' | 'EARLY10' | 'HELLO15' | null>(null);
  const [promoError, setPromoError] = useState('');
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [orderId, setOrderId] = useState('');

  // Checkout form fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');

  useEffect(() => {
    if (!isOpen) {
      setStep('bag');
      setPromoError('');
    }
  }, [isOpen]);

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  let discount = 0;
  if (appliedCode === 'BACK10' && subtotal >= 300) discount = 25;
  else if (appliedCode === 'EARLY10') discount = Math.round(subtotal * 0.1 * 100) / 100;
  else if (appliedCode === 'HELLO15') discount = Math.min(15, subtotal);

  const finalTotal = items.length > 0 ? Math.max(0, subtotal - discount + QA_FEE) : 0;

  const handleApplyPromo = (e: FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (code === 'BACK10' || code === 'EARLY10' || code === 'HELLO15') {
      if (code === 'BACK10' && subtotal < 300) {
        setPromoError('BACK10 requires a $300+ subtotal (try EARLY10 or HELLO15).');
        return;
      }
      setAppliedCode(code);
      setPromoError('');
      setPromoInput('');
    } else {
      setPromoError('Invalid code. Try BACK10, EARLY10, or HELLO15.');
    }
  };

  const handleCheckoutSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const generated = `BM-US-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(generated);
    onClearCart();
    setAppliedCode(null);
    setStep('confirmed');
  };

  const handleCloseDrawer = () => {
    if (step === 'confirmed') {
      setStep('bag');
    }
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="bm-dialog bm-drawer-dialog"
      {...DIALOG_LIGHT_DISMISS}
      aria-labelledby="cart-drawer-title"
    >
      <div className="bm-drawer-panel">
        <div className="bm-drawer-header">
          <div>
            <p className="bm-eyebrow">Your Back Market cart</p>
            <h1 id="cart-drawer-title">
              {step === 'confirmed'
                ? 'Order confirmed'
                : `${totalCount} ${totalCount === 1 ? 'item' : 'items'}`}
            </h1>
          </div>
          <button
            type="button"
            className="bm-icon-circle"
            onClick={handleCloseDrawer}
            aria-label="Close shopping cart"
            autoFocus
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {step === 'confirmed' ? (
          <div className="bm-drawer-state">
            <span className="bm-success-ring" aria-hidden="true">
              <BadgeCheck size={32} />
            </span>
            <h2>Thank you, {fullName || 'friend'}!</h2>
            <p>
              Demo order <strong>#{orderId}</strong> is reserved. A confirmation summary would be
              sent to <strong>{email || 'your email'}</strong>.
            </p>
            <button
              type="button"
              className="bm-btn bm-btn-dark"
              onClick={() => {
                setStep('bag');
                onClose();
              }}
            >
              Keep shopping
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="bm-drawer-state">
            <span className="bm-empty-bag-icon" aria-hidden="true">
              <ShoppingBag size={30} />
            </span>
            <h2>Your cart is empty</h2>
            <p>
              Explore certified refurbished phones, laptops, and audio backed by a 1-year warranty.
            </p>
            <button type="button" className="bm-btn bm-btn-dark" onClick={handleCloseDrawer}>
              Browse refurbished tech
            </button>
          </div>
        ) : step === 'checkout' ? (
          <form className="bm-checkout-form" onSubmit={handleCheckoutSubmit}>
            <button
              type="button"
              className="bm-back-step-btn"
              onClick={() => setStep('bag')}
            >
              ← Back to cart ({totalCount})
            </button>

            <div className="bm-form-field">
              <label htmlFor="checkout-name">Full name</label>
              <input
                id="checkout-name"
                name="full_name"
                type="text"
                required
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Jordan Taylor"
              />
            </div>

            <div className="bm-form-field">
              <label htmlFor="checkout-email">Email for order updates</label>
              <input
                id="checkout-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </div>

            <div className="bm-form-field">
              <label htmlFor="checkout-address">US shipping address</label>
              <textarea
                id="checkout-address"
                name="street_address"
                required
                autoComplete="street-address"
                rows={3}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="123 Example Street, Apt 4B, Sample City, XX 00000"
              />
            </div>

            <div className="bm-checkout-summary-box">
              <div><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
              {discount > 0 && (
                <div className="bm-discount-line">
                  <span>Promo ({appliedCode})</span>
                  <span>-${discount.toFixed(2)}</span>
                </div>
              )}
              <div><span>Quality Assurance fee</span><span>${QA_FEE.toFixed(2)}</span></div>
              <div><span>Standard US shipping</span><strong>Free</strong></div>
              <div className="bm-total-line">
                <strong>Total</strong>
                <strong>${finalTotal.toFixed(2)}</strong>
              </div>
            </div>

            <button type="submit" className="bm-btn bm-btn-dark bm-btn-block">
              <span>Place demo order · ${finalTotal.toFixed(2)}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </form>
        ) : (
          <>
            <div className="bm-drawer-items">
              {items.map((item) => (
                <div className="bm-cart-item" key={item.configKey}>
                  <div
                    className="bm-cart-thumb"
                    style={{ backgroundColor: item.color.accentBg }}
                  >
                    <ProductMedia
                      src={item.product.image}
                      alt=""
                      fit={item.product.imageFit}
                      artKind={item.product.artKind}
                      colorHex={item.color.hex}
                      finishHex={item.color.finishHex}
                      size="sm"
                      lazy={false}
                      priority="low"
                    />
                  </div>

                  <div className="bm-cart-info">
                    <strong>{item.product.name}</strong>
                    <span className="bm-cart-meta">
                      {item.conditionGrade} · {item.storage.label} · {item.color.name}
                      {item.newBattery ? ' · New battery' : ''}
                    </span>
                    <div className="bm-cart-row-bottom">
                      <div className="bm-qty-stepper" aria-label={`Quantity for ${item.product.name}`}>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.configKey, -1)}
                          aria-label={`Decrease quantity of ${item.product.name}`}
                        >
                          <Minus size={13} aria-hidden="true" />
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.configKey, 1)}
                          aria-label={`Increase quantity of ${item.product.name}`}
                        >
                          <Plus size={13} aria-hidden="true" />
                        </button>
                      </div>
                      <b>${(item.unitPrice * item.quantity).toFixed(2)}</b>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="bm-remove-item-btn"
                    onClick={() => onRemoveItem(item.configKey)}
                    aria-label={`Remove ${item.product.name} from cart`}
                  >
                    <Trash2 size={15} aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>

            <div className="bm-drawer-footer">
              <form className="bm-promo-form" onSubmit={handleApplyPromo}>
                <Tag size={15} aria-hidden="true" />
                <label htmlFor="cart-promo-code" className="visually-hidden">
                  Promo code
                </label>
                <input
                  id="cart-promo-code"
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Promo code (BACK10 or EARLY10)"
                  autoCorrect="off"
                  autoCapitalize="characters"
                  spellCheck={false}
                />
                <button type="submit">Apply</button>
              </form>
              {promoError && <p className="bm-promo-error" role="alert">{promoError}</p>}

              <div className="bm-cost-breakdown">
                <div><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
                {discount > 0 && (
                  <div className="bm-discount-line">
                    <span>Promo ({appliedCode})</span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div>
                  <span>Quality Assurance fee</span>
                  <span>${QA_FEE.toFixed(2)}</span>
                </div>
                <div>
                  <span>US Standard shipping</span>
                  <span className="bm-free-tag">Free</span>
                </div>
                <div className="bm-total-line">
                  <strong>Estimated total</strong>
                  <strong>${finalTotal.toFixed(2)}</strong>
                </div>
              </div>

              <p className="bm-warranty-note">
                <ShieldCheck size={15} aria-hidden="true" /> 1-year warranty &amp; 30-day
                money-back guarantee included.
              </p>

              <button
                type="button"
                className="bm-btn bm-btn-dark bm-btn-block"
                onClick={() => setStep('checkout')}
              >
                <span>Continue to checkout</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
