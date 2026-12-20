ApplyPilot AI is an intelligent browser extension designed to simplify job and internship applications by automatically detecting, mapping and filling application form fields.

## Features

- Candidate profile management
- Persistent local storage
- Automatic webpage field scanning
- Rule-based intelligent field mapping
- Weighted matching algorithm
- One-click form autofill
- Existing input value preservation
- Required and optional field highlighting
- Application completion tracking
- Autofill success and failure reporting

## Tech Stack

- React.js
- Vite
- Tailwind CSS
- JavaScript (ES6+)
- Chrome Extension Manifest V3
- Chrome Storage API
- Chrome Scripting API
- DOM Manipulation

## Installation

1. Clone the repository.
2. Run `npm install`.
3. Run `npm run build`.
4. Open `chrome://extensions/`.
5. Enable Developer Mode.
6. Click Load unpacked.
7. Select the generated `dist` folder.

## How It Works

1. Save your candidate profile.
2. Open a job or internship application form.
3. Scan the webpage.
4. Automatically map fields to your profile.
5. Click Autofill Form.
6. Review highlighted fields and complete missing information.
7. Submit the application manually.

## Current Version

**V1.0.0 — MVP**

## Future Enhancements

- AI-powered field mapping
- Resume upload and information extraction
- Automatic resume attachment
- Automatic job application form detection
- Intelligent autofill notifications
- AI-generated application answers
- Job application tracking

## Privacy

Candidate profile information is stored locally in the browser. The extension does not automatically submit applications.

## Limitations

The current version supports standard HTML form controls. Custom dropdowns, iframes, Shadow DOM and file uploads require further development.
