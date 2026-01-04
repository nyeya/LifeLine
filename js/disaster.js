// Disaster Preparedness Manager for LifeLine Ghana

let DISASTER_GUIDES = [];

document.addEventListener('DOMContentLoaded', () => {
    initializeDisasterPage();
});

async function initializeDisasterPage() {
    UIManager.showLoading('disasterGuides');
    await loadDisasters();
    renderDisasterGuides();
}

async function loadDisasters() {
    DISASTER_GUIDES = await DataLoader.loadDisasters();
}

function renderDisasterGuides() {
    const container = document.getElementById('disasterGuides');
    if (!container) return;

    if (DISASTER_GUIDES.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">${UIManager.getIcon('alert')}</div>
                <h3 class="empty-title">No Disaster Guides Loaded</h3>
                <p class="empty-desc">Check back or refresh your connection.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = DISASTER_GUIDES.map(guide => createDisasterCard(guide)).join('');
    setupDisasterInteractions();
}

function createDisasterCard(guide) {
    const iconMap = {
        'ghana-floods': 'droplet',
        'bagre-dam': 'alert',
        'market-fire': 'flame',
        'lpg-gas': 'shield-alert',
        'harmattan-hazards': 'activity',
        'cholera-waterborne': 'shield'
    };

    const iconKey = iconMap[guide.id] || 'alert';

    return `
        <div class="disaster-card" data-disaster-id="${guide.id}">
            <div class="disaster-header">
                <div class="disaster-title-group">
                    <div class="disaster-icon-box">
                        ${UIManager.getIcon(iconKey)}
                    </div>
                    <div>
                        <h2 class="disaster-title">${guide.title}</h2>
                        ${guide.severity ? `<span class="disaster-severity">${guide.severity}</span>` : ''}
                    </div>
                </div>
                <span class="disaster-chevron" style="display: flex;">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
                </span>
            </div>
            <div class="disaster-body">
                ${guide.sections.map((section, sIndex) => `
                    <div class="disaster-subsection">
                        <h3 class="disaster-subheading">
                            <span style="color: var(--primary); display: flex;">${UIManager.getIcon('check')}</span>
                            ${section.title}
                        </h3>
                        <ul class="checklist-list">
                            ${section.content.map((item, iIndex) => {
                                const checkKey = `lifeline_check_${guide.id}_${sIndex}_${iIndex}`;
                                const isChecked = localStorage.getItem(checkKey) === 'true';
                                return `
                                    <li class="checklist-item ${isChecked ? 'checked' : ''}" data-check-key="${checkKey}">
                                        <input type="checkbox" class="checklist-checkbox" ${isChecked ? 'checked' : ''}>
                                        <span>${item}</span>
                                    </li>
                                `;
                            }).join('')}
                        </ul>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

function setupDisasterInteractions() {
    // Accordion toggle
    document.querySelectorAll('.disaster-header').forEach(header => {
        header.addEventListener('click', () => {
            const card = header.closest('.disaster-card');
            card.classList.toggle('active');
        });
    });

    // Checkbox toggles with persistence
    document.querySelectorAll('.checklist-item').forEach(item => {
        item.addEventListener('click', (e) => {
            const checkbox = item.querySelector('.checklist-checkbox');
            if (e.target !== checkbox) {
                checkbox.checked = !checkbox.checked;
            }
            const isChecked = checkbox.checked;
            item.classList.toggle('checked', isChecked);
            const key = item.dataset.checkKey;
            if (key) {
                localStorage.setItem(key, isChecked ? 'true' : 'false');
            }
        });
    });
}
