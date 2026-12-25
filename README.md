# Digishop (Digital Shop Project)

Proyek e-commerce produk digital full-stack (React + Vite frontend, Express backend).

## Struktur
- `client/` — frontend React (Vite)
- `server/` — backend Express API + data JSON
- `package.json` — skrip untuk menjalankan project dari root

## Menjalankan secara lokal

### 1. Install dependency
```bash
npm run install:all
```

### 2. Jalankan development
Terminal 1 (backend):
```bash
npm run dev:server
```

Terminal 2 (frontend):
```bash
npm run dev:client
```

### Build frontend
```bash
npm run build
```

### Jalankan server (production mode)
```bash
npm run start
```

## Catatan
- `node_modules/` dan `dist/` tidak disertakan di repo (lihat `.gitignore`).
- Data produk/pesanan disimpan di `server/data/`.
