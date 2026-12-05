import { Star, X } from 'lucide-react';
import { ProductMedia } from '@/components/ProductMedia';
import type { Product } from '@/data/catalog';
import { DIALOG_LIGHT_DISMISS, useModalDialog } from '@/utils/useModalDialog';

interface CompareModalProps {
  isOpen: boolean;
  products: Product[];
  onClose: () => void;
  onRemoveProduct: (id: number) => void;
  onOpenProduct: (product: Product) => void;
}

export function CompareModal({
  isOpen,
  products,
  onClose,
  onRemoveProduct,
  onOpenProduct,
}: CompareModalProps) {
  const dialogRef = useModalDialog(isOpen, onClose);

  return (
    <dialog
      ref={dialogRef}
      className="bm-dialog bm-compare-dialog"
      {...DIALOG_LIGHT_DISMISS}
      aria-labelledby="compare-modal-title"
    >
      <div className="bm-utility-shell">
        <div className="bm-utility-header">
          <div>
            <p className="bm-eyebrow">Side-by-side comparison</p>
            <h1 id="compare-modal-title">Compare refurbished devices</h1>
          </div>
          <button
            type="button"
            className="bm-icon-circle"
            onClick={onClose}
            aria-label="Close device comparison"
            autoFocus
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {products.length === 0 ? (
          <div className="bm-compare-empty">
            <p>
              Tap the scale icon on up to 3 product cards in the catalog to compare pricing,
              specs, battery guarantees, and savings side by side.
            </p>
            <button type="button" className="bm-btn bm-btn-dark" onClick={onClose}>
              Pick devices to compare
            </button>
          </div>
        ) : (
          <div className="bm-table-scroll">
            <table className="bm-compare-table">
              <caption className="visually-hidden">
                Comparison of selected refurbished tech products
              </caption>
              <thead>
                <tr>
                  <th scope="col">Feature</th>
                  {products.map((p) => (
                    <th scope="col" key={p.id}>
                      <div className="bm-compare-col-head">
                        <ProductMedia
                          src={p.image}
                          alt=""
                          fit={p.imageFit}
                          artKind={p.artKind}
                          colorHex={p.colors[0]?.hex}
                          finishHex={p.colors[0]?.finishHex}
                          size="sm"
                          lazy={false}
                          priority="low"
                        />
                        <strong>{p.name}</strong>
                        <button
                          type="button"
                          className="bm-remove-compare"
                          onClick={() => onRemoveProduct(p.id)}
                        >
                          Remove
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Starting price</th>
                  {products.map((p) => (
                    <td key={p.id}>
                      <strong>${p.basePrice}</strong>{' '}
                      <s className="bm-muted">${p.newPrice}</s>
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row">Customer rating</th>
                  {products.map((p) => (
                    <td key={p.id}>
                      <span className="bm-inline-star">
                        <Star size={13} fill="currentColor" aria-hidden="true" />
                        {p.rating} ({p.reviews.toLocaleString()})
                      </span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row">Processor / Chip</th>
                  {products.map((p) => (
                    <td key={p.id}>{p.specs.chip}</td>
                  ))}
                </tr>
                <tr>
                  <th scope="row">Display / Audio</th>
                  {products.map((p) => (
                    <td key={p.id}>{p.specs.display}</td>
                  ))}
                </tr>
                <tr>
                  <th scope="row">Standout spec</th>
                  {products.map((p) => (
                    <td key={p.id}>{p.specs.highlight}</td>
                  ))}
                </tr>
                <tr>
                  <th scope="row">Warranty &amp; returns</th>
                  {products.map((p) => (
                    <td key={p.id}>1-year warranty · 30-day return</td>
                  ))}
                </tr>
                <tr>
                  <th scope="row">Action</th>
                  {products.map((p) => (
                    <td key={p.id}>
                      <button
                        type="button"
                        className="bm-btn bm-btn-sm bm-btn-dark"
                        onClick={() => {
                          onClose();
                          onOpenProduct(p);
                        }}
                      >
                        Configure
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </dialog>
  );
}
