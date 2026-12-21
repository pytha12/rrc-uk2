# Dr. Beulah & The Remnant Resource Centre UK (RRC UK)
**Project Specifications, AI Build Prompt & VS Code Deployment Guide**

---

## 1. Project Overview & Client Profile
- **Client:** Dr. Beulah
- **Role:** Ordained minister, speaker, preacher, teacher, conference host, and author.
- **Core Mission:** Lifting the downtrodden, strengthening the weak, and restoring people whose dreams are shattered or hearts are broken.
- **Organization:** The Remnant Resource Centre UK (RRC UK) — a Christian NGO focused on transforming lives through action.
- **Project Vision:** A "one-stop" web platform and app that unites Dr. Beulah's ministry, The Remnant Resource Centre UK, a church presence, and an online bookstore under a single, easily navigable hub.

### The 3 Core Pillars
1. **Ministry Website:** Showcases Dr. Beulah’s preaching, teaching, women's conferences, and "Ministry All Christian Church," providing ways for people to get involved and access spiritual resources.
2. **Resource Centre (RRC UK):** A dedicated hub—especially for young people—offering information, guidance, counselling, workshops, and community outreach programs.
3. **Books & Online Bookstore:** A dedicated showcase for Dr. Beulah's authored books with full e-commerce capabilities (online ordering and purchasing).

---

## 2. Brand Identity & Content Foundation
*(Derived from The Remnant Resource Centre UK documentation)*

- **Motto:** "Transforming lives through action"
- **Vision:** To raise an upright generation empowered to make life-affirming choices, transcending borders and barriers, while fostering unity and understanding across all backgrounds.
- **Core Values:**
  - **Faith:** Christian principles reflecting love, hope, and compassion.
  - **Inclusivity:** Welcoming individuals from all races, creeds, and backgrounds.
  - **Empowerment:** Fostering personal growth, resilience, and informed choices.
  - **Integrity:** Honesty and transparency with beneficiaries, partners, and the community.
  - **Community:** Belonging, collaboration, and mutual aid.
  - **Service:** Selfless dedication to uplifting and supporting others.
- **Key Beliefs:** Inherent human dignity, the transformative power of love, holistic well-being (emotional, spiritual, physical), and community strength.
- **Ethos:** Christ-centred and guided by faith, committed to excellence, adaptable to growth, and rooted in empathy and compassion.
- **Objectives:** Empower individuals via tailored guidance/counselling; promote inclusivity; enhance life choices through workshops/seminars; build community connections with local churches/leaders; and continuously measure program impact.

---

## 3. Master AI Build Prompt (VS Code Ready)

Copy and paste the prompt below into your VS Code AI assistant (e.g., GitHub Copilot, Cline, Roo Code, Continue).

```text
Act as a Principal Full-Stack Engineer and Senior UI/UX Designer. Build a complete, responsive, production-grade web application for "Dr. Beulah & The Remnant Resource Centre UK (RRC UK)"—a one-stop digital hub uniting a Christian ministry, a youth-focused resource centre, a church presence, and an online bookstore.

### 1. Technical Stack & Deployment Constraints (Vercel Free Tier)
- **Framework:** Next.js 15+ (App Router), React, TypeScript.
- **Styling & UI:** Tailwind CSS, shadcn/ui components, Lucide React icons, Framer Motion (subtle transitions).
- **State & Mock Data:** Use React Context / Zustand and clean local mock data files (`src/data/*`) with `localStorage` persistence for the shopping cart, donations, event RSVPs, and email sign-ups so the app runs smoothly on Vercel's free Hobby plan with zero required external databases or paid API keys.
- **SEO & Accessibility:** Semantic HTML, WCAG AA contrast ratios, proper ARIA labels for dropdown menus, keyboard navigation, and mobile-first responsive design.

### 2. Visual Identity & Aesthetic Direction
- **Tone:** Warm, dignified, uplifting, trustworthy, and modern—avoiding cluttered "dated church website" tropes. Think editorial nonprofit meets modern lifestyle brand.
- **Color Palette:**
  - Primary: Deep Royal Navy (`#1B2A4A`) — authority, faith, trust.
  - Accent: Warm Gold / Amber (`#C89B3C`) — hope, excellence, light.
  - Background: Soft Ivory / Off-White (`#FAF9F6`) with crisp white cards (`#FFFFFF`).
  - Text: Charcoal Slate (`#1E293B`) and Muted Gray (`#64748B`).
- **Typography:** Elegant serif for headings (e.g., `Playfair Display` or `Cormorant Garamond`) paired with a clean sans-serif for body copy (e.g., `Inter` or `Plus Jakarta Sans`).
- **Imagery:** Use high-quality placeholder images (e.g., Unsplash URLs or clean styled SVG/gradient fallbacks) depicting diverse community gatherings, uplifting conferences, youth mentorship, and clean book covers.

### 3. Navigation & Sitemap (Dropdown Architecture)
Implement a sticky top navigation bar with smooth, accessible **dropdown menus** so visitors can reach any part of the ecosystem in one click, plus a prominent "Donate" button and a Shopping Cart icon with an item-count badge:

- **Home** (`/`)
- **About** (Dropdown)
  - Dr. Beulah's Bio (`/about/dr-beulah`)
  - Our Story & Introduction (`/about/rrc-uk`)
  - Vision, Mission & Ethos (`/about/mission-values`)
- **Ministry & Church** (Dropdown)
  - Ministry All Christian Church (`/ministry/church`)
  - Women's Conferences & Events (`/ministry/events`)
  - Teachings & Sermons (`/ministry/teachings`)
  - Book Dr. Beulah (`/ministry/speaking-inquiry`)
- **Resource Centre** (Dropdown)
  - Youth Hub & Information (`/resource-centre/youth-hub`)
  - Guidance & Counselling (`/resource-centre/counselling`)
  - Workshops & Seminars (`/resource-centre/workshops`)
  - Youth Email & Community Sign-Up (`/resource-centre/join`)
- **Bookstore** (`/bookstore` — includes category filters, book detail modals/pages, cart drawer, and mock checkout)
- **Get Involved** (Dropdown)
  - Donate & Support (`/donate`)
  - Volunteer & Partner (`/volunteer`)
- **Contact** (`/contact`)

### 4. Core Pages & Content Requirements

#### A. Home Page (`/`)
- **Hero Section:** Empowering headline introducing Dr. Beulah (Ordained Minister, Speaker, Author) and the motto *"Transforming lives through action"*. Subtext highlighting the mission of lifting the downtrodden, strengthening the weak, and restoring broken dreams. Primary CTAs: "Explore Resource Centre" and "Visit Bookstore".
- **The 3 Core Pillars (Cards):** Quick-access visual cards for (1) **Ministry & Church**, (2) **The Remnant Resource Centre UK**, and (3) **Online Bookstore**.
- **Featured Book Spotlight:** Highlight Dr. Beulah's latest book with a mock cover, synopsis, price, and direct "Add to Cart" button.
- **Upcoming Conferences & Workshops:** Preview strip of 3 upcoming events (e.g., *Women of Restoration Conference*, *Youth Life Choices Workshop*, *Sunday Worship Service*) with RSVP buttons.
- **Impact & Core Values Strip:** Subtle highlight of the 6 core values (Faith, Inclusivity, Empowerment, Integrity, Community, Service).
- **Newsletter / Youth Hub Banner:** Clean email capture form for young people and community members to receive updates and resources.

#### B. About Section (`/about/*`)
- Populate using the following core content for **The Remnant Resource Centre UK**:
  - **Motto:** "Transforming lives through action"
  - **Vision:** To raise an upright generation empowered to make life-affirming choices, transcending borders and barriers, while fostering unity and understanding among individuals of all backgrounds.
  - **Core Values (6):** Faith, Inclusivity, Empowerment, Integrity, Community, Service (with short descriptions).
  - **Beliefs (4):** Inherent Dignity, Transformative Power of Love, Holistic Well-Being (emotional, spiritual, physical), Community Strength.
  - **Ethos:** Guided by Faith, Commitment to Excellence, Adaptability and Growth, Empathy and Compassion.
  - **Dr. Beulah's Bio:** Dedicated page highlighting her role as speaker, preacher, teacher, conference host, and author with a mission to restore shattered dreams and broken hearts.

#### C. Ministry & Church (`/ministry/*`)
- **Ministry All Christian Church:** Service times (mock: Sundays 10:00 AM GMT), location placeholder, "What to Expect", and "Plan Your Visit" modal.
- **Events & Women's Conferences:** Interactive list with filter tabs (*All*, *Women's Conferences*, *Speaking Engagements*, *Community Outreach*) and a working mock RSVP modal that saves registered events to `localStorage`.
- **Speaking Inquiry Form:** Form to invite Dr. Beulah to speak at conferences, with client-side validation and a confirmation toast.

#### D. Resource Centre (`/resource-centre/*`)
- **Youth Hub:** Curated, downloadable/viewable resource library (mock PDF guides/articles) categorized by *Career & Education*, *Mental & Emotional Well-being*, *Life Choices*, and *Faith & Purpose*.
- **Guidance & Counselling:** Clear overview of holistic support services with a confidential "Request a Session" mock form.
- **Youth Email & Community Sign-Up:** Dedicated registration card where young people attending the Centre can submit their email to stay connected, receive workshop invites, and request organizational updates. Include a confirmation state simulating a welcome email sent.

#### E. Online Bookstore & E-Commerce (`/bookstore`)
- **Mock Catalog:** Create 6 realistic mock books authored by Dr. Beulah (mix of Physical Paperback and Digital eBook formats, priced in GBP £), e.g.:
  1. *From Brokenness to Purpose* (£14.99)
  2. *Transforming Lives Through Action* (£16.99)
  3. *Strengthening the Weak: A Devotional for Restoration* (£12.99)
  4. *When Dreams Are Shattered* (£15.99)
  5. *Choices That Shape a Generation (Youth Edition)* (£11.99)
  6. *Women Who Stand: Conference Workbook* (£18.99)
- **Features:** Search bar, format filter (All / Paperback / eBook), quick-view detail modal, slide-out **Shopping Cart Drawer** (add, remove, update quantity, subtotal, free UK shipping progress bar), and a complete **Mock Checkout Flow** (`/checkout`) displaying a simulated order confirmation number.

#### F. Donations Portal (`/donate`)
- Dedicated fundraising page supporting individual and community relief projects.
- Toggle between **One-Time** and **Monthly** giving.
- Preset amount buttons (£10, £25, £50, £100, Custom) + fund allocation dropdown (*Where Most Needed*, *Youth Resource Centre*, *Community Relief*, *Women's Conferences*).
- Simulated payment submission with an instant digital mock receipt view.

### 5. Footer & Polish
- Clean 4-column footer with quick links, social media placeholders, service/centre contact details, newsletter mini-form, and a discreet note at the bottom indicating *"Demo / Test Build — Payments and form submissions are simulated."*
- Ensure all interactive states (dropdowns, modals, cart drawer, toasts, tabs, forms) work smoothly without console errors or hydration mismatches.
- Provide clean, modular code organized into `app/`, `components/`, and `data/` folders so it can be immediately pushed to GitHub and deployed to Vercel Free Tier.

### 6. VS Code Agent Execution Instructions
- Build this iteratively inside the existing `src/` directory.
- Step 1: Create `src/data/mockData.ts` containing all books, events, RRC UK core values/ethos, youth resources, and ministry details.
- Step 2: Create the global cart/state store in `src/context/StoreContext.tsx` (persisted to `localStorage`).
- Step 3: Update `src/app/layout.tsx` and `src/app/globals.css` with the color palette and Google Fonts (`Playfair Display` + `Inter`), then build the shared `Navbar` (with dropdown menus), `CartDrawer`, and `Footer`.
- Step 4: Build the Home page (`src/app/page.tsx`) and all sub-routes cleanly.
- After completing the files, run `npm run build` in the terminal to verify there are zero TypeScript or Next.js build errors before finishing.
```

---

## 4. VS Code Setup & Vercel Deployment Steps

### Step 1: Scaffold the Base Project
Open your VS Code integrated terminal and run:

```bash
npx create-next-app@latest dr-beulah-rrc --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
cd dr-beulah-rrc
npm install lucide-react framer-motion zustand
```

*(Optional: For shadcn/ui components, run `npx shadcn@latest init` and add `button`, `dropdown-menu`, `dialog`, `sheet`, `card`, `badge`, `input`, and `tabs`.)*

### Step 2: Test Locally
```bash
npm run dev
```
Open `http://localhost:3000` in your browser. Verify the production build before pushing:
```bash
npm run build
```

### Step 3: Deploy to Vercel Free Tier
1. Commit and push the project folder to a new GitHub repository.
2. Go to [vercel.com](https://vercel.com), click **Add New → Project**, and import your GitHub repo.
3. Click **Deploy** (leave default Next.js settings as-is; zero environment variables are required for this mock version).