import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../cart';
import { formatRp } from '../utils';

export default function CartPage() {
  const { cart, cartTotal, updateQty, removeFromCart } = useCart();
  const navigate = useNavigate();

  return (
    <section className="section page-section">
      <div className="container">
        <div className="page-head">
          <p className="eyebrow">Belanja</p>
          <h1>Keranjang Belanja</h1>
          <p className="section-lead">Periksa produk yang kamu pilih sebelum checkout.</p>
        </div>

        {cart.length === 0 ? (
          <div className="empty-cart-page">
            <div className="empty-cart-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
            </div>
            <h3>Keranjang kamu masih kosong</h3>
            <p className="muted">Yuk, pilih produk digital yang kamu butuhkan.</p>
            <Link className="btn btn-primary" to="/produk">Lihat Produk</Link>
          </div>
        ) : (
          <div className="cart-layout">
            <div className="cart-list-card">
              <div className="cart-list-head">
                <span>Produk</span>
                <span className="hide-mobile">Subtotal</span>
              </div>
              <div className="cart-items">
                {cart.map((item) => (
                  <div className="cart-item" key={item.productId}>
                    <img src={item.image} alt={item.name} className="cart-item-img" />
                    <div className="cart-item-info">
                      <div className="cart-item-top">
                        <div>
                          <h4><Link to={`/produk/${item.productId}`}>{item.name}</Link></h4>
                          <p className="cart-item-price">{formatRp(item.price)}</p>
                        </div>
                        <button className="remove-btn" onClick={() => removeFromCart(item.productId)} aria-label="Hapus">×</button>
                      </div>
                      <div className="cart-item-bottom">
                        <div className="qty">
                          <button onClick={() => updateQty(item.productId, -1)} aria-label="Kurangi">−</button>
                          <span>{item.qty}</span>
                          <button onClick={() => updateQty(item.productId, 1)} aria-label="Tambah">+</button>
                        </div>
                        <span className="cart-item-sub">{formatRp(item.price * item.qty)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="cart-summary-card">
              <h3>Ringkasan Belanja</h3>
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
              <button className="btn btn-primary btn-block" onClick={() => navigate('/checkout')}>Lanjut ke Checkout</button>
              <Link className="btn btn-ghost btn-block" to="/produk">Tambah Produk Lain</Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
