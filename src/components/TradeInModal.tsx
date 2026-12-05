import { useMemo, useState } from 'react';
import { CheckCircle2, DollarSign, Truck, X } from 'lucide-react';
import { tradeInModels, type TradeInEstimateModel } from '@/data/catalog';
import { DIALOG_LIGHT_DISMISS, useModalDialog } from '@/utils/useModalDialog';

interface TradeInModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type CosmeticState = 'Flawless' | 'Good' | 'Cracked';

export function TradeInModal({ isOpen, onClose }: TradeInModalProps) {
  const dialogRef = useModalDialog(isOpen, onClose);
  const [category, setCategory] = useState<TradeInEstimateModel['category']>('Smartphone');
  const [modelId, setModelId] = useState('ti-15pm');
  const [powersOn, setPowersOn] = useState(true);
  const [cosmetic, setCosmetic] = useState<CosmeticState>('Good');
  const [quoteLocked, setQuoteLocked] = useState(false);

  const modelsForCat = useMemo(
    () => tradeInModels.filter((m) => m.category === category),
    [category]
  );

  const selectedModel =
    modelsForCat.find((m) => m.id === modelId) ?? modelsForCat[0] ?? tradeInModels[0];

  const handleCategoryChange = (nextCat: TradeInEstimateModel['category']) => {
    setCategory(nextCat);
    const first = tradeInModels.find((m) => m.category === nextCat);
    if (first) setModelId(first.id);
    setQuoteLocked(false);
  };

  const cosmeticMultiplier =
    cosmetic === 'Flawless' ? 1 : cosmetic === 'Good' ? 0.85 : 0.42;
  const powerMultiplier = powersOn ? 1 : 0.35;
  const estimatedCash = Math.max(
    25,
    Math.round(selectedModel.maxCash * cosmeticMultiplier * powerMultiplier)
  );

  return (
    <dialog
      ref={dialogRef}
      className="bm-dialog bm-utility-dialog"
      {...DIALOG_LIGHT_DISMISS}
      aria-labelledby="tradein-modal-title"
    >
      <div className="bm-utility-shell">
        <div className="bm-utility-header">
          <div>
            <p className="bm-eyebrow">Back Market Trade-in</p>
            <h1 id="tradein-modal-title">Get an instant cash offer</h1>
          </div>
          <button
            type="button"
            className="bm-icon-circle"
            onClick={onClose}
            aria-label="Close trade-in estimator"
            autoFocus
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="bm-tradein-form">
          <div className="bm-form-field">
            <span className="bm-label-text">Device category</span>
            <div className="bm-pill-options">
              {(['Smartphone', 'Laptop', 'Tablet', 'Gaming'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`bm-option-pill ${category === cat ? 'is-selected' : ''}`}
                  onClick={() => handleCategoryChange(cat)}
                  aria-pressed={category === cat}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="bm-form-field">
            <label htmlFor="ti-model-select">Select model</label>
            <select
              id="ti-model-select"
              value={selectedModel.id}
              onChange={(e) => {
                setModelId(e.target.value);
                setQuoteLocked(false);
              }}
            >
              {modelsForCat.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} ({m.storages[0]})
                </option>
              ))}
            </select>
          </div>

          <div className="bm-form-field">
            <span className="bm-label-text">Functional status</span>
            <div className="bm-pill-options">
              <button
                type="button"
                className={`bm-option-pill ${powersOn ? 'is-selected' : ''}`}
                onClick={() => {
                  setPowersOn(true);
                  setQuoteLocked(false);
                }}
              >
                Turns on &amp; works normally
              </button>
              <button
                type="button"
                className={`bm-option-pill ${!powersOn ? 'is-selected' : ''}`}
                onClick={() => {
                  setPowersOn(false);
                  setQuoteLocked(false);
                }}
              >
                Has functional issues
              </button>
            </div>
          </div>

          <div className="bm-form-field">
            <span className="bm-label-text">Cosmetic condition</span>
            <div className="bm-pill-options">
              {(['Flawless', 'Good', 'Cracked'] as const).map((state) => (
                <button
                  key={state}
                  type="button"
                  className={`bm-option-pill ${cosmetic === state ? 'is-selected' : ''}`}
                  onClick={() => {
                    setCosmetic(state);
                    setQuoteLocked(false);
                  }}
                >
                  {state}
                </button>
              ))}
            </div>
          </div>

          <div className="bm-quote-result">
            <div>
              <span>Estimated trade-in offer</span>
              <strong>${estimatedCash}.00</strong>
              <small>
                <Truck size={13} aria-hidden="true" /> Free prepaid UPS shipping label included
              </small>
            </div>

            {quoteLocked ? (
              <div className="bm-quote-locked" role="status">
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>Offer locked for 21 days!</span>
              </div>
            ) : (
              <button
                type="button"
                className="bm-btn bm-btn-dark"
                onClick={() => setQuoteLocked(true)}
              >
                <DollarSign size={16} aria-hidden="true" />
                <span>Lock in ${estimatedCash} offer</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}
