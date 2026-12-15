# CampusPass – Campus Ticket Workspace

**Course:** CSE-2340 Software Development I · **Assessment:** Mini Project 5–6 (MP5 + MP6)
**Stack:** Vite · React 18 · React Router 6 · Tailwind CSS · ShadCN/ui-style components (Radix) · Framer Motion · Firebase Auth + Firestore

CampusPass extends the earlier *Secure Login Portal and Notes* project. Students sign in with a verified institutional
email (`@ac.bd`) and manage their **event ticket bookings**. Each booking is stored as a document in the single
Firestore collection `notes` (title = event, content = booking details).

## Features

- Landing page with animated hero, event ticker and event catalogue
- Register / login with email + password, **only `@ac.bd` (and subdomains like `@iiuc.ac.bd`)**
- Email verification is sent on registration; unverified users cannot enter the workspace (with a "resend" option)
- Optional Google sign-in with the same domain + verified-email checks
- Persistent auth state (refresh does not sign the user out), working sign-out
- Protected routes `/dashboard` and `/notes`, redirect to `/login` when not allowed
- Dashboard: welcome message, animated summary cards, recent tickets, trending events
- My Tickets (`/notes`): add, view, edit, delete with live Firestore updates, seat counter, confirm dialogs, feedback alerts
- Responsive layout (mobile menu), active-page indicator, 404 fallback route
- Animations: page transitions, animated nav indicator, floating ticket, counters, ticket-shaped cards, list enter/exit

## Routes

| Path | Access | Purpose |
|------|--------|---------|
| `/` | Public | Landing page |
| `/login` | Public | Sign in |
| `/register` | Public | Register |
| `/dashboard` | Protected | Overview |
| `/notes` | Protected | Ticket (notes) management |
| `*` | Public | Not found |

## ShadCN/ui components used

Button, Card, Input (+ Textarea, Label), Alert, Dialog (in `src/components/ui`).

## Installation

```bash
npm install
cp .env.example .env     # then fill in your Firebase values
npm run dev              # http://localhost:5173
npm run build            # production build into dist/
```

## Environment variables

Create `.env` (never commit it) using `.env.example`:

```
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

On your hosting platform (Vercel/Netlify), add the same variables in the project settings before building.

## Firebase configuration

1. Create a project at <https://console.firebase.google.com> and add a **Web app**; copy the config into `.env`.
2. **Authentication → Sign-in method:** enable **Email/Password** (and **Google** if you want the optional login).
3. **Authentication → Settings → Authorized domains:** add your deployed domain (e.g. `your-app.vercel.app`).
4. **Firestore Database:** create a database (production mode).
5. Publish the rules below (Firestore → Rules, or `firebase deploy --only firestore:rules`).

### Firestore collection (only one)

`notes` → `{ title: string, content: string, userId: string (UID), createdAt: Timestamp }`

### Firestore Security Rules (`firestore.rules`)

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    function isInstitutionalUser() {
      return request.auth != null
        && request.auth.token.email_verified == true
        && request.auth.token.email.matches('.*@([A-Za-z0-9-]+\\.)*ac\\.bd');
    }
    function isOwner() { return resource.data.userId == request.auth.uid; }
    function validNote() {
      return request.resource.data.keys().hasOnly(['title', 'content', 'userId', 'createdAt'])
        && request.resource.data.userId == request.auth.uid
        && request.resource.data.title is string
        && request.resource.data.title.size() > 0
        && request.resource.data.title.size() <= 120
        && request.resource.data.content is string
        && request.resource.data.content.size() <= 2000
        && request.resource.data.createdAt is timestamp;
    }

    match /notes/{noteId} {
      allow read:   if isInstitutionalUser() && isOwner();
      allow create: if isInstitutionalUser() && validNote();
      allow update: if isInstitutionalUser() && isOwner() && validNote()
                    && request.resource.data.createdAt == resource.data.createdAt;
      allow delete: if isInstitutionalUser() && isOwner();
    }
    match /{document=**} { allow read, write: if false; }
  }
}
```

## Deployment

**Vercel (simple):** push to GitHub → import the repo in Vercel → add the six `VITE_FIREBASE_*` variables → Deploy.
`vercel.json` rewrites all paths to `index.html`, so `/dashboard` and `/notes` work on refresh.

**Firebase Hosting:** `npm i -g firebase-tools && firebase login && firebase init` (use existing `firebase.json`), then
`npm run build && firebase deploy`.

After deploying, test on the live URL: register → verify email → login → refresh → add/edit/delete tickets → sign out →
try opening `/notes` (should redirect to `/login`).

## Security notes

- No passwords or tokens are stored in Firestore or localStorage (Firebase Auth manages the session).
- `.env` is git-ignored; only `.env.example` with placeholders is committed.
- Domain check is enforced in the UI **and** again in Firestore rules.

## Project structure

```
src/
  components/   Navbar, Layout, ProtectedRoute, NoteForm, NoteItem, EventCard, SummaryCard, PageHeading, ui/*
  context/      AuthContext (auth state, register/login/logout)
  lib/          firebase.js, notes.js (CRUD), useNotes.js, utils.js
  pages/        Home, Login, Register, Dashboard, Notes, NotFound
  data/         events.js (static event catalogue)
```
