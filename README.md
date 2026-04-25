# Next.js CRUD Application

A modern Next.js web application implementing core CRUD (Create, Read, Update, Delete) functionality. This project is built using the Next.js App Router and utilizes a clean, modular folder structure for scalable development.

## 🚀 Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📁 Project Structure Walkthrough

The project follows a well-organized directory structure to separate concerns and maintain clean code:

```text
src/
├── app/                  # Next.js App Router pages and layouts
│   ├── globals.css       # Global stylesheet
│   ├── layout.tsx        # Root application layout
│   ├── page.tsx          # Home page entry point
│   └── users/            # User-related routes
│       ├── page.tsx      # Users list page
│       └── [id]/         # Dynamic route for user details
│           └── page.tsx  # Specific user detail view
│
├── components/           # Reusable UI components
│   ├── ui/               # Base UI components (e.g., shadcn/ui)
│   ├── DeleteDialog.tsx  # Confirmation dialog for deleting items
│   └── UserDetail.tsx    # Component displaying user information
│
├── hooks/                # Custom React hooks for logic separation
│   ├── useDelete.ts      # Logic for handling deletion API calls and state
│   └── useUpdate.ts      # Logic for handling update API calls and state
│
├── lib/                  # Utility functions and shared helpers
│   ├── api.ts            # API interaction functions
│   ├── notification.ts   # Toast/notification utilities
│   └── utils.ts          # General utility functions
│
└── types/                # TypeScript interfaces and types
    └── user.ts           # Types related to user data models
```

## 🛠️ Tech Stack & Features

- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **Styling**: CSS Modules / Tailwind CSS (via `globals.css`)
- **State Management**: Custom React Hooks (`src/hooks`)
- **UI Components**: Modular feature components and shared UI elements (`src/components`)
- **API Utilities**: Abstracted API fetching functions (`src/lib/api.ts`)

## 🧠 Architecture Overview

1. **Routing**: Utilizing Next.js App Router (`src/app`). The application has dedicated routes for listing users (`/users`) and viewing or editing specific user details (`/users/[id]`).
2. **Components**: The UI is broken down into modular pieces. `UserDetail.tsx` and `DeleteDialog.tsx` represent specific feature components, keeping the page files clean and maintainable.
3. **Logic Separation**: State mutations and API calls are abstracted into custom hooks (`useDelete`, `useUpdate`) ensuring components remain focused entirely on presentation.
4. **Type Safety**: Full TypeScript support with explicit data model definitions inside `src/types` to ensure consistency and catch errors early.

## 📚 Learn More

To learn more about Next.js, take a look at the following resources:
- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.
