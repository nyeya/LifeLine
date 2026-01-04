// Saved Content Manager for LifeLine Ghana

document.addEventListener('DOMContentLoaded', () => {
    initializeSavedPage();
});

function initializeSavedPage() {
    setupEventListeners();
    renderSavedContent();
}

function setupEventListeners() {
    // Add note button
    const addNoteBtn = document.getElementById('addNoteBtn');
    if (addNoteBtn) {
        addNoteBtn.addEventListener('click', () => {
            const form = document.getElementById('noteForm');
            if (form) form.reset();
            const idField = document.getElementById('noteId');
            if (idField) idField.value = '';
            document.getElementById('noteModalTitle').textContent = 'Add Emergency Note';
            UIManager.openModal('addNoteModal');
        });
    }

    // Clear all button
    const clearAllBtn = document.getElementById('clearAllBtn');
    if (clearAllBtn) {
        clearAllBtn.addEventListener('click', handleClearAll);
    }

    // Note form submission
    const noteForm = document.getElementById('noteForm');
    if (noteForm) {
        noteForm.addEventListener('submit', handleNoteSubmit);
    }
}

function handleNoteSubmit(e) {
    e.preventDefault();
    
    const note = {
        title: document.getElementById('noteTitle').value.trim(),
        content: document.getElementById('noteContent').value.trim()
    };

    if (StorageManager.saveNote(note)) {
        UIManager.showToast('Emergency note saved successfully!', 'success');
        UIManager.closeModal('addNoteModal');
        renderSavedContent();
    } else {
        UIManager.showToast('Failed to save note', 'error');
    }
}

function handleClearAll() {
    UIManager.confirm(
        'Clear all saved guides and custom notes? This cannot be undone.',
        () => {
            const guides = StorageManager.getSavedGuides();
            guides.forEach(guide => StorageManager.removeSavedGuide(guide.id));
            
            const notes = StorageManager.getNotes();
            notes.forEach(note => StorageManager.deleteNote(note.id));
            
            UIManager.showToast('All saved items cleared', 'info');
            renderSavedContent();
        }
    );
}

function renderSavedContent() {
    const container = document.getElementById('savedContent');
    if (!container) return;

    const savedGuides = StorageManager.getSavedGuides();
    const notes = StorageManager.getNotes();

    if (savedGuides.length === 0 && notes.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">${UIManager.getIcon('bookmark')}</div>
                <h3 class="empty-title">No Saved Items or Notes</h3>
                <p class="empty-desc">Bookmark vital first aid guides or create personalized emergency notes for your family.</p>
            </div>
        `;
        return;
    }

    let html = '';

    // Render saved guides
    if (savedGuides.length > 0) {
        html += `
            <div style="margin-bottom: var(--space-8);">
                <div class="section-header">
                    <div>
                        <span class="section-eyebrow">Offline Library</span>
                        <h2 class="section-title" style="font-size: 1.5rem;">Bookmarked First Aid Guides (${savedGuides.length})</h2>
                    </div>
                </div>
                <div class="grid-cards">
                    ${savedGuides.map(guide => createSavedGuideCard(guide)).join('')}
                </div>
            </div>
        `;
    }

    // Render custom notes
    if (notes.length > 0) {
        html += `
            <div>
                <div class="section-header">
                    <div>
                        <span class="section-eyebrow">Personal Records</span>
                        <h2 class="section-title" style="font-size: 1.5rem;">My Emergency Notes (${notes.length})</h2>
                    </div>
                </div>
                <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: var(--space-6);">
                    ${notes.map(note => createNoteCard(note)).join('')}
                </div>
            </div>
        `;
    }

    container.innerHTML = html;
    setupSavedActions();
}

function createSavedGuideCard(guide) {
    const iconName = guide.icon || 'heart';
    return `
        <div class="card saved-guide-card" data-id="${guide.id}" style="cursor: pointer;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: var(--space-3);">
                <div class="card-icon-wrapper" style="margin-bottom: 0;">
                    ${UIManager.getIcon(iconName)}
                </div>
                <button class="btn-icon remove-guide" data-id="${guide.id}" title="Remove Bookmark" style="width: 32px; height: 32px; color: var(--emergency);">
                    ${UIManager.getIcon('close')}
                </button>
            </div>
            <h3 class="card-title">${guide.title}</h3>
            <p class="card-text">${guide.description}</p>
            <div class="card-footer">
                <span style="font-size: 0.75rem; color: var(--text-muted);">
                    Bookmarked ${UIManager.formatDate(guide.savedAt)}
                </span>
                <span class="card-action-link">
                    Open Guide ${UIManager.getIcon('arrowRight')}
                </span>
            </div>
        </div>
    `;
}

function createNoteCard(note) {
    return `
        <div class="card" style="background: var(--bg-surface);">
            <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: var(--space-2);">
                <h3 class="card-title" style="margin-bottom: 0;">${note.title}</h3>
                <button class="btn-icon delete-note" data-id="${note.id}" title="Delete Note" style="width: 32px; height: 32px; color: var(--emergency);">
                    ${UIManager.getIcon('trash')}
                </button>
            </div>
            <p class="card-text" style="white-space: pre-wrap; font-size: 0.9375rem; color: var(--text-secondary);">
                ${note.content}
            </p>
            <div class="card-footer">
                <span style="font-size: 0.75rem; color: var(--text-muted);">
                    Recorded ${UIManager.formatDate(note.createdAt)}
                </span>
            </div>
        </div>
    `;
}

function setupSavedActions() {
    // Remove guide
    document.querySelectorAll('.remove-guide').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = e.currentTarget.dataset.id;
            if (StorageManager.removeSavedGuide(id)) {
                UIManager.showToast('Bookmark removed', 'info');
                renderSavedContent();
            }
        });
    });

    // Delete note
    document.querySelectorAll('.delete-note').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = e.currentTarget.dataset.id;
            UIManager.confirm(
                'Delete this emergency note?',
                () => {
                    if (StorageManager.deleteNote(id)) {
                        UIManager.showToast('Note deleted', 'info');
                        renderSavedContent();
                    }
                }
            );
        });
    });

    // Click saved guide to open guides.html
    document.querySelectorAll('.saved-guide-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (!e.target.closest('.remove-guide')) {
                window.location.href = 'guides.html';
            }
        });
    });
}
