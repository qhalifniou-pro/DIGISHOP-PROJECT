import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { STORE_NAME, STORE_TAGLINE } from '../config';
import { formatRp, waLink, generalWaText } from '../utils';
import { useCart } from '../cart';

export default function HomePage() {
  const [featured, setFeatured] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    let ignore = false;
    fetch('/api/products')
      .then((r) => r.json())
      .then((d) => { if (!ignore) setFeatured((d.products || []).slice(0, 3)); })
      .catch(() => {});
    return () => { ignore = true; };
  }, []);

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">Toko Produk Digital Terpercaya</p>
            <h1>Jual Beli Produk Digital <span className="accent">Mudah & Cepat</span></h1>
            <p className="hero-lead">
              {STORE_TAGLINE}. Temukan template, e-book, aset desain, source code, dan lainnya. 
              Bayar, konfirmasi, file langsung dikirim.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" to="/produk">Lihat Produk</Link>
              <a className="btn btn-outline" href={waLink(generalWaText())} target="_blank" rel="noreferrer">
                Chat WhatsApp
              </a>
            </div>
            <div className="hero-stats">
              <div><strong>100%</strong><span>Digital</span></div>
              <div><strong>Cepat</strong><span>Proses</span></div>
              <div><strong>Aman</strong><span>Terpercaya</span></div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-card-mock">
              <div className="mock-top">
                <span className="dot red"></span><span className="dot yellow"></span><span className="dot green"></span>
              </div>
              <div className="mock-body">
                <div className="mock-icon">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                </div>
                <h3>Produk Digital Siap Pakai</h3>
                <p>Download langsung setelah pembayaran dikonfirmasi</p>
                <div className="mock-pills">
                  <span>Template</span><span>E-Book</span><span>Aset</span><span>Code</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <div className="features-grid">
            <div className="feature">
              <div className="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
              </div>
              <div>
                <h4>Proses Cepat</h4>
                <p>Pesan, bayar, dan terima file digital dengan cepat.</p>
              </div>
            </div>
            <div className="feature">
              <div className="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              </div>
              <div>
                <h4>Aman & Terpercaya</h4>
                <p>Transaksi jelas dengan konfirmasi langsung via WhatsApp.</p>
              </div>
            </div>
            <div className="feature">
              <div className="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              </div>
              <div>
                <h4>Support Responsif</h4>
                <p>Ada pertanyaan? Hubungi kami langsung lewat WhatsApp.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Pilihan Populer</p>
              <h2>Produk Unggulan</h2>
              <p className="section-lead">Beberapa produk digital favorit pelanggan.</p>
            </div>
            <Link className="btn btn-outline" to="/produk">Lihat Semua Produk</Link>
          </div>

          {featured.length > 0 ? (
            <div className="products-grid">
              {featured.map((p) => (
                <article className="product-card" key={p.id}>
                  <Link className="product-media" to={`/produk/${p.id}`} aria-label={`Lihat detail ${p.name}`}>
                    <img src={p.image} alt={p.name} loading="lazy" />
                    {p.badge && <span className="badge">{p.badge}</span>}
                    <span className="category-chip">{p.category}</span>
                  </Link>
                  <div className="product-body">
                    <h3 className="product-name"><Link to={`/produk/${p.id}`}>{p.name}</Link></h3>
                    <p className="product-desc">{p.description}</p>
                    <div className="product-bottom">
                      <div className="price-wrap">
                        <span className="price">{formatRp(p.price)}</span>
                        {p.originalPrice > p.price && <span className="price-old">{formatRp(p.originalPrice)}</span>}
                      </div>
                      <button className="btn btn-primary btn-sm" onClick={() => addToCart(p)}>+ Keranjang</button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty">
              <p>Memuat produk unggulan...</p>
              <p className="muted">Jika tidak muncul, pastikan server API berjalan.</p>
            </div>
          )}
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head center">
            <p className="eyebrow">Cara Order</p>
            <h2>3 Langkah Mudah</h2>
          </div>
          <div className="steps">
            <div className="step">
              <div className="step-num">1</div>
              <h4>Pilih Produk</h4>
              <p>Pilih produk digital yang kamu butuhkan dan masukkan ke keranjang.</p>
            </div>
            <div className="step">
              <div className="step-num">2</div>
              <h4>Checkout & Konfirmasi</h4>
              <p>Isi data pesanan lalu konfirmasi pembayaran melalui WhatsApp.</p>
            </div>
            <div className="step">
              <div className="step-num">3</div>
              <h4>Terima File</h4>
              <p>Setelah pembayaran dikonfirmasi, file digital dikirim ke kamu.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container cta-banner">
          <div>
            <p className="eyebrow">Butuh Bantuan?</p>
            <h2>Punya pertanyaan sebelum beli?</h2>
            <p className="section-lead">Tanya dulu lewat WhatsApp, kami siap membantu.</p>
          </div>
          <Link className="btn btn-primary" to="/kontak">Hubungi Kami</Link>
        </div>
      </section>
    </>
  );
}
