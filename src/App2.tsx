import { merchants } from './data/merchants';
import { MerchantList } from './components/MerchantList';

export function App() {
  return (
    <main className="app-container">
      {/* Bagian Daftar Produk yang sudah ada sebelumnya */}

      <section className="merchant-section">
        <h2>Direktori Mitra UMKM</h2>
        <MerchantList merchants={merchants} />
      </section>
    </main>
  );
}

export default App;