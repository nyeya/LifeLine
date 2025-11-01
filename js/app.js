// Main Application Script for LifeLine
// Handles homepage functionality and initialization

document.addEventListener('DOMContentLoaded', () => {
    // Initialize the application
    initializeApp();
});

function initializeApp() {
    // Update statistics on homepage
    updateStatistics();
    
    // Register service worker for PWA
    registerServiceWorker();
    
    // Check for updates
    checkForUpdates();
}

// Update homepage statistics
function updateStatistics() {
    const contactCount = document.getElementById('contactCount');
    const serviceCount = document.getElementById('serviceCount');
    const guideCount = document.getElementById('guideCount');

    if (contactCount) {
        // Count default contacts plus custom contacts
        const customContacts = StorageManager.getContacts();
        const defaultContactsCount = 15; // Default Ghana emergency contacts
        contactCount.textContent = `${defaultContactsCount + customContacts.length}+`;
    }

    if (serviceCount) {
        // This would be updated based on actual service locations data
        serviceCount.textContent = '50+';
    }

    if (guideCount) {
        // Count available first aid guides
        guideCount.textContent = '12+';
    }
}

// Register service worker for PWA functionality
function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('Service Worker registered successfully:', registration);
            })
            .catch(error => {
                console.log('Service Worker registration failed:', error);
            });
    }
}

// Check for application updates
function checkForUpdates() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.ready.then(registration => {
            registration.update();
        });
    }
}

// Install prompt for PWA
let deferredPrompt;

window.addEventListener('beforeinstallprompt', (e) => {
    // Prevent the mini-infobar from appearing on mobile
    e.preventDefault();
    // Stash the event so it can be triggered later
    deferredPrompt = e;
    
    // Show install button or banner
    showInstallPromotion();
});

function showInstallPromotion() {
    // You can create a custom install button here
    console.log('App can be installed');
}

// Handle app installation
async function installApp() {
    if (deferredPrompt) {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        console.log(`User response to the install prompt: ${outcome}`);
        deferredPrompt = null;
    }
}

// Track app installation
window.addEventListener('appinstalled', () => {
    console.log('LifeLine has been installed');
    UIManager.showToast('LifeLine installed successfully!', 'success');
});

// Handle online/offline status
window.addEventListener('online', () => {
    UIManager.showToast('You are back online', 'success');
});

window.addEventListener('offline', () => {
    UIManager.showToast('You are offline. Some features may be limited.', 'warning');
});

// Export functions for use in other scripts
if (typeof window !== 'undefined') {
    window.LifeLineApp = {
        installApp,
        updateStatistics
    };
}
