// Disaster Preparedness Manager for LifeLine
// Comprehensive disaster response guides

let DISASTER_GUIDES = [];

document.addEventListener('DOMContentLoaded', () => {
    initializeDisasterPage();
});

async function initializeDisasterPage() {
    await loadDisasters();
    renderDisasterGuides();
}

async function loadDisasters() {
    DISASTER_GUIDES = await DataLoader.loadDisasters();
}

function renderDisasterGuides() {
    const container = document.getElementById('disasterGuides');
    if (!container) return;

    container.innerHTML = DISASTER_GUIDES.map(guide => `
        <div class="disaster-section glass-card" data-disaster-id="${guide.id}">
            <div class="disaster-header">
                <div class="disaster-title-wrapper">
                    <span class="disaster-icon">${guide.icon}</span>
                    <h2 class="disaster-title">${guide.title}</h2>
                </div>
                <span class="disaster-toggle">▼</span>
            </div>
            <div class="disaster-content">
                <div class="disaster-body">
                    ${guide.sections.map(section => `
                        <div class="disaster-subsection">
                            <h3 style="font-size: 1.25rem; margin-bottom: 1rem; color: var(--primary);">
                                ${section.title}
                            </h3>
                            <ul style="list-style: none; padding: 0;">
                                ${section.content.map(item => `
                                    <li style="padding: 0.5rem 0; padding-left: 1.5rem; position: relative;">
                                        <span style="position: absolute; left: 0; color: var(--primary);">✓</span>
                                        ${item}
                                    </li>
                                `).join('')}
                            </ul>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `).join('');

    // Add click listeners to headers
    document.querySelectorAll('.disaster-header').forEach(header => {
        header.addEventListener('click', () => {
            const section = header.closest('.disaster-section');
            section.classList.toggle('active');
        });
    });
}
