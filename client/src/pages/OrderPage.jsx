import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { formatRp, waLink, orderWhatsAppMessage } from '../utils';

export default function OrderPage() {
  const { id } = useParams();
  const location = useLocation();
  const [order, setOrder] = useState(location.state?.order || null);
  const [loading, setLoading] = useState(!location.state?.order);
  const [error, setError] = useState('');

  useEffect(() => {
    if (order) return;
    let ignore = false;
    async function load() {
      setLoading(true);
      setError('');
      try {
        const res = await fetch(`/api/orders/${id}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Pesanan tidak ditemukan');
        if (!ignore) setOrder(data);
      } catch (e) {
        if (!ignore) setError(e.message || 'Gagal memuat pesanan');
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => { ignore = true; };
  }, [id, order]);

  if (loading) {
    return <section className="section page-section"><div className="container"><div className="loading"><div className="spinner"></div><p>Memuat pesanan...</p></div></div></section>;
  }

  if (error || !order) {
    return (
      <section className="section page-section">
        <div className="container">
          <div className="empty">
            <p>{error || 'Pesanan tidak ditemukan.'}</p>
            <Link className="btn btn-primary btn-sm" to="/produk" style={{ marginTop: 12 }}>Ke Produk</Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section page-section">
      <div className="container">
        <div className="order-success-page">
          <div className="success-icon">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
          </div>
          <p className="eyebrow">Pesanan Dibuat</p>
          <h1>Pesanan Berhasil Dibuat!</h1>
          <p className="section-lead">Simpan ID pesanan kamu dan konfirmasi via WhatsApp agar pesanan cepat diproses.</p>

          <div className="order-id-box">
            <span>ID Pesanan</span>
            <strong>{order.id}</strong>
          </div>

          <div className="order-detail-card">
            <div className="order-detail-grid">
              <div><span className="label">Nama</span><strong>{order.customer?.name}</strong></div>
              <div><span className="label">Email</span><strong>{order.customer?.email}</strong></div>
              <div><span className="label">WhatsApp</span><strong>{order.customer?.whatsapp}</strong></div>
              <div><span className="label">Pembayaran</span><strong>{order.paymentMethod}</strong></div>
            </div>

            <div className="order-summary">
              {order.items.map((it, idx) => (
                <div className="summary-row" key={it.productId || idx}>
                  <span>{it.name} × {it.qty}</span>
                  <span>{formatRp(it.subtotal)}</span>
                </div>
              ))}
              <div className="summary-row total">
                <span>Total</span>
                <strong>{formatRp(order.total)}</strong>
              </div>
            </div>
          </div>

          <div className="order-actions">
            <a className="btn btn-wa" href={waLink(orderWhatsAppMessage(order))} target="_blank" rel="noreferrer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style={{marginRight:8}}><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
              Konfirmasi Pesanan via WhatsApp
            </a>
            <Link className="btn btn-outline" to="/produk">Belanja Lagi</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
