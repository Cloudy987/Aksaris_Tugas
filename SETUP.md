# Panduan Setup Aksaris

## Prasyarat

- Node.js 16+ dan npm
- Git
- Text editor (VSCode direkomendasikan)
- Akun Neon (untuk database production)

## Langkah-langkah Setup

### 1. Clone atau Download Project

```bash
# Jika menggunakan git
git clone [repository-url]
cd aksaris-project

# Atau extract folder jika download ZIP
```

### 2. Install Dependencies

```bash
npm install
```

Ini akan menginstall semua package yang diperlukan:
- Vue 3
- Vue Router
- Pinia
- Vite
- Neon Database SDK

### 3. Setup Environment Variables (Opsional untuk Development)

Untuk development, aplikasi akan menggunakan localStorage. Namun untuk production, buat file `.env`:

```bash
# .env
VITE_NEON_DATABASE_URL=postgresql://user:password@host/database
```

### 4. Jalankan Development Server

```bash
npm run dev
```

Aplikasi akan berjalan di `http://localhost:5173`

### 5. Setup Database Neon (Untuk Production)

#### a. Buat Akun Neon
1. Kunjungi https://neon.tech
2. Daftar dengan email atau GitHub
3. Buat project baru

#### b. Buat Database Schema

Jalankan SQL berikut di Neon Console:

```sql
-- Table untuk users
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  avatar TEXT,
  bio TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table untuk prompts
CREATE TABLE prompts (
  id SERIAL PRIMARY KEY,
  category VARCHAR(50) NOT NULL CHECK (category IN ('Fiksi', 'Nonfiksi', 'Prosa')),
  text TEXT NOT NULL,
  date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  is_active BOOLEAN DEFAULT true
);

-- Table untuk writings/projects
CREATE TABLE writings (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(255),
  content TEXT,
  category VARCHAR(50),
  is_published BOOLEAN DEFAULT false,
  prompt_id INTEGER REFERENCES prompts(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  published_at TIMESTAMP
);

-- Index untuk performance
CREATE INDEX idx_writings_user_id ON writings(user_id);
CREATE INDEX idx_writings_published ON writings(is_published);
CREATE INDEX idx_prompts_active ON prompts(is_active);
CREATE INDEX idx_prompts_category ON prompts(category);
```

#### c. Insert Sample Data

```sql
-- Sample prompts
INSERT INTO prompts (category, text) VALUES 
('Fiksi', 'Tulis cerita tentang bintang yang mengkhianati manusia'),
('Fiksi', 'Ceritakan tentang seorang pelukis yang lukisannya menjadi kenyataan'),
('Nonfiksi', 'Jelaskan pengalaman pribadi yang mengubah perspektifmu tentang kehidupan'),
('Prosa', 'Tuliskan refleksi tentang hujan pertama di musim ini'),
('Fiksi', 'Bayangkan dunia di mana waktu berjalan mundur setiap hari Minggu');
```

#### d. Dapatkan Connection String

1. Di Neon Dashboard, klik "Connection Details"
2. Copy connection string
3. Paste ke file `.env`

### 6. Implementasi API Backend (Opsional)

Untuk production yang lebih robust, buat API backend terpisah:

```javascript
// server.js (contoh menggunakan Express)
import express from 'express'
import cors from 'cors'
import { neon } from '@neondatabase/serverless'

const app = express()
const sql = neon(process.env.DATABASE_URL)

app.use(cors())
app.use(express.json())

// Endpoint contoh
app.get('/api/prompts', async (req, res) => {
  const { category } = req.query
  try {
    const prompts = category 
      ? await sql`SELECT * FROM prompts WHERE category = ${category} AND is_active = true`
      : await sql`SELECT * FROM prompts WHERE is_active = true`
    res.json(prompts)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

app.listen(3000, () => console.log('API running on port 3000'))
```

### 7. Build untuk Production

```bash
npm run build
```

File production akan ada di folder `dist/`

### 8. Deploy

#### Vercel (Recommended)
1. Push project ke GitHub
2. Import project di Vercel
3. Tambahkan environment variables
4. Deploy

#### Netlify
1. Push project ke GitHub
2. New site from Git di Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Deploy

## Troubleshooting

### Port sudah digunakan
```bash
# Ubah port di vite.config.js
export default defineConfig({
  server: {
    port: 3000 // ganti dengan port yang tersedia
  }
})
```

### Module not found
```bash
# Clear node_modules dan reinstall
rm -rf node_modules package-lock.json
npm install
```

### Database connection error
- Pastikan connection string benar
- Cek firewall/network
- Pastikan database sudah dibuat

## Tips Development

1. **Hot Reload**: Vite mendukung hot module replacement, perubahan akan langsung terlihat
2. **Vue DevTools**: Install Vue DevTools extension untuk debugging
3. **ESLint**: Tambahkan ESLint untuk code quality
4. **TypeScript**: Untuk type safety, migrate ke TypeScript

## Next Steps

Setelah setup selesai:
1. Customize design sesuai kebutuhan
2. Implementasi fitur authentication yang proper
3. Tambahkan fitur search dan filter
4. Implementasi sistem komentar
5. Buat rich text editor
6. Tambahkan export ke PDF

## Bantuan

Jika mengalami masalah:
1. Cek console browser untuk error
2. Cek terminal untuk error server
3. Pastikan semua dependencies terinstall
4. Cek dokumentasi Vue 3 dan Vite

Selamat mengembangkan Aksaris! 🚀
