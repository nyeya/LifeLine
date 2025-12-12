// Storage Manager for LifeLine Ghana

const StorageManager = {
    KEYS: {
        CONTACTS: 'lifeline_contacts',
        SAVED_GUIDES: 'lifeline_saved_guides',
        SETTINGS: 'lifeline_settings',
        NOTES: 'lifeline_notes'
    },

    getContacts() {
        try {
            const contacts = localStorage.getItem(this.KEYS.CONTACTS);
            return contacts ? JSON.parse(contacts) : [];
        } catch (error) {
            console.error('Error reading contacts:', error);
            return [];
        }
    },

    saveContact(contact) {
        try {
            const contacts = this.getContacts();
            contact.id = 'custom_' + Date.now().toString();
            contact.custom = true;
            contacts.unshift(contact);
            localStorage.setItem(this.KEYS.CONTACTS, JSON.stringify(contacts));
            return true;
        } catch (error) {
            console.error('Error saving contact:', error);
            return false;
        }
    },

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

    getSavedGuides() {
        try {
            const guides = localStorage.getItem(this.KEYS.SAVED_GUIDES);
            return guides ? JSON.parse(guides) : [];
        } catch (error) {
            console.error('Error reading saved guides:', error);
            return [];
        }
    },

    saveGuide(guide) {
        try {
            const guides = this.getSavedGuides();
            if (!guides.find(g => g.id === guide.id)) {
                guide.savedAt = new Date().toISOString();
                guides.unshift(guide);
                localStorage.setItem(this.KEYS.SAVED_GUIDES, JSON.stringify(guides));
                return true;
            }
            return false;
        } catch (error) {
            console.error('Error saving guide:', error);
            return false;
        }
    },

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

    isGuideSaved(id) {
        const guides = this.getSavedGuides();
        return guides.some(g => g.id === id);
    },

    getNotes() {
        try {
            const notes = localStorage.getItem(this.KEYS.NOTES);
            return notes ? JSON.parse(notes) : [];
        } catch (error) {
            console.error('Error reading notes:', error);
            return [];
        }
    },

    saveNote(note) {
        try {
            const notes = this.getNotes();
            note.id = 'note_' + Date.now().toString();
            note.createdAt = new Date().toISOString();
            notes.unshift(note);
            localStorage.setItem(this.KEYS.NOTES, JSON.stringify(notes));
            return true;
        } catch (error) {
            console.error('Error saving note:', error);
            return false;
        }
    },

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

    getSettings() {
        try {
            const settings = localStorage.getItem(this.KEYS.SETTINGS);
            return settings ? JSON.parse(settings) : this.getDefaultSettings();
        } catch (error) {
            console.error('Error reading settings:', error);
            return this.getDefaultSettings();
        }
    },

    getDefaultSettings() {
        return {
            darkMode: false,
            theme: 'emerald', // Ghana Heritage (Emerald & Gold)
            fontSize: 1,
            reduceMotion: false,
            highContrast: false,
            textToSpeech: true
        };
    },

    saveSettings(settings) {
        try {
            localStorage.setItem(this.KEYS.SETTINGS, JSON.stringify(settings));
            return true;
        } catch (error) {
            console.error('Error saving settings:', error);
            return false;
        }
    },

    clearAll() {
        try {
            Object.values(this.KEYS).forEach(key => {
                localStorage.removeItem(key);
            });
            return true;
        } catch (error) {
            console.error('Error clearing storage:', error);
            return false;
        }
    }
};

if (typeof window !== 'undefined') {
    window.StorageManager = StorageManager;
}
