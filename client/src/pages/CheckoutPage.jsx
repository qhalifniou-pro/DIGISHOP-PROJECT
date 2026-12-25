import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../cart';
import { formatRp, orderWhatsAppMessage, waLink } from '../utils';

export default function CheckoutPage() {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', whatsapp: '', paymentMethod: 'Transfer Bank', note: '' });
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  async function submitOrder(e) {
    e.preventDefault();
    setFormError('');
    if (cart.length === 0) {
      setFormError('Keranjang kosong. Silakan pilih produk dulu.');
      return;
    }
    if (!form.name.trim() || !form.email.trim() || !form.whatsapp.trim()) {
      setFormError('Nama, email, dan nomor WhatsApp wajib diisi.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer: { name: form.name, email: form.email, whatsapp: form.whatsapp },
          items: cart.map((i) => ({ productId: i.productId, qty: i.qty })),
          paymentMethod: form.paymentMethod,
          note: form.note,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Gagal membuat pesanan');
      clearCart();
      navigate(`/pesanan/${data.order.id}`, { state: { order: data.order } });
    } catch (err) {
      setFormError(err.message || 'Terjadi kesalahan. Coba lagi.');
    } finally {
      setSubmitting(false);
    }
  }

  if (cart.length === 0) {
    return (
      <section className="section page-section">
        <div className="container">
          <div className="page-head">
            <p className="eyebrow">Checkout</p>
            <h1>Checkout</h1>
          </div>
          <div className="empty-cart-page">
            <h3>Keranjang kamu kosong</h3>
            <p className="muted">Tambahkan produk dulu sebelum checkout.</p>
            <Link className="btn btn-primary" to="/produk">Lihat Produk</Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section page-section">
      <div className="container">
        <div className="page-head">
          <p className="eyebrow">Checkout</p>
          <h1>Data Pemesan</h1>
          <p className="section-lead">Lengkapi data di bawah untuk membuat pesanan.</p>
        </div>

        <div className="checkout-page-layout">
          <div className="checkout-main-card">
            {formError && <div className="alert alert-error">{formError}</div>}
            <form className="checkout-form" onSubmit={submitOrder}>
              <label className="field">
                <span>Nama lengkap *</span>
                <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Nama kamu" required />
              </label>
              <label className="field">
                <span>Email *</span>
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="email@contoh.com" required />
              </label>
              <label className="field">
                <span>Nomor WhatsApp *</span>
                <input type="tel" value={form.whatsapp} onChange={(e) => setForm({ ...form, whatsapp: e.target.value })} placeholder="08xxxxxxxxxx" required />
              </label>
              <label className="field">
                <span>Metode Pembayaran</span>
                <select value={form.paymentMethod} onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}>
                  <option>Transfer Bank</option>
                  <option>QRIS</option>
                  <option>E-Wallet (Dana/GoPay/OVO)</option>
                </select>
              </label>
              <label className="field">
                <span>Catatan (opsional)</span>
                <textarea rows="4" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} placeholder="Catatan untuk penjual..." />
              </label>
              <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
                {submitting ? 'Memproses...' : 'Buat Pesanan'}
              </button>
              <p className="form-hint">Setelah pesanan dibuat, kamu akan diarahkan ke halaman konfirmasi untuk menghubungi WhatsApp.</p>
            </form>
          </div>

          <div className="cart-summary-card">
            <h3>Ringkasan Pesanan</h3>
            <div className="summary-items">
              {cart.map((item) => (
                <div className="summary-row" key={item.productId}>
                  <span className="summary-name">{item.name} <small>× {item.qty}</small></span>
                  <span>{formatRp(item.price * item.qty)}</span>
                </div>
              ))}
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <strong>{formatRp(cartTotal)}</strong>
            </div>
            <div className="checkout-note">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
              <span>Produk digital akan dikirim setelah pembayaran dikonfirmasi.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
