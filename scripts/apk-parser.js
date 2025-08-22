// APK Parser Module
class APKParser {
    static async parse(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            
            reader.onload = async (e) => {
                try {
                    const arrayBuffer = e.target.result;
                    const apkData = await this.extractAPKInfo(arrayBuffer, file.name);
                    resolve(apkData);
                } catch (error) {
                    reject(error);
                }
            };
            
            reader.onerror = () => reject(new Error('Dosya okunamadı'));
            reader.readAsArrayBuffer(file);
        });
    }

    static async extractAPKInfo(arrayBuffer, fileName) {
        try {
            // This is a simplified APK parser
            // In a real implementation, you would need to properly parse the APK structure
            
            // For now, we'll extract basic info and create a mock response
            const mockData = await this.createMockAPKData(arrayBuffer, fileName);
            return mockData;
            
        } catch (error) {
            console.error('APK parsing error:', error);
            throw new Error('APK analizi yapılamadı');
        }
    }

    static async createMockAPKData(arrayBuffer, fileName) {
        // Generate basic info from file
        const name = fileName.replace('.apk', '').replace(/[_-]/g, ' ');
        const package = `com.app.${name.toLowerCase().replace(/\s+/g, '')}`;
        const version = '1.0.0';
        
        // Try to extract real APK data (simplified)
        let realData = null;
        try {
            realData = await this.parseAPKStructure(arrayBuffer);
        } catch (error) {
            console.warn('Could not parse APK structure, using mock data');
        }

        return {
            name: realData?.name || this.generateAppName(name),
            package: realData?.package || package,
            version: realData?.version || version,
            icon: realData?.icon || await this.generateAppIcon(name),
            permissions: realData?.permissions || [],
            size: arrayBuffer.byteLength,
            minSdkVersion: realData?.minSdkVersion || 21,
            targetSdkVersion: realData?.targetSdkVersion || 30
        };
    }

    static async parseAPKStructure(arrayBuffer) {
        // This is where you would implement real APK parsing
        // For now, return null to use mock data
        
        // Real implementation would:
        // 1. Parse ZIP structure
        // 2. Extract AndroidManifest.xml
        // 3. Parse binary XML
        // 4. Extract app icon from resources
        // 5. Parse package info
        
        return null;
    }

    static generateAppName(baseName) {
        const appNames = [
            'Müzik Çalar',
            'Fotoğraf Editörü',
            'Oyun Merkezi',
            'Sosyal Medya',
            'Haber Uygulaması',
            'Hava Durumu',
            'Harita',
            'Alışveriş',
            'Fitness Tracker',
            'Video Oynatıcı'
        ];
        
        return baseName.length > 3 ? 
            baseName.split(' ').map(word => 
                word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
            ).join(' ') : 
            appNames[Math.floor(Math.random() * appNames.length)];
    }

    static async generateAppIcon(name) {
        // Create a simple colored icon based on app name
        const canvas = document.createElement('canvas');
        canvas.width = 120;
        canvas.height = 120;
        const ctx = canvas.getContext('2d');

        // Generate color based on name hash
        const hash = this.hashCode(name);
        const hue = Math.abs(hash) % 360;
        
        // Create gradient background
        const gradient = ctx.createLinearGradient(0, 0, 120, 120);
        gradient.addColorStop(0, `hsl(${hue}, 70%, 60%)`);
        gradient.addColorStop(1, `hsl(${hue + 30}, 70%, 40%)`);
        
        ctx.fillStyle = gradient;
        ctx.roundRect(10, 10, 100, 100, 20);
        ctx.fill();
        
        // Add app initial
        ctx.fillStyle = 'white';
        ctx.font = 'bold 48px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(name.charAt(0).toUpperCase(), 60, 60);
        
        return canvas.toDataURL('image/png');
    }

    static hashCode(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash; // Convert to 32bit integer
        }
        return hash;
    }

    // Helper method for rounded rectangles
    static setupCanvasHelpers() {
        if (!CanvasRenderingContext2D.prototype.roundRect) {
            CanvasRenderingContext2D.prototype.roundRect = function(x, y, width, height, radius) {
                this.beginPath();
                this.moveTo(x + radius, y);
                this.lineTo(x + width - radius, y);
                this.quadraticCurveTo(x + width, y, x + width, y + radius);
                this.lineTo(x + width, y + height - radius);
                this.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
                this.lineTo(x + radius, y + height);
                this.quadraticCurveTo(x, y + height, x, y + height - radius);
                this.lineTo(x, y + radius);
                this.quadraticCurveTo(x, y, x + radius, y);
                this.closePath();
            };
        }
    }
}

// Initialize canvas helpers
APKParser.setupCanvasHelpers();