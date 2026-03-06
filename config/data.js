// Konfigurasi Data Parameter Pemesinan
// File ini berisi data tool, material, dan cutting speed untuk perhitungan putaran mesin

const MACHINING_CONFIG = {
  // Jenis Pahat
  tools: [
    {
      id: 'hss',
      name: 'HSS (High Speed Steel)',
      description: 'Baja Berkecepatan Tinggi',
      icon: '🔧'
    },
    {
      id: 'carbide',
      name: 'Cemented Carbide',
      description: 'Karbida Bersemen',
      icon: '⚡'
    }
  ],

  // Material Benda Kerja dengan Cutting Speed (m/min)
  materials: {
    hss: [
      {
        id: 'mild-steel',
        name: 'Mild Steel (Baja Lunak)',
        cuttingSpeed: 20,
        description: 'Baja dengan kandungan karbon rendah'
      },
      {
        id: 'medium-steel',
        name: 'Medium Steel (Baja Sedang)',
        cuttingSpeed: 18,
        description: 'Baja dengan kandungan karbon sedang'
      },
      {
        id: 'hard-steel',
        name: 'Hard Steel (Baja Keras)',
        cuttingSpeed: 12,
        description: 'Baja dengan kandungan karbon tinggi'
      },
      {
        id: 'cast-iron',
        name: 'Cast Iron (Besi Cor)',
        cuttingSpeed: 8,
        description: 'Besi tuang'
      },
      {
        id: 'aluminum',
        name: 'Aluminum (Aluminium)',
        cuttingSpeed: 60,
        description: 'Aluminium murni'
      },
      {
        id: 'brass',
        name: 'Brass (Kuningan)',
        cuttingSpeed: 50,
        description: 'Paduan tembaga dan seng'
      }
    ],
    carbide: [
      {
        id: 'mild-steel',
        name: 'Mild Steel (Baja Lunak)',
        cuttingSpeed: 200,
        description: 'Baja dengan kandungan karbon rendah'
      },
      {
        id: 'medium-steel',
        name: 'Medium Steel (Baja Sedang)',
        cuttingSpeed: 150,
        description: 'Baja dengan kandungan karbon sedang'
      },
      {
        id: 'hard-steel',
        name: 'Hard Steel (Baja Keras)',
        cuttingSpeed: 100,
        description: 'Baja dengan kandungan karbon tinggi'
      },
      {
        id: 'cast-iron',
        name: 'Cast Iron (Besi Cor)',
        cuttingSpeed: 80,
        description: 'Besi tuang'
      },
      {
        id: 'stainless-steel',
        name: 'Stainless Steel (Baja Tahan Karat)',
        cuttingSpeed: 120,
        description: 'Baja tahan karat'
      },
      {
        id: 'aluminum',
        name: 'Aluminum (Aluminium)',
        cuttingSpeed: 400,
        description: 'Aluminium murni'
      },
      {
        id: 'brass',
        name: 'Brass (Kuningan)',
        cuttingSpeed: 350,
        description: 'Paduan tembaga dan seng'
      }
    ]
  },

  // Rekomendasi Feed Rate (mm/rev)
  feedRates: {
    hss: [0.10, 0.15, 0.20, 0.25, 0.30],
    carbide: [0.15, 0.20, 0.25, 0.30, 0.40]
  },

  // Depth of Cut (mm) - Kedalaman Potong
  depthOfCut: [0.5, 1.0, 1.5, 2.0, 2.5, 3.0],

  // Radius Pahat (mm) - Tool Radius
  toolRadius: [
    { id: 'radius-0-4', name: '0.4 mm', radius: 0.4 },
    { id: 'radius-0-8', name: '0.8 mm', radius: 0.8 },
    { id: 'radius-1-2', name: '1.2 mm', radius: 1.2 },
    { id: 'radius-1-6', name: '1.6 mm', radius: 1.6 },
    { id: 'radius-2-0', name: '2.0 mm', radius: 2.0 },
    { id: 'radius-2-4', name: '2.4 mm', radius: 2.4 },
    { id: 'radius-3-2', name: '3.2 mm', radius: 3.2 }
  ],

  // Standar Kekasaran Permukaan (μm)
  roughnessStandards: {
    veryCourse: { min: 25, max: 50, name: 'Sangat Kasar' },
    course: { min: 12.5, max: 25, name: 'Kasar' },
    medium: { min: 6.3, max: 12.5, name: 'Sedang' },
    fine: { min: 1.6, max: 6.3, name: 'Halus' },
    veryFine: { min: 0.4, max: 1.6, name: 'Sangat Halus' },
    ultraFine: { min: 0.1, max: 0.4, name: 'Ultra Halus' }
  },

  // Info tambahan untuk pembelajaran
  formulas: {
    rpm: 'n = (Cs × 1000) / (π × d)',
    rpmDescription: 'Rumus untuk menghitung putaran mesin (RPM)',
    ra: 'Ra = f² / (8 × r)',
    raDescription: 'Rumus untuk menghitung kekasaran permukaan aritmatik mean',
    variables: {
      n: 'Putaran mesin (RPM / Revolution Per Minute)',
      cs: 'Cutting Speed / Kecepatan Potong (m/min)',
      d: 'Diameter benda kerja (mm)',
      pi: 'Konstanta Pi (3.14159...)',
      ra: 'Kekasaran permukaan aritmatik mean (μm)',
      f: 'Feed rate / Kecepatan umpan (mm/rev)',
      r: 'Radius pahat (mm)'
    }
  }
};

// Export untuk digunakan di file JS lainnya
if (typeof module !== 'undefined' && module.exports) {
  module.exports = MACHINING_CONFIG;
}
