# Contributing to LifeLine

Thank you for considering contributing to LifeLine! This document provides guidelines and instructions for contributing to this project.

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check existing issues to avoid duplicates. When creating a bug report, include:

- Clear and descriptive title
- Steps to reproduce the issue
- Expected behavior vs actual behavior
- Screenshots if applicable
- Browser and version information
- Any error messages from the console

### Suggesting Enhancements

Enhancement suggestions are welcome! Please provide:

- Clear description of the enhancement
- Why this enhancement would be useful
- Examples of how it would work
- Any potential drawbacks or considerations

### Code Contributions

1. **Fork the Repository**
   - Click the "Fork" button on GitHub
   - Clone your fork locally

2. **Create a Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make Your Changes**
   - Write clean, readable code
   - Follow the existing code style
   - Add comments where necessary
   - Test your changes thoroughly

4. **Commit Your Changes**
   ```bash
   git add .
   git commit -m "Add feature: brief description"
   ```

5. **Push to Your Fork**
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Create a Pull Request**
   - Go to the original repository
   - Click "New Pull Request"
   - Select your fork and branch
   - Provide a clear description of your changes

## Code Style Guidelines

### HTML
- Use semantic HTML5 elements
- Maintain proper indentation (2 spaces)
- Include alt text for images
- Use meaningful class names

### CSS
- Use CSS custom properties for theming
- Follow BEM-like naming conventions
- Keep selectors specific but not overly complex
- Group related properties together

### JavaScript
- Use ES6+ features where appropriate
- Write descriptive variable and function names
- Add comments for complex logic
- Handle errors gracefully
- Avoid global variables

### Commit Messages
- Use present tense ("Add feature" not "Added feature")
- Keep first line under 50 characters
- Provide detailed description if needed
- Reference issues when applicable

## Priority Areas for Contribution

### High Priority
- Adding emergency contacts for other countries
- Translating content to local languages
- Improving accessibility features
- Mobile responsiveness enhancements
- Bug fixes

### Medium Priority
- Additional first aid guides
- More disaster preparedness content
- UI/UX improvements
- Performance optimizations
- Documentation improvements

### Low Priority
- New features
- Design enhancements
- Code refactoring
- Additional customization options

## Testing Your Changes

Before submitting a pull request:

1. Test in multiple browsers (Chrome, Firefox, Safari, Edge)
2. Test on mobile devices or using browser dev tools
3. Test offline functionality
4. Verify all links and buttons work
5. Check console for errors
6. Test with different settings (dark mode, font sizes, etc.)

## Adding New Emergency Contacts

To add contacts for a new region:

1. Open `js/emergency.js`
2. Add contacts to the `DEFAULT_CONTACTS` array
3. Follow the existing format:
```javascript
{
    id: 'unique-id',
    name: 'Service Name',
    phone: 'Phone Number',
    category: 'emergency|medical|utility|other',
    description: 'Brief description',
    custom: false
}
```

## Adding New Service Locations

To add service locations:

1. Open `js/geo.js`
2. Add locations to the `SERVICE_LOCATIONS` array
3. Include accurate coordinates:
```javascript
{
    id: 'unique-id',
    name: 'Location Name',
    type: 'hospital|police|pharmacy',
    address: 'Full Address',
    lat: latitude,
    lng: longitude,
    phone: 'Phone Number'
}
```

## Adding New First Aid Guides

To add a new guide:

1. Open `js/guides.js`
2. Add to the `FIRST_AID_GUIDES` array
3. Follow this structure:
```javascript
{
    id: 'unique-id',
    title: 'Guide Title',
    icon: '🏥',
    description: 'Brief description',
    steps: [
        {
            title: 'Step Title',
            description: 'Detailed instructions'
        }
    ]
}
```

## Translation Guidelines

When translating content:

1. Maintain the same HTML structure
2. Translate all user-facing text
3. Keep technical terms consistent
4. Test that UI elements fit properly
5. Update the README with language support info

## Questions?

If you have questions about contributing:

- Open an issue with the "question" label
- Check existing documentation
- Review closed issues for similar questions

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers
- Focus on constructive feedback
- Help others learn and grow
- Prioritize the community's needs

## Recognition

Contributors will be recognized in:
- The project README
- Release notes
- GitHub contributors page

Thank you for helping make LifeLine better for everyone!
