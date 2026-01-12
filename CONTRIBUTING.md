# Contributing to LifeLine Ghana

Thank you for contributing to LifeLine Ghana! This document provides technical guidelines for contributing to this project.

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check existing issues to avoid duplicates. When creating a bug report, include:

- Clear and descriptive title
- Steps to reproduce the issue
- Expected behavior vs actual behavior
- Screenshots if applicable
- Browser and device version information
- Any error messages from the browser console

### Suggesting Enhancements

Enhancement suggestions are welcome! Please provide:

- Clear description of the enhancement
- Why this enhancement is beneficial for emergency response in Ghana
- Examples or workflow of how it would work

### Code Contributions

1. **Fork the Repository**
   - Click the "Fork" button on GitHub
   - Clone your fork locally

2. **Create a Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make Your Changes**
   - Write clean, modern ES6+ vanilla JavaScript
   - Follow the CSS design token system (`css/style.css`)
   - Maintain 100% offline PWA compatibility
   - Test your changes thoroughly across desktop and mobile

4. **Commit Your Changes**
   ```bash
   git add .
   git commit -m "feat(directory): add new Ashanti emergency clinics"
   ```

5. **Push to Your Fork**
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Create a Pull Request**
   - Go to the original repository and click "New Pull Request"
   - Provide a clear, detailed description of your changes

---

## Technical Data Architecture

LifeLine stores all core datasets in localized JSON format under `data/`:

### 1. Adding Emergency Contacts (`data/contacts.json`)
```json
{
  "id": "tth_accident",
  "name": "Tamale Teaching Hospital (Accident & Emergency)",
  "phone": "0372022545",
  "category": "medical",
  "region": "northern",
  "description": "24/7 Major Trauma & Referral Center, Hospital Road, Tamale.",
  "custom": false
}
```

### 2. Adding Emergency Facilities (`data/services.json`)
```json
{
  "id": "tth",
  "name": "Tamale Teaching Hospital (TTH)",
  "type": "hospital",
  "region": "northern",
  "address": "Hospital Road, Tamale, Northern Region",
  "lat": 9.4034,
  "lng": -0.8424,
  "phone": "0372022545"
}
```

### 3. Adding First Aid Protocols (`data/guides.json`)
```json
{
  "id": "cpr",
  "title": "Cardiopulmonary Resuscitation (CPR)",
  "category": "critical",
  "icon": "heart",
  "description": "Life-saving procedure for cardiac arrest.",
  "steps": [
    {
      "title": "Check Responsiveness & Breathing",
      "description": "Tap shoulders firmly and shout..."
    }
  ]
}
```

### 4. Adding Disaster Checklists (`data/disasters.json`)
```json
{
  "id": "ghana-floods",
  "title": "Ghana Urban Flash Floods",
  "severity": "High Annual Risk (June - July)",
  "sections": [
    {
      "title": "Pre-Flood Readiness (Dry Season / Early Rains)",
      "content": [
        "Clear gutters and private drainage channels...",
        "Store vital documents in waterproof pouches..."
      ]
    }
  ]
}
```

---

## Local Translations

Community contributions for localized Ghanaian language translations (Twi, Dagbani, Ewe, Hausa, Ga) are especially encouraged.

---

## 👨‍💻 Maintainer

- **Muhammad Kamaldeen** ([@nyeya](https://github.com/nyeya)) — Software Engineer & Computer Science Graduate, Tamale, Ghana.
