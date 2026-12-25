import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { formatRp } from '../utils';
import { useCart } from '../cart';

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(['Semua']);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Semua');
  const [sort, setSort] = useState('featured');
  const { addToCart } = useCart();

  useEffect(() => {
    let ignore = false;
    async function load() {
      setLoading(true);
      setError('');
      try {
        const res = await fetch('/api/products');
        if (!res.ok) throw new Error('Gagal memuat produk');
        const data = await res.json();
        if (!ignore) {
          setProducts(data.products || []);
          setCategories(data.categories || ['Semua']);
        }
      } catch (e) {
        if (!ignore) setError('Tidak bisa terhubung ke server. Pastikan server API sedang berjalan.');
      } finally {
        if (!ignore) setLoading(false);
      }
    }
    load();
    return () => { ignore = true; };
  }, []);

  const filtered = useMemo(() => {
    let list = [...products];
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }
    if (category !== 'Semua') list = list.filter((p) => p.category === category);
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [products, query, category, sort]);

  return (
    <section className="section page-section">
      <div className="container">
        <div className="page-head">
          <p className="eyebrow">Katalog</p>
          <h1>Semua Produk Digital</h1>
          <p className="section-lead">Pilih produk digital yang kamu butuhkan. Klik produk untuk melihat detail.</p>
        </div>

        <div className="toolbar">
          <div className="search-wrap">
            <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input className="search-input" placeholder="Cari produk..." value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          <div className="toolbar-right">
            <select className="select" value={category} onChange={(e) => setCategory(e.target.value)}>
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <select className="select" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="featured">Urutkan: Unggulan</option>
              <option value="price-asc">Harga: Terendah</option>
              <option value="price-desc">Harga: Tertinggi</option>
              <option value="name">Nama: A-Z</option>
            </select>
          </div>
        </div>

        {error && <div className="alert alert-warn"><span>{error}</span></div>}

        {loading ? (
          <div className="loading"><div className="spinner"></div><p>Memuat produk...</p></div>
        ) : filtered.length === 0 ? (
          <div className="empty">
            <p>Produk tidak ditemukan.</p>
            <p className="muted">Coba kata kunci lain atau ubah filter.</p>
          </div>
        ) : (
          <div className="products-grid">
            {filtered.map((p) => (
              <article className="product-card" key={p.id}>
                <Link className="product-media" to={`/produk/${p.id}`} aria-label={`Lihat detail ${p.name}`}>
                  <img src={p.image} alt={p.name} loading="lazy" />
                  {p.badge && <span className="badge">{p.badge}</span>}
                  <span className="category-chip">{p.category}</span>
                </Link>
                <div className="product-body">
                  <h3 className="product-name"><Link to={`/produk/${p.id}`}>{p.name}</Link></h3>
                  <p className="product-desc">{p.description}</p>
                  <div className="product-meta">
                    <span className="meta-item">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                      {p.format}
                    </span>
                  </div>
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
        )}
      </div>
    </section>
  );
}
