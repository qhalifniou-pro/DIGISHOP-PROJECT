import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { STORE_NAME } from '../config';
import { formatRp, waLink } from '../utils';
import { useCart } from '../cart';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;
    async function load() {
      setLoading(true);
      setError('');
      try {
        const res = await fetch(`/api/products/${id}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Produk tidak ditemukan');
        if (!ignore) setProduct(data);
      } catch (e) {
        if (!ignore) setError(e.message || 'Gagal memuat produk');
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => { ignore = true; };
  }, [id]);

  if (loading) {
    return <section className="section page-section"><div className="container"><div className="loading"><div className="spinner"></div><p>Memuat produk...</p></div></div></section>;
  }

  if (error || !product) {
    return (
      <section className="section page-section">
        <div className="container">
          <div className="empty">
            <p>{error || 'Produk tidak ditemukan.'}</p>
            <Link className="btn btn-primary btn-sm" to="/produk" style={{ marginTop: 12 }}>Kembali ke Produk</Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section page-section">
      <div className="container">
        <div className="breadcrumb">
          <Link to="/">Beranda</Link>
          <span>/</span>
          <Link to="/produk">Produk</Link>
          <span>/</span>
          <span className="current">{product.name}</span>
        </div>

        <div className="product-detail">
          <div className="product-detail-media">
            <img src={product.image} alt={product.name} />
          </div>
          <div className="product-detail-body">
            <span className="category-chip static">{product.category}</span>
            {product.badge && <span className="inline-badge">{product.badge}</span>}
            <h1>{product.name}</h1>
            <p className="modal-desc">{product.description}</p>

            <div className="price-wrap large">
              <span className="price">{formatRp(product.price)}</span>
              {product.originalPrice > product.price && <span className="price-old">{formatRp(product.originalPrice)}</span>}
            </div>

            <div className="detail-list">
              <div className="detail-row"><span>Format</span><strong>{product.format}</strong></div>
              <div className="detail-row"><span>Ukuran</span><strong>{product.size}</strong></div>
              <div className="detail-row"><span>Tipe</span><strong>Produk Digital (download)</strong></div>
            </div>

            {product.features && product.features.length > 0 && (
              <div className="feature-list">
                <h4>Yang kamu dapatkan:</h4>
                <ul>
                  {product.features.map((f, i) => (
                    <li key={i}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="modal-actions">
              <button className="btn btn-primary" onClick={() => { addToCart(product); navigate('/keranjang'); }}>
                Tambah ke Keranjang
              </button>
              <a className="btn btn-outline" href={waLink(`Halo ${STORE_NAME}, saya tertarik dengan produk "${product.name}" (${formatRp(product.price)}). Apakah masih tersedia?`)} target="_blank" rel="noreferrer">
                Tanya via WA
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
