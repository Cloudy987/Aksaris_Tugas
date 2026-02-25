# Aksaris - Platform Menulis Kreatif Indonesia

Platform menulis dengan sistem prompt yang dirancang untuk meningkatkan minat menulis masyarakat Indonesia.

## 🎯 Fitur Utama

- **Prompt Harian**: Tantangan menulis baru setiap hari dengan kategori Fiksi, Nonfiksi, dan Prosa
- **Editor Menulis**: Editor sederhana dengan statistik real-time (jumlah kata, karakter, waktu menulis)
- **Manajemen Proyek**: Simpan draft dan lanjutkan kapan saja
- **Profil Pengguna**: Kelola tulisan dan draft Anda
- **Banner Inspiratif**: Carousel gambar dengan tema menulis

## 🛠️ Teknologi

- **Frontend**: Vue 3 (Composition API)
- **Router**: Vue Router 4
- **State Management**: Pinia
- **Build Tool**: Vite
- **Database**: Neon PostgreSQL (untuk production)
- **Styling**: Custom CSS dengan CSS Variables

## 📦 Instalasi

1. Install dependencies:
```bash
npm install
```

2. Jalankan development server:
```bash
npm run dev
```

3. Build untuk production:
```bash
npm run build
```

4. Preview production build:
```bash
npm run preview
```

## 🗂️ Struktur Proyek

```
aksaris/
├── src/
│   ├── components/         # Komponen Vue yang reusable
│   │   ├── HeaderComponent.vue
│   │   ├── BannerComponent.vue
│   │   ├── PromptSection.vue
│   │   └── ProjectsSection.vue
│   ├── views/             # Halaman utama
│   │   ├── HomeView.vue
│   │   ├── WriteView.vue
│   │   ├── ProfileView.vue
│   │   └── LoginView.vue
│   ├── router/            # Konfigurasi routing
│   ├── stores/            # Pinia stores untuk state management
│   ├── assets/            # CSS dan aset statis
│   ├── App.vue
│   └── main.js
├── public/
├── index.html
├── vite.config.js
└── package.json
```

## 🎨 Design System

### Warna
- **Primary Orange**: `#E85D30`
- **Primary Blue**: `#2A7A9E`
- **Primary Cyan**: `#4FC3D8`
- **Accent Yellow**: `#E8E534`
- **Accent Purple**: `#A855F7`

### Typography
- **Display Font**: Crimson Pro (serif)
- **Body Font**: Work Sans (sans-serif)

## 🔗 Integrasi Database Neon

Untuk menggunakan Neon PostgreSQL:

1. Buat akun di [Neon](https://neon.tech)

2. Buat database baru

3. Buat file `.env` di root project:
```env
VITE_NEON_DATABASE_URL=your_neon_connection_string
```

4. Buat schema database:
```sql
-- Users table
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  avatar TEXT,
  bio TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Prompts table
CREATE TABLE prompts (
  id SERIAL PRIMARY KEY,
  category VARCHAR(50) NOT NULL,
  text TEXT NOT NULL,
  date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  is_active BOOLEAN DEFAULT true
);

-- Projects/Writings table
CREATE TABLE writings (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  title VARCHAR(255),
  content TEXT,
  category VARCHAR(50),
  is_published BOOLEAN DEFAULT false,
  prompt_id INTEGER REFERENCES prompts(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  published_at TIMESTAMP
);
```

5. Implementasikan API endpoint menggunakan Neon SDK

## 🚀 Pengembangan Selanjutnya

- [ ] Integrasi autentikasi penuh dengan JWT
- [ ] Koneksi ke Neon database
- [ ] Fitur komentar dan like
- [ ] Sistem pencarian tulisan
- [ ] Filter dan sorting tulisan
- [ ] Export tulisan ke PDF/DOCX
- [ ] Rich text editor dengan formatting
- [ ] Notifikasi prompt baru
- [ ] Statistik penulis (streak, badges)
- [ ] Komunitas dan feed tulisan

## 📝 Catatan

Saat ini aplikasi menggunakan localStorage untuk menyimpan data. Untuk production, implementasikan koneksi ke Neon database menggunakan API endpoints.

## 👥 Tim

Dibuat dengan ❤️ untuk meningkatkan budaya menulis di Indonesia

## 📄 License

MIT License
