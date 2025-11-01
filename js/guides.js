// First Aid Guides Manager for LifeLine
// Comprehensive first aid instructions with step-by-step guidance

let FIRST_AID_GUIDES = [];
let currentGuide = null;
let speechSynthesis = window.speechSynthesis;

document.addEventListener('DOMContentLoaded', () => {
    initializeGuidesPage();
});

async function initializeGuidesPage() {
    await loadGuides();
    setupEventListeners();
    renderGuides();
}

async function loadGuides() {
    FIRST_AID_GUIDES = await DataLoader.loadGuides();
}

function setupEventListeners() {
    // Search functionality
    const searchInput = document.getElementById('searchGuides');
    if (searchInput) {
        searchInput.addEventListener('input', UIManager.debounce((e) => {
            filterAndRenderGuides(e.target.value);
        }, 300));
    }

    // Save guide button
    const saveGuideBtn = document.getElementById('saveGuideBtn');
    if (saveGuideBtn) {
        saveGuideBtn.addEventListener('click', handleSaveGuide);
    }

    // Speak guide button
    const speakGuideBtn = document.getElementById('speakGuideBtn');
    if (speakGuideBtn) {
        speakGuideBtn.addEventListener('click', handleSpeakGuide);
    }
}

function filterAndRenderGuides(query) {
    const filtered = UIManager.filterItems(FIRST_AID_GUIDES, query, ['title', 'description']);
    renderGuides(filtered);
}

function renderGuides(guides = FIRST_AID_GUIDES) {
    const grid = document.getElementById('guidesGrid');
    if (!grid) return;

    if (guides.length === 0) {
        grid.style.display = 'none';
        const container = grid.parentElement;
        let emptyState = container.querySelector('.empty-state');
        if (!emptyState) {
            emptyState = document.createElement('div');
            emptyState.className = 'empty-state';
            container.appendChild(emptyState);
        }
        emptyState.innerHTML = `
            <div class="empty-icon">📚</div>
            <h3 class="empty-title">No Guides Found</h3>
            <p class="empty-description">Try adjusting your search</p>
        `;
        return;
    }

    grid.style.display = '';
    const emptyState = grid.parentElement.querySelector('.empty-state');
    if (emptyState) {
        emptyState.remove();
    }

    grid.innerHTML = guides.map(guide => `
        <div class="guide-card glass-card" data-guide-id="${guide.id}">
            <div class="guide-icon">${guide.icon}</div>
            <h3 class="guide-title">${guide.title}</h3>
            <p class="guide-description">${guide.description}</p>
        </div>
    `).join('');

    // Add click listeners
    document.querySelectorAll('.guide-card').forEach(card => {
        card.addEventListener('click', () => {
            const guideId = card.dataset.guideId;
            showGuideDetail(guideId);
        });
    });
}

function showGuideDetail(guideId) {
    currentGuide = FIRST_AID_GUIDES.find(g => g.id === guideId);
    if (!currentGuide) return;

    const modal = document.getElementById('guideModal');
    const title = document.getElementById('guideTitle');
    const content = document.getElementById('guideContent');
    const saveBtn = document.getElementById('saveGuideBtn');

    title.textContent = currentGuide.title;
    
    // Update save button state
    if (StorageManager.isGuideSaved(guideId)) {
        saveBtn.textContent = '★';
        saveBtn.title = 'Remove from saved';
    } else {
        saveBtn.textContent = '⭐';
        saveBtn.title = 'Save guide';
    }

    // Render steps
    content.innerHTML = `
        <div class="guide-steps">
            ${currentGuide.steps.map((step, index) => `
                <div class="guide-step">
                    <div class="step-number">${index + 1}</div>
                    <div class="step-content">
                        <h4 class="step-title">${step.title}</h4>
                        <p class="step-description">${step.description}</p>
                    </div>
                </div>
            `).join('')}
        </div>
    `;

    UIManager.openModal('guideModal');
}

function handleSaveGuide() {
    if (!currentGuide) return;

    if (StorageManager.isGuideSaved(currentGuide.id)) {
        StorageManager.removeSavedGuide(currentGuide.id);
        UIManager.showToast('Guide removed from saved', 'info');
        document.getElementById('saveGuideBtn').textContent = '⭐';
    } else {
        StorageManager.saveGuide(currentGuide);
        UIManager.showToast('Guide saved successfully!', 'success');
        document.getElementById('saveGuideBtn').textContent = '★';
    }
}

function handleSpeakGuide() {
    const settings = StorageManager.getSettings();
    
    if (!settings.textToSpeech) {
        UIManager.showToast('Text-to-speech is disabled in settings', 'info');
        return;
    }

    if (!currentGuide) return;

    // Stop any ongoing speech
    speechSynthesis.cancel();

    // Create speech text
    let text = `${currentGuide.title}. `;
    currentGuide.steps.forEach((step, index) => {
        text += `Step ${index + 1}: ${step.title}. ${step.description}. `;
    });

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 1;

    speechSynthesis.speak(utterance);
    UIManager.showToast('Reading guide aloud...', 'info');
}
