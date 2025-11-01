// Geolocation Manager for LifeLine
// Handles finding nearby emergency services using user location

let SERVICE_LOCATIONS = [];
let userLocation = null;
let currentFilter = 'all';

document.addEventListener('DOMContentLoaded', () => {
    initializeGeoPage();
});

async function initializeGeoPage() {
    await loadServices();
    setupEventListeners();
    checkLocationPermission();
}

async function loadServices() {
    SERVICE_LOCATIONS = await DataLoader.loadServices();
}

function setupEventListeners() {
    // Find location button
    const findLocationBtn = document.getElementById('findLocationBtn');
    if (findLocationBtn) {
        findLocationBtn.addEventListener('click', getUserLocation);
    }

    // Filter tabs
    document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.addEventListener('click', (e) => {
            document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
            e.target.classList.add('active');
            currentFilter = e.target.dataset.filter;
            if (userLocation) {
                displayNearbyServices();
            }
        });
    });
}

function checkLocationPermission() {
    if ('geolocation' in navigator) {
        navigator.permissions.query({ name: 'geolocation' }).then(result => {
            if (result.state === 'granted') {
                updateLocationStatus('Location access granted. Click to find services.', 'success');
            } else if (result.state === 'prompt') {
                updateLocationStatus('Click "Find My Location" to discover nearby services', 'info');
            } else {
                updateLocationStatus('Location access denied. Please enable in settings.', 'error');
            }
        });
    } else {
        updateLocationStatus('Geolocation not supported by your browser', 'error');
    }
}

function getUserLocation() {
    if (!('geolocation' in navigator)) {
        UIManager.showToast('Geolocation is not supported', 'error');
        return;
    }

    updateLocationStatus('Getting your location...', 'loading');
    UIManager.showLoading('servicesList');

    navigator.geolocation.getCurrentPosition(
        (position) => {
            userLocation = {
                lat: position.coords.latitude,
                lng: position.coords.longitude
            };
            updateLocationStatus(`Location found: ${userLocation.lat.toFixed(4)}, ${userLocation.lng.toFixed(4)}`, 'success');
            UIManager.hideLoading();
            displayNearbyServices();
        },
        (error) => {
            UIManager.hideLoading();
            handleLocationError(error);
        },
        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        }
    );
}

function handleLocationError(error) {
    let message = 'Unable to get your location';
    
    switch (error.code) {
        case error.PERMISSION_DENIED:
            message = 'Location access denied. Please enable location services.';
            break;
        case error.POSITION_UNAVAILABLE:
            message = 'Location information unavailable.';
            break;
        case error.TIMEOUT:
            message = 'Location request timed out.';
            break;
    }
    
    updateLocationStatus(message, 'error');
    UIManager.showToast(message, 'error');
}

function updateLocationStatus(message, type) {
    const statusElement = document.getElementById('locationStatus');
    if (statusElement) {
        const icons = {
            success: '✓',
            error: '✕',
            loading: '⏳',
            info: 'ℹ'
        };
        
        statusElement.innerHTML = `
            <span class="status-icon">${icons[type] || icons.info}</span>
            <span class="status-text">${message}</span>
        `;
    }
}

function displayNearbyServices() {
    const servicesList = document.getElementById('servicesList');
    if (!servicesList || !userLocation) return;

    // Calculate distances and sort
    const servicesWithDistance = SERVICE_LOCATIONS.map(service => ({
        ...service,
        distance: calculateDistance(
            userLocation.lat,
            userLocation.lng,
            service.lat,
            service.lng
        )
    })).sort((a, b) => a.distance - b.distance);

    // Filter by type if needed
    let filteredServices = servicesWithDistance;
    if (currentFilter !== 'all') {
        filteredServices = servicesWithDistance.filter(s => s.type === currentFilter);
    }

    // Render services
    if (filteredServices.length === 0) {
        servicesList.style.display = 'none';
        const container = servicesList.parentElement;
        let emptyState = container.querySelector('.empty-state');
        if (!emptyState) {
            emptyState = document.createElement('div');
            emptyState.className = 'empty-state';
            container.appendChild(emptyState);
        }
        emptyState.innerHTML = `
            <div class="empty-icon">🔍</div>
            <h3 class="empty-title">No Services Found</h3>
            <p class="empty-description">Try changing the filter or check back later</p>
        `;
        return;
    }

    servicesList.style.display = '';
    const emptyState = servicesList.parentElement.querySelector('.empty-state');
    if (emptyState) {
        emptyState.remove();
    }

    servicesList.innerHTML = filteredServices.map(service => createServiceCard(service)).join('');
}

function createServiceCard(service) {
    const typeIcons = {
        hospital: '🏥',
        police: '👮',
        pharmacy: '💊'
    };

    return `
        <div class="service-card glass-card">
            <div class="service-icon">${typeIcons[service.type] || '📍'}</div>
            <div class="service-info">
                <h3 class="service-name">${service.name}</h3>
                <p class="service-address">${service.address}</p>
                <span class="service-distance">${service.distance.toFixed(2)} km away</span>
            </div>
            <div class="service-actions">
                <a href="tel:${service.phone}" class="btn-icon" title="Call">📞</a>
                <a href="https://www.google.com/maps/dir/?api=1&destination=${service.lat},${service.lng}" 
                   target="_blank" class="btn-icon" title="Get Directions">🗺️</a>
            </div>
        </div>
    `;
}

// Haversine formula to calculate distance between two coordinates
function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Earth's radius in kilometers
    const dLat = toRadians(lat2 - lat1);
    const dLon = toRadians(lon2 - lon1);
    
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) *
              Math.sin(dLon / 2) * Math.sin(dLon / 2);
    
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;
    
    return distance;
}

function toRadians(degrees) {
    return degrees * (Math.PI / 180);
}
