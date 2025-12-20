// Theme & Accessibility Manager for LifeLine Ghana

const ThemeManager = {
    init() {
        const settings = StorageManager.getSettings();
        this.applyTheme(settings);
        this.setupEventListeners();
    },

    applyTheme(settings) {
        // Dark Mode
        if (settings.darkMode) {
            document.documentElement.setAttribute('data-theme', 'dark');
        } else {
            document.documentElement.removeAttribute('data-theme');
        }

        // Color Theme
        const theme = settings.theme || 'emerald';
        document.documentElement.setAttribute('data-color-theme', theme);

        // Font Size Scale
        document.documentElement.setAttribute('data-font-size', settings.fontSize ?? 1);

        // Reduce Motion
        if (settings.reduceMotion) {
            document.documentElement.setAttribute('data-reduce-motion', 'true');
        } else {
            document.documentElement.removeAttribute('data-reduce-motion');
        }

        // High Contrast
        if (settings.highContrast) {
            document.documentElement.setAttribute('data-high-contrast', 'true');
        } else {
            document.documentElement.removeAttribute('data-high-contrast');
        }
    },

    toggleDarkMode() {
        const settings = StorageManager.getSettings();
        settings.darkMode = !settings.darkMode;
        StorageManager.saveSettings(settings);
        this.applyTheme(settings);
        return settings.darkMode;
    },

    changeColorTheme(theme) {
        const settings = StorageManager.getSettings();
        settings.theme = theme;
        StorageManager.saveSettings(settings);
        this.applyTheme(settings);
    },

    changeFontSize(size) {
        const settings = StorageManager.getSettings();
        settings.fontSize = Math.max(0, Math.min(3, size));
        StorageManager.saveSettings(settings);
        this.applyTheme(settings);
        return settings.fontSize;
    },

    increaseFontSize() {
        const settings = StorageManager.getSettings();
        return this.changeFontSize((settings.fontSize ?? 1) + 1);
    },

    decreaseFontSize() {
        const settings = StorageManager.getSettings();
        return this.changeFontSize((settings.fontSize ?? 1) - 1);
    },

    toggleReduceMotion() {
        const settings = StorageManager.getSettings();
        settings.reduceMotion = !settings.reduceMotion;
        StorageManager.saveSettings(settings);
        this.applyTheme(settings);
        return settings.reduceMotion;
    },

    toggleHighContrast() {
        const settings = StorageManager.getSettings();
        settings.highContrast = !settings.highContrast;
        StorageManager.saveSettings(settings);
        this.applyTheme(settings);
        return settings.highContrast;
    },

    toggleTextToSpeech() {
        const settings = StorageManager.getSettings();
        settings.textToSpeech = !settings.textToSpeech;
        StorageManager.saveSettings(settings);
        return settings.textToSpeech;
    },

    setupEventListeners() {
        // Dark mode toggle
        const darkModeToggle = document.getElementById('darkModeToggle');
        if (darkModeToggle) {
            darkModeToggle.addEventListener('change', () => {
                const isDark = this.toggleDarkMode();
                UIManager.showToast(`Dark Mode ${isDark ? 'Enabled' : 'Disabled'}`, 'info');
            });
        }

        // Theme Select
        const themeSelect = document.getElementById('themeSelect');
        if (themeSelect) {
            themeSelect.addEventListener('change', (e) => {
                this.changeColorTheme(e.target.value);
                UIManager.showToast('Color scheme updated', 'success');
            });
        }

        // Font Size Steppers
        const increaseFontBtn = document.getElementById('increaseFontBtn');
        const decreaseFontBtn = document.getElementById('decreaseFontBtn');
        
        if (increaseFontBtn) {
            increaseFontBtn.addEventListener('click', () => {
                const size = this.increaseFontSize();
                this.updateFontSizeDisplay(size);
            });
        }

        if (decreaseFontBtn) {
            decreaseFontBtn.addEventListener('click', () => {
                const size = this.decreaseFontSize();
                this.updateFontSizeDisplay(size);
            });
        }

        // Reduce Motion Toggle
        const reduceMotionToggle = document.getElementById('reduceMotionToggle');
        if (reduceMotionToggle) {
            reduceMotionToggle.addEventListener('change', () => {
                const reduced = this.toggleReduceMotion();
                UIManager.showToast(`Motion animations ${reduced ? 'minimized' : 'restored'}`, 'info');
            });
        }

        // High Contrast Toggle
        const highContrastToggle = document.getElementById('highContrastToggle');
        if (highContrastToggle) {
            highContrastToggle.addEventListener('change', () => {
                const high = this.toggleHighContrast();
                UIManager.showToast(`High Contrast Mode ${high ? 'Enabled' : 'Disabled'}`, 'info');
            });
        }

        // Text-to-Speech Toggle
        const ttsToggle = document.getElementById('ttsToggle');
        if (ttsToggle) {
            ttsToggle.addEventListener('change', () => {
                const enabled = this.toggleTextToSpeech();
                UIManager.showToast(`Text-to-speech audio ${enabled ? 'enabled' : 'disabled'}`, 'info');
            });
        }
    },

    updateFontSizeDisplay(size) {
        const fontSizeValue = document.getElementById('fontSizeValue');
        if (fontSizeValue) {
            const labels = ['Small (14px)', 'Standard (16px)', 'Large (18px)', 'Extra Large (20px)'];
            fontSizeValue.textContent = labels[size] || 'Standard';
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    ThemeManager.init();
});

if (typeof window !== 'undefined') {
    window.ThemeManager = ThemeManager;
}
