// Emergency Contacts Manager for LifeLine Ghana

let DEFAULT_CONTACTS = [];
let allContacts = [];
let currentCategoryFilter = 'all';
let currentRegionFilter = 'all';
let currentSearchQuery = '';

document.addEventListener('DOMContentLoaded', () => {
    initializeEmergencyPage();
});

async function initializeEmergencyPage() {
    UIManager.showLoading('contactsGrid');
    await loadContacts();
    setupEventListeners();
    renderContacts();
}

async function loadContacts() {
    DEFAULT_CONTACTS = await DataLoader.loadContacts();
    const customContacts = StorageManager.getContacts();
    allContacts = [...DEFAULT_CONTACTS, ...customContacts];
}

function setupEventListeners() {
    // Search input
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', UIManager.debounce((e) => {
            currentSearchQuery = e.target.value;
            applyFiltersAndRender();
        }, 200));
    }

    // Category filter pills
    document.querySelectorAll('[data-category-filter]').forEach(pill => {
        pill.addEventListener('click', (e) => {
            document.querySelectorAll('[data-category-filter]').forEach(p => p.classList.remove('active'));
            const target = e.currentTarget;
            target.classList.add('active');
            currentCategoryFilter = target.dataset.categoryFilter;
            applyFiltersAndRender();
        });
    });

    // Region dropdown selector
    const regionSelect = document.getElementById('regionSelect');
    if (regionSelect) {
        regionSelect.addEventListener('change', (e) => {
            currentRegionFilter = e.target.value;
            applyFiltersAndRender();
        });
    }

    // Add custom contact button
    const addContactBtn = document.getElementById('addContactBtn');
    if (addContactBtn) {
        addContactBtn.addEventListener('click', () => {
            const form = document.getElementById('contactForm');
            if (form) form.reset();
            const idInput = document.getElementById('contactId');
            if (idInput) idInput.value = '';
            document.getElementById('modalTitleText').textContent = 'Add Custom Emergency Contact';
            UIManager.openModal('addContactModal');
        });
    }

    // Contact form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
    }
}

function handleContactSubmit(e) {
    e.preventDefault();
    
    const contactId = document.getElementById('contactId')?.value;
    const contactData = {
        name: document.getElementById('contactName').value.trim(),
        phone: document.getElementById('contactPhone').value.trim(),
        category: document.getElementById('contactCategory').value,
        region: document.getElementById('contactRegion')?.value || 'national',
        description: document.getElementById('contactDescription').value.trim()
    };

    if (contactId) {
        if (StorageManager.updateContact(contactId, contactData)) {
            UIManager.showToast('Contact updated successfully!', 'success');
            UIManager.closeModal('addContactModal');
            loadContacts().then(renderContacts);
        } else {
            UIManager.showToast('Failed to update contact', 'error');
        }
    } else {
        if (StorageManager.saveContact(contactData)) {
            UIManager.showToast('Custom contact saved!', 'success');
            UIManager.closeModal('addContactModal');
            loadContacts().then(renderContacts);
        } else {
            UIManager.showToast('Failed to save contact', 'error');
        }
    }
}

function applyFiltersAndRender() {
    let filtered = allContacts;

    // Filter by category
    if (currentCategoryFilter !== 'all') {
        filtered = filtered.filter(c => c.category === currentCategoryFilter);
    }

    // Filter by region
    if (currentRegionFilter !== 'all') {
        filtered = filtered.filter(c => c.region === currentRegionFilter || c.region === 'national');
    }

    // Filter by search query
    if (currentSearchQuery.trim()) {
        filtered = UIManager.filterItems(filtered, currentSearchQuery, ['name', 'phone', 'description', 'category', 'region']);
    }

    renderContacts(filtered);
}

function renderContacts(contacts = allContacts) {
    const grid = document.getElementById('contactsGrid');
    if (!grid) return;

    if (contacts.length === 0) {
        grid.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">${UIManager.getIcon('search')}</div>
                <h3 class="empty-title">No Emergency Contacts Found</h3>
                <p class="empty-desc">Try clearing your search filters or add a new custom contact below.</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = contacts.map(contact => createContactCard(contact)).join('');
    setupContactActions();
}

function createContactCard(contact) {
    const categoryBadgeClass = {
        emergency: 'badge-emergency',
        medical: 'badge-medical',
        police: 'badge-police',
        support: 'badge-support',
        utility: 'badge-utility'
    }[contact.category] || 'badge-support';

    const regionNames = {
        national: 'National',
        northern: 'Northern (Tamale)',
        'greater-accra': 'Greater Accra',
        ashanti: 'Ashanti (Kumasi)',
        central: 'Central',
        western: 'Western',
        volta: 'Volta',
        eastern: 'Eastern (Koforidua)',
        bono: 'Bono (Sunyani)',
        'upper-east': 'Upper East (Bolga)',
        'upper-west': 'Upper West (Wa)'
    };

    const regionDisplay = regionNames[contact.region] || (contact.region ? contact.region.toUpperCase() : 'National');

    return `
        <div class="contact-card" data-contact-id="${contact.id}">
            <div class="contact-card-top">
                <div class="contact-badge-group">
                    <span class="badge ${categoryBadgeClass}">${contact.category}</span>
                    <span class="badge badge-region">${regionDisplay}</span>
                </div>
                ${contact.custom ? `
                    <div style="display: flex; gap: 4px;">
                        <button class="btn-icon edit-contact" data-id="${contact.id}" title="Edit" style="width: 32px; height: 32px;">
                            ${UIManager.getIcon('edit')}
                        </button>
                        <button class="btn-icon delete-contact" data-id="${contact.id}" title="Delete" style="width: 32px; height: 32px; color: var(--emergency);">
                            ${UIManager.getIcon('trash')}
                        </button>
                    </div>
                ` : ''}
            </div>

            <h3 class="contact-name">${contact.name}</h3>
            <div class="contact-phone-display">
                <span style="color: var(--primary); display: flex;">${UIManager.getIcon('phone')}</span>
                ${contact.phone}
            </div>
            <p class="contact-desc">${contact.description || 'Emergency contact line for rapid assistance.'}</p>
            
            <a href="tel:${contact.phone}" class="contact-btn-call">
                ${UIManager.getIcon('phone')} Call ${contact.phone}
            </a>
        </div>
    `;
}

function setupContactActions() {
    // Delete buttons
    document.querySelectorAll('.delete-contact').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.currentTarget.dataset.id;
            UIManager.confirm(
                'Are you sure you want to delete this custom emergency contact?',
                () => {
                    if (StorageManager.deleteContact(id)) {
                        UIManager.showToast('Contact removed', 'info');
                        loadContacts().then(applyFiltersAndRender);
                    }
                }
            );
        });
    });

    // Edit buttons
    document.querySelectorAll('.edit-contact').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.currentTarget.dataset.id;
            const contact = allContacts.find(c => c.id === id);
            if (contact) {
                document.getElementById('contactId').value = contact.id;
                document.getElementById('contactName').value = contact.name;
                document.getElementById('contactPhone').value = contact.phone;
                document.getElementById('contactCategory').value = contact.category;
                if (document.getElementById('contactRegion')) {
                    document.getElementById('contactRegion').value = contact.region || 'national';
                }
                document.getElementById('contactDescription').value = contact.description || '';
                document.getElementById('modalTitleText').textContent = 'Edit Custom Emergency Contact';
                UIManager.openModal('addContactModal');
            }
        });
    });
}
