// Main Application Controller
class APKWebRunner {
    constructor() {
        this.currentApp = null;
        this.uploadedApks = JSON.parse(localStorage.getItem('uploadedApks') || '[]');
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.renderAppLibrary();
        this.setupDragAndDrop();
    }

    setupEventListeners() {
        // File input change
        document.getElementById('file-input').addEventListener('change', this.handleFileSelect.bind(this));
        
        // App actions
        document.getElementById('run-btn')?.addEventListener('click', this.runApp.bind(this));
        document.getElementById('info-btn')?.addEventListener('click', this.showAppInfo.bind(this));
        
        // Device controls
        document.getElementById('back-btn')?.addEventListener('click', () => this.deviceControl('back'));
        document.getElementById('home-btn')?.addEventListener('click', () => this.deviceControl('home'));
        document.getElementById('menu-btn')?.addEventListener('click', () => this.deviceControl('menu'));
        document.getElementById('settings-btn')?.addEventListener('click', () => this.openModal('settings-modal'));

        // Navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', this.handleNavigation.bind(this));
        });
    }

    setupDragAndDrop() {
        const uploadArea = document.getElementById('upload-area');
        
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            uploadArea.addEventListener(eventName, this.preventDefaults, false);
        });

        ['dragenter', 'dragover'].forEach(eventName => {
            uploadArea.addEventListener(eventName, () => uploadArea.classList.add('dragover'), false);
        });

        ['dragleave', 'drop'].forEach(eventName => {
            uploadArea.addEventListener(eventName, () => uploadArea.classList.remove('dragover'), false);
        });

        uploadArea.addEventListener('drop', this.handleDrop.bind(this), false);
    }

    preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    handleDrop(e) {
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            this.processFile(files[0]);
        }
    }

    handleFileSelect(e) {
        const file = e.target.files[0];
        if (file) {
            this.processFile(file);
        }
    }

    async processFile(file) {
        // Validate file
        if (!file.name.toLowerCase().endsWith('.apk')) {
            this.showToast('Lütfen geçerli bir APK dosyası seçin!', 'error');
            return;
        }

        if (file.size > 100 * 1024 * 1024) { // 100MB limit
            this.showToast('Dosya boyutu 100MB\'dan küçük olmalıdır!', 'error');
            return;
        }

        // Show progress
        this.showProgress();
        
        try {
            // Parse APK
            const apkData = await APKParser.parse(file);
            
            // Save to local storage
            const appData = {
                id: Date.now().toString(),
                name: apkData.name || file.name,
                package: apkData.package || 'unknown',
                version: apkData.version || '1.0',
                icon: apkData.icon || 'assets/icons/default-app.png',
                file: file,
                uploadDate: new Date().toISOString()
            };

            this.uploadedApks.push(appData);
            localStorage.setItem('uploadedApks', JSON.stringify(this.uploadedApks.map(app => ({...app, file: null}))));
            
            this.currentApp = appData;
            this.showAppInfo(appData);
            this.renderAppLibrary();
            
            this.showToast('APK başarıyla yüklendi!', 'success');
            
        } catch (error) {
            console.error('APK parsing error:', error);
            this.showToast('APK dosyası işlenirken hata oluştu!', 'error');
        } finally {
            this.hideProgress();
        }
    }

    showProgress() {
        document.getElementById('progress-container').style.display = 'block';
        
        let progress = 0;
        const progressFill = document.getElementById('progress-fill');
        const progressText = document.getElementById('progress-text');
        
        const interval = setInterval(() => {
            progress += Math.random() * 15;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
            }
            
            progressFill.style.width = progress + '%';
            progressText.textContent = progress < 100 ? `Yükleniyor... ${Math.round(progress)}%` : 'Tamamlandı!';
        }, 200);
    }

    hideProgress() {
        setTimeout(() => {
            document.getElementById('progress-container').style.display = 'none';
        }, 1000);
    }

    showAppInfo(appData) {
        const infoSection = document.getElementById('apk-info');
        
        document.getElementById('app-icon').src = appData.icon;
        document.getElementById('app-name').textContent = appData.name;
        document.getElementById('app-package').textContent = appData.package;
        document.getElementById('app-version').textContent = 'v' + appData.version;
        
        infoSection.style.display = 'block';
        
        // Scroll to info section
        infoSection.scrollIntoView({ behavior: 'smooth' });
    }

    async runApp() {
        if (!this.currentApp) {
            this.showToast('Çalıştırılacak uygulama bulunamadı!', 'error');
            return;
        }

        // Show emulator
        document.getElementById('emulator-section').style.display = 'block';
        
        // Initialize emulator
        try {
            await AndroidEmulator.start(this.currentApp);
            this.showToast(`${this.currentApp.name} başlatıldı!`, 'success');
        } catch (error) {
            console.error('Emulator start error:', error);
            this.showToast('Uygulama başlatılırken hata oluştu!', 'error');
        }
        
        // Scroll to emulator
        document.getElementById('emulator-section').scrollIntoView({ behavior: 'smooth' });
    }

    deviceControl(action) {
        AndroidEmulator.sendCommand(action);
        
        const actionNames = {
            back: 'Geri',
            home: 'Ana Sayfa',
            menu: 'Menü'
        };
        
        this.showToast(`${actionNames[action]} komutu gönderildi`, 'info');
    }

    renderAppLibrary() {
        const appGrid = document.getElementById('app-grid');
        
        if (this.uploadedApks.length === 0) {
            appGrid.innerHTML = `
                <div class="empty-library">
                    <i class="fas fa-mobile-alt"></i>
                    <p>Henüz yüklü uygulama yok</p>
                    <small>APK dosyası yükleyerek başlayın</small>
                </div>
            `;
            return;
        }

        appGrid.innerHTML = this.uploadedApks.map(app => `
            <div class="app-item" onclick="appRunner.selectApp('${app.id}')">
                <img src="${app.icon}" alt="${app.name}" onerror="this.src='assets/icons/default-app.png'">
                <h4>${app.name}</h4>
                <p>${app.package}</p>
                <small>v${app.version}</small>
            </div>
        `).join('');
    }

    selectApp(appId) {
        const app = this.uploadedApks.find(a => a.id === appId);
        if (app) {
            this.currentApp = app;
            this.showAppInfo(app);
        }
    }

    handleNavigation(e) {
        e.preventDefault();
        
        // Update active nav
        document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
        e.target.classList.add('active');
        
        // Show corresponding section
        const target = e.target.getAttribute('href').substring(1);
        
        if (target === 'library') {
            document.getElementById('library-section').scrollIntoView({ behavior: 'smooth' });
        } else if (target === 'about') {
            this.showAbout();
        } else {
            document.getElementById('upload-section').scrollIntoView({ behavior: 'smooth' });
        }
    }

    showAbout() {
        this.showToast('APK Web Runner v1.0 - Tarayıcıda Android uygulamaları çalıştırın', 'info');
    }

    openModal(modalId) {
        document.getElementById(modalId).style.display = 'block';
    }

    showToast(message, type = 'info') {
        const toastContainer = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        const icon = {
            success: 'fas fa-check-circle',
            error: 'fas fa-exclamation-circle',
            warning: 'fas fa-exclamation-triangle',
            info: 'fas fa-info-circle'
        }[type];
        
        toast.innerHTML = `
            <i class="${icon}"></i>
            <span>${message}</span>
        `;
        
        toastContainer.appendChild(toast);
        
        setTimeout(() => {
            toast.remove();
        }, 4000);
    }
}

// Close modal function
function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.appRunner = new APKWebRunner();
});

// Handle settings changes
document.addEventListener('change', (e) => {
    if (e.target.id === 'screen-size') {
        AndroidEmulator.setScreenSize(e.target.value);
    } else if (e.target.id === 'performance') {
        AndroidEmulator.setPerformance(e.target.value);
    }
});