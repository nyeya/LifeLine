# LifeLine Data Store

This folder contains JSON files that serve as the data store for the LifeLine application. Each file represents a different entity type and can be easily edited to add, update, or remove data.

## Files

### 1. contacts.json
Emergency contact information for Ghana.

**Structure:**
```json
{
  "id": "unique-identifier",
  "name": "Contact Name",
  "phone": "Phone Number",
  "category": "emergency|medical|utility|support",
  "description": "Brief description",
  "custom": false
}
```

**Categories:**
- `emergency`: Police, fire, ambulance, disaster management
- `medical`: Hospitals, clinics, health services
- `utility`: ECG, water company, etc.
- `support`: Mental health, domestic violence, child helpline

### 2. guides.json
First aid guides with step-by-step instructions.

**Structure:**
```json
{
  "id": "unique-identifier",
  "title": "Guide Title",
  "icon": "emoji",
  "description": "Brief description",
  "steps": [
    {
      "title": "Step Title",
      "description": "Detailed step description"
    }
  ]
}
```

### 3. disasters.json
Disaster preparedness and response guides.

**Structure:**
```json
{
  "id": "unique-identifier",
  "title": "Disaster Type",
  "icon": "emoji",
  "sections": [
    {
      "title": "Section Title (e.g., Before, During, After)",
      "content": [
        "Bullet point 1",
        "Bullet point 2"
      ]
    }
  ]
}
```

### 4. services.json
Location-based emergency services (hospitals, police stations, pharmacies).

**Structure:**
```json
{
  "id": "unique-identifier",
  "name": "Service Name",
  "type": "hospital|police|pharmacy",
  "address": "Full Address",
  "lat": 0.0000,
  "lng": 0.0000,
  "phone": "Phone Number"
}
```

## Adding New Data

### To add a new emergency contact:
1. Open `contacts.json`
2. Add a new object to the array with all required fields
3. Ensure the `id` is unique
4. Set `custom` to `false` for default contacts

### To add a new first aid guide:
1. Open `guides.json`
2. Add a new object with a unique `id`
3. Include an appropriate emoji icon
4. Add steps as an array of objects with title and description

### To add a new disaster guide:
1. Open `disasters.json`
2. Create sections for different phases (Before, During, After, etc.)
3. Add content as an array of strings (bullet points)

### To add a new service location:
1. Open `services.json`
2. Add location details including coordinates
3. Use Google Maps to get accurate lat/lng coordinates
4. Specify the correct type: `hospital`, `police`, or `pharmacy`

## Data Validation

Ensure all JSON files:
- Have valid JSON syntax (use a JSON validator)
- Follow the structure defined above
- Have unique IDs for each entry
- Include all required fields

## Notes

- The application caches loaded data for performance
- Changes to JSON files require a page refresh to take effect
- Keep descriptions concise and clear
- Use proper grammar and spelling
- Test thoroughly after adding new data
