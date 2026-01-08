// Main Application Script for LifeLine Ghana

document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

async function initializeApp() {
    updateStatistics();
    registerServiceWorker();
}

async function updateStatistics() {
    const contactCount = document.getElementById('contactCount');
    const serviceCount = document.getElementById('serviceCount');
    const guideCount = document.getElementById('guideCount');

    try {
        const contacts = await DataLoader.loadContacts();
        const customContacts = StorageManager.getContacts();
        if (contactCount) {
            contactCount.textContent = `${contacts.length + customContacts.length}+`;
        }

        const services = await DataLoader.loadServices();
        if (serviceCount) {
            serviceCount.textContent = `${services.length}+`;
        }

        const guides = await DataLoader.loadGuides();
        if (guideCount) {
            guideCount.textContent = `${guides.length}+`;
        }
    } catch (e) {
        if (contactCount) contactCount.textContent = '25+';
        if (serviceCount) serviceCount.textContent = '25+';
        if (guideCount) guideCount.textContent = '12+';
    }
}

function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js')
            .then(reg => {
                console.log('LifeLine SW registered');
            })
            .catch(err => {
                console.log('SW Registration error:', err);
            });
    }
}
