# LifeLine Ghana - Community Emergency Assistant

![LifeLine Banner](https://img.shields.io/badge/LifeLine%20Ghana-Emergency%20Assistant-059669?style=for-the-badge)
![Version](https://img.shields.io/badge/version-2.0.0-emerald?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)
![PWA](https://img.shields.io/badge/PWA-100%25%20Offline%20Ready-orange?style=flat-square)
![Coverage](https://img.shields.io/badge/Region-Ghana%20(National%20%26%2016%20Regions)-yellow?style=flat-square)

An ultra-modern, zero-dependency offline Progressive Web Application engineered to provide instant emergency telephone dispatch, regional teaching hospital directories, interactive step-by-step first aid guidance (with CPR rhythm metronome and text-to-speech), and localized disaster preparedness checklists for communities across Ghana.

---

## 🌟 Key Highlights & Ghana Features

### 1. Ghana Priority Emergency SOS Bar
- **Instant 1-Tap Priority Calling**:
  - **112**: Ghana Unified National Emergency Dispatch
  - **193**: National Ambulance Service (NAS)
  - **192**: Ghana National Fire Service (GNFS)
  - **191 / 18555**: Ghana Police Service Hotlines
  - **055 100 0900**: DOVVSU (Domestic Violence & Victim Support Unit)
  - **0302 228 908**: NADMO (National Disaster Management Organisation)
  - **0302 665 167**: Ghana National Poison Information Center
  - **020 000 9997**: Mental Health Authority Ghana
  - **0800 100 100**: Child Helpline Ghana
  - **0302 611 611**: Electricity Company of Ghana (ECG)
  - **0800 40000**: Ghana Water Company (GWCL)

### 2. Multi-Region Healthcare & Police Directory
- Real emergency contact lines and addresses across Ghana:
  - **Northern Region**: Tamale Teaching Hospital (TTH), Tamale West Hospital, Tamale Central, Northern Regional Police Command.
  - **Greater Accra**: Korle Bu Teaching Hospital Accident Center, Greater Accra Regional Hospital (Ridge), 37 Military Hospital Trauma Center, UGMC Legon, Accra Police HQ.
  - **Ashanti Region**: Komfo Anokye Teaching Hospital (KATH), Kumasi South Hospital, Ashanti Regional Police Command.
  - **Central Region**: Cape Coast Teaching Hospital (CCTH), Central Regional Police Command.
  - **Western Region**: Effia Nkwanta Regional Hospital (Sekondi-Takoradi), Western Regional Police Command.
  - **Volta Region**: Ho Teaching Hospital.

### 3. Geolocation & Distance Navigator
- Accurate Haversine proximity calculations with direct Google Maps route navigation.
- Manual Ghana Region selector fallback if GPS permission is disabled.

### 4. Interactive First Aid Protocols
- Evidence-based medical instructions for:
  - CPR (with built-in **110 BPM visual & audio compression metronome**)
  - Severe Bleeding & Hemorrhage Control
  - Ghana Snake Bite Management (Anti-venom protocol)
  - Thermal, Chemical, and Scald Burns
  - Choking (Heimlich Maneuver)
  - Highway & Traffic Trauma (Okada and VIP Bus response)
  - Stroke Recognition (FAST Protocol)
  - Heart Attack Response
  - Agrochemical & Kerosene Poisoning
  - Fractures and Sprains
  - Seizures & Convulsions
  - Drowning & Submersion Rescue
- **Web Speech API Audio Assistant** with animated soundwave visualizer.
- 1-tap guide bookmarking.

### 5. Localized Disaster Preparedness Checklists
- Tailored readiness guides with **interactive persistent checklists** for:
  - June–July Urban Flash Floods (Odaw River, Circle, Kaneshie, Aboabo)
  - Bagre Dam Spillage (Northern, Savanna, Upper East & West regions)
  - Commercial Market & Domestic Electrical Fires (Makola, Kejetia, Kantamanto)
  - LPG Gas Cylinder & Kitchen Safety
  - Harmattan Bushfire & Dust Health Hazards
  - Cholera & Rainy Season Water Sanitation

### 6. Modern Design System & Accessibility
- Clean typography with `@import Plus Jakarta Sans` and `Space Grotesk`.
- **Ghana Heritage Theme** (Emerald & Heritage Gold), Ocean Blue, Royal Purple, and Rose Crimson.
- Full WCAG AA/AAA Dark Mode and High Contrast Mode.
- Font size scaling and strict reduced-motion support.
- Mobile bottom app navigation bar with floating center SOS emergency button.

---

## 💻 Technology Stack

- **Core**: Semantic HTML5, Vanilla JavaScript (ES6+ modular code)
- **Styling**: Modern CSS3 Custom Properties (Design Tokens), Flexbox & CSS Grid, no heavy external CSS frameworks.
- **Iconography**: Clean inline SVG vector icons.
- **Persistence**: LocalStorage API for custom contacts, bookmarks, checklists, and notes.
- **APIs**: Geolocation API, Web Speech API (SpeechSynthesis), Web Audio API (Metronome Beeps), Service Worker PWA Cache.

---

## 🚀 Getting Started

### Local Development / Direct Browser Use
1. Clone or download this repository:
   ```bash
   git clone https://github.com/nyeya/LifeLine.git
   ```
2. Open `index.html` in any modern web browser (Chrome, Safari, Edge, Firefox, Opera, Samsung Internet).
3. The app is immediately ready and fully offline-capable once loaded.

---

## 👨‍💻 Developer & Author

- **Muhammad Kamaldeen** — Software Engineer & Computer Science Graduate
- **Education**: BSc Computer Science, C.K. Tedam University of Technology and Applied Sciences
- **Location**: Tamale, Northern Region, Ghana
- **GitHub**: [@nyeya](https://github.com/nyeya)

---

## 📄 License

This project is licensed under the MIT License - open source and free for communities everywhere.
