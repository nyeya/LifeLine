// First Aid Guides Manager for LifeLine Ghana

let FIRST_AID_GUIDES = [];
let currentGuide = null;
let currentCategoryFilter = 'all';
let currentSearchQuery = '';
let isSpeaking = false;
let isMetronomeActive = false;
let metronomeAudioCtx = null;
let metronomeInterval = null;

document.addEventListener('DOMContentLoaded', () => {
    initializeGuidesPage();
});

async function initializeGuidesPage() {
    UIManager.showLoading('guidesGrid');
    await loadGuides();
    setupEventListeners();
    renderGuides();
}

async function loadGuides() {
    FIRST_AID_GUIDES = await DataLoader.loadGuides();
}

function setupEventListeners() {
    // Search input
    const searchInput = document.getElementById('searchGuides');
    if (searchInput) {
        searchInput.addEventListener('input', UIManager.debounce((e) => {
            currentSearchQuery = e.target.value;
            applyFiltersAndRender();
        }, 200));
    }

    // Category filter pills
    document.querySelectorAll('[data-guide-filter]').forEach(pill => {
        pill.addEventListener('click', (e) => {
            document.querySelectorAll('[data-guide-filter]').forEach(p => p.classList.remove('active'));
            const target = e.currentTarget;
            target.classList.add('active');
            currentCategoryFilter = target.dataset.guideFilter;
            applyFiltersAndRender();
        });
    });

    // Save guide button in modal
    const saveGuideBtn = document.getElementById('saveGuideBtn');
    if (saveGuideBtn) {
        saveGuideBtn.addEventListener('click', handleSaveGuide);
    }

    // Speak guide button in modal
    const speakGuideBtn = document.getElementById('speakGuideBtn');
    if (speakGuideBtn) {
        speakGuideBtn.addEventListener('click', handleSpeakGuide);
    }

    // Modal close should stop speech and metronome
    const closeGuideModal = document.getElementById('closeGuideModal');
    if (closeGuideModal) {
        closeGuideModal.addEventListener('click', () => {
            stopSpeech();
            stopCPRMetronome();
            UIManager.closeModal('guideModal');
        });
    }
}

function applyFiltersAndRender() {
    let filtered = FIRST_AID_GUIDES;

    if (currentCategoryFilter !== 'all') {
        filtered = filtered.filter(g => g.category === currentCategoryFilter);
    }

    if (currentSearchQuery.trim()) {
        filtered = UIManager.filterItems(filtered, currentSearchQuery, ['title', 'description', 'category']);
    }

    renderGuides(filtered);
}

function renderGuides(guides = FIRST_AID_GUIDES) {
    const grid = document.getElementById('guidesGrid');
    if (!grid) return;

    if (guides.length === 0) {
        grid.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">${UIManager.getIcon('book')}</div>
                <h3 class="empty-title">No Guides Found</h3>
                <p class="empty-desc">Try searching for other medical emergencies like CPR, Snake Bite, or Burns.</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = guides.map(guide => createGuideCard(guide)).join('');

    // Attach click listeners to open detail modal
    document.querySelectorAll('.guide-card').forEach(card => {
        card.addEventListener('click', () => {
            const guideId = card.dataset.guideId;
            showGuideDetail(guideId);
        });
    });
}

function createGuideCard(guide) {
    const iconName = guide.icon || 'heart';
    const isSaved = StorageManager.isGuideSaved(guide.id);
    const categoryName = {
        critical: 'Critical Life-Support',
        trauma: 'Trauma & Injury',
        environmental: 'Environmental / Bites',
        medical: 'Medical Conditions'
    }[guide.category] || 'First Aid';

    return `
        <div class="guide-card" data-guide-id="${guide.id}">
            <div class="guide-card-top">
                <div class="guide-icon-pill">
                    ${UIManager.getIcon(iconName)}
                </div>
                <div style="display: flex; align-items: center; gap: 6px;">
                    <span class="guide-badge">${categoryName}</span>
                    ${isSaved ? `<span style="color: var(--accent); display: flex;">${UIManager.getIcon('star-filled')}</span>` : ''}
                </div>
            </div>
            <h3 class="guide-title">${guide.title}</h3>
            <p class="guide-desc">${guide.description}</p>
            <div class="guide-card-footer">
                <span>${guide.steps ? guide.steps.length + ' Step Instructions' : 'View Protocol'}</span>
                <span style="display: flex; align-items: center; gap: 4px;">
                    Read Guide ${UIManager.getIcon('arrowRight')}
                </span>
            </div>
        </div>
    `;
}

function showGuideDetail(guideId) {
    currentGuide = FIRST_AID_GUIDES.find(g => g.id === guideId);
    if (!currentGuide) return;

    stopSpeech();
    stopCPRMetronome();

    const title = document.getElementById('guideTitle');
    const content = document.getElementById('guideContent');
    const saveBtn = document.getElementById('saveGuideBtn');

    if (title) title.textContent = currentGuide.title;
    
    updateSaveButtonState(saveBtn);

    // Build modal body
    let html = `
        <div class="audio-tts-player">
            <button id="ttsPlayBtn" class="btn btn-secondary" style="padding: 6px 12px; font-size: 0.8125rem;">
                <span id="ttsIconBox" style="display: flex;">${UIManager.getIcon('speaker')}</span>
                <span id="ttsBtnText">Read Aloud</span>
            </button>
            <div class="soundwave" id="soundwaveBox">
                <span class="soundwave-bar"></span>
                <span class="soundwave-bar"></span>
                <span class="soundwave-bar"></span>
                <span class="soundwave-bar"></span>
            </div>
            <span style="font-size: 0.75rem; color: var(--text-secondary); margin-left: auto;">Audio Guide</span>
        </div>
    `;

    // Special CPR Metronome Visualizer if CPR guide
    if (currentGuide.id === 'cpr') {
        html += `
            <div class="cpr-visualizer">
                <div class="cpr-metronome-container">
                    <button class="cpr-pulse-ring" id="cprPulseBtn" title="Start 110 BPM Compression Metronome">
                        ${UIManager.getIcon('heart')}
                    </button>
                    <div>
                        <div class="bpm-label">CPR Rhythm Guide: 110 BPM</div>
                        <div class="bpm-sub">Tap the heart to toggle audio-visual compression beats (Stayin' Alive tempo)</div>
                    </div>
                </div>
            </div>
        `;
    }

    // Step by step list
    html += `
        <div style="display: flex; flex-direction: column; gap: 16px; margin-top: 16px;">
            ${currentGuide.steps.map((step, index) => `
                <div class="step-item">
                    <div class="step-num">${index + 1}</div>
                    <div class="step-body">
                        <h4 class="step-heading">${step.title}</h4>
                        <p class="step-text">${step.description}</p>
                    </div>
                </div>
            `).join('')}
        </div>
    `;

    if (content) {
        content.innerHTML = html;
        
        // Attach inner modal listeners
        const ttsPlayBtn = document.getElementById('ttsPlayBtn');
        if (ttsPlayBtn) {
            ttsPlayBtn.addEventListener('click', handleSpeakGuide);
        }

        const cprPulseBtn = document.getElementById('cprPulseBtn');
        if (cprPulseBtn) {
            cprPulseBtn.addEventListener('click', toggleCPRMetronome);
        }
    }

    UIManager.openModal('guideModal');
}

function updateSaveButtonState(btn) {
    if (!btn || !currentGuide) return;
    const isSaved = StorageManager.isGuideSaved(currentGuide.id);
    btn.innerHTML = isSaved ? UIManager.getIcon('star-filled') : UIManager.getIcon('star');
    btn.style.color = isSaved ? 'var(--accent)' : 'inherit';
    btn.title = isSaved ? 'Remove from Saved' : 'Save Guide';
}

function handleSaveGuide() {
    if (!currentGuide) return;
    const saveBtn = document.getElementById('saveGuideBtn');

    if (StorageManager.isGuideSaved(currentGuide.id)) {
        StorageManager.removeSavedGuide(currentGuide.id);
        UIManager.showToast('Guide removed from saved', 'info');
    } else {
        StorageManager.saveGuide(currentGuide);
        UIManager.showToast('Guide bookmarked successfully!', 'success');
    }

    updateSaveButtonState(saveBtn);
    renderGuides();
}

function handleSpeakGuide() {
    const settings = StorageManager.getSettings();
    if (!settings.textToSpeech) {
        UIManager.showToast('Text-to-speech is disabled in Settings', 'warning');
        return;
    }

    if (!('speechSynthesis' in window)) {
        UIManager.showToast('Speech synthesis not supported by this browser', 'error');
        return;
    }

    if (isSpeaking) {
        stopSpeech();
        return;
    }

    if (!currentGuide) return;

    window.speechSynthesis.cancel();

    let fullText = `${currentGuide.title}. ${currentGuide.description}. `;
    currentGuide.steps.forEach((step, idx) => {
        fullText += `Step ${idx + 1}: ${step.title}. ${step.description}. `;
    });

    const utterance = new SpeechSynthesisUtterance(fullText);
    utterance.rate = 0.92;
    utterance.pitch = 1.0;

    utterance.onstart = () => {
        isSpeaking = true;
        updateTTSUI(true);
    };

    utterance.onend = () => {
        isSpeaking = false;
        updateTTSUI(false);
    };

    utterance.onerror = () => {
        isSpeaking = false;
        updateTTSUI(false);
    };

    window.speechSynthesis.speak(utterance);
    UIManager.showToast('Reading first aid guide aloud...', 'info');
}

function stopSpeech() {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
    }
    isSpeaking = false;
    updateTTSUI(false);
}

function updateTTSUI(speaking) {
    const soundwave = document.getElementById('soundwaveBox');
    const ttsBtnText = document.getElementById('ttsBtnText');
    const ttsIconBox = document.getElementById('ttsIconBox');

    if (soundwave) {
        soundwave.classList.toggle('playing', speaking);
    }
    if (ttsBtnText) {
        ttsBtnText.textContent = speaking ? 'Stop Audio' : 'Read Aloud';
    }
    if (ttsIconBox) {
        ttsIconBox.innerHTML = speaking ? UIManager.getIcon('volumeX') : UIManager.getIcon('speaker');
    }
}

// CPR Metronome (110 BPM audio clicks & visual pulse)
function toggleCPRMetronome() {
    if (isMetronomeActive) {
        stopCPRMetronome();
    } else {
        startCPRMetronome();
    }
}

function startCPRMetronome() {
    isMetronomeActive = true;
    const pulseBtn = document.getElementById('cprPulseBtn');
    if (pulseBtn) pulseBtn.classList.add('active');

    try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!metronomeAudioCtx && AudioContext) {
            metronomeAudioCtx = new AudioContext();
        }
        if (metronomeAudioCtx && metronomeAudioCtx.state === 'suspended') {
            metronomeAudioCtx.resume();
        }
    } catch (e) {
        console.log('Web Audio API not supported', e);
    }

    playMetronomeBeep();
    metronomeInterval = setInterval(playMetronomeBeep, 545); // ~110 BPM
    UIManager.showToast('CPR 110 BPM Metronome started', 'info');
}

function playMetronomeBeep() {
    if (!metronomeAudioCtx) return;
    try {
        const osc = metronomeAudioCtx.createOscillator();
        const gain = metronomeAudioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, metronomeAudioCtx.currentTime); // A5 note
        gain.gain.setValueAtTime(0.3, metronomeAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, metronomeAudioCtx.currentTime + 0.08);
        osc.connect(gain);
        gain.connect(metronomeAudioCtx.destination);
        osc.start();
        osc.stop(metronomeAudioCtx.currentTime + 0.09);
    } catch (e) {
        // Audio error silent
    }
}

function stopCPRMetronome() {
    isMetronomeActive = false;
    if (metronomeInterval) {
        clearInterval(metronomeInterval);
        metronomeInterval = null;
    }
    const pulseBtn = document.getElementById('cprPulseBtn');
    if (pulseBtn) pulseBtn.classList.remove('active');
}
