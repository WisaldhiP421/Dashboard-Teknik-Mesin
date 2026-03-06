/**
 * UI.JS
 * UI enhancements dan interactions
 * Dashboard Putaran Mesin - BBPPMPV BOE Malang
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize UI components
    initMessageStyles();
    initFormEnhancements();
    initSidebarEvents();
    initTooltips();
});

/**
 * Inisialisasi style untuk message alerts
 */
function initMessageStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .message-container {
            margin-bottom: 1rem;
        }

        .alert {
            padding: 1rem;
            border-radius: 0.5rem;
            display: flex;
            align-items: center;
            gap: 0.75rem;
            font-size: 0.875rem;
            animation: slideInLeft 0.3s ease-in-out;
        }

        .alert-error {
            background-color: #fee2e2;
            border-left: 4px solid #ef4444;
            color: #991b1b;
        }

        .alert-warning {
            background-color: #fef3c7;
            border-left: 4px solid #f59e0b;
            color: #92400e;
        }

        .alert-success {
            background-color: #dcfce7;
            border-left: 4px solid #10b981;
            color: #166534;
        }

        .alert-icon {
            font-size: 1.25rem;
            flex-shrink: 0;
        }

        .alert-message {
            flex: 1;
        }

        .alert-close {
            background: none;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            color: inherit;
            opacity: 0.6;
            transition: opacity 0.2s;
            padding: 0;
            min-width: auto;
        }

        .alert-close:hover {
            opacity: 1;
        }

        @keyframes slideInLeft {
            from {
                opacity: 0;
                transform: translateX(-20px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
    `;
    document.head.appendChild(style);
}

/**
 * Inisialisasi form enhancements
 */
function initFormEnhancements() {
    const inputs = document.querySelectorAll('.form-control');
    
    inputs.forEach(input => {
        // Add focus class
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
        });

        // Validate number inputs
        if (input.type === 'number') {
            input.addEventListener('change', function() {
                const value = parseFloat(this.value);
                const min = parseFloat(this.min);
                const max = parseFloat(this.max);

                if (value && min && value < min) {
                    this.value = min;
                } else if (value && max && value > max) {
                    this.value = max;
                }
            });
        }
    });
}

/**
 * Inisialisasi sidebar events
 */
function initSidebarEvents() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.getAttribute('href') === '#') {
                e.preventDefault();
            }
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');

            // Fungsikan menu berdasarkan text
            const menu = this.querySelector('.nav-text').textContent.trim();
            switch(menu) {
                case 'Dashboard':
                    showSection('dashboard');
                    break;
                case 'Materi Pembelajaran':
                    showSection('materi');
                    break;
                case 'Laporan Praktik':
                    showSection('laporan');
                    break;
                case 'Tabel Pahat':
                    showSection('tabelPahat');
                    break;
                case 'Tabel Material':
                    showSection('tabelMaterial');
                    break;
                case 'Simpan Hasil':
                    exportResults();
                    break;
                case 'Settings':
                    showSection('settings');
                    break;
                case 'Tentang':
                    showSection('tentang');
                    break;
                default:
                    showSection('dashboard');
            }
        });
    });
}

// Fungsi untuk menampilkan section
function showSection(section) {
    // Semua section utama
    const dashboard = document.getElementById('dashboard-section');
    let materi = document.getElementById('materi-section');
    let laporan = document.getElementById('laporan-section');
    let tabelPahat = document.getElementById('tabel-pahat-section');
    let tabelMaterial = document.getElementById('tabel-material-section');
    let settings = document.getElementById('settings-section');
    let tentang = document.getElementById('tentang-section');

    // Hide all
    if (dashboard) dashboard.style.display = 'none';
    if (materi) materi.style.display = 'none';
    if (laporan) laporan.style.display = 'none';
    if (tabelPahat) tabelPahat.style.display = 'none';
    if (tabelMaterial) tabelMaterial.style.display = 'none';
    if (settings) settings.style.display = 'none';
    if (tentang) tentang.style.display = 'none';

    // Show selected
    switch(section) {
        case 'dashboard':
            if (dashboard) dashboard.style.display = '';
            break;
        case 'materi':
            if (materi) materi.style.display = '';
            break;
        case 'laporan':
            if (laporan) laporan.style.display = '';
            break;
        case 'tabelPahat':
            if (tabelPahat) tabelPahat.style.display = '';
            renderTabelPahat();
            break;
        case 'tabelMaterial':
            if (tabelMaterial) tabelMaterial.style.display = '';
            renderTabelMaterial();
            break;
        case 'settings':
            if (settings) settings.style.display = '';
            break;
        case 'tentang':
            if (tentang) tentang.style.display = '';
            break;
        default:
            if (dashboard) dashboard.style.display = '';
    }
}

// Render tabel pahat
function renderTabelPahat() {
    const list = document.getElementById('list-pahat');
    if (!list) return;
    list.innerHTML = '';
    if (typeof MACHINING_CONFIG !== 'undefined' && MACHINING_CONFIG.toolRadius) {
        MACHINING_CONFIG.toolRadius.forEach(tool => {
            const li = document.createElement('li');
            li.textContent = `${tool.name} (radius: ${tool.radius} mm)`;
            list.appendChild(li);
        });
    }
}

// Render tabel material
function renderTabelMaterial() {
    const list = document.getElementById('list-material');
    if (!list) return;
    list.innerHTML = '';
    if (typeof MACHINING_CONFIG !== 'undefined' && MACHINING_CONFIG.materials) {
        Object.keys(MACHINING_CONFIG.materials).forEach(toolType => {
            MACHINING_CONFIG.materials[toolType].forEach(mat => {
                const li = document.createElement('li');
                li.textContent = `${mat.name} (Cs: ${mat.cuttingSpeed} m/min, tipe: ${toolType.toUpperCase()})`;
                list.appendChild(li);
            });
        });
    }
}


/**
 * Inisialisasi tooltips simple
 */
function initTooltips() {
    const style = document.createElement('style');
    style.textContent = `
        [data-tooltip] {
            position: relative;
            cursor: help;
        }

        [data-tooltip]:hover::after {
            content: attr(data-tooltip);
            position: absolute;
            bottom: 125%;
            left: 50%;
            transform: translateX(-50%);
            background-color: #1f2937;
            color: #fff;
            padding: 0.5rem 0.75rem;
            border-radius: 0.375rem;
            font-size: 0.75rem;
            white-space: nowrap;
            z-index: 1000;
            animation: fadeIn 0.2s ease-in;
        }

        [data-tooltip]:hover::before {
            content: '';
            position: absolute;
            bottom: 115%;
            left: 50%;
            transform: translateX(-50%);
            border: 5px solid transparent;
            border-top-color: #1f2937;
            z-index: 1000;
            animation: fadeIn 0.2s ease-in;
        }
    `;
    document.head.appendChild(style);
}

/**
 * Utility: Format number dengan lokalisasi Indonesia
 */
function formatNumberID(num, decimals = 0) {
    return num.toLocaleString('id-ID', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
    });
}

/**
 * Utility: Get localStorage dengan fallback
 */
function getFromStorage(key, defaultValue = null) {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : defaultValue;
    } catch (e) {
        return defaultValue;
    }
}

/**
 * Utility: Set localStorage dengan error handling
 */
function saveToStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (e) {
        console.warn('Failed to save to localStorage:', e);
        return false;
    }
}

/**
 * Export hasil perhitungan
 */
function exportResults() {
    const results = {
        timestamp: new Date().toLocaleString('id-ID'),
        parameter: window.machiningCalculator.getCurrentParameters(),
        rpm: document.getElementById('rpm-result').textContent,
        ra: document.getElementById('ra-result').textContent,
        classification: document.getElementById('roughness-class').textContent
    };

    const csvContent = `
Dashboard Putaran Mesin - BBPPMPV BOE Malang
Tanggal: ${results.timestamp}

PARAMETER PEMESINAN:
Jenis Pahat: ${results.parameter.toolType}
Material: ${results.parameter.material}
Diameter (d): ${results.parameter.diameter} mm
Cutting Speed (Cs): ${results.parameter.cuttingSpeed} m/min
Feed Rate (f): ${results.parameter.feedRate} mm/rev
Radius Pahat (r): ${results.parameter.radius || '--'} mm
Depth of Cut: ${results.parameter.depthOfCut} mm

HASIL PERHITUNGAN:
Putaran Mesin (n): ${results.rpm} RPM
Kekasaran Permukaan (Ra): ${results.ra} μm
Klasifikasi: ${results.classification}
    `;

    downloadFile(csvContent, 'hasil-putaran-mesin.txt', 'text/plain');
}

/**
 * Download file utility
 */
function downloadFile(content, filename, contentType) {
    const element = document.createElement('a');
    element.setAttribute('href', 'data:' + contentType + ';charset=utf-8,' + encodeURIComponent(content));
    element.setAttribute('download', filename);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
}

/**
 * Print hasil perhitungan
 */
function printResults() {
    window.print();
}

/**
 * Dark mode toggle (opsional untuk future enhancement)
 */
function toggleDarkMode() {
    const isDark = document.body.classList.toggle('dark-mode');
    saveToStorage('darkMode', isDark);
}

/**
 * Initialize dark mode jika sebelumnya diaktifkan
 */
function initDarkMode() {
    const isDark = getFromStorage('darkMode', false);
    if (isDark) {
        document.body.classList.add('dark-mode');
    }
}

// Initialize dark mode on page load
initDarkMode();
