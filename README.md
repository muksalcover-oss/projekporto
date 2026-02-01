# UMKM Analytics Dashboard 📊

Platform analisis data modern untuk UMKM dan Pejabat Kecamatan. Visualisasi data penjualan, demografi, dan dampak bencana dengan antarmuka yang menarik dan responsif.

## ✨ Fitur Utama

### Untuk UMKM
- 📈 Dashboard analisis penjualan interaktif
- 📁 Upload data CSV/Excel
- 📊 Visualisasi data (line charts, bar charts, pie charts)
- 💰 Analisis finansial (revenue, growth rate, trends)
- 🌊 Analisis dampak banjir terhadap bisnis
- 📥 Export laporan ke PDF dan Excel

### Untuk Pejabat Kecamatan
- 👥 Analisis data demografi wilayah
- 🏪 Overview agregat UMKM
- 🗺️ Visualisasi data regional
- 📊 Tabel data interaktif dengan filtering
- 📥 Export dan pelaporan

### Fitur Umum
- 🔐 Sistem autentikasi aman dengan Supabase
- 🎨 UI modern dengan glassmorphism dan animasi smooth
- 🌙 Dark mode support
- 📱 Fully responsive (desktop, tablet, mobile)
- ⚡ Performance optimized dengan Next.js 14

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript
- **Styling**: TailwindCSS, Custom Animations
- **Charts**: Recharts
- **Auth & Database**: Supabase (PostgreSQL)
- **File Parsing**: PapaParse (CSV), XLSX (Excel)
- **Export**: jsPDF, html2canvas
- **Icons**: Lucide React
- **Hosting**: Vercel (Frontend), Supabase (Backend)

## 📋 Prerequisites

Sebelum memulai, pastikan Anda sudah menginstall:
- **Node.js** >= 18.x
- **npm** >= 9.x  
- **Git**

## 🚀 Setup Lokal

### 1. Clone Repository

```bash
git clone <repository-url>
cd umkm-analytics
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Supabase

#### A. Buat Akun Supabase
1. Kunjungi [https://supabase.com](https://supabase.com)
2. Klik "Start your project" dan sign up (gratis)
3. Buat project baru

#### B. Dapatkan Credentials
1. Di dashboard Supabase Anda, klik **Settings** > **API**
2. Copy **Project URL** dan **anon public key**

#### C. Setup Database Schema
1. Di dashboard Supabase, klik **SQL Editor**
2. Buat query baru dan jalankan script berikut:

```sql
-- Create profiles table
CREATE TABLE profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('umkm', 'pejabat')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create datasets table
CREATE TABLE datasets (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('sales', 'demographic', 'flood_impact')),
  file_path TEXT NOT NULL,
  metadata JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create analysis_results table
CREATE TABLE analysis_results (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  dataset_id UUID REFERENCES datasets(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  analysis_type TEXT NOT NULL,
  results JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE datasets ENABLE ROW LEVEL SECURITY;
ALTER TABLE analysis_results ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- Datasets policies
CREATE POLICY "Users can view own datasets"
  ON datasets FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own datasets"
  ON datasets FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own datasets"
  ON datasets FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own datasets"
  ON datasets FOR DELETE
  USING (auth.uid() = user_id);

-- Analysis results policies
CREATE POLICY "Users can view own analysis"
  ON analysis_results FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own analysis"
  ON analysis_results FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Create storage bucket for file uploads
INSERT INTO storage.buckets (id, name, public) VALUES ('datasets', 'datasets', false);

-- Storage policies
CREATE POLICY "Users can upload own files"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'datasets' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can view own files"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'datasets' AND auth.uid()::text = (storage.foldername(name))[1]);
```

### 4. Configure Environment Variables

Copy file `.env.local.example` ke `.env.local`:

```bash
cp .env.local.example .env.local
```

Edit `.env.local` dan masukkan credentials Supabase Anda:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### 5. Run Development Server

```bash
npm run dev
```

Buka browser dan akses [http://localhost:3000](http://localhost:3000)

## 🎯 Usage Guide

### Registrasi & Login

1. Kunjungi halaman register
2. Pilih role (UMKM Owner atau Pejabat Kecamatan)
3. Isi data dan klik "Daftar"
4. Login dengan email dan password

### Dashboard UMKM

1. Upload data penjualan (CSV/Excel)
2. System akan parsing dan validasi data
3. Lihat visualisasi interaktif
4. Export laporan

### Dashboard Pejabat

1. Upload data demografi atau UMKM wilayah
2. Analisis data regional
3. Filter dan sort data
4. Export laporan

## 📁 Project Structure

```
umkm-analytics/
├── app/                      # Next.js App Router
│   ├── dashboard/           # Dashboard pages
│   │   ├── umkm/           # UMKM-specific pages
│   │   └── pejabat/        # Pejabat-specific pages
│   ├── login/              # Login page
│   ├── register/           # Registration page
│   ├── layout.tsx          # Root layout
│   └── globals.css         # Global styles
├── components/              # React components
│   ├── auth/               # Authentication components
│   ├── charts/             # Chart components
│   ├── layout/             # Layout components
│   ├── tables/             # Table components
│   └── ui/                 # UI components
├── lib/                     # Utility functions
│   ├── analysis/           # Data analysis utilities
│   ├── export/             # PDF/Excel export
│   ├── parsers/            # CSV/Excel parsers
│   ├── storage/            # File upload utilities
│   └── supabase/           # Supabase client
└── types/                   # TypeScript definitions
```

## 🚀 Deployment

### Deploy ke Vercel

1. Push code ke GitHub repository
2. Kunjungi [https://vercel.com](https://vercel.com) dan login
3. Click "New Project"
4. Import repository Anda
5. Configure environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
6. Click "Deploy"

### Production Supabase

Pastikan Supabase project Anda sudah siap untuk production:
1. Verify semua database tables sudah dibuat
2. Verify RLS policies sudah aktif
3. Test authentication flow
4. Test file upload ke storage

## 🎨 Design System

### Colors
- **Primary**: Purple gradient (#667eea → #764ba2)
- **Accent Blue**: #4facfe
- **Accent Purple**: #a18cd1
- **Success**: #10b981
- **Warning**: #f59e0b
- **Error**: #ef4444

### UI Components
- **Glassmorphism**: Backdrop blur dengan transparency
- **Smooth Animations**: Framer Motion
- **Responsive Design**: Mobile-first approach

## 🐛 Troubleshooting

### Build Errors

```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

### Supabase Connection Issues

- Verify environment variables sudah benar
- Check Supabase project status di dashboard
- Verify RLS policies tidak terlalu restrictive

### Upload Issues

- Check file format (CSV atau Excel)
- Verify storage bucket sudah dibuat
- Check storage policies

## 📝 TODO / Roadmap

- [ ] Implementasi complete upload & parsing features
- [ ] Build charting components (Line, Bar, Pie)
- [ ] Implementasi analisis data (growth, trends, comparison)
- [ ] Build interactive data tables
- [ ] Implementasi PDF/Excel export
- [ ] Add flood impact analysis
- [ ] Testing & bug fixes
- [ ] Performance optimization
- [ ] Documentation lengkap

## 📄 License

MIT License - feel free to use for your portfolio!

## 👨‍💻 Author

Dibuat sebagai portfolio project untuk menunjukkan skills:
- Data Analysis
- Financial Management
- Modern Web Development
- Full-Stack Development

## 🤝 Contributing

Ini adalah portfolio project, tapi feedback dan suggestions always welcome!

---

**Created with ❤️ using Next.js, Supabase, and modern web technologies**
