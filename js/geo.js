// Geolocation & Nearby Emergency Services for LifeLine Ghana

let SERVICE_LOCATIONS = [];
let userLocation = null;
let currentServiceTypeFilter = 'all';
let currentRegionFilter = 'all';

// Regional anchor coordinates for manual selector fallback
const GHANA_REGION_COORDINATES = {
    northern: { lat: 9.4034, lng: -0.8424, name: 'Northern Region (Tamale)' },
    'greater-accra': { lat: 5.5600, lng: -0.2057, name: 'Greater Accra' },
    ashanti: { lat: 6.6885, lng: -1.6244, name: 'Ashanti Region (Kumasi)' },
    western: { lat: 4.9350, lng: -1.7280, name: 'Western Region (Takoradi)' },
    central: { lat: 5.1328, lng: -1.2789, name: 'Central Region (Cape Coast)' },
    volta: { lat: 6.6110, lng: 0.4710, name: 'Volta Region (Ho)' },
    eastern: { lat: 6.0941, lng: -0.2608, name: 'Eastern Region (Koforidua)' },
    bono: { lat: 7.3399, lng: -2.3268, name: 'Bono Region (Sunyani)' },
    'upper-east': { lat: 10.7856, lng: -0.8514, name: 'Upper East (Bolgatanga)' },
    'upper-west': { lat: 10.0601, lng: -2.5099, name: 'Upper West (Wa)' }
};

document.addEventListener('DOMContentLoaded', () => {
    initializeGeoPage();
});

async function initializeGeoPage() {
    UIManager.showLoading('servicesList');
    await loadServices();
    setupEventListeners();
    checkLocationPermission();
    // Default render all services
    displayServices();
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

    // Facility Type filter pills
    document.querySelectorAll('[data-service-filter]').forEach(pill => {
        pill.addEventListener('click', (e) => {
            document.querySelectorAll('[data-service-filter]').forEach(p => p.classList.remove('active'));
            const target = e.currentTarget;
            target.classList.add('active');
            currentServiceTypeFilter = target.dataset.serviceFilter;
            displayServices();
        });
    });

    // Region Select dropdown fallback
    const regionSelect = document.getElementById('regionSelect');
    if (regionSelect) {
        regionSelect.addEventListener('change', (e) => {
            currentRegionFilter = e.target.value;
            if (currentRegionFilter !== 'all' && GHANA_REGION_COORDINATES[currentRegionFilter]) {
                const coords = GHANA_REGION_COORDINATES[currentRegionFilter];
                userLocation = { lat: coords.lat, lng: coords.lng };
                updateLocationStatus(`Centered on ${coords.name}`, 'info');
            } else if (currentRegionFilter === 'all') {
                userLocation = null;
                updateLocationStatus('Viewing all emergency facilities in Ghana', 'info');
            }
            displayServices();
        });
    }
}

function checkLocationPermission() {
    if ('geolocation' in navigator) {
        navigator.permissions.query({ name: 'geolocation' }).then(result => {
            if (result.state === 'granted') {
                updateLocationStatus('GPS permission active. Click "Detect My Location" to sort by distance.', 'success');
            } else {
                updateLocationStatus('Enable GPS or select your Ghana region below to view nearest facilities.', 'info');
            }
        }).catch(() => {
            updateLocationStatus('Enable GPS or select your Ghana region below.', 'info');
        });
    }
}

function getUserLocation() {
    if (!('geolocation' in navigator)) {
        UIManager.showToast('Geolocation is not supported by your browser', 'error');
        return;
    }

    updateLocationStatus('Detecting precise GPS coordinates in Ghana...', 'loading');
    UIManager.showLoading('servicesList');

    navigator.geolocation.getCurrentPosition(
        (position) => {
            userLocation = {
                lat: position.coords.latitude,
                lng: position.coords.longitude
            };
            updateLocationStatus(`GPS Location Locked (${userLocation.lat.toFixed(3)}°N, ${Math.abs(userLocation.lng).toFixed(3)}°W) — Sorted by proximity`, 'success');
            displayServices();
            UIManager.showToast('Location updated successfully!', 'success');
        },
        (error) => {
            handleLocationError(error);
            displayServices();
        },
        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 30000
        }
    );
}

function handleLocationError(error) {
    let message = 'Unable to acquire GPS signal. You can select your region manually.';
    if (error.code === error.PERMISSION_DENIED) {
        message = 'Location access denied. Please choose your region from the dropdown below.';
    }
    updateLocationStatus(message, 'warning');
    UIManager.showToast(message, 'warning');
}

function updateLocationStatus(message, type) {
    const statusElement = document.getElementById('locationStatus');
    if (statusElement) {
        const typeIcons = {
            success: 'check',
            error: 'alert',
            warning: 'alert',
            loading: 'activity',
            info: 'mappin'
        };
        statusElement.innerHTML = `
            <span style="color: var(--primary); display: flex; width: 20px; height: 20px; flex-shrink: 0;">
                ${UIManager.getIcon(typeIcons[type] || 'info')}
            </span>
            <span style="font-size: 0.875rem; font-weight: 600; color: var(--text-primary);">${message}</span>
        `;
    }
}

function displayServices() {
    const servicesList = document.getElementById('servicesList');
    if (!servicesList) return;

    let list = SERVICE_LOCATIONS;

    // Filter by type
    if (currentServiceTypeFilter !== 'all') {
        list = list.filter(s => s.type === currentServiceTypeFilter);
    }

    // Filter by region if manual filter is chosen and no GPS
    if (currentRegionFilter !== 'all' && !userLocation) {
        list = list.filter(s => s.region === currentRegionFilter);
    }

    // Calculate distance if coordinates exist
    if (userLocation) {
        list = list.map(service => ({
            ...service,
            distance: calculateDistance(
                userLocation.lat,
                userLocation.lng,
                service.lat,
                service.lng
            )
        })).sort((a, b) => (a.distance || 0) - (b.distance || 0));
    }

    if (list.length === 0) {
        servicesList.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">${UIManager.getIcon('mappin')}</div>
                <h3 class="empty-title">No Emergency Facilities Found</h3>
                <p class="empty-desc">Try changing the facility filter or switch regions.</p>
            </div>
        `;
        return;
    }

    servicesList.innerHTML = list.map(service => createServiceCard(service)).join('');
}

function createServiceCard(service) {
    const typeIcons = {
        hospital: 'hospital',
        police: 'police',
        pharmacy: 'pharmacy'
    };

    const typeBadge = {
        hospital: '<span class="badge badge-medical">Emergency Hospital</span>',
        police: '<span class="badge badge-police">Police Command</span>',
        pharmacy: '<span class="badge badge-support">24/7 Pharmacy</span>'
    }[service.type] || '';

    const iconKey = typeIcons[service.type] || 'hospital';

    return `
        <div class="service-card">
            <div class="service-icon-box">
                ${UIManager.getIcon(iconKey)}
            </div>
            <div class="service-info">
                <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                    <h3 class="service-name">${service.name}</h3>
                    ${typeBadge}
                </div>
                <p class="service-address">
                    <span style="display: flex; width: 14px; height: 14px; color: var(--text-muted);">${UIManager.getIcon('mappin')}</span>
                    ${service.address}
                </p>
                ${typeof service.distance === 'number' ? `
                    <span class="service-distance-tag">
                        ${UIManager.getIcon('activity')} ${service.distance < 1 ? (service.distance * 1000).toFixed(0) + ' meters away' : service.distance.toFixed(1) + ' km away'}
                    </span>
                ` : ''}
            </div>
            <div class="service-actions">
                <a href="tel:${service.phone}" class="btn btn-primary" style="padding: 8px 14px; font-size: 0.8125rem;">
                    ${UIManager.getIcon('phone')} Call
                </a>
                <a href="https://www.google.com/maps/dir/?api=1&destination=${service.lat},${service.lng}" 
                   target="_blank" rel="noopener" class="btn btn-secondary" style="padding: 8px 14px; font-size: 0.8125rem;">
                    ${UIManager.getIcon('external')} Directions
                </a>
            </div>
        </div>
    `;
}

// Haversine formula
function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Earth's radius in km
    const dLat = toRadians(lat2 - lat1);
    const dLon = toRadians(lon2 - lon1);
    
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) *
              Math.sin(dLon / 2) * Math.sin(dLon / 2);
    
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

function toRadians(degrees) {
    return degrees * (Math.PI / 180);
}
