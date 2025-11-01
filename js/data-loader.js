// Data Loader for LifeLine
// Centralized data loading from JSON files

const DataLoader = {
    // Cache for loaded data
    cache: {
        contacts: null,
        guides: null,
        disasters: null,
        services: null
    },

    /**
     * Load contacts data
     */
    async loadContacts() {
        if (this.cache.contacts) {
            return this.cache.contacts;
        }

        try {
            const response = await fetch('data/contacts.json');
            if (!response.ok) throw new Error('Failed to load contacts');
            this.cache.contacts = await response.json();
            return this.cache.contacts;
        } catch (error) {
            console.error('Error loading contacts:', error);
            return [];
        }
    },

    /**
     * Load first aid guides data
     */
    async loadGuides() {
        if (this.cache.guides) {
            return this.cache.guides;
        }

        try {
            const response = await fetch('data/guides.json');
            if (!response.ok) throw new Error('Failed to load guides');
            this.cache.guides = await response.json();
            return this.cache.guides;
        } catch (error) {
            console.error('Error loading guides:', error);
            return [];
        }
    },

    /**
     * Load disaster preparedness data
     */
    async loadDisasters() {
        if (this.cache.disasters) {
            return this.cache.disasters;
        }

        try {
            const response = await fetch('data/disasters.json');
            if (!response.ok) throw new Error('Failed to load disasters');
            this.cache.disasters = await response.json();
            return this.cache.disasters;
        } catch (error) {
            console.error('Error loading disasters:', error);
            return [];
        }
    },

    /**
     * Load service locations data
     */
    async loadServices() {
        if (this.cache.services) {
            return this.cache.services;
        }

        try {
            const response = await fetch('data/services.json');
            if (!response.ok) throw new Error('Failed to load services');
            this.cache.services = await response.json();
            return this.cache.services;
        } catch (error) {
            console.error('Error loading services:', error);
            return [];
        }
    },

    /**
     * Clear all cached data
     */
    clearCache() {
        this.cache = {
            contacts: null,
            guides: null,
            disasters: null,
            services: null
        };
    },

    /**
     * Reload specific data type
     */
    async reload(dataType) {
        this.cache[dataType] = null;
        
        switch(dataType) {
            case 'contacts':
                return await this.loadContacts();
            case 'guides':
                return await this.loadGuides();
            case 'disasters':
                return await this.loadDisasters();
            case 'services':
                return await this.loadServices();
            default:
                console.error('Unknown data type:', dataType);
                return null;
        }
    }
};
