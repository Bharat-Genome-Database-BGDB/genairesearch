# Gen AI Research

## 🎯 Project Overview
This repository contains the source code for the Sivasakthi Science Foundation (SSF) website. The site serves as the foundation's public presence, focusing on its strategic scientific narrative, publications, and internship fellowships.

---

## 🚀 Getting Started

Follow these steps to get the project up and running on your local machine for development and testing purposes.

### Prerequisites

Make sure you have the following installed on your system:
- [Node.js](https://nodejs.org/) (v18.x or later is recommended)
- A package manager: [npm](https://www.npmjs.com/), [yarn](https://yarnpkg.com/), or [pnpm](https://pnpm.io/)

### 1. Clone the Repository

First, clone this repository to your local machine:

```bash
git clone <repository-url>
cd genairesearch
```

### 2. Install Dependencies

Install the project dependencies using your preferred package manager:

```bash
npm install
```

### 3. Set Up Environment Variables

This project uses Supabase for its backend services. You'll need to configure your environment variables to connect to a Supabase instance.

1.  Create a new file named `.env.local` in the root of the project.
2.  Add your Supabase project URL and `anon` key to this file:

    ```
    NEXT_PUBLIC_SUPABASE_URL=YOUR_SUPABASE_URL
    NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
    ```

You can find these credentials in your Supabase project's API settings.

### 4. Run the Development Server

To start the development server, run the following command:

```bash
npm run dev
```

Open http://localhost:3000 in your browser to see the application.

### 5. Running Tests

The project is configured with Vitest for unit and component testing. To execute the test suite, run:

```bash
npm run test
```

## 🧱 Key Architectural Pillars

### 1. Shift-Left Quality Gate (Vitest + JSDOM)
Testing is integrated directly into the development workflow.
* Local builds and automated remote pipelines utilize **Vitest** inside a simulated browser environment.
* Global mock setups isolate backend configurations (`supabase-mocks.jsx`), allowing feature parsing and component checking without live network overhead.

### 2. Database Configuration
* Powered by a unified cloud client layer leveraging `@supabase/supabase-js`.
* Pre-wired with Row-Level Security (RLS) hooks and Role-Based Access Control (RBAC) checkpoints (`user`, `member`, `leader`, `admin`, `superadmin`).

### 3. Absolute Path Aliasing
To prevent broken reference errors and eliminate directory fragmentation, standard absolute shortcuts are explicitly synchronized between the Vite testing engine (`vite.config.js`) and the Next.js routing processor (`jsconfig.json`):
* `@/*` ➜ `src/*`
* `@components` ➜ `src/components`
* `@layout` ➜ `src/components/Layout`
* `@styles` ➜ `src/styles`
* `@db` ➜ `src/services`
* `@unit` ➜ `src/unitHelper`

### 4. Centralized Styling Over utility-First Bloat
Visual layout consistency is strictly enforced through standard vanilla CSS and centralized custom style declarations (`src/styles/variables.scss`), anchoring deep academic plum (`#2e1065`), dark purple backgrounds (`#1a0530`), lilac accents, and elegant Cormorant Garamond typography.

---

## 📁 Workspace Layout Blueprint
```text
sivasakthifoundation/
├── public/                 # Static asset definitions (Logo.png, icons)
├── src/
│   ├── app/                # Next.js App Routing Layer (Server-Side Rendering Hub)
│   │   ├── about/          # Nested content sub-slugs (/about/ourstory, /about/trustees)
│   │   ├── faq/            # Interactive Accordion Page route
│   │   ├── api/            # API routes
│   │   ├── layout.jsx      # Mandatory Next.js layout container shell
│   │   └── page.jsx        # Root Homepage entry view (localhost:3000)
│   ├── components/
│   │   └── Layout/         # Core Persistent UI Layout Wrappers
│   │       ├── Footer.jsx  # Persistent localized footer container
│   │       ├── Header.jsx  # Dynamic dynamic tier dropdown double-header component
│   │       ├── Layout.jsx  # Page structure layout engine wrapper
│   │       └── SEO.jsx     # Next.js Metadata semantic processor
│   ├── services/           # Decoupled backend APIs (@db client initialization instance)
│   ├── styles/             # Global centralized SCSS styles mappings & colors
│   └── unitHelper/         # Shift-Left Testing Gate (setupTests.js, verification files)
├── jsconfig.json           # Next.js Application Route Map shortcuts mapping
├── package.json            # Framework dependencies control
└── vite.config.js          # Vitest execution mapping hub