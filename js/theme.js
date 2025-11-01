// Theme Manager for LifeLine
// Handles dark mode, color themes, and accessibility settings

const ThemeManager = {
    // Initialize theme on page load
    init() {
        const settings = StorageManager.getSettings();
        this.applyTheme(settings);
        this.setupEventListeners();
    },

    // Apply all theme settings
    applyTheme(settings) {
        // Dark mode
        if (settings.darkMode) {
            document.documentElement.setAttribute('data-theme', 'dark');
        } else {
            document.documentElement.removeAttribute('data-theme');
        }

        // Color theme
        document.documentElement.setAttribute('data-color-theme', settings.theme);

        // Font size
        document.documentElement.setAttribute('data-font-size', settings.fontSize);

        // Reduce motion
        if (settings.reduceMotion) {
            document.documentElement.setAttribute('data-reduce-motion', 'true');
        } else {
            document.documentElement.removeAttribute('data-reduce-motion');
        }

        // High contrast
        if (settings.highContrast) {
            document.documentElement.setAttribute('data-high-contrast', 'true');
        } else {
            document.documentElement.removeAttribute('data-high-contrast');
        }
    },

    // Toggle dark mode
    toggleDarkMode() {
        const settings = StorageManager.getSettings();
        settings.darkMode = !settings.darkMode;
        StorageManager.saveSettings(settings);
        this.applyTheme(settings);
        return settings.darkMode;
    },

    // Change color theme
    changeColorTheme(theme) {
        const settings = StorageManager.getSettings();
        settings.theme = theme;
        StorageManager.saveSettings(settings);
        this.applyTheme(settings);
    },

    // Change font size
    changeFontSize(size) {
        const settings = StorageManager.getSettings();
        settings.fontSize = Math.max(0, Math.min(3, size));
        StorageManager.saveSettings(settings);
        this.applyTheme(settings);
        return settings.fontSize;
    },

    // Increase font size
    increaseFontSize() {
        const settings = StorageManager.getSettings();
        return this.changeFontSize(settings.fontSize + 1);
    },

    // Decrease font size
    decreaseFontSize() {
        const settings = StorageManager.getSettings();
        return this.changeFontSize(settings.fontSize - 1);
    },

    // Toggle reduce motion
    toggleReduceMotion() {
        const settings = StorageManager.getSettings();
        settings.reduceMotion = !settings.reduceMotion;
        StorageManager.saveSettings(settings);
        this.applyTheme(settings);
        return settings.reduceMotion;
    },

    // Toggle high contrast
    toggleHighContrast() {
        const settings = StorageManager.getSettings();
        settings.highContrast = !settings.highContrast;
        StorageManager.saveSettings(settings);
        this.applyTheme(settings);
        return settings.highContrast;
    },

    // Toggle text-to-speech
    toggleTextToSpeech() {
        const settings = StorageManager.getSettings();
        settings.textToSpeech = !settings.textToSpeech;
        StorageManager.saveSettings(settings);
        return settings.textToSpeech;
    },

    // Setup event listeners for settings page
    setupEventListeners() {
        // Dark mode toggle
        const darkModeToggle = document.getElementById('darkModeToggle');
        if (darkModeToggle) {
            darkModeToggle.addEventListener('change', () => {
                this.toggleDarkMode();
            });
        }

        // Theme select
        const themeSelect = document.getElementById('themeSelect');
        if (themeSelect) {
            themeSelect.addEventListener('change', (e) => {
                this.changeColorTheme(e.target.value);
            });
        }

        // Font size controls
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

        // Reduce motion toggle
        const reduceMotionToggle = document.getElementById('reduceMotionToggle');
        if (reduceMotionToggle) {
            reduceMotionToggle.addEventListener('change', () => {
                this.toggleReduceMotion();
            });
        }

        // High contrast toggle
        const highContrastToggle = document.getElementById('highContrastToggle');
        if (highContrastToggle) {
            highContrastToggle.addEventListener('change', () => {
                this.toggleHighContrast();
            });
        }

        // Text-to-speech toggle
        const ttsToggle = document.getElementById('ttsToggle');
        if (ttsToggle) {
            ttsToggle.addEventListener('change', () => {
                this.toggleTextToSpeech();
            });
        }
    },

    // Update font size display
    updateFontSizeDisplay(size) {
        const fontSizeValue = document.getElementById('fontSizeValue');
        if (fontSizeValue) {
            const sizes = ['Small', 'Medium', 'Large', 'Extra Large'];
            fontSizeValue.textContent = sizes[size];
        }
    }
};

// Initialize theme when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        ThemeManager.init();
    });
} else {
    ThemeManager.init();
}

// Make it available globally
if (typeof window !== 'undefined') {
    window.ThemeManager = ThemeManager;
}
