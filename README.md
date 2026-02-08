# SuspectCheck India

A privacy-first web application to help Indian users identify potential scam indicators in suspicious messages (SMS, WhatsApp, Email). All analysis happens locally in your browser - no data leaves your device.

## Features

- 🔍 **Message Analysis**: Extract phone numbers, UPI IDs, URLs, emails, and USSD codes from suspicious messages
- ⚠️ **Risk Assessment**: Get heuristic risk scores based on known scam patterns
- 📄 **Evidence Pack Builder**: Create downloadable PDF reports with screenshots and incident details
- 🌐 **Bilingual Support**: Available in English and Hindi
- 🌓 **Dark Mode**: Light and dark theme support
- 🔒 **Privacy First**: All processing happens in your browser - no server, no tracking, no data collection

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + Radix UI
- **PDF Generation**: pdf-lib
- **Testing**: Vitest + Testing Library

## Getting Started

### Prerequisites

- Node.js 20+ and npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Run Tests

```bash
npm test
```

## Project Structure

```
src/
├── components/     # React components
├── pages/         # Route pages
├── lib/           # Core business logic (extraction, risk calculation, PDF generation)
├── hooks/         # Custom React hooks
└── test/          # Test setup
```

## Deployment

The project is configured for GitHub Pages deployment via GitHub Actions. The workflow automatically builds and deploys on push to `main` branch.

## Privacy & Security

- ✅ All analysis happens client-side in your browser
- ✅ No server communication
- ✅ No analytics or tracking
- ✅ LocalStorage only used for drafts (opt-in)
- ✅ No external API calls

## Official Resources

- [Cyber Crime Portal](https://cybercrime.gov.in/)
- [Chakshu Portal](https://sancharsaathi.gov.in/sfc/)
- National Cyber Fraud Helpline: **1930**

## Disclaimer

This is an **unofficial** tool created to help users identify potential scam indicators. Always verify through official channels and use official government portals for reporting cyber crimes.

## License

[Add your license here]

## Contributing

[Add contribution guidelines if applicable]
