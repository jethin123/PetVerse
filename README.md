
# 🐾 PETVERSE – Every Pet. One Identity. Better Care.

**PETVERSE** is a full-stack digital pet identity, healthcare passport, preventive care and emergency management platform designed for dogs and cats.

Every registered pet receives a unique Petverse ID connected to its digital health passport, vaccination records, QR-based emergency profile, medication tracker, checkup history, lost-pet recovery tools and AI-assisted preventive care guidance.

## ✨ Key Features

### 🪪 Digital Pet Identity & QR Access
- Unique Petverse ID for every registered pet.
- Support for multiple pets under one owner.
- Dedicated digital identity profiles for pets.
- QR code generation for quick access to public emergency profiles.

### 🏥 Digital Health Passport & Preventive Care
- Digital health passport for every pet.
- Vaccination tracking with owner-added and veterinarian-verified records.
- Vaccination verification request workflow.
- Veterinary checkup history.
- Medication and treatment tracking.
- Preventive health risk screening.

### 🚨 Emergency & Lost Pet Management
- Emergency and bite incident reporting.
- Incident status tracking.
- Public emergency profiles accessible through pet identification.
- Lost-pet and found-pet status management.
- Community sighting submissions for missing pets.

### 👥 Role-Based Portals

**Pet Owner Portal**
- Manage pet profiles and health passports.
- Submit vaccination records.
- Request veterinary verification.
- Access emergency features.
- Manage bookings and shop orders.
- Use the AI assistant.

**Veterinarian Portal**
- Review vaccination verification requests.
- Verify, reject or request corrections to records.
- Submit veterinary records.
- Handle pet record access requests.

**Service Provider Portal**
- Manage provider profiles.
- Manage service bookings.

**Admin Portal**
- Manage user statuses.
- Verify veterinarians and service providers.
- Monitor audit logs.
- View platform statistics.

### 🛍️ Pet Services, Shop & AI Assistant
- Pet service directory for grooming, boarding, pet taxi and care.
- Pet product catalogue and order placement.
- AI-powered pet care assistant using Google Gemini API.
- Preventive pet care education and platform navigation guidance.

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, TypeScript, Vite 6 |
| Styling | Tailwind CSS v4 |
| UI & Animation | Lucide React, Motion |
| QR Generation | qrcode |
| Backend | Node.js, Express 4 |
| AI Integration | Google Gemini API, @google/genai |
| Data Storage | Local JSON Database |
| Build Tools | esbuild, Vite |

## 📁 Project Structure

```text
PETVERSE/
├── data/
│   └── petverse-db.json
├── public/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   └── modals/
│   ├── context/
│   ├── data/
│   ├── pages/
│   ├── services/
│   ├── utils/
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── types.ts
├── .env.example
├── index.html
├── metadata.json
├── package.json
├── server.ts
├── tsconfig.json
└── vite.config.ts
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18 or above
- npm

### Installation

```bash
git clone https://github.com/jethin123/PetVerse.git
cd PetVerse
npm install
```

### Environment Setup

Create a `.env` file using the `.env.example` template.

```env
GEMINI_API_KEY=your_gemini_api_key
APP_URL=http://localhost:3000
```

The Gemini API key is optional for local UI testing. Live Gemini AI responses require a valid API key.

### Run Development Server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

### Build for Production

```bash
npm run build
npm start
```

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build frontend and backend |
| `npm start` | Run production server |
| `npm run lint` | Run TypeScript type checking |
| `npm run preview` | Preview Vite production build |
| `npm run clean` | Remove build artifacts |

## 🔌 API Overview

The backend provides REST API endpoints for:

- Authentication and user management
- Pet profiles and digital identities
- Vaccination records and verification
- Veterinary records and access requests
- Medication tracking
- Emergency incidents
- Lost-pet recovery and sightings
- Service providers and veterinarians
- Bookings and shop orders
- Notifications
- Administration and audit logs
- AI chat and preventive risk screening

## 🔐 Important Notes

- Application data is currently stored in a local JSON database.
- Active sessions are stored in server memory and reset when the server restarts.
- Demo evaluation controls are included for testing different user roles.
- Demo controls should be disabled or removed before public production deployment.
- Never commit API keys, passwords or private credentials to GitHub.

## ⚕️ Medical Disclaimer

PETVERSE helps pet owners organise health records and access preventive care information. It does not diagnose medical conditions, prescribe medications or replace licensed veterinary care or emergency medical services.

## 🎯 Our Vision

To create a connected pet-care ecosystem where every pet has a digital identity, organised health records and easier access to preventive care, emergency assistance and essential services.

## 👨‍💻 Developer

**Vutti Veera Venkata Jethin**

- GitHub: [@jethin123](https://github.com/jethin123)

---

**PETVERSE – Every Pet. One Identity. Better Care.** 🐾
