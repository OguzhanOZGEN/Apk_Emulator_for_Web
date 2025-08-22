// File Manager Module
class FileManager {
    static storageKey = 'apkWebRunnerFiles';
    static maxStorageSize = 50 * 1024 * 1024; // 50MB

    static saveFile(file, metadata) {
        try {
            const files = this.getFiles();
            const fileData = {
                id: Date.now().toString(),
                name: file.name,
                size: file.size,
                type: file.type,
                lastModified: file.lastModified,
                metadata: metadata,
                uploadDate: new Date().toISOString()
            };

            // Check storage limit
            const totalSize = files.reduce((sum, f) => sum + f.size, 0) + file.size;
            if (totalSize > this.maxStorageSize) {
                throw new Error('Depolama alanı dolu! Eski dosyaları silin.');
            }

            files.push(fileData);
            localStorage.setItem(this.storageKey, JSON.stringify(files));
            
            return fileData;
        } catch (error) {
            console.error('File save error:', error);
            throw error;
        }
    }

    static getFiles() {
        try {
            const files = localStorage.getItem(this.storageKey);
            return files ? JSON.parse(files) : [];
        } catch (error) {
            console.error('File retrieval error:', error);
            return [];
        }
    }

    static getFile(fileId) {
        const files = this.getFiles();
        return files.find(f => f.id === fileId);
    }

    static deleteFile(fileId) {
        try {
            const files = this.getFiles();
            const filteredFiles = files.filter(f => f.id !== fileId);
            localStorage.setItem(this.storageKey, JSON.stringify(filteredFiles));
            return true;
        } catch (error) {
            console.error('File deletion error:', error);
            return false;
        }
    }

    static getStorageInfo() {
        const files = this.getFiles();
        const usedSize = files.reduce((sum, f) => sum + f.size, 0);
        
        return {
            totalFiles: files.length,
            usedSize: usedSize,
            freeSize: this.maxStorageSize - usedSize,
            usagePercentage: (usedSize / this.maxStorageSize) * 100
        };
    }

    static formatFileSize(bytes) {
        if (bytes === 0) return '0 B';
        
        const k = 1024;
        const sizes = ['B', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    static clearAllFiles() {
        try {
            localStorage.removeItem(this.storageKey);
            return true;
        } catch (error) {
            console.error('Clear files error:', error);
            return false;
        }
    }

    static exportFilesList() {
        const files = this.getFiles();
        const exportData = {
            exportDate: new Date().toISOString(),
            files: files.map(f => ({
                name: f.name,
                size: f.size,
                uploadDate: f.uploadDate,
                metadata: f.metadata
            }))
        };

        const dataStr = JSON.stringify(exportData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        
        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = 'apk-web-runner-files.json';
        link.click();
    }

    // Utility methods for file validation
    static validateAPK(file) {
        const errors = [];
        
        if (!file.name.toLowerCase().endsWith('.apk')) {
            errors.push('Dosya .apk uzantısında olmalıdır');
        }
        
        if (file.size === 0) {
            errors.push('Dosya boş olamaz');
        }
        
        if (file.size > 100 * 1024 * 1024) { // 100MB
            errors.push('Dosya boyutu 100MB\'dan küçük olmalıdır');
        }
        
        return {
            isValid: errors.length === 0,
            errors: errors
        };
    }

    static getFileIcon(fileName) {
        const extension = fileName.toLowerCase().split('.').pop();
        
        const iconMap = {
            apk: 'fab fa-android',
            zip: 'fas fa-file-archive',
            pdf: 'fas fa-file-pdf',
            txt: 'fas fa-file-alt',
            default: 'fas fa-file'
        };
        
        return iconMap[extension] || iconMap.default;
    }
}