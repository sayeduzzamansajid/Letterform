# Letterform — Next.js Email Client

A modern email client built with Next.js App Router (Module 7 & 8 compliant), featuring Route Handlers, Dynamic Imports, Parallel & Intercepting Routes, Multi-language (i18n), and custom Not Found error handling.

**Live app:** [https://letterformm.vercel.app/en](https://letterformm.vercel.app/en)

![Letterform UI](./public/UI.png)

## Features & Implementation Overview

### 1. Backend Route Handlers (`/api/emails`)
- `GET /api/emails`: Returns all emails as JSON.
- `GET /api/emails/{id}`: Returns the single email object for `{id}`. Returns 404 if not found.
- `PATCH /api/emails/{id}`: Updates only the `subject` and/or `body` properties and returns the updated full email object. Validates incoming payload: if any other fields (such as `name`, `id`, `avatar`, etc.) are sent, returns a 400 Bad Request error. Returns 404 if the email does not exist.
- `DELETE /api/emails/{id}`: Deletes the email with `{id}` from the store. Returns 404 if not found.

### 2. UI Dynamic Import (No fetch / axios)
- All UI data is imported dynamically from `emails.json` using ECMAScript dynamic `import('@/data/emails.json')` in `lib/emails.js`.
- Neither `fetch` nor `axios` is used to load UI email data.

### 3. UI Template & Design
- Accurately crafted with Tailwind CSS and custom OKLCH color variables matching the provided HTML templates (`index.html`, `details.html`, `modal.html`).
- Renders Sender Name, Subject, Preview, Date, Avatar / Initials badge, Starred status, and Unread indicator.
- Renders full body paragraphs and attachments (if present) with image preview and caption.

### 4. Parallel & Intercepting Routing
- Clicking an email card in the list navigates to `/[lang]/emails/[id]` and opens the modal via the intercepted route `@modal/(.)emails/[id]/page.js`.
- Hard reloading or visiting the URL directly renders the full detail page (`app/[lang]/emails/[id]/page.js`) matching `details.html`.

### 5. Multi-Language (Internationalization)
- English (`en`) and Bengali (`bn`) dictionaries located in `dictionaries/en.json` and `dictionaries/bn.json`.
- Browser language preference is automatically detected via `middleware.js` using `negotiator` and `@formatjs/intl-localematcher`.
- An interactive Language Switcher (`EN` / `বাং`) in the Topbar allows seamless toggling between languages while preserving the current route.
- Translates hardcoded UI strings (Sidebar folders and labels, Topbar search placeholder and buttons, Subheader, Footer, and Action buttons).

### 6. Custom Not Found Pages
- **Global Not Found Page**: Rendered when navigating to any non-existent route.
- **Single Email Not Found Page**: Rendered when requesting an email ID that does not exist, displaying the message: `"This email with {emailId} id was not found!"`.

## Running the Application

```bash
# In the Letterform directory
npm run dev
# or build and start production server
npm run build
npm start
```
