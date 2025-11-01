// Emergency Contacts Manager for LifeLine
// Handles displaying and managing emergency contacts

let DEFAULT_CONTACTS = [];

let allContacts = [];
let currentFilter = 'all';

document.addEventListener('DOMContentLoaded', () => {
    initializeEmergencyPage();
});

async function initializeEmergencyPage() {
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
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', UIManager.debounce((e) => {
            filterAndRenderContacts(e.target.value);
        }, 300));
    }

    // Add contact button
    const addContactBtn = document.getElementById('addContactBtn');
    if (addContactBtn) {
        addContactBtn.addEventListener('click', () => {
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
    
    const contact = {
        name: document.getElementById('contactName').value,
        phone: document.getElementById('contactPhone').value,
        category: document.getElementById('contactCategory').value,
        description: document.getElementById('contactDescription').value
    };

    if (StorageManager.saveContact(contact)) {
        UIManager.showToast('Contact added successfully!', 'success');
        UIManager.closeModal('addContactModal');
        loadContacts();
        renderContacts();
    } else {
        UIManager.showToast('Failed to add contact', 'error');
    }
}

function filterAndRenderContacts(query) {
    const filtered = UIManager.filterItems(allContacts, query, ['name', 'phone', 'description', 'category']);
    renderContacts(filtered);
}

function renderContacts(contacts = allContacts) {
    const grid = document.getElementById('contactsGrid');
    if (!grid) return;

    if (contacts.length === 0) {
        grid.style.display = 'none';
        const container = grid.parentElement;
        let emptyState = container.querySelector('.empty-state');
        if (!emptyState) {
            emptyState = document.createElement('div');
            emptyState.className = 'empty-state';
            container.appendChild(emptyState);
        }
        emptyState.innerHTML = `
            <div class="empty-icon">📞</div>
            <h3 class="empty-title">No Contacts Found</h3>
            <p class="empty-description">Try adjusting your search or add a new contact</p>
        `;
        return;
    }

    grid.style.display = '';
    const emptyState = grid.parentElement.querySelector('.empty-state');
    if (emptyState) {
        emptyState.remove();
    }
    
    grid.innerHTML = contacts.map(contact => createContactCard(contact)).join('');
    
    // Add event listeners to action buttons
    setupContactActions();
}

function createContactCard(contact) {
    const categoryColors = {
        emergency: 'background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);',
        medical: 'background: linear-gradient(135deg, #10b981 0%, #059669 100%);',
        utility: 'background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);',
        other: 'background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);'
    };

    return `
        <div class="contact-card glass-card" data-contact-id="${contact.id}">
            <div class="contact-header">
                <div class="contact-info">
                    <h3>${contact.name}</h3>
                    <span class="contact-category" style="${categoryColors[contact.category] || categoryColors.other}">
                        ${contact.category}
                    </span>
                </div>
                ${contact.custom ? `
                    <div class="contact-actions">
                        <button class="btn-icon edit-contact" data-id="${contact.id}" title="Edit">
                            ✏️
                        </button>
                        <button class="btn-icon delete-contact" data-id="${contact.id}" title="Delete">
                            🗑️
                        </button>
                    </div>
                ` : ''}
            </div>
            <div class="contact-phone">${contact.phone}</div>
            <p class="contact-description">${contact.description}</p>
            <a href="tel:${contact.phone}" class="contact-call-btn">
                <span>📞</span> Call Now
            </a>
        </div>
    `;
}

function setupContactActions() {
    // Delete buttons
    document.querySelectorAll('.delete-contact').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.dataset.id;
            UIManager.confirm(
                'Are you sure you want to delete this contact?',
                () => {
                    if (StorageManager.deleteContact(id)) {
                        UIManager.showToast('Contact deleted', 'success');
                        loadContacts();
                        renderContacts();
                    }
                }
            );
        });
    });

    // Edit buttons
    document.querySelectorAll('.edit-contact').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.dataset.id;
            const contact = allContacts.find(c => c.id === id);
            if (contact) {
                populateEditForm(contact);
                UIManager.openModal('addContactModal');
            }
        });
    });
}

function populateEditForm(contact) {
    document.getElementById('contactName').value = contact.name;
    document.getElementById('contactPhone').value = contact.phone;
    document.getElementById('contactCategory').value = contact.category;
    document.getElementById('contactDescription').value = contact.description || '';
}
