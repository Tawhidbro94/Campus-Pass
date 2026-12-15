# AI-Assisted Development Log – CampusPass (MP5 + MP6)

> Fill in the personal parts (marked ✏️) in your own words before submitting.

## 1. Task understanding
Extend the earlier Secure Login Portal and Notes app into a React SPA with routing, ShadCN/ui components, Firebase
email/password auth restricted to verified `@ac.bd` users, protected routes, and a Firestore `notes` collection with
per-user access and security rules. I chose a campus **ticket booking** theme: a ticket booking is stored as a note.

## 2. AI assistance used
- Claude was used to generate the project scaffold, components, auth context, Firestore helpers, security rules and README.
- I reviewed the code, ran the production build, and checked each requirement against the project brief. ✏️ (add what you personally verified)

## 3. Implementation decisions
- **One collection:** bookings use the `notes` collection (`title` = event, `content` = date/venue/seats/total) to satisfy the "exactly one collection" rule.
- **Auth state:** `onAuthStateChanged` in `AuthContext`; `loading` flag prevents a wrong redirect on refresh.
- **Verified-only access:** the context exposes `user` only when `emailVerified` is true and the email is `@ac.bd`.
- **No composite index:** the notes query uses only `where("userId","==",uid)` and sorts on the client.
- **Rules:** auth + verified email + domain regex + ownership + field/type validation; everything else denied.
- **Animations:** Framer Motion for transitions and lists; CSS keyframes for floating ticket, background blobs and marquee; reduced-motion respected.

## 4. Testing performed ✏️ (do these on the live site and tick them)
- [ ] Register with a non-`@ac.bd` email → rejected
- [ ] Register with `@ac.bd` → verification email received
- [ ] Login before verification → blocked with resend option
- [ ] Login after verification → dashboard opens
- [ ] Refresh on `/notes` → still signed in
- [ ] Add, edit, delete ticket → works, data persists after refresh
- [ ] Second account cannot see first account's tickets
- [ ] Sign out → `/notes` redirects to `/login`

## 5. One error investigated and fixed
**Problem:** a query combining `where("userId","==",uid)` with `orderBy("createdAt","desc")` fails in Firestore until a
composite index is created.
**Fix:** removed `orderBy` from the query and sorted the results on the client, which needs no index. (✏️ replace with
a real error you hit while testing if you have one.)

## 6. Personal reflection ✏️
Write 3–4 lines: what you learned about React Router, Firebase rules, and using AI responsibly.
