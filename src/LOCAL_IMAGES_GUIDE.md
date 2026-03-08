# Panduan Menggunakan Gambar Lokal

## Cara Menggunakan Gambar Lokal untuk Project Screenshots

Ada beberapa cara untuk menggunakan gambar lokal di portfolio ini:

### 1. Menggunakan `figma:asset` (Recommended untuk Figma Make)

Jika gambar Anda di-upload melalui Figma Make, gunakan scheme `figma:asset`:

```typescript
images: [
  'figma:asset/abc123def456.png',
  'figma:asset/xyz789uvw012.jpg',
  'figma:asset/mno345pqr678.png'
]
```

**Contoh di App.tsx:**
```typescript
{
  title: 'Dashboard Transaction Distribution App',
  company: 'PT. Bank Negara Indonesia (BNI)',
  images: [
    'figma:asset/dashboard-screenshot1.png',
    'figma:asset/dashboard-screenshot2.png',
    'figma:asset/dashboard-screenshot3.png'
  ],
  isPortrait: false
}
```

### 2. Menggunakan Import Statement

Anda juga bisa mengimport gambar di bagian atas file:

```typescript
// Di bagian atas App.tsx, setelah import profileImage
import project1Img1 from 'figma:asset/project1-1.png';
import project1Img2 from 'figma:asset/project1-2.png';
import project1Img3 from 'figma:asset/project1-3.png';

import project2Img1 from 'figma:asset/project2-1.png';
import project2Img2 from 'figma:asset/project2-2.png';

// Kemudian gunakan di array:
images: [project1Img1, project1Img2, project1Img3]
```

### 3. Struktur Project dengan Gambar

Berikut contoh lengkap untuk mengganti gambar di setiap project:

```typescript
// Project 1: Dashboard Transaction Distribution App (Landscape)
{
  title: 'Dashboard Transaction Distribution App',
  company: 'PT. Bank Negara Indonesia (BNI)',
  images: [
    'figma:asset/bni-dashboard-home.png',
    'figma:asset/bni-dashboard-transaction.png',
    'figma:asset/bni-dashboard-calendar.png'
  ],
  isPortrait: false  // Gambar landscape/horizontal
}

// Project 2: Dashboard Transaction Monitoring App (Landscape)
{
  title: 'Dashboard Transaction Monitoring App',
  company: 'SKK Migas',
  images: [
    'figma:asset/skkmigas-dashboard-main.png',
    'figma:asset/skkmigas-dashboard-charts.png'
  ],
  isPortrait: false  // Gambar landscape/horizontal
}

// Project 3: C-FEST Mini Program (Portrait - Mobile)
{
  title: 'C-FEST Mini Program',
  company: 'Campus Project',
  images: [
    'figma:asset/cfest-mobile-1.png',
    'figma:asset/cfest-mobile-2.png',
    'figma:asset/cfest-mobile-3.png'
  ],
  isPortrait: true  // PENTING: Set true untuk gambar mobile portrait
}

// Project 4: E-Revenue API (Landscape)
{
  title: 'E-Revenue API',
  company: 'Campus Integration',
  images: [
    'figma:asset/erevenue-swagger.png',
    'figma:asset/erevenue-postman.png'
  ],
  isPortrait: false  // Gambar landscape/horizontal
}
```

## Tips Penting

### Untuk Gambar Mobile (Portrait):
- **Wajib set `isPortrait: true`**
- Gambar akan ditampilkan dengan `object-contain` agar tidak terpotong
- Container akan lebih tinggi (h-96 vs h-56)
- Background hitam di samping gambar agar mobile screenshot terlihat jelas

### Untuk Gambar Desktop/Web (Landscape):
- Set `isPortrait: false`
- Gambar akan ditampilkan dengan `object-cover`
- Container height standar

### Naming Convention (Saran):
```
project-name-screen-number.png
Contoh:
- bni-dashboard-home.png
- bni-dashboard-transaction.png
- bni-dashboard-calendar.png
- cfest-mobile-login.png
- cfest-mobile-home.png
```

## Fitur Fullscreen

Semua gambar bisa diklik untuk dilihat fullscreen dengan fitur:
- ✅ View fullscreen dengan overlay gelap
- ✅ Navigate dengan tombol arrow (kiri/kanan)
- ✅ Navigate dengan keyboard (Arrow keys)
- ✅ Close dengan tombol X atau ESC
- ✅ Thumbnail navigation di bawah
- ✅ Image counter (1 / 3)
- ✅ Zoom in/out dengan mouse scroll (browser native)

## Contoh Kode Lengkap di App.tsx

Temukan bagian ini di `/App.tsx` (sekitar line 450-550):

```typescript
{[
  {
    title: 'Dashboard Transaction Distribution App',
    company: 'PT. Bank Negara Indonesia (BNI)',
    tech: ['Next.js', 'React', ...],
    role: 'Frontend Developer',
    images: [
      // GANTI URL INI DENGAN GAMBAR LOKAL ANDA
      'figma:asset/your-image-1.png',
      'figma:asset/your-image-2.png',
      'figma:asset/your-image-3.png'
    ],
    isPortrait: false
  },
  // ... project lainnya
].map((project, index) => {
  // Render code...
})}
```

## FAQ

**Q: Berapa banyak gambar maksimal per project?**
A: Tidak ada limit, tapi disarankan 2-5 gambar agar tidak terlalu berat.

**Q: Format gambar apa yang supported?**
A: PNG, JPG, JPEG, WebP semuanya supported.

**Q: Bagaimana cara upload gambar di Figma Make?**
A: Upload gambar melalui interface Figma Make, kemudian copy URL `figma:asset/...` yang dihasilkan.

**Q: Apakah gambar harus ukuran sama?**
A: Tidak harus, tapi disarankan ukuran yang konsisten untuk hasil terbaik.

**Q: Bagaimana resize gambar portrait untuk mobile?**
A: Cukup set `isPortrait: true`, system akan otomatis handle sizing.
