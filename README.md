# LifeLine - Community Emergency Assistant

![LifeLine Banner](https://img.shields.io/badge/LifeLine-Emergency%20Assistant-6366f1?style=for-the-badge)
![Version](https://img.shields.io/badge/version-1.0.0-blue?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)
![PWA](https://img.shields.io/badge/PWA-enabled-orange?style=flat-square)

A modern, offline-capable Progressive Web Application designed to provide instant access to emergency information, first aid guidance, and rapid response support for communities in Ghana and beyond.

## Overview

LifeLine is a browser-based emergency information and rapid response assistant that helps users quickly access emergency contacts, first-aid guides, and location-based emergency services without needing a backend. The entire app runs offline once loaded, making it reliable even in areas with limited connectivity.

## Features

### Core Functionality

- **Emergency Contact Directory**
  - Preloaded emergency contacts for Ghana (Police, Ambulance, Fire Service, etc.)
  - One-tap calling functionality
  - Search and filter contacts
  - Add, edit, and delete custom contacts
  - All data stored locally for privacy

- **Nearby Services Finder**
  - Uses Geolocation API to detect user location
  - Finds nearest hospitals, police stations, and pharmacies
  - Calculates distances using Haversine formula
  - Displays services sorted by proximity
  - Get directions via Google Maps integration

- **First Aid Guides**
  - 12+ comprehensive step-by-step guides including:
    - CPR (Cardiopulmonary Resuscitation)
    - Severe Bleeding Control
    - Burns Treatment
    - Choking Response
    - Snake Bite Response
    - Fracture Management
    - Road Accident First Aid
    - Heart Attack Response
    - Stroke Recognition (FAST)
    - Poisoning Response
    - Seizure Response
    - Drowning Response
  - Interactive expandable panels
  - Text-to-speech functionality
  - Save guides for quick access

- **Disaster Preparedness**
  - Comprehensive guides for:
    - Flood Safety
    - Fire Outbreak Response
    - Gas Leak Procedures
    - Electrical Hazard Safety
    - Earthquake Safety
    - Disease Outbreak Preparedness
  - Before, during, and after instructions
  - Collapsible sections for easy navigation

- **Saved Guides & Notes**
  - Bookmark important guides
  - Create custom emergency notes
  - Quick access to frequently needed information
  - All data persists locally

- **Settings & Customization**
  - Dark mode toggle
  - Color theme selection (Blue, Emerald, Violet, Rose)
  - Font size adjustment
  - Reduce motion option
  - High contrast mode
  - Text-to-speech toggle
  - Data management tools

### Technical Features

- **Progressive Web App (PWA)**
  - Installable on mobile and desktop
  - Works completely offline
  - Fast loading with service worker caching
  - App-like experience

- **Modern UI/UX**
  - Glassmorphism design aesthetic
  - Smooth animations and transitions
  - Mobile-first responsive design
  - Accessibility features built-in
  - Touch-friendly interface

- **Privacy-First**
  - All data stored locally (localStorage)
  - No backend server required
  - No data collection or tracking
  - Works without internet connection

## Technology Stack

- **HTML5** - Semantic markup and structure
- **CSS3** - Modern styling with custom properties
- **Vanilla JavaScript** - No frameworks, pure JS
- **LocalStorage API** - Client-side data persistence
- **Geolocation API** - Location-based services
- **Service Worker** - Offline functionality
- **Web Speech API** - Text-to-speech features

## Installation

### Option 1: Direct Use (Recommended)

1. Download or clone this repository
2. Open `index.html` in a modern web browser
3. That's it! The app is ready to use

### Option 2: Install as PWA

1. Open the app in a supported browser (Chrome, Edge, Safari)
2. Look for the "Install" prompt in the address bar
3. Click "Install" to add LifeLine to your home screen
4. Launch from your device like a native app

### Option 3: Local Server (For Development)

```bash
# Using Python
python -m http.server 8000

# Using Node.js (http-server)
npx http-server

# Using PHP
php -S localhost:8000
```

Then navigate to `http://localhost:8000`

## Project Structure

```
LifeLine/
│
├── index.html              # Homepage with quick access
├── emergency.html          # Emergency contacts page
├── nearby.html            # Nearby services finder
├── guides.html            # First aid guides
├── disaster.html          # Disaster preparedness
├── saved.html             # Saved guides and notes
├── about.html             # About page and developer info
├── settings.html          # Settings and preferences
│
├── css/
│   ├── style.css          # Main stylesheet
│   └── animations.css     # Animation definitions
│
├── js/
│   ├── app.js            # Main application logic
│   ├── storage.js        # LocalStorage management
│   ├── theme.js          # Theme and settings manager
│   ├── ui.js             # UI components and interactions
│   ├── emergency.js      # Emergency contacts functionality
│   ├── geo.js            # Geolocation and nearby services
│   ├── guides.js         # First aid guides manager
│   ├── disaster.js       # Disaster preparedness content
│   └── saved.js          # Saved content manager
│
├── assets/               # Icons and images (to be added)
│   ├── icon-72.png
│   ├── icon-96.png
│   ├── icon-128.png
│   ├── icon-144.png
│   ├── icon-152.png
│   ├── icon-192.png
│   ├── icon-384.png
│   └── icon-512.png
│
├── manifest.json         # PWA manifest
├── sw.js                # Service worker
└── README.md            # This file
```

## Usage Guide

### Emergency Contacts

1. Navigate to "Emergency Contacts" from the homepage
2. Browse preloaded Ghana emergency numbers
3. Use the search bar to find specific contacts
4. Click "Call Now" to dial directly
5. Add custom contacts using the "+" button

### Finding Nearby Services

1. Go to "Nearby Services"
2. Click "Find My Location" (allow location access)
3. View services sorted by distance
4. Filter by type (Hospitals, Police, Pharmacies)
5. Click phone icon to call or map icon for directions

### Accessing First Aid Guides

1. Visit "First Aid Guides"
2. Browse available guides or use search
3. Click any guide to view step-by-step instructions
4. Use the star icon to save for quick access
5. Click speaker icon for text-to-speech

### Disaster Preparedness

1. Navigate to "Disaster Prep"
2. Click any disaster type to expand
3. Read before, during, and after instructions
4. Collapse sections when done

### Saving Content

1. Star any first aid guide to save it
2. Create custom notes from "Saved" page
3. Access all saved content in one place
4. Remove items when no longer needed

### Customizing Settings

1. Go to "Settings"
2. Toggle dark mode on/off
3. Choose your preferred color theme
4. Adjust font size for readability
5. Enable accessibility features as needed

## Browser Support

LifeLine works best on modern browsers:

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Opera 76+

Mobile browsers:
- Chrome for Android
- Safari for iOS
- Samsung Internet

## Offline Functionality

Once loaded, LifeLine works completely offline:

- All pages and resources are cached
- Emergency contacts accessible anytime
- First aid guides available without internet
- Custom data stored locally
- Service worker handles offline requests

## Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Areas for Contribution

- Add more emergency contacts for other regions
- Translate content to local languages
- Improve accessibility features
- Add more first aid guides
- Enhance UI/UX design
- Report bugs and issues

## Customization for Other Regions

To adapt LifeLine for your region:

1. **Update Emergency Contacts** (`js/emergency.js`)
   - Modify `DEFAULT_CONTACTS` array
   - Add your country's emergency numbers

2. **Update Service Locations** (`js/geo.js`)
   - Modify `SERVICE_LOCATIONS` array
   - Add hospitals, police stations, pharmacies in your area

3. **Translate Content**
   - Update text in HTML files
   - Modify guide content in `js/guides.js` and `js/disaster.js`

4. **Update Branding**
   - Change colors in `css/style.css` (CSS variables)
   - Replace icons in `assets/` folder

## Performance

- Initial load: < 2 seconds
- Subsequent loads: < 500ms (cached)
- Offline-ready after first visit
- Minimal memory footprint
- No external dependencies

## Privacy & Security

- No data sent to external servers
- All information stored locally on device
- No tracking or analytics
- No cookies used
- Location data never stored or transmitted
- Open source for transparency

## Known Limitations

- Geolocation requires user permission
- Text-to-speech quality varies by browser
- Service worker requires HTTPS in production
- LocalStorage limited to ~5-10MB
- Offline maps not included (uses Google Maps)

## Future Enhancements

- Multi-language support
- Offline maps integration
- Emergency alert notifications
- Community reporting features
- Integration with local emergency services
- Video tutorials for first aid
- Symptom checker tool


### Connect

- GitHub: [@nyeya](https://github.com/nyeya)
- Location: Tamale, Northern Region, Ghana
- Interests: Data Science, Machine Learning, Web Development

## Acknowledgments

- Ghana Police Service, Fire Service, and Ambulance Service for emergency protocols
- Ghana Health Service for medical guidelines
- First aid procedures based on international standards
- Community feedback and testing volunteers

## License

This project is licensed under the MIT License - see below for details:

```
MIT License

Copyright (c) 2025 Muhammad Kamaldeen

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Disclaimer

LifeLine is designed to provide general emergency information and first aid guidance. It is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of qualified health providers with any questions you may have regarding a medical condition. In case of emergency, always call your local emergency services immediately.

## Support

If you find LifeLine helpful, please:
- Star the repository on GitHub
- Share with your community
- Report bugs and suggest features
- Contribute to the project

---

**Built with ❤️ for communities in need**

*Making emergency response accessible to everyone, everywhere.*
