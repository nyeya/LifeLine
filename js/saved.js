// Saved Content Manager for LifeLine
// Manages saved guides and user notes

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
        title: document.getElementById('noteTitle').value,
        content: document.getElementById('noteContent').value
    };

    if (StorageManager.saveNote(note)) {
        UIManager.showToast('Note saved successfully!', 'success');
        UIManager.closeModal('addNoteModal');
        renderSavedContent();
    } else {
        UIManager.showToast('Failed to save note', 'error');
    }
}

function handleClearAll() {
    UIManager.confirm(
        'Are you sure you want to clear all saved guides and notes? This action cannot be undone.',
        () => {
            // Clear saved guides
            const guides = StorageManager.getSavedGuides();
            guides.forEach(guide => StorageManager.removeSavedGuide(guide.id));
            
            // Clear notes
            const notes = StorageManager.getNotes();
            notes.forEach(note => StorageManager.deleteNote(note.id));
            
            UIManager.showToast('All saved content cleared', 'success');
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
                <div class="empty-icon">📋</div>
                <h3 class="empty-title">No Saved Content</h3>
                <p class="empty-description">Save guides and create notes to access them quickly</p>
            </div>
        `;
        return;
    }

    let html = '';

    // Render saved guides
    if (savedGuides.length > 0) {
        html += `
            <div class="saved-section">
                <h2 style="font-size: 1.5rem; margin-bottom: 1rem; color: var(--text-primary);">
                    Saved Guides (${savedGuides.length})
                </h2>
                <div class="saved-guides-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1rem;">
                    ${savedGuides.map(guide => createSavedGuideCard(guide)).join('')}
                </div>
            </div>
        `;
    }

    // Render notes
    if (notes.length > 0) {
        html += `
            <div class="saved-section" style="margin-top: 2rem;">
                <h2 style="font-size: 1.5rem; margin-bottom: 1rem; color: var(--text-primary);">
                    My Notes (${notes.length})
                </h2>
                <div class="notes-grid" style="display: grid; gap: 1rem;">
                    ${notes.map(note => createNoteCard(note)).join('')}
                </div>
            </div>
        `;
    }

    container.innerHTML = html;
    setupSavedActions();
}

function createSavedGuideCard(guide) {
    return `
        <div class="saved-guide-card glass-card" style="padding: 1.5rem; cursor: pointer;">
            <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
                <div style="font-size: 2rem;">${guide.icon || '📚'}</div>
                <button class="btn-icon remove-guide" data-id="${guide.id}" title="Remove">
                    ✕
                </button>
            </div>
            <h3 style="font-size: 1.125rem; margin-bottom: 0.5rem;">${guide.title}</h3>
            <p style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: 0.5rem;">
                ${guide.description}
            </p>
            <p style="font-size: 0.75rem; color: var(--text-tertiary);">
                Saved ${UIManager.formatDate(guide.savedAt)}
            </p>
        </div>
    `;
}

function createNoteCard(note) {
    return `
        <div class="note-card glass-card" style="padding: 1.5rem;">
            <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
                <h3 style="font-size: 1.125rem; flex: 1;">${note.title}</h3>
                <button class="btn-icon delete-note" data-id="${note.id}" title="Delete">
                    🗑️
                </button>
            </div>
            <p style="color: var(--text-secondary); line-height: 1.6; white-space: pre-wrap;">
                ${note.content}
            </p>
            <p style="font-size: 0.75rem; color: var(--text-tertiary); margin-top: 1rem;">
                Created ${UIManager.formatDate(note.createdAt)}
            </p>
        </div>
    `;
}

function setupSavedActions() {
    // Remove guide buttons
    document.querySelectorAll('.remove-guide').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = e.target.dataset.id;
            if (StorageManager.removeSavedGuide(id)) {
                UIManager.showToast('Guide removed', 'success');
                renderSavedContent();
            }
        });
    });

    // Delete note buttons
    document.querySelectorAll('.delete-note').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.dataset.id;
            UIManager.confirm(
                'Delete this note?',
                () => {
                    if (StorageManager.deleteNote(id)) {
                        UIManager.showToast('Note deleted', 'success');
                        renderSavedContent();
                    }
                }
            );
        });
    });

    // Click on guide card to view
    document.querySelectorAll('.saved-guide-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (!e.target.classList.contains('remove-guide')) {
                // Navigate to guides page with the guide ID
                window.location.href = 'guides.html';
            }
        });
    });
}
