// Storage Manager for LifeLine
// Handles all localStorage operations for contacts, guides, and settings

const StorageManager = {
    // Storage keys
    KEYS: {
        CONTACTS: 'lifeline_contacts',
        SAVED_GUIDES: 'lifeline_saved_guides',
        SETTINGS: 'lifeline_settings',
        NOTES: 'lifeline_notes'
    },

    // Get all custom contacts
    getContacts() {
        try {
            const contacts = localStorage.getItem(this.KEYS.CONTACTS);
            return contacts ? JSON.parse(contacts) : [];
        } catch (error) {
            console.error('Error reading contacts:', error);
            return [];
        }
    },

    // Save a new contact
    saveContact(contact) {
        try {
            const contacts = this.getContacts();
            contact.id = Date.now().toString();
            contact.custom = true;
            contacts.push(contact);
            localStorage.setItem(this.KEYS.CONTACTS, JSON.stringify(contacts));
            return true;
        } catch (error) {
            console.error('Error saving contact:', error);
            return false;
        }
    },

    // Update an existing contact
    updateContact(id, updatedContact) {
        try {
            const contacts = this.getContacts();
            const index = contacts.findIndex(c => c.id === id);
            if (index !== -1) {
                contacts[index] = { ...contacts[index], ...updatedContact };
                localStorage.setItem(this.KEYS.CONTACTS, JSON.stringify(contacts));
                return true;
            }
            return false;
        } catch (error) {
            console.error('Error updating contact:', error);
            return false;
        }
    },

    // Delete a contact
    deleteContact(id) {
        try {
            const contacts = this.getContacts();
            const filtered = contacts.filter(c => c.id !== id);
            localStorage.setItem(this.KEYS.CONTACTS, JSON.stringify(filtered));
            return true;
        } catch (error) {
            console.error('Error deleting contact:', error);
            return false;
        }
    },

    // Get saved guides
    getSavedGuides() {
        try {
            const guides = localStorage.getItem(this.KEYS.SAVED_GUIDES);
            return guides ? JSON.parse(guides) : [];
        } catch (error) {
            console.error('Error reading saved guides:', error);
            return [];
        }
    },

    // Save a guide
    saveGuide(guide) {
        try {
            const guides = this.getSavedGuides();
            if (!guides.find(g => g.id === guide.id)) {
                guide.savedAt = new Date().toISOString();
                guides.push(guide);
                localStorage.setItem(this.KEYS.SAVED_GUIDES, JSON.stringify(guides));
                return true;
            }
            return false;
        } catch (error) {
            console.error('Error saving guide:', error);
            return false;
        }
    },

    // Remove a saved guide
    removeSavedGuide(id) {
        try {
            const guides = this.getSavedGuides();
            const filtered = guides.filter(g => g.id !== id);
            localStorage.setItem(this.KEYS.SAVED_GUIDES, JSON.stringify(filtered));
            return true;
        } catch (error) {
            console.error('Error removing guide:', error);
            return false;
        }
    },

    // Check if guide is saved
    isGuideSaved(id) {
        const guides = this.getSavedGuides();
        return guides.some(g => g.id === id);
    },

    // Get user notes
    getNotes() {
        try {
            const notes = localStorage.getItem(this.KEYS.NOTES);
            return notes ? JSON.parse(notes) : [];
        } catch (error) {
            console.error('Error reading notes:', error);
            return [];
        }
    },

    // Save a note
    saveNote(note) {
        try {
            const notes = this.getNotes();
            note.id = Date.now().toString();
            note.createdAt = new Date().toISOString();
            notes.push(note);
            localStorage.setItem(this.KEYS.NOTES, JSON.stringify(notes));
            return true;
        } catch (error) {
            console.error('Error saving note:', error);
            return false;
        }
    },

    // Delete a note
    deleteNote(id) {
        try {
            const notes = this.getNotes();
            const filtered = notes.filter(n => n.id !== id);
            localStorage.setItem(this.KEYS.NOTES, JSON.stringify(filtered));
            return true;
        } catch (error) {
            console.error('Error deleting note:', error);
            return false;
        }
    },

    // Get settings
    getSettings() {
        try {
            const settings = localStorage.getItem(this.KEYS.SETTINGS);
            return settings ? JSON.parse(settings) : this.getDefaultSettings();
        } catch (error) {
            console.error('Error reading settings:', error);
            return this.getDefaultSettings();
        }
    },

    // Get default settings
    getDefaultSettings() {
        return {
            darkMode: false,
            theme: 'blue',
            fontSize: 1,
            reduceMotion: false,
            highContrast: false,
            textToSpeech: true
        };
    },

    // Save settings
    saveSettings(settings) {
        try {
            localStorage.setItem(this.KEYS.SETTINGS, JSON.stringify(settings));
            return true;
        } catch (error) {
            console.error('Error saving settings:', error);
            return false;
        }
    },

    // Update a specific setting
    updateSetting(key, value) {
        try {
            const settings = this.getSettings();
            settings[key] = value;
            this.saveSettings(settings);
            return true;
        } catch (error) {
            console.error('Error updating setting:', error);
            return false;
        }
    },

    // Clear all data
    clearAll() {
        try {
            Object.values(this.KEYS).forEach(key => {
                localStorage.removeItem(key);
            });
            return true;
        } catch (error) {
            console.error('Error clearing data:', error);
            return false;
        }
    },

    // Get storage size
    getStorageSize() {
        let total = 0;
        for (let key in localStorage) {
            if (localStorage.hasOwnProperty(key)) {
                total += localStorage[key].length + key.length;
            }
        }
        return total;
    }
};

// Make it available globally
if (typeof window !== 'undefined') {
    window.StorageManager = StorageManager;
}
