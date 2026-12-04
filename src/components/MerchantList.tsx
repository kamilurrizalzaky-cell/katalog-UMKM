import type { Merchant } from '../types/merchant';
import { MerchantCard } from './MerchantCard';

interface MerchantListProps {
  merchants: Merchant[];
}

export function MerchantList({ merchants }: MerchantListProps) {
  if (merchants.length === 0) {
    return (
      <p className="merchant-empty">Belum ada mitra UMKM yang terdaftar.</p>
    );
  }

  const totalMerchants = merchants.length;
  const openMerchantsCount = merchants.filter((m) => m.is_open).length;

  return (
    <div className="merchant-directory">
      <p className="merchant-summary">
        Menampilkan {totalMerchants} mitra ({openMerchantsCount} sedang buka)
      </p>

      <div className="merchant-list">
        {merchants.map((merchant) => (
          <MerchantCard key={merchant.id} merchant={merchant} />
        ))}
      </div>
    </div>
  );
}