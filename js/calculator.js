/**
 * CALCULATOR.JS
 * Logic untuk perhitungan putaran mesin bubut
 * Dashboard Putaran Mesin - BBPPMPV BOE Malang
 */

class MachiningCalculator {
    constructor() {
        this.PI = Math.PI;
        this.MIN_RPM = 50;  // Minimum safe RPM
        this.MAX_RPM = 3000; // Maximum safe RPM
        this.init();
    }

    init() {
        this.bindEvents();
        this.populateFeedRates();
        this.populateToolRadius();
        this.populateDepthOfCut();
    }

    bindEvents() {
        // Tool type change
        document.getElementById('tool-type').addEventListener('change', (e) => {
            this.onToolTypeChange(e.target.value);
        });

        // Material change
        document.getElementById('material').addEventListener('change', (e) => {
            this.onMaterialChange(e.target.value);
        });

        // Tool radius change
        document.getElementById('tool-radius').addEventListener('change', () => {
            if (this.hasValidInputsForRoughness()) {
                this.calculateRoughness();
            }
        });

        // Feed rate change
        document.getElementById('feed-rate').addEventListener('change', () => {
            if (this.hasValidInputsForRoughness()) {
                this.calculateRoughness();
            }
        });

        // Calculate button
        document.getElementById('btn-calculate').addEventListener('click', () => {
            this.calculateRPM();
            this.calculateRoughness();
        });

        // Reset button
        document.getElementById('btn-reset').addEventListener('click', () => {
            this.resetForm();
        });

        // Real-time calculation on diameter change
        document.getElementById('diameter').addEventListener('input', () => {
            if (this.hasValidInputs()) {
                this.calculateRPM();
            }
        });
    }

    onToolTypeChange(toolType) {
        const materialSelect = document.getElementById('material');
        const materialDesc = document.getElementById('material-desc');

        if (!toolType) {
            materialSelect.disabled = true;
            materialSelect.innerHTML = '<option value="">-- Pilih Material --</option>';
            materialDesc.textContent = '';
            return;
        }

        materialSelect.disabled = false;
        this.populateMaterials(toolType);
        materialDesc.textContent = 'Pilih material benda kerja yang akan diproses';
    }

    onMaterialChange(materialId) {
        if (!materialId) {
            document.getElementById('cutting-speed').value = '';
            return;
        }

        const toolType = document.getElementById('tool-type').value;
        const material = this.getMaterialById(toolType, materialId);

        if (material) {
            document.getElementById('cutting-speed').value = material.cuttingSpeed;
            document.getElementById('material-desc').textContent = material.description;
        }
    }

    populateMaterials(toolType) {
        const materialSelect = document.getElementById('material');
        const materials = MACHINING_CONFIG.materials[toolType] || [];

        materialSelect.innerHTML = '<option value="">-- Pilih Material --</option>';

        materials.forEach(material => {
            const option = document.createElement('option');
            option.value = material.id;
            option.textContent = material.name;
            materialSelect.appendChild(option);
        });
    }

    populateFeedRates() {
        const feedRateSelect = document.getElementById('feed-rate');
        const toolType = document.getElementById('tool-type').value || 'hss';
        const feedRates = MACHINING_CONFIG.feedRates[toolType] || [];

        feedRateSelect.innerHTML = '<option value="">-- Pilih Feed Rate --</option>';

        feedRates.forEach(rate => {
            const option = document.createElement('option');
            option.value = rate;
            option.textContent = `${rate} mm/rev`;
            feedRateSelect.appendChild(option);
        });
    }

    populateDepthOfCut() {
        const depthSelect = document.getElementById('depth-of-cut');
        const depths = MACHINING_CONFIG.depthOfCut;

        depthSelect.innerHTML = '<option value="">-- Pilih Kedalaman Potong --</option>';

        depths.forEach(depth => {
            const option = document.createElement('option');
            option.value = depth;
            option.textContent = `${depth} mm`;
            depthSelect.appendChild(option);
        });
    }

    populateToolRadius() {
        const toolRadiusSelect = document.getElementById('tool-radius');
        const toolRadii = MACHINING_CONFIG.toolRadius || [];

        toolRadiusSelect.innerHTML = '<option value="">-- Pilih Radius Pahat --</option>';

        toolRadii.forEach(tool => {
            const option = document.createElement('option');
            option.value = tool.radius;
            option.textContent = tool.name;
            toolRadiusSelect.appendChild(option);
        });
    }

    calculateRPM() {
        if (!this.hasValidInputs()) {
            this.showError('Mohon lengkapi semua parameter yang diperlukan');
            return;
        }

        const cuttingSpeed = parseFloat(document.getElementById('cutting-speed').value);
        const diameter = parseFloat(document.getElementById('diameter').value);

        // Formula: n = (Cs × 1000) / (π × d)
        const rpm = (cuttingSpeed * 1000) / (this.PI * diameter);

        // Round to nearest integer
        const roundedRPM = Math.round(rpm);

        // Validate RPM range
        if (roundedRPM < this.MIN_RPM) {
            this.showWarning(`Putaran mesin terlalu rendah (${roundedRPM} RPM). Minimum yang disarankan: ${this.MIN_RPM} RPM`);
        } else if (roundedRPM > this.MAX_RPM) {
            this.showWarning(`Putaran mesin terlalu tinggi (${roundedRPM} RPM). Maksimum yang disarankan: ${this.MAX_RPM} RPM`);
        }

        this.displayResult(roundedRPM);
        this.updateRangeInfo(cuttingSpeed);
    }

    displayResult(rpm) {
        const rpmElement = document.getElementById('rpm-result');
        rpmElement.textContent = rpm.toLocaleString('id-ID');
        rpmElement.classList.add('fade-in');

        // Remove animation class after animation completes
        setTimeout(() => {
            rpmElement.classList.remove('fade-in');
        }, 500);
    }

    updateRangeInfo(cuttingSpeed) {
        const diameter = parseFloat(document.getElementById('diameter').value);

        // Calculate min and max RPM based on diameter range
        const minDiameter = Math.max(1, diameter * 0.8);
        const maxDiameter = diameter * 1.2;

        const minRPM = Math.round((cuttingSpeed * 1000) / (this.PI * maxDiameter));
        const maxRPM = Math.round((cuttingSpeed * 1000) / (this.PI * minDiameter));

        document.getElementById('min-rpm').textContent = minRPM.toLocaleString('id-ID');
        document.getElementById('max-rpm').textContent = maxRPM.toLocaleString('id-ID');
    }

    hasValidInputs() {
        const toolType = document.getElementById('tool-type').value;
        const material = document.getElementById('material').value;
        const diameter = document.getElementById('diameter').value;

        return toolType && material && diameter && parseFloat(diameter) > 0;
    }

    hasValidInputsForRoughness() {
        const feedRate = document.getElementById('feed-rate').value;
        const toolRadius = document.getElementById('tool-radius').value;

        return feedRate && toolRadius && parseFloat(feedRate) > 0 && parseFloat(toolRadius) > 0;
    }

    calculateRoughness() {
        if (!this.hasValidInputsForRoughness()) {
            this.resetRoughnessDisplay();
            return;
        }

        const feedRate = parseFloat(document.getElementById('feed-rate').value);
        const toolRadius = parseFloat(document.getElementById('tool-radius').value);

        // Formula: Ra = f² / (8 × r)
        // Dimana Ra dalam μm (micrometer)
        const ra = (feedRate * feedRate) / (8 * toolRadius);

        const roundedRA = Math.round(ra * 100) / 100; // Round to 2 decimal places

        this.displayRoughness(roundedRA);
        this.updateRoughnessClassification(roundedRA);
        this.updateRoughnessVisualization(roundedRA);
    }

    displayRoughness(ra) {
        const raElement = document.getElementById('ra-result');
        raElement.textContent = ra.toLocaleString('id-ID', { 
            minimumFractionDigits: 2, 
            maximumFractionDigits: 2 
        });
        raElement.classList.add('fade-in');

        setTimeout(() => {
            raElement.classList.remove('fade-in');
        }, 500);
    }

    updateRoughnessClassification(ra) {
        const standards = MACHINING_CONFIG.roughnessStandards;
        let classification = '--';

        if (ra <= standards.ultraFine.max) {
            classification = `${standards.ultraFine.name} (≤${standards.ultraFine.max} μm)`;
        } else if (ra <= standards.veryFine.max) {
            classification = `${standards.veryFine.name} (${standards.veryFine.min}-${standards.veryFine.max} μm)`;
        } else if (ra <= standards.fine.max) {
            classification = `${standards.fine.name} (${standards.fine.min}-${standards.fine.max} μm)`;
        } else if (ra <= standards.medium.max) {
            classification = `${standards.medium.name} (${standards.medium.min}-${standards.medium.max} μm)`;
        } else if (ra <= standards.course.max) {
            classification = `${standards.course.name} (${standards.course.min}-${standards.course.max} μm)`;
        } else {
            classification = `${standards.veryCourse.name} (≥${standards.veryCourse.min} μm)`;
        }

        document.getElementById('roughness-class').textContent = classification;
    }

    updateRoughnessVisualization(ra) {
        // Update SVG visualization
        const svg = document.getElementById('roughness-chart');
        
        // Remove existing indicator if any
        const existingIndicator = svg.querySelector('circle');
        if (existingIndicator) {
            existingIndicator.remove();
        }

        // Calculate position on gradient (0-50μm scale)
        const maxScale = 50;
        const position = Math.min(ra / maxScale, 1) * (svg.viewBox.baseVal.width - 20);

        // Add indicator circle
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', 10 + position);
        circle.setAttribute('cy', 35);
        circle.setAttribute('r', 6);
        circle.setAttribute('fill', '#000');
        circle.setAttribute('stroke', '#fff');
        circle.setAttribute('stroke-width', 2);
        svg.appendChild(circle);
    }

    resetRoughnessDisplay() {
        document.getElementById('ra-result').textContent = '--';
        document.getElementById('roughness-class').textContent = '--';
        
        const svg = document.getElementById('roughness-chart');
        const existingIndicator = svg.querySelector('circle');
        if (existingIndicator) {
            existingIndicator.remove();
        }
    }

    resetForm() {
        // Reset all form elements
        document.getElementById('tool-type').value = '';
        document.getElementById('material').value = '';
        document.getElementById('diameter').value = '';
        document.getElementById('cutting-speed').value = '';
        document.getElementById('feed-rate').value = '';
        document.getElementById('tool-radius').value = '';
        document.getElementById('depth-of-cut').value = '';

        // Reset results
        document.getElementById('rpm-result').textContent = '--';
        document.getElementById('min-rpm').textContent = '--';
        document.getElementById('max-rpm').textContent = '--';
        document.getElementById('material-desc').textContent = '';
        this.resetRoughnessDisplay();

        // Disable material select
        document.getElementById('material').disabled = true;

        // Clear any error messages
        this.clearMessages();
    }

    getMaterialById(toolType, materialId) {
        const materials = MACHINING_CONFIG.materials[toolType] || [];
        return materials.find(material => material.id === materialId);
    }

    showError(message) {
        this.showMessage(message, 'error');
    }

    showWarning(message) {
        this.showMessage(message, 'warning');
    }

    showSuccess(message) {
        this.showMessage(message, 'success');
    }

    showMessage(message, type) {
        // Create message element if it doesn't exist
        let messageEl = document.getElementById('message-container');
        if (!messageEl) {
            messageEl = document.createElement('div');
            messageEl.id = 'message-container';
            messageEl.className = 'message-container';
            document.querySelector('.parameter-card .card-body').prepend(messageEl);
        }

        messageEl.innerHTML = `
            <div class="alert alert-${type}">
                <span class="alert-icon">${type === 'error' ? '❌' : type === 'warning' ? '⚠️' : '✅'}</span>
                <span class="alert-message">${message}</span>
                <button class="alert-close" onclick="this.parentElement.remove()">×</button>
            </div>
        `;

        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (messageEl.parentElement) {
                messageEl.remove();
            }
        }, 5000);
    }

    clearMessages() {
        const messageEl = document.getElementById('message-container');
        if (messageEl) {
            messageEl.remove();
        }
    }

    // Utility method to get current parameters
    getCurrentParameters() {
        return {
            toolType: document.getElementById('tool-type').value,
            material: document.getElementById('material').value,
            diameter: parseFloat(document.getElementById('diameter').value) || 0,
            cuttingSpeed: parseFloat(document.getElementById('cutting-speed').value) || 0,
            feedRate: parseFloat(document.getElementById('feed-rate').value) || 0,
            depthOfCut: parseFloat(document.getElementById('depth-of-cut').value) || 0
        };
    }

    // Method to validate input ranges
    validateInputs() {
        const params = this.getCurrentParameters();
        const errors = [];

        if (params.diameter < 1 || params.diameter > 500) {
            errors.push('Diameter harus antara 1-500 mm');
        }

        if (params.cuttingSpeed <= 0) {
            errors.push('Kecepatan potong tidak valid');
        }

        return errors;
    }
}

// Initialize calculator when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.machiningCalculator = new MachiningCalculator();
});
