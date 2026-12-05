import { Heart, Info, Plus, Scale, Star } from 'lucide-react';
import { ProductMedia } from '@/components/ProductMedia';
import type { Product } from '@/data/catalog';

interface ProductCardProps {
  product: Product;
  isLiked: boolean;
  isCompared: boolean;
  onToggleLike: (id: number) => void;
  onToggleCompare: (id: number) => void;
  onOpenProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export function ProductCard({
  product,
  isLiked,
  isCompared,
  onToggleLike,
  onToggleCompare,
  onOpenProduct,
  onQuickAdd,
}: ProductCardProps) {
  const defaultColor = product.colors[0];
  const savingsAmount = Math.max(0, product.newPrice - product.basePrice);
  const wholeDollars = Math.floor(product.basePrice);

  return (
    <article className="bm-product-card">
      <div className="bm-product-stage">
        <div className="bm-card-top-actions">
          <button
            type="button"
            className={`bm-icon-circle ${isCompared ? 'is-selected' : ''}`}
            onClick={() => onToggleCompare(product.id)}
            aria-pressed={isCompared}
            aria-label={
              isCompared
                ? `Remove ${product.name} from device comparison`
                : `Compare ${product.name}`
            }
            title="Compare device"
          >
            <Scale size={14} aria-hidden="true" />
          </button>

          <button
            type="button"
            className={`bm-icon-circle ${isLiked ? 'is-liked' : ''}`}
            onClick={() => onToggleLike(product.id)}
            aria-pressed={isLiked}
            aria-label={
              isLiked
                ? `Remove ${product.name} from favorites`
                : `Save ${product.name} to favorites`
            }
          >
            <Heart
              size={14}
              fill={isLiked ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
          </button>
        </div>

        <button
          type="button"
          className="bm-stage-trigger"
          onClick={() => onOpenProduct(product)}
          aria-label={`View options for ${product.name}`}
        >
          <ProductMedia
            src={product.image}
            alt=""
            fit={product.imageFit}
            artKind={product.artKind}
            colorHex={defaultColor?.hex}
            finishHex={defaultColor?.finishHex}
            size="md"
          />
        </button>
      </div>

      <div className="bm-product-body">
        {product.dealTag && (
          <span className="bm-deal-mint-pill">
            <span className="bm-deal-dot" aria-hidden="true" />
            {product.dealTag}
          </span>
        )}

        <h3 className="bm-product-title">
          <button
            type="button"
            className="bm-card-title-btn"
            onClick={() => onOpenProduct(product)}
          >
            {product.name}
          </button>
        </h3>

        <p className="bm-product-spec-line">{product.subtitleSpec}</p>

        <div className="bm-rating-line">
          <span className="bm-stars-inline" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={11} fill="currentColor" />
            ))}
          </span>
          <strong>{product.rating.toFixed(1)}/5</strong>
          <span>({product.reviews.toLocaleString()})</span>
        </div>

        <div className="bm-price-stack">
          <div className="bm-price-sup">
            <strong>${wholeDollars}</strong>
            <sup>00</sup>
          </div>
          <span className="bm-save-green">Save ${savingsAmount.toFixed(2)}</span>
          <span className="bm-lowest-price">
            Last lowest price : ${product.lastLowestPrice.toFixed(2)}{' '}
            <Info size={11} aria-hidden="true" />
          </span>
        </div>

        <button
          type="button"
          className="bm-add-outline-btn"
          onClick={() => onQuickAdd(product)}
        >
          <Plus size={14} aria-hidden="true" />
          <span>Add to cart</span>
        </button>
      </div>
    </article>
  );
}
