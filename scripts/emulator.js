// Android Emulator Module
class AndroidEmulator {
    static isRunning = false;
    static currentApp = null;
    static screenSize = 'medium';
    static performance = 'medium';

    static async start(appData) {
        this.currentApp = appData;
        this.isRunning = true;
        
        const screenElement = document.getElementById('device-screen');
        
        // Show loading
        screenElement.innerHTML = `
            <div class="screen-content">
                <div class="loading-spinner">
                    <i class="fas fa-spinner fa-spin"></i>
                    <p>Uygulama başlatılıyor...</p>
                </div>
            </div>
        `;

        // Simulate app loading
        await this.delay(2000);

        // Show mock app interface
        this.renderAppInterface();
        
        // Update device header
        document.getElementById('device-name').textContent = appData.name;
    }

    static renderAppInterface() {
        const screenElement = document.getElementById('device-screen');
        
        // Create a mock Android interface
        screenElement.innerHTML = `
            <div class="android-interface">
                <div class="status-bar">
                    <div class="status-left">
                        <span class="time">${new Date().toLocaleTimeString('tr-TR', {hour: '2-digit', minute: '2-digit'})}</span>
                    </div>
                    <div class="status-right">
                        <i class="fas fa-wifi"></i>
                        <i class="fas fa-signal"></i>
                        <i class="fas fa-battery-three-quarters"></i>
                    </div>
                </div>
                
                <div class="app-content">
                    <div class="app-header">
                        <img src="${this.currentApp.icon}" class="app-logo" alt="${this.currentApp.name}">
                        <h3>${this.currentApp.name}</h3>
                        <p>v${this.currentApp.version}</p>
                    </div>
                    
                    <div class="app-demo">
                        <div class="demo-section">
                            <h4>Uygulama Özellikleri</h4>
                            <ul>
                                <li><i class="fas fa-check"></i> Modern arayüz tasarımı</li>
                                <li><i class="fas fa-check"></i> Hızlı performans</li>
                                <li><i class="fas fa-check"></i> Kullanıcı dostu deneyim</li>
                                <li><i class="fas fa-check"></i> Güvenli veri işleme</li>
                            </ul>
                        </div>
                        
                        <div class="demo-actions">
                            <button class="demo-btn primary" onclick="AndroidEmulator.demoAction('like')">
                                <i class="fas fa-thumbs-up"></i> Beğen
                            </button>
                            <button class="demo-btn secondary" onclick="AndroidEmulator.demoAction('share')">
                                <i class="fas fa-share"></i> Paylaş
                            </button>
                            <button class="demo-btn" onclick="AndroidEmulator.demoAction('info')">
                                <i class="fas fa-info"></i> Bilgi
                            </button>
                        </div>
                    </div>
                </div>
                
                <div class="navigation-bar">
                    <button class="nav-btn" onclick="AndroidEmulator.sendCommand('back')">
                        <i class="fas fa-arrow-left"></i>
                    </button>
                    <button class="nav-btn" onclick="AndroidEmulator.sendCommand('home')">
                        <i class="fas fa-circle"></i>
                    </button>
                    <button class="nav-btn" onclick="AndroidEmulator.sendCommand('recent')">
                        <i class="fas fa-square"></i>
                    </button>
                </div>
            </div>
        `;

        this.addEmulatorStyles();
    }

    static addEmulatorStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .android-interface {
                width: 100%;
                height: 100%;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                display: flex;
                flex-direction: column;
            }
            
            .status-bar {
                background: rgba(0, 0, 0, 0.8);
                color: white;
                padding: 8px 15px;
                display: flex;
                justify-content: space-between;
                align-items: center;
                font-size: 12px;
            }
            
            .status-right {
                display: flex;
                gap: 8px;
            }
            
            .app-content {
                flex: 1;
                padding: 20px;
                overflow-y: auto;
            }
            
            .app-header {
                text-align: center;
                color: white;
                margin-bottom: 30px;
            }
            
            .app-logo {
                width: 60px;
                height: 60px;
                border-radius: 12px;
                margin-bottom: 10px;
                box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
            }
            
            .app-header h3 {
                margin-bottom: 5px;
                font-size: 18px;
            }
            
            .app-header p {
                opacity: 0.8;
                font-size: 14px;
            }
            
            .app-demo {
                background: rgba(255, 255, 255, 0.1);
                backdrop-filter: blur(10px);
                border-radius: 15px;
                padding: 20px;
                color: white;
            }
            
            .demo-section h4 {
                margin-bottom: 15px;
                color: #fff;
            }
            
            .demo-section ul {
                list-style: none;
                padding: 0;
            }
            
            .demo-section li {
                padding: 8px 0;
                display: flex;
                align-items: center;
                gap: 10px;
            }
            
            .demo-section i {
                color: #4CAF50;
            }
            
            .demo-actions {
                margin-top: 20px;
                display: flex;
                gap: 10px;
                flex-wrap: wrap;
            }
            
            .demo-btn {
                padding: 10px 15px;
                border: none;
                border-radius: 8px;
                cursor: pointer;
                transition: all 0.3s ease;
                display: flex;
                align-items: center;
                gap: 5px;
                font-size: 14px;
            }
            
            .demo-btn.primary {
                background: #4CAF50;
                color: white;
            }
            
            .demo-btn.secondary {
                background: #2196F3;
                color: white;
            }
            
            .demo-btn:not(.primary):not(.secondary) {
                background: rgba(255, 255, 255, 0.2);
                color: white;
            }
            
            .demo-btn:hover {
                transform: translateY(-2px);
                box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
            }
            
            .navigation-bar {
                background: rgba(0, 0, 0, 0.8);
                padding: 15px;
                display: flex;
                justify-content: center;
                gap: 30px;
            }
            
            .nav-btn {
                background: none;
                border: none;
                color: white;
                font-size: 18px;
                cursor: pointer;
                padding: 10px;
                border-radius: 50%;
                transition: all 0.3s ease;
            }
            
            .nav-btn:hover {
                background: rgba(255, 255, 255, 0.1);
            }
        `;
        
        document.head.appendChild(style);
    }

    static sendCommand(command) {
        if (!this.isRunning) {
            console.warn('Emulator is not running');
            return;
        }

        console.log(`Emulator command: ${command}`);

        switch (command) {
            case 'back':
                this.handleBackCommand();
                break;
            case 'home':
                this.handleHomeCommand();
                break;
            case 'menu':
                this.handleMenuCommand();
                break;
            case 'recent':
                this.handleRecentCommand();
                break;
        }
    }

    static handleBackCommand() {
        // Simulate back button behavior
        const appContent = document.querySelector('.app-content');
        if (appContent) {
            appContent.style.transform = 'translateX(100%)';
            setTimeout(() => {
                appContent.style.transform = 'translateX(0)';
            }, 300);
        }
    }

    static handleHomeCommand() {
        // Simulate home button - show launcher
        const screenElement = document.getElementById('device-screen');
        screenElement.innerHTML = `
            <div class="android-interface">
                <div class="status-bar">
                    <div class="status-left">
                        <span class="time">${new Date().toLocaleTimeString('tr-TR', {hour: '2-digit', minute: '2-digit'})}</span>
                    </div>
                    <div class="status-right">
                        <i class="fas fa-wifi"></i>
                        <i class="fas fa-signal"></i>
                        <i class="fas fa-battery-three-quarters"></i>
                    </div>
                </div>
                
                <div class="home-screen">
                    <div class="wallpaper">
                        <h2>Android Ana Ekran</h2>
                        <p>Uygulamayı yeniden başlatmak için tıklayın</p>
                        <button class="restart-btn" onclick="AndroidEmulator.restartApp()">
                            <i class="fas fa-redo"></i> Uygulamayı Başlat
                        </button>
                    </div>
                </div>
                
                <div class="navigation-bar">
                    <button class="nav-btn" onclick="AndroidEmulator.sendCommand('back')">
                        <i class="fas fa-arrow-left"></i>
                    </button>
                    <button class="nav-btn active" onclick="AndroidEmulator.sendCommand('home')">
                        <i class="fas fa-circle"></i>
                    </button>
                    <button class="nav-btn" onclick="AndroidEmulator.sendCommand('recent')">
                        <i class="fas fa-square"></i>
                    </button>
                </div>
            </div>
        `;
    }

    static handleMenuCommand() {
        // Show app menu
        if (window.appRunner) {
            window.appRunner.showToast('Menü açıldı', 'info');
        }
    }

    static handleRecentCommand() {
        // Show recent apps
        if (window.appRunner) {
            window.appRunner.showToast('Son kullanılan uygulamalar', 'info');
        }
    }

    static async restartApp() {
        if (this.currentApp) {
            await this.start(this.currentApp);
        }
    }

    static demoAction(action) {
        const messages = {
            like: 'Uygulama beğenildi! ❤️',
            share: 'Paylaşım linki kopyalandı! 📋',
            info: 'Uygulama bilgileri gösteriliyor ℹ️'
        };

        if (window.appRunner) {
            window.appRunner.showToast(messages[action] || 'Eylem gerçekleştirildi', 'success');
        }
    }

    static setScreenSize(size) {
        this.screenSize = size;
        const deviceScreen = document.getElementById('device-screen');
        
        const sizes = {
            small: { width: 250, height: 400 },
            medium: { width: 300, height: 500 },
            large: { width: 350, height: 600 }
        };

        const selectedSize = sizes[size];
        deviceScreen.style.width = selectedSize.width + 'px';
        deviceScreen.style.height = selectedSize.height + 'px';

        if (window.appRunner) {
            window.appRunner.showToast(`Ekran boyutu: ${size}`, 'info');
        }
    }

    static setPerformance(level) {
        this.performance = level;
        
        if (window.appRunner) {
            window.appRunner.showToast(`Performans seviyesi: ${level}`, 'info');
        }
    }

    static stop() {
        this.isRunning = false;
        this.currentApp = null;
        
        const screenElement = document.getElementById('device-screen');
        screenElement.innerHTML = `
            <div class="screen-content">
                <div class="loading-spinner">
                    <i class="fas fa-mobile-alt"></i>
                    <p>Emülatör durduruldu</p>
                </div>
            </div>
        `;
    }

    static delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}