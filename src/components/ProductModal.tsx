import { useEffect, useState } from 'react';
import {
  BadgeCheck,
  BatteryCharging,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  X,
} from 'lucide-react';
import { ProductMedia } from '@/components/ProductMedia';
import type { ColorOption, ConditionOption, Product, StorageOption } from '@/data/catalog';
import { DIALOG_LIGHT_DISMISS, useModalDialog } from '@/utils/useModalDialog';

export interface SelectedProductConfig {
  product: Product;
  condition: ConditionOption;
  storage: StorageOption;
  color: ColorOption;
  newBattery: boolean;
  unitPrice: number;
}

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (config: SelectedProductConfig) => void;
}

const BATTERY_UPGRADE_PRICE = 29;

export function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const dialogRef = useModalDialog(Boolean(product), onClose);

  const [conditionIdx, setConditionIdx] = useState(1);
  const [storageIdx, setStorageIdx] = useState(0);
  const [colorIdx, setColorIdx] = useState(0);
  const [newBattery, setNewBattery] = useState(false);

  useEffect(() => {
    if (!product) return;
    setConditionIdx(product.conditions.length > 1 ? 1 : 0);
    setStorageIdx(0);
    setColorIdx(0);
    setNewBattery(false);
  }, [product]);

  if (!product) {
    return <dialog ref={dialogRef} className="bm-dialog bm-pdp-dialog" {...DIALOG_LIGHT_DISMISS} />;
  }

  const activeCondition = product.conditions[conditionIdx] ?? product.conditions[0];
  const activeStorage = product.storages[storageIdx] ?? product.storages[0];
  const activeColor = product.colors[colorIdx] ?? product.colors[0];

  const unitPrice =
    product.basePrice +
    activeCondition.priceDelta +
    activeStorage.priceDelta +
    (newBattery && product.batteryUpgradeAvailable ? BATTERY_UPGRADE_PRICE : 0);

  const savings = Math.max(0, product.newPrice - unitPrice);
  const savingPct = Math.round((savings / product.newPrice) * 100);

  return (
    <dialog
      ref={dialogRef}
      className="bm-dialog bm-pdp-dialog"
      {...DIALOG_LIGHT_DISMISS}
      aria-labelledby="pdp-title"
    >
      <div className="bm-pdp-shell">
        <button
          type="button"
          className="bm-modal-close"
          onClick={onClose}
          aria-label="Close product configurator"
          autoFocus
        >
          <X size={18} aria-hidden="true" />
        </button>

        <div
          className="bm-pdp-stage"
          style={{ backgroundColor: activeColor.accentBg }}
        >
          <span className="bm-pdp-brand-chip">{product.brand} · {product.category}</span>
          <ProductMedia
            src={product.image}
            alt={product.name}
            fit={product.imageFit}
            artKind={product.artKind}
            colorHex={activeColor.hex}
            finishHex={activeColor.finishHex}
            size="lg"
            lazy={false}
            priority="low"
          />

          <div className="bm-pdp-seller-box">
            <div>
              <BadgeCheck size={16} aria-hidden="true" />
              <span>
                Refurbished by <strong>{product.seller}</strong> ({product.sellerRating}★)
              </span>
            </div>
            <small>{product.carrierNote ?? '25+ point hardware certified'}</small>
          </div>
        </div>

        <div className="bm-pdp-details">
          <div className="bm-pdp-head">
            <h1 id="pdp-title">{product.name}</h1>
            <div className="bm-rating-line">
              <Star size={14} fill="currentColor" aria-hidden="true" />
              <strong>{product.rating.toFixed(1)}</strong>
              <span>({product.reviews.toLocaleString()} verified reviews)</span>
            </div>
          </div>

          <div className="bm-pdp-price-bar">
            <div className="bm-price-row">
              <strong>${unitPrice.toFixed(2)}</strong>
              <s>${product.newPrice.toFixed(2)}</s>
              {savingPct > 0 && <span className="bm-saving-pill">Save ${savings} ({savingPct}%)</span>}
            </div>
            <span className="bm-installment-note">
              Or 4 interest-free payments of ${(unitPrice / 4).toFixed(2)}
            </span>
          </div>

          {/* 1. Condition selector */}
          <fieldset className="bm-config-group">
            <legend>1. Select cosmetic condition</legend>
            <div className="bm-condition-grid">
              {product.conditions.map((cond, idx) => {
                const condPrice = product.basePrice + cond.priceDelta + activeStorage.priceDelta;
                return (
                  <button
                    key={cond.grade}
                    type="button"
                    className={`bm-choice-card ${idx === conditionIdx ? 'is-selected' : ''}`}
                    onClick={() => setConditionIdx(idx)}
                    aria-pressed={idx === conditionIdx}
                  >
                    <strong>{cond.grade}</strong>
                    <span>${condPrice}</span>
                  </button>
                );
              })}
            </div>
            <div className="bm-condition-notes">
              <p><strong>Body:</strong> {activeCondition.bodyNote}</p>
              <p><strong>Screen:</strong> {activeCondition.screenNote}</p>
              <p><strong>Battery:</strong> {activeCondition.batteryNote}</p>
            </div>
          </fieldset>

          {/* 2. Storage selector */}
          <fieldset className="bm-config-group">
            <legend>2. Storage / Edition</legend>
            <div className="bm-pill-options">
              {product.storages.map((st, idx) => (
                <button
                  key={st.label}
                  type="button"
                  className={`bm-option-pill ${idx === storageIdx ? 'is-selected' : ''}`}
                  onClick={() => setStorageIdx(idx)}
                  aria-pressed={idx === storageIdx}
                >
                  {st.label}
                  {st.priceDelta > 0 ? ` (+$${st.priceDelta})` : ''}
                </button>
              ))}
            </div>
          </fieldset>

          {/* 3. Color selector */}
          <fieldset className="bm-config-group">
            <legend>
              3. Color: <strong>{activeColor.name}</strong>
            </legend>
            <div className="bm-color-options">
              {product.colors.map((clr, idx) => (
                <button
                  key={clr.name}
                  type="button"
                  className={`bm-color-chip ${idx === colorIdx ? 'is-selected' : ''}`}
                  onClick={() => setColorIdx(idx)}
                  aria-pressed={idx === colorIdx}
                  aria-label={clr.name}
                >
                  <span className="bm-color-dot" style={{ backgroundColor: clr.hex }} />
                  <span>{clr.name}</span>
                </button>
              ))}
            </div>
          </fieldset>

          {/* 4. Optional New Battery boost */}
          {product.batteryUpgradeAvailable && (
            <div className="bm-battery-box">
              <label className="bm-battery-toggle" htmlFor="new-battery-check">
                <input
                  id="new-battery-check"
                  type="checkbox"
                  checked={newBattery}
                  onChange={(e) => setNewBattery(e.target.checked)}
                />
                <div>
                  <strong>
                    <BatteryCharging size={15} aria-hidden="true" /> Add brand-new 100% battery
                  </strong>
                  <span>Installed prior to dispatch instead of standard 80%+</span>
                </div>
                <b>+${BATTERY_UPGRADE_PRICE}</b>
              </label>
            </div>
          )}

          <div className="bm-pdp-cta-row">
            <button
              type="button"
              className="bm-btn bm-btn-dark bm-btn-block"
              onClick={() =>
                onAddToCart({
                  product,
                  condition: activeCondition,
                  storage: activeStorage,
                  color: activeColor,
                  newBattery: newBattery && product.batteryUpgradeAvailable,
                  unitPrice,
                })
              }
            >
              <ShoppingBag size={17} aria-hidden="true" />
              <span>Add to cart — ${unitPrice.toFixed(2)}</span>
            </button>
          </div>

          <div className="bm-pdp-perks">
            <span><ShieldCheck size={14} aria-hidden="true" /> 1-year warranty</span>
            <span><RotateCcw size={14} aria-hidden="true" /> 30-day returns</span>
            <span><Truck size={14} aria-hidden="true" /> Free US delivery</span>
          </div>

          <div className="bm-pdp-accordion">
            <details>
              <summary>Technical specifications</summary>
              <dl className="bm-spec-dl">
                <div><dt>Processor</dt><dd>{product.specs.chip}</dd></div>
                <div><dt>Display / Audio</dt><dd>{product.specs.display}</dd></div>
                <div><dt>Key highlight</dt><dd>{product.specs.highlight}</dd></div>
                <div><dt>Connectivity</dt><dd>{product.specs.connectivity}</dd></div>
              </dl>
            </details>
            <details>
              <summary>What comes in the box?</summary>
              <p className="bm-acc-copy">
                Your {product.name} arrives securely packaged in a protective Back Market box with
                a compatible charging cable and 12-month warranty coverage card.
              </p>
            </details>
          </div>
        </div>
      </div>
    </dialog>
  );
}
