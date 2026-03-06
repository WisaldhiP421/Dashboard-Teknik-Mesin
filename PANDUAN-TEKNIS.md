# Panduan Teknis Perhitungan Parameter Pemesinan
## Dashboard Putaran Mesin & Kekasaran Permukaan

---

## 📊 Panduan Lengkap Perhitungan

### A. PERHITUNGAN PUTARAN MESIN (RPM)

#### Rumus Dasar:
```
n = (Cs × 1000) / (π × d)

Dimana:
- n = Putaran mesin (RPM)
- Cs = Kecepatan potong / Cutting Speed (m/min)
- d = Diameter benda kerja (mm)
- π = 3.14159
```

#### Contoh Perhitungan 1 - Baja Lunak dengan HSS:
```
Diketahui:
- Jenis Pahat: HSS (High Speed Steel)
- Material: Mild Steel (Baja Lunak)
- Cutting Speed (Cs): 20 m/min (dari tabel HSS)
- Diameter benda kerja (d): 50 mm

Pencalculan:
n = (20 × 1000) / (π × 50)
n = 20000 / (3.14159 × 50)
n = 20000 / 157.08
n = 127.32 RPM ≈ 127 RPM

Hasil: Gunakan putaran mesin 127 RPM
```

#### Contoh Perhitungan 2 - Aluminium dengan Carbide:
```
Diketahui:
- Jenis Pahat: Cemented Carbide
- Material: Aluminum
- Cutting Speed (Cs): 400 m/min (dari tabel Carbide)
- Diameter benda kerja (d): 80 mm

Perhitungan:
n = (400 × 1000) / (π × 80)
n = 400000 / (3.14159 × 80)
n = 400000 / 251.33
n = 1591.55 RPM ≈ 1592 RPM

Hasil: Gunakan putaran mesin 1592 RPM
```

#### Tabel Cutting Speed Standard (Acuan):

**HSS (High Speed Steel):**
| Material | Cs (m/min) |
|----------|-----------|
| Mild Steel | 20-25 |
| Medium Steel | 15-20 |
| Hard Steel | 10-15 |
| Cast Iron | 8-12 |
| Brass | 40-60 |
| Aluminum | 50-80 |

**Cemented Carbide:**
| Material | Cs (m/min) |
|----------|-----------|
| Mild Steel | 150-250 |
| Medium Steel | 100-150 |
| Hard Steel | 80-120 |
| Cast Iron | 60-100 |
| Stainless Steel | 100-150 |
| Brass | 300-500 |
| Aluminum | 300-500 |

---

### B. PERHITUNGAN KEKASARAN PERMUKAAN (Ra)

#### Rumus Dasar:
```
Ra = f² / (8 × r)

Dimana:
- Ra = Kekasaran permukaan aritmatik mean (μm/micrometer)
- f = Feed rate / kecepatan umpan (mm/rev)
- r = Radius pahat / Tool radius (mm)
```

#### Penurunan Rumus:
```
Teori kekasaran permukaan dalam pembubutan:
- Kecepatan umpan (f) adalah jarak pemotongan per putaran
- Radius pahat (r) menentukan kelengkungan jejak pahat
- Rumus Ra ≈ f² / (8r) adalah aproksimasi dari kurva theoretis

Semakin kecil f → Ra lebih halus
Semakin besar r → Ra lebih halus
```

#### Contoh Perhitungan 1 - Kecepatan Umpan Standar:
```
Diketahui:
- Feed rate (f): 0.2 mm/rev
- Radius pahat (r): 1.6 mm (standar HSS)

Perhitungan:
Ra = f² / (8 × r)
Ra = (0.2)² / (8 × 1.6)
Ra = 0.04 / 12.8
Ra = 0.003125 μm
Ra ≈ 0.0031 μm

Interpretasi: Sangat halus (Ultra Fine) - cocok untuk presisi tinggi
```

#### Contoh Perhitungan 2 - Radius Pahat Besar:
```
Diketahui:
- Feed rate (f): 0.3 mm/rev
- Radius pahat (r): 2.4 mm (large corner radius)

Perhitungan:
Ra = f² / (8 × r)
Ra = (0.3)² / (8 × 2.4)
Ra = 0.09 / 19.2
Ra = 0.0046875 μm
Ra ≈ 0.0047 μm

Interpretasi: Ultra halus - untuk precision bearing
```

#### Contoh Perhitungan 3 - Kecepatan Umpan Besar:
```
Diketahui:
- Feed rate (f): 0.5 mm/rev
- Radius pahat (r): 1.2 mm

Perhitungan:
Ra = f² / (8 × r)
Ra = (0.5)² / (8 × 1.2)
Ra = 0.25 / 9.6
Ra = 0.0260417 μm
Ra ≈ 0.026 μm

Interpretasi: Halus - untuk permukaan standar
```

#### Contoh Perhitungan 4 - Rough Machining:
```
Diketahui:
- Feed rate (f): 1.0 mm/rev
- Radius pahat (r): 0.8 mm (sharp tool)

Perhitungan:
Ra = f² / (8 × r)
Ra = (1.0)² / (8 × 0.8)
Ra = 1.0 / 6.4
Ra = 0.15625 μm
Ra ≈ 0.16 μm

Interpretasi: Sedang - untuk rough finishing
```

---

### C. STANDAR KLASIFIKASI KEKASARAN PERMUKAAN

#### ISO 1302 Surface Roughness Classification:

```
┌─────────────────┬─────────────┬──────────────────────────────┐
│ Klasifikasi     │ Range (μm)  │ Aplikasi Praktis             │
├─────────────────┼─────────────┼──────────────────────────────┤
│ Ultra Halus     │ 0.05 - 0.4  │ Precision optics, gauges     │
├─────────────────┼─────────────┼──────────────────────────────┤
│ Sangat Halus    │ 0.4 - 1.6   │ Bearing races, friction      │
│                 │             │ surfaces, cylinder walls     │
├─────────────────┼─────────────┼──────────────────────────────┤
│ Halus           │ 1.6 - 6.3   │ Hydraulic cylinders,         │
│                 │             │ precision fits               │
├─────────────────┼─────────────┼──────────────────────────────┤
│ Sedang (Normal) │ 6.3 - 12.5  │ General machine parts,       │
│                 │             │ normal tolerances            │
├─────────────────┼─────────────┼──────────────────────────────┤
│ Kasar           │ 12.5 - 25   │ Rough machining,             │
│                 │             │ permanent contacts           │
├─────────────────┼─────────────┼──────────────────────────────┤
│ Sangat Kasar    │ > 25        │ Heavy cutting, casting       │
│                 │             │ surfaces barely machined     │
└─────────────────┴─────────────┴──────────────────────────────┘
```

---

### D. TABEL PEDOMAN FEED RATE

#### HSS (High Speed Steel):

```
┌─────────────────┬─────────────────────────┐
│ Aplikasi        │ Feed Rate (mm/rev)      │
├─────────────────┼─────────────────────────┤
│ Rough Cut       │ 0.25 - 0.50             │
│ Semi Finish     │ 0.15 - 0.25             │
│ Finishing       │ 0.05 - 0.15             │
│ Precision       │ 0.02 - 0.05             │
│ Ultra Precision │ 0.005 - 0.02            │
└─────────────────┴─────────────────────────┘
```

#### Cemented Carbide:

```
┌─────────────────┬─────────────────────────┐
│ Aplikasi        │ Feed Rate (mm/rev)      │
├─────────────────┼─────────────────────────┤
│ Rough Cut       │ 0.30 - 0.60             │
│ Semi Finish     │ 0.20 - 0.35             │
│ Finishing       │ 0.10 - 0.20             │
│ Precision       │ 0.05 - 0.10             │
│ Ultra Precision │ 0.02 - 0.05             │
└─────────────────┴─────────────────────────┘
```

---

### E. TABEL STANDAR RADIUS PAHAT

```
┌──────────────┬──────────────────┬──────────────────────┐
│ Radius (mm)  │ Aplikasi         │ Material Optimal     │
├──────────────┼──────────────────┼──────────────────────┤
│ 0.4          │ Precision work   │ Soft materials       │
│ 0.8          │ Fine finishing   │ Steel, aluminum      │
│ 1.2          │ Standard finish  │ General purpose      │
│ 1.6          │ General work     │ Most materials       │
│ 2.0          │ Roughing         │ Cast iron, hard st.  │
│ 2.4          │ Heavy roughing   │ Large batch          │
│ 3.2          │ Very rough cuts  │ Production runs      │
└──────────────┴──────────────────┴──────────────────────┘
```

---

### F. HUBUNGAN ANTAR PARAMETER

#### Feed Rate vs Surface Roughness:

```
Semakin besar Feed Rate → Semakin kasar permukaan (Ra besar)
Semakin kecil Feed Rate → Semakin halus permukaan (Ra kecil)

Perubahan linear dalam rumus:
- Jika f naik 2x → Ra naik 4x (kuadratik - nonlinear!)
- Jika f turun 50% → Ra turun 75%
```

#### Tool Radius vs Surface Roughness:

```
Semakin besar Radius Pahat → Semakin halus permukaan (Ra kecil)
Semakin kecil Radius Pahat → Semakin kasar permukaan (Ra besar)

Hubungan dalam rumus:
- Jika r naik 2x → Ra turun 50% (inverse relationship)
- Menambah 0.4mm → 0.8mm pada pahat berkurang Ra 50%
```

#### Putaran Mesin vs Feed & Kedalaman:

```
Hubungan RPM dengan Feed Rate:
- RPM tinggi + Feed rendah → Presisi tinggi, lama, halus
- RPM rendah + Feed tinggi → Cepat, kasar, perlu hati-hati

Produktivitas = (π × d × n × f) / 1000 (mm³/min)
```

---

### G. PROSES PEMILIHAN PARAMETER OPTIMAL

#### Flowchart Keputusan Pemesinan:

```
START: Ada benda kerja akan di-turn

1. TENTUKAN KUALITAS AKHIR YANG DIINGINKAN
   ↓
   Presisi tinggi? → Pilih Finishing parameters
   Kecepatan? → Pilih Roughing parameters
   Trade-off? → Pilih Semi-Finish parameters
   
2. SESUAIKAN DENGAN MATERIAL
   ↓
   Material pahat (HSS/Carbide)?
   Cutting Speed → dari tabel otomatis
   
3. TENTUKAN FEED RATE AWAL
   ↓
   Dari tabel pedoman sesuai aplikasi
   Feed standar 0.15-0.25 mm/rev untuk finish
   
4. PILIH RADIUS PAHAT
   ↓
   Presisi: r kecil (0.4-0.8mm)
   Finish: r standar (1.2-1.6mm)
   Rough: r besar (2.0-3.2mm)
   
5. HITUNG RPM
   ↓
   Gunakan dashboard: n = (Cs × 1000)/(π × d)
   Sesuaikan dengan kemampuan mesin
   
6. HITUNG Ra HASIL
   ↓
   Gunakan dashboard: Ra = f²/(8×r)
   Pastikan sesuai spesifikasi
   
7. TEST CUT & ADJUST
   ↓
   Kalau perlu adjustment:
   - Halus lebih: Turun feed atau naikkan r
   - Kasar berhenti: Naikkan feed atau turun r
   - Terlalu panas: Naikkan RPM atau turun feed
   
8. FINALISASI PARAMETER
   
END: Proses pembubutan siap dilakukan
```

---

### H. TIPS PRAKTIS PENGGUNAAN

#### Dos (Yang Baik):
```
✓ Gunakan cutting speed dari tabel material
✓ Mulai dengan feed yang konservatif (safety first)
✓ Tingkatkan feed gradually sampai dapat hasil optimal
✓ Monitor temperatur pahat - jangan sampai hot
✓ Gunakan coolant/cutting fluid untuk hasil lebih baik
✓ Perhatikan noise mesin - indikator load
✓ Secure workpiece dengan baik sebelum cutting
```

#### Don'ts (Yang Jangan):
```
✗ Jangan gunakan RPM terlalu tinggi untuk HSS
✗ Jangan gunakan feed terlalu besar pada precision work
✗ Jangan abaikan tanda overheat (smoke, discoloration)
✗ Jangan skip setup waktu - setup yang baik = hasil baik
✗ Jangan langsung ke max RPM di starting - ramp up
✗ Jangan gunakan pahat yang sudah tumpul/rusak
✗ Jangan cutting bergerak cepat kalau rpm masih rendah
```

---

### I. TROUBLESHOOTING UMUM

#### Masalah: Permukaan terlalu kasar

```
Kemungkinan Penyebab:
1. Feed rate terlalu besar
   → Solusi: Turunkan feed rate
   
2. Radius pahat terlalu kecil
   → Solusi: Coba pahat dengan radius lebih besar
   
3. Pahat tumpul/rusak
   → Solusi: Ganti pahat baru
   
4. RPM tidak optimal
   → Solusi: Adjustkan RPM sesuai material
   
5. Vibration/chatter pada mesin
   → Solusi: Check setup, naikkan rigid clamping
```

#### Masalah: Permukaan terlalu halus (buang waktu)

```
Kemungkinan Penyebab:
1. Feed rate terlalu kecil
   → Solusi: Naikkan feed rate untuk kecepatan
   
2. Overly stringent requirement
   → Solusi: Review actual requirement
   
3. Mesin terlalu sensitive
   → Solusi: Gunakan semi-finish untuk speed up
```

#### Masalah: Pahat cepat rusak/tekor

```
Kemungkinan Penyebab:
1. Cutting speed terlalu tinggi
   → Solusi: Turunkan RPM
   
2. Feed rate terlalu besar
   → Solusi: Kurangi feed
   
3. Kedalaman potong terlalu dalam
   → Solusi: Bagi menjadi beberapa pass
   
4. Coolant/lubricant tidak cukup
   → Solusi: Tambah cutting fluid
   
5. Pahat material tidak sesuai
   → Solusi: Ganti jenis pahat (HSS ke Carbide)
```

---

### J. RINGKASAN FORMULA CEPAT

```
RPM CALCULATION:
n = (Cs × 1000) / (π × d)

Inverse (mencari Cs dari n):
Cs = (n × π × d) / 1000

ROUGHNESS CALCULATION:
Ra = f² / (8 × r)

MACHINE TIME ESTIMATION:
Time = (Length / (f × n)) × number_of_passes

CUTTING FORCE (aproksimasi):
Fc ≈ feedrate × depth × Ks (material specific)
```

---

## 📚 Referensi Standar Internasional

- **ISO 1302** - Surface roughness specification and designation
- **ISO 3685** - Tool life testing with single-point turning tools
- **DIN 3322** - Cutting speed and feed rate tables
- **ANSI B4.1** - Preferred metric limits and fits
- **JIS B 0601** - Surface roughness definition
- **ISO 13715** - Technical drawings - edges and machining

---

## 🔧 Panduan Penggunaan Dashboard

1. **Masukkan semua parameter** di kolom kiri
2. **Klik "Hitung Putaran"** untuk kalkulasi otomatis
3. **Lihat hasil** di kolom kanan:
   - Putaran mesin (RPM)
   - Kekasaran permukaan (Ra)
   - Klasifikasi kekasaran
   - Visualisasi skala

4. **Adjustasi parameter** jika tidak sesuai target
5. **Repeat** hingga dapat hasil optimal

---

**Catatan:** Semua perhitungan di dashboard sudah menggunakan rumus-rumus standard industri machine shop. Hasil akurat untuk acuan perencanaan operasi mesin bubut.

---

Versi: 1.0  
Updated: March 2026  
Untuk: BBPPMPV BOE Malang Kampus Teknik Mesin
