# Dashboard Putaran Mesin & Kekasaran Permukaan
## BBPPMPV BOE Malang

Dashboard interaktif untuk menghitung parameter pemesinan pada mesin bubut, menentukan putaran mesin optimal, dan memvisualisasikan kekasaran permukaan yang dihasilkan.

---

## 📋 Daftar Isi
- [Fitur Utama](#fitur-utama)
- [Instalasi](#instalasi)
- [Cara Penggunaan](#cara-penggunaan)
- [Perhitungan Rumus](#perhitungan-rumus)
- [Struktur Proyek](#struktur-proyek)
- [Teknologi](#teknologi)
- [Kontribusi](#kontribusi)

---

## ✨ Fitur Utama

### 1. **Perhitungan Putaran Mesin (RPM)**
- Input jenis pahat: HSS atau Cemented Carbide
- Pilihan material benda kerja dengan cutting speed otomatis
- Perhitungan putaran mesin real-time
- Validasi range putaran yang aman

### 2. **Perhitungan Kekasaran Permukaan (Ra)**
- Input radius pahat (0.4 - 3.2 mm)
- Input feed rate (umpan per putaran)
- Perhitungan otomatis kekasaran permukaan aritmatik mean (Ra)
- Klasifikasi kekasaran: Ultra Halus hingga Sangat Kasar
- Visualisasi grafis skala kekasaran dengan indikator posisi

### 3. **Interface User-Friendly**
- Design modern dengan HCI principles
- Gradient colors dan smooth animations
- Layout responsif untuk desktop/tablet/mobile
- Sidebar navigasi dengan menu terstruktur
- Top bar dengan logo institusi dan title

### 4. **Fitur Edukasi**
- Tampilan rumus perhitungan dengan penjelasan variabel
- Daftar material dengan karakteristik cutting speed
- Feed rate dan radius pahat standar industri
- Info tambahan untuk pembelajaran teknik mesin

---

## 🚀 Instalasi

### Prasyarat
- Browser modern (Chrome, Firefox, Safari, Edge)
- Tidak perlu server - bisa dijalankan local

### Langkah Instalasi
1. Clone atau download folder proyek
2. Buka file `index.html` di browser
3. Atau gunakan local server:
```bash
# Dengan Python (jika tersedia)
python -m http.server 8000

# Kemudian buka: http://localhost:8000
```

---

## 💡 Cara Penggunaan

### Untuk Perhitungan Putaran Mesin:

1. **Pilih Jenis Pahat**
   - HSS (High Speed Steel) atau Cemented Carbide
   
2. **Pilih Material Benda Kerja**
   - Pilihan material akan muncul sesuai jenis pahat
   - Cutting Speed otomatis terisi

3. **Masukkan Diameter Benda Kerja**
   - Range: 1-500 mm
   - Satuan: millimeter (mm)

4. **Klik "Hitung Putaran"**
   - Hasil putaran mesin ditampilkan dalam RPM
   - Range operasi min/max juga ditampilkan

### Untuk Perhitungan Kekasaran Permukaan:

1. **Pilih Feed Rate (f)**
   - Kecepatan umpan per putaran
   - Satuan: mm/rev (millimeter per revolution)

2. **Pilih Radius Pahat (r)**
   - Radius mata potong pahat
   - Standar: 0.4, 0.8, 1.2, 1.6, 2.0, 2.4, 3.2 mm

3. **Klik "Hitung Putaran"**
   - Hasil kekasaran permukaan (Ra) otomatis terhitung
   - Klasifikasi dan visualisasi muncul
   - Skala warna menunjukkan kategori kekasaran

### Reset Form
- Klik tombol "Reset" untuk menghapus semua input dan hasil

---

## 📐 Perhitungan Rumus

### 1. Putaran Mesin (RPM)
```
n = (Cs × 1000) / (π × d)
```

**Dimana:**
- **n** = Putaran mesin (RPM / Revolution Per Minute)
- **Cs** = Kecepatan potong / Cutting Speed (m/min)
- **d** = Diameter benda kerja (mm)
- **π** = Konstanta Pi (3.14159...)

**Contoh:**
- Untuk baja lunak dengan Cs = 20 m/min, diameter = 50 mm
- n = (20 × 1000) / (3.14159 × 50) = 127 RPM

### 2. Kekasaran Permukaan (Ra)
```
Ra = f² / (8 × r)
```

**Dimana:**
- **Ra** = Kekasaran permukaan aritmatik mean (μm / micrometer)
- **f** = Feed rate / kecepatan umpan (mm/rev)
- **r** = Radius pahat / Tool radius (mm)

**Contoh:**
- Untuk f = 0.2 mm/rev, r = 1.6 mm
- Ra = (0.2)² / (8 × 1.6) = 0.04 / 12.8 = 0.003125 μm

### Standar Klasifikasi Kekasaran (ISO 1302):
| Klasifikasi | Range (μm) | Aplikasi |
|------------|-----------|----------|
| Ultra Halus | 0.1 - 0.4 | Presisi tinggi |
| Sangat Halus | 0.4 - 1.6 | Bearing, precision parts |
| Halus | 1.6 - 6.3 | Ukuran toleransi ketat |
| Sedang | 6.3 - 12.5 | Permukaan normal |
| Kasar | 12.5 - 25 | Rough machining |
| Sangat Kasar | > 25 | Heavy cutting |

---

## 📁 Struktur Proyek

```
d:\Sekolah\Kuliah\Sistem Tertanam\UTS\
├── index.html                 # Halaman utama dashboard
├── css/
│   └── styles.css            # StyleSheet - design responsive & modern
├── js/
│   ├── calculator.js         # Logic perhitungan RPM & Ra
│   └── ui.js                 # UI enhancements & interactions
├── config/
│   └── data.js               # Konfigurasi data pahat, material, standar
├── assets/
│   └── images/
│       ├── Logo-PNC.png      # Logo institusi
│       └── turning-machine.png # Ilustrasi mesin bubut
└── README.md                  # File dokumentasi ini
```

---

## 🔧 Teknologi

### Frontend Stack
- **HTML5** - Struktur semantic
- **CSS3** - Styling modern dengan CSS Custom Properties, Grid, Flexbox
- **Vanilla JavaScript (ES6+)** - Tanpa framework dependencies
- **SVG** - Visualisasi grafis kekasaran

### Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Features
- Responsive design (mobile-first)
- LocalStorage API untuk preferences
- CSS Grid & Flexbox layout
- CSS Custom Properties (Variables)
- ES6 Classes & Arrow Functions
- DOM API manipulation

---

## 🎨 Design Principles

### Human-Computer Interaction (HCI)
1. **Visibility of System Status** - Result ditampilkan real-time
2. **Match between System and Real World** - Terminology dari industri mesin
3. **User Control** - Option untuk reset dan pilihan mandiri
4. **Error Prevention** - Validasi input dan range checking
5. **Aesthetic and Minimalist Design** - Clean interface tanpa clutter
6. **Help and Documentation** - Rumus dan penjelasan variabel

### Color Scheme
- **Primary**: Blue Modern (#2563eb - #3b82f6)
- **Secondary**: Pink/Magenta untuk Roughness
- **Accent**: Teal, Purple, Orange untuk variasi
- **Neutral**: Gray scale untuk text dan backgrounds

### Typography
- Font: Segoe UI, system fonts untuk optimal display
- Hierarchy: Clear distinction antara heading, body, dan captions
- Responsive: Font size scales dengan viewport

---

## 📊 Material Database

### HSS (High Speed Steel)
- Mild Steel: 20 m/min
- Medium Steel: 18 m/min
- Hard Steel: 12 m/min
- Cast Iron: 8 m/min
- Aluminum: 60 m/min
- Brass: 50 m/min

### Carbide
- Mild Steel: 200 m/min
- Medium Steel: 150 m/min
- Hard Steel: 100 m/min
- Cast Iron: 80 m/min
- Stainless Steel: 120 m/min
- Aluminum: 400 m/min
- Brass: 350 m/min

---

## 🔄 Workflow Penggunaan

```
1. Pilih Jenis Pahat (HSS/Carbide)
         ↓
2. Pilih Material Benda Kerja (Auto Cs)
         ↓
3. Input Diameter Benda Kerja
         ↓
4. Pilih Feed Rate
         ↓
5. Pilih Radius Pahat
         ↓
6. Klik "Hitung Putaran"
         ↓
7. Lihat Hasil:
   - Putaran Mesin (RPM)
   - Kekasaran Permukaan (Ra μm)
   - Klasifikasi Kekasaran
   - Visualisasi Grafis
```

---

## 🚀 Fitur Future Enhancement

- [ ] Export hasil ke PDF
- [ ] Simpan histori perhitungan
- [ ] Grafik perbandingan parameter
- [ ] Kalkulator untuk power consumption
- [ ] Integrasi dengan machine learning untuk rekomendasi
- [ ] Multi-language support (English, etc.)
- [ ] Mobile app version
- [ ] Real-time sync dengan database

---

## 📝 Catatan Pengembang

### Code Structure
- **Calculator Class**: Business logic untuk perhitungan
- **UI Functions**: Helper functions untuk interface
- **Config**: Centralized data management
- **Modular Design**: Mudah untuk extend dan maintain

### Best Practices
- Semantic HTML5
- BEM-inspired CSS naming
- ES6 Classes untuk OOP
- localStorage API usage
- Mobile-first responsive design
- Accessibility considerations (focus states, ARIA labels)

---

## 🤝 Kontribusi

Untuk pengembangan lebih lanjut:
1. Fork atau clone repository
2. Buat branch feature baru
3. Implement with clean code
4. Test thoroughly
5. Submit pull request dengan dokumentasi

---

## 📄 Lisensi

Proyek ini adalah untuk keperluan pendidikan di BBPPMPV BOE Malang.

---

## 👨‍💼 Kontak & Support

**BBPPMPV BOE Malang**
- Alamat: Jl. Banyuanyar No. 001, Malang
- Email: admin@bbppmpv-malang.sch.id
- Website: www.bbppmpv-malang.sch.id

---

## 📚 Referensi

1. ISO 1302 - Surface roughness specification
2. ISO 3685 - Tool life testing
3. DIN 3322 - Cutting speed tables
4. ANSI B4.1 - Preferred metric limits and fits
5. Machining Handbook - Speeds and Feeds Reference

---

**Versi:** 1.0.0  
**Updated:** March 2026  
**Dikembangkan untuk:** Pembelajaran Teknik Pemesinan SMK

---

Selamat menggunakan Dashboard Putaran Mesin! 🎉
