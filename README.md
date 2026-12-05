# ARIVU — See | Feel | Shine

Official web platform for **ARIVU** (Bengaluru), a mental health, psychotherapy, counselling, educational outreach, and leadership wellbeing practice founded by Jayanthi R Prasad.

---

## What This Website Does

- **Service Pages:** Dedicated journeys for Individuals & Families (`/for-individuals`), Educational Institutions (`/educational-institutions`), and Businesses & Leadership (`/for-businesses`, `/leadership-programmes`).
- **Workshops & Events (`/workshops-events`):** Displays upcoming workshops with audience filters, automatically moves past-dated events into **Past Events & Mini Case Studies**, and supports event registration and newsletter sign-ups.
- **Resources (`/resources`):** Filterable library of session videos, psychotherapy & Transactional Analysis concepts, shareable quote cards, and downloadable guides (with email capture for HR/business resources).
- **In News & Gallery (`/news-gallery`):** Media mentions, embedded YouTube talks, journalist media contact, and album-based photo gallery with lightbox viewing.
- **Blog / My Story (`/blog`):** Curated article cards linking to full essays on Substack, filterable by category and search.
- **About Us & Testimonials (`/about`, `/testimonials`):** Practice philosophy, team/expert profiles, credentials & affiliations, and client/partner testimonials.
- **Contact & Session Booking (`/contact`):** Enquiry and appointment request form stored in the backend database.
- **Admin Panel (`/admin`):** Manage upcoming/past workshops, team experts, credentials, news mentions, videos, media contact, gallery photos, Substack blog cards, and resources with MongoDB persistence.

---

## Project Structure

```text
arivu/
├── client/                  # Frontend (React + Vite)
│   ├── public/              # Static assets, SEO files, & color-scheme/
│   ├── src/
│   │   ├── components/      # Shared layout, hero, lightbox, SEO head
│   │   ├── data/            # Content stores & API sync helpers
│   │   ├── pages/           # Page views & Admin Panel
│   │   └── styles/          # Global design tokens & CSS
│   ├── dist/                # Production build output (git-ignored)
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── Server/                  # Backend API (Node.js + Express + Mongoose)
│   ├── index.js             # REST API & MongoDB collection models
│   └── package.json
│
├── .env                     # Environment variables (git-ignored)
├── .gitignore
├── package.json             # Root convenience scripts
└── README.md
```

---

## Setup & Running Locally

### 1. Install Dependencies
```bash
npm run install:all
```

### 2. Configure Environment Variables
Create a `.env` file in the project root:
```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/<database-name>?retryWrites=true&w=majority
PORT=5000
```

### 3. Run in Development
Start the backend API server and frontend dev server in two terminals:
```bash
# Terminal 1 — Backend API
npm run server

# Terminal 2 — Frontend (Vite)
npm run dev
```

### 4. Production Build
```bash
npm run build
```
The built static files are generated inside `client/dist/` and served automatically by `Server/index.js` when present.
