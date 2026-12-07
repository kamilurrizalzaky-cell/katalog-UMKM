import type { Merchant, MerchantTier } from '../types/merchant';
import { formatMinOrder } from '../utils/merchantFormat';
import { StatusBadge } from './StatusBadge';


interface MerchantCardProps {
  merchant: Merchant;
}

const TIER_CONFIG: Record<
  MerchantTier,
  { label: string; variant: 'success' | 'warning' | 'neutral' }
> = {
  verified: { label: 'Verified', variant: 'success' },
  unggulan: { label: 'Unggulan', variant: 'warning' },
  reguler: { label: 'Reguler', variant: 'neutral' },
};

export function MerchantCard({ merchant }: MerchantCardProps) {
  const tierInfo = TIER_CONFIG[merchant.tier];
  const cardClassName = merchant.is_open
    ? 'merchant-card'
    : 'merchant-card merchant-closed';

  return (
    <article className={cardClassName}>
      <div className="merchant-card-badges">
        <StatusBadge
          label={merchant.is_open ? 'Buka' : 'Tutup'}
          variant={merchant.is_open ? 'success' : 'danger'}
        />
        <StatusBadge label={tierInfo.label} variant={tierInfo.variant} />
      </div>

      <h3 className="merchant-name">{merchant.name}</h3>
      <p className="merchant-city">{merchant.city}</p>

      <div className="merchant-meta">
        <span className="merchant-rating">⭐ {merchant.rating.toFixed(1)}</span>
        <span className="merchant-min-order">
          {formatMinOrder(merchant.min_order)}
        </span>
      </div>

      {merchant.promo_text && (
        <div className="promo-box">🎁 {merchant.promo_text}</div>
      )}

      <p className="product-sku">
        <small>kode SKU: {merchant.sku}</small>
      </p>
    </article>
  );
}