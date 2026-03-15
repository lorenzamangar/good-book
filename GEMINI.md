# 📋 GOOD BOOK — Product Requirements Document (PRD)

### Dermatitis Condition & Trigger Tracker

**Version:** 1.0  
**Last Updated:** March 2026  
**Author:** Project Owner  
**Status:** Ready for Development

-----

> ## 🧑‍💻 NOTE TO GEMINI CODE ASSISTANT
> 
> This is a full Product Requirements Document (PRD). Please read this document **entirely** before writing any code.
> You may execute this in **phases** as labeled below (Phase 1 → Phase 2 → Phase 3).
> Each phase builds on the previous one. Do not skip sections.
> When in doubt, refer back to the **Data Models** and **UI/UX Guidelines** sections.
> Ask for clarification before making assumptions about business logic.

-----

## 📖 TABLE OF CONTENTS

1. [Project Overview](#1-project-overview)
1. [Goals & Success Metrics](#2-goals--success-metrics)
1. [Tech Stack](#3-tech-stack)
1. [User Roles & Personas](#4-user-roles--personas)
1. [Application Architecture](#5-application-architecture)
1. [Data Models](#6-data-models)
1. [Feature Requirements — Phase 1 (MVP)](#7-feature-requirements--phase-1-mvp)
1. [Feature Requirements — Phase 2 (Insights)](#8-feature-requirements--phase-2-insights)
1. [Feature Requirements — Phase 3 (Polish)](#9-feature-requirements--phase-3-polish)
1. [UI/UX Guidelines & Design System](#10-uiux-guidelines--design-system)
1. [Page-by-Page Wireframe Descriptions](#11-page-by-page-wireframe-descriptions)
1. [API & External Services](#12-api--external-services)
1. [Security & Privacy Requirements](#13-security--privacy-requirements)
1. [File & Folder Structure](#14-file--folder-structure)
1. [Development Phases Summary](#15-development-phases-summary)

-----

## 1. PROJECT OVERVIEW

### What is Good Book?

**Good Book** is a personal health tracking web application designed for people living with **dermatitis** (a chronic skin condition causing itchiness, redness, and dryness). The name “Good Book” refers to the idea of keeping a good health journal — a log book for your skin.

The app allows users to:

- Log their **daily skin condition** (itch level, redness, dryness) with ratings, notes, and photos
- Record **variables** that may have affected their skin that day (products used, food eaten, activities done, environmental conditions)
- View **charts and trend graphs** over time to spot patterns
- See a **trigger summary** that highlights which variables most frequently correlate with flare-ups

### The Problem It Solves

Dermatitis is highly personal — what triggers one person’s flare-up may not affect another. Without a structured log, it’s almost impossible to identify triggers. Good Book gives users a simple, consistent way to track daily inputs and skin outputs, so they can make informed decisions about their lifestyle and product choices.

### Primary User

The initial user is a single person (the developer’s roommate) but the app is built to support **multiple user accounts** so it can scale to any individual who wants to track their dermatitis.

-----

## 2. GOALS & SUCCESS METRICS

### Primary Goals

- Allow users to log a daily skin check-in in under **2 minutes**
- Surface meaningful patterns between logged variables and skin condition scores
- Be simple enough for a non-technical user to use daily without instruction

### Success Metrics (MVP)

|Metric                          |Target                           |
|--------------------------------|---------------------------------|
|Daily log completion time       |Under 2 minutes                  |
|User can identify top 3 triggers|Within 30 days of logging        |
|App loads on mobile browser     |Under 3 seconds                  |
|Zero data loss                  |Logs persist reliably in database|

-----

## 3. TECH STACK

> 💡 **What is a Tech Stack?**  
> Think of a tech stack like the building materials for a house. Just like you’d choose wood, bricks, and glass, a tech stack is the list of tools and languages used to build the app. Each part has a job.

### Recommended Stack

|Layer                              |Technology                               |Why                                                                                                |
|-----------------------------------|-----------------------------------------|---------------------------------------------------------------------------------------------------|
|**Frontend** (what users see)      |React.js (with Vite)                     |Fast, component-based UI. Easy to build reusable pieces like forms and cards.                      |
|**Styling** (how it looks)         |Tailwind CSS                             |Utility-first CSS framework. Write styles directly in HTML-like classes. Fast and clean.           |
|**Backend** (the brain/server)     |Node.js + Express.js                     |JavaScript on the server. Handles requests, talks to the database.                                 |
|**Database** (where data is stored)|PostgreSQL (via Supabase)                |Reliable, structured database. Supabase gives us a free hosted option with built-in authentication.|
|**Authentication** (login/signup)  |Supabase Auth                            |Handles user accounts, passwords, and sessions securely out of the box.                            |
|**File Storage** (photos)          |Supabase Storage                         |Stores uploaded skin condition photos securely.                                                    |
|**Charts** (data visualization)    |Recharts (React library)                 |Beautiful, responsive charts built for React.                                                      |
|**Hosting**                        |Vercel (Frontend) + Supabase (Backend/DB)|Free tiers available. Easy deployment from GitHub.                                                 |


> 💡 **What is Supabase?**  
> Supabase is like a ready-made backend in a box. Instead of building all the login, database, and file storage systems from scratch, Supabase gives you all of that for free. You just connect to it.

-----

## 4. USER ROLES & PERSONAS

### Role 1: Registered User (Standard)

- Can create an account and log in
- Can create, read, update, and delete their own daily logs
- Can view their own charts and trigger summaries
- Cannot see any other user’s data

### Role 2: Admin (Future — not in MVP)

- Can view aggregate anonymized data
- Can manage user accounts

### Primary Persona: “The Tracker”

- **Name:** Sofia (the roommate)
- **Age:** 20s
- **Tech comfort:** Moderate — uses phone apps daily, not a developer
- **Goal:** Understand what makes her skin worse or better
- **Pain point:** Has tried many products with no clear method to track results
- **Usage pattern:** Logs once per day, usually in the evening before bed
- **Device:** Primarily mobile browser, occasionally desktop

-----

## 5. APPLICATION ARCHITECTURE

> 💡 **What is Architecture?**  
> Architecture is the blueprint of your app — how all the pieces connect. Like a map showing which rooms in a house connect to which.

```
┌─────────────────────────────────────────────┐
│               USER'S BROWSER                │
│                                             │
│   React Frontend (Vite + Tailwind CSS)      │
│   - Pages: Login, Dashboard, Log Entry,     │
│     History, Insights, Profile              │
└─────────────────┬───────────────────────────┘
                  │  HTTP Requests (API calls)
                  ▼
┌─────────────────────────────────────────────┐
│           SUPABASE (Backend-as-a-Service)   │
│                                             │
│   ┌──────────────┐  ┌──────────────────┐   │
│   │  Supabase    │  │  Supabase        │   │
│   │  Auth        │  │  PostgreSQL DB   │   │
│   │  (Login)     │  │  (All Data)      │   │
│   └──────────────┘  └──────────────────┘   │
│                                             │
│   ┌──────────────┐                         │
│   │  Supabase    │                         │
│   │  Storage     │                         │
│   │  (Photos)    │                         │
│   └──────────────┘                         │
└─────────────────────────────────────────────┘
```

### Frontend Pages (Routes)

|Route          |Page Name        |Description                                      |
|---------------|-----------------|-------------------------------------------------|
|`/`            |Landing Page     |App intro, login/signup call-to-action           |
|`/login`       |Login Page       |Email + password login form                      |
|`/signup`      |Sign Up Page     |Create new account form                          |
|`/dashboard`   |Dashboard        |Today’s summary, quick log button, recent entries|
|`/log/new`     |New Log Entry    |Form to log today’s skin condition + variables   |
|`/log/:id`     |View Log Entry   |Read a single past log entry with photo          |
|`/log/:id/edit`|Edit Log Entry   |Edit a past entry                                |
|`/history`     |History / Logbook|Scrollable table of all past entries             |
|`/insights`    |Insights Page    |Charts, trend graphs, trigger summaries          |
|`/profile`     |Profile Page     |User settings, account info                      |

-----

## 6. DATA MODELS

> 💡 **What is a Data Model?**  
> A data model is like a table in a spreadsheet. It defines what columns (fields) exist and what type of information goes in each one. The database stores rows of this information.

### Table 1: `users` (managed by Supabase Auth)

Supabase handles this automatically. Key fields:

|Field       |Type     |Description                 |
|------------|---------|----------------------------|
|`id`        |UUID     |Unique ID for each user     |
|`email`     |String   |User’s email address        |
|`created_at`|Timestamp|When the account was created|

-----

### Table 2: `profiles`

A custom extension of the user — stores extra info about the user.

|Field           |Type     |Description                             |
|----------------|---------|----------------------------------------|
|`id`            |UUID     |Same as `users.id` (foreign key)        |
|`display_name`  |String   |User’s chosen display name              |
|`skin_type`     |String   |e.g. “dry”, “combination”, “oily”       |
|`diagnosis_note`|Text     |Optional: their dermatitis notes/context|
|`created_at`    |Timestamp|Auto-generated                          |

-----

### Table 3: `log_entries` ⭐ (Core Table)

This is the most important table. One row = one daily log.

|Field           |Type          |Description                                       |
|----------------|--------------|--------------------------------------------------|
|`id`            |UUID          |Unique ID for this log entry                      |
|`user_id`       |UUID          |Which user this belongs to (foreign key → users)  |
|`log_date`      |Date          |The date this log is for (e.g. 2026-03-15)        |
|`overall_rating`|Integer (1–5) |Star rating for overall skin condition            |
|`itch_level`    |Integer (1–10)|Slider: How itchy? 1=none, 10=extreme             |
|`redness_level` |Integer (1–10)|Slider: How red? 1=none, 10=extreme               |
|`dryness_level` |Integer (1–10)|Slider: How dry? 1=none, 10=extreme               |
|`notes`         |Text          |Free-form notes about the day                     |
|`photo_url`     |String        |URL of uploaded photo (stored in Supabase Storage)|
|`created_at`    |Timestamp     |Auto-generated                                    |
|`updated_at`    |Timestamp     |Auto-updated on edit                              |

-----

### Table 4: `log_variables`

Each log entry can have multiple variables logged. One row = one variable logged on one day.

|Field          |Type     |Description                                                       |
|---------------|---------|------------------------------------------------------------------|
|`id`           |UUID     |Unique ID                                                         |
|`log_entry_id` |UUID     |Which log entry this belongs to (foreign key)                     |
|`user_id`      |UUID     |Which user (for easy querying)                                    |
|`category`     |Enum     |One of: `product`, `environment`, `food`, `activity`              |
|`variable_name`|String   |e.g. “Tide Detergent”, “Hot Shower”, “Spicy Food”                 |
|`value`        |String   |Optional detail — e.g. “Used on sheets”, “15 min”, “Large portion”|
|`created_at`   |Timestamp|Auto-generated                                                    |


> 💡 **What is an Enum?**  
> An enum (short for “enumeration”) is a field that can only be one of a set list of values. Like a dropdown menu — it forces the value to be exactly one of the allowed options. This prevents typos and keeps data clean.

-----

### Table 5: `custom_variables`

Users can save their own frequently used variables so they don’t have to retype them each time.

|Field          |Type   |Description                                 |
|---------------|-------|--------------------------------------------|
|`id`           |UUID   |Unique ID                                   |
|`user_id`      |UUID   |Which user created this                     |
|`category`     |Enum   |`product`, `environment`, `food`, `activity`|
|`variable_name`|String |e.g. “My usual detergent”                   |
|`is_favorite`  |Boolean|Pinned to the top of suggestions            |

-----

## 7. FEATURE REQUIREMENTS — PHASE 1 (MVP)

> 🚀 **Phase 1 Goal:** A working app where a user can sign up, log daily entries with variables, rate their condition, upload a photo, and view their history in a table.

-----

### FEATURE 1.1 — Authentication (Login & Signup)

**Use Supabase Auth for all authentication.**

#### Sign Up Page (`/signup`)

- Email input field (required, validated as email format)
- Password input field (required, minimum 8 characters)
- Confirm password field (must match password)
- Display name input (required)
- “Create Account” submit button
- Link to Login page: “Already have an account? Log in”
- On success: redirect to `/dashboard`
- On error: show inline error message (e.g. “Email already in use”)

#### Login Page (`/login`)

- Email input field
- Password input field
- “Log In” submit button
- Link to Sign Up page
- Forgot password link (triggers Supabase password reset email)
- On success: redirect to `/dashboard`
- On error: show inline error “Incorrect email or password”

#### Auth Rules

- All routes except `/`, `/login`, `/signup` must be **protected** — redirect unauthenticated users to `/login`
- Use Supabase’s `onAuthStateChange` to listen for login/logout events
- Store session in local storage via Supabase SDK (handled automatically)

-----

### FEATURE 1.2 — Dashboard (`/dashboard`)

The first page a logged-in user sees.

**Top Section — Today’s Status**

- Display today’s date prominently
- If a log entry exists for today: show a summary card with today’s ratings (overall, itch, redness, dryness) and a “Edit Today’s Log” button
- If no log entry for today: show a prominent card “How is your skin today?” with a “Log Today” button → navigates to `/log/new`

**Middle Section — Recent Entries**

- Show the last 7 log entries as a scrollable list of cards
- Each card shows: date, overall star rating, itch/redness/dryness mini-scores, thumbnail photo (if exists)
- Clicking a card navigates to `/log/:id`

**Bottom Section — Quick Stats**

- 7-day average itch level (number)
- 7-day average redness level (number)
- 7-day average dryness level (number)
- Most frequently logged variable this week (e.g. “Hot Shower — 5 times”)

-----

### FEATURE 1.3 — New Log Entry Form (`/log/new`)

This is the most important screen in the app. It must be fast, intuitive, and mobile-friendly.

**Section A — Date**

- Date picker defaulting to today
- User can change it to log a past day (but cannot log duplicate entries for the same date — show error if one exists)

**Section B — Condition Ratings**

- **Overall Rating:** Star selector (1–5 stars). 1 = very bad, 5 = very good.
- **Itch Level:** Horizontal slider (1–10). Label below: “No itch” ← → “Extreme itch”
- **Redness Level:** Horizontal slider (1–10). Label below: “No redness” ← → “Extreme redness”
- **Dryness Level:** Horizontal slider (1–10). Label below: “No dryness” ← → “Extreme dryness”
- All four ratings are **required** before the form can be submitted

**Section C — Variables Logged**
This section lets users add the factors that may have affected their skin today.

Sub-section layout: Four collapsible accordion tabs, one per category:

1. 🧴 **Products** (detergent, soap, lotion, makeup, etc.)
1. 🌤️ **Environment** (weather, humidity, temperature, pollen, etc.)
1. 🍎 **Food & Drink** (dairy, gluten, spicy food, alcohol, caffeine, etc.)
1. 🏃 **Activities** (hot shower, exercise, swimming, stress, sleep hours, etc.)

Inside each accordion tab:

- A search/autocomplete input that searches the user’s `custom_variables` first, then allows free text
- An “Add” button to add the typed variable to the list
- A list of added variables for that category, each showing: variable name, optional value/detail text input, and a remove (×) button
- A “Save as favorite ⭐” option next to each added variable

**Section D — Notes**

- Large textarea (optional)
- Placeholder: “How did your skin feel today? Any observations…”
- Character limit: 1000 characters. Show counter.

**Section E — Photo Upload**

- “Upload Photo” button — opens device file picker
- Accepts: JPG, PNG, WEBP
- Max file size: 5MB (show error if exceeded)
- After upload: show thumbnail preview with “Remove” option
- Photo is uploaded to Supabase Storage under `/{user_id}/{log_date}/photo.jpg`

**Submit Button**

- Label: “Save Log Entry”
- Disabled until all required fields (ratings) are filled
- On success: navigate to `/dashboard` with success toast notification “Log saved! ✓”
- On error: show error toast “Something went wrong. Please try again.”

-----

### FEATURE 1.4 — View Single Log Entry (`/log/:id`)

A read-only view of a single past log entry.

**Displays:**

- Date (formatted as “Wednesday, March 15, 2026”)
- Overall star rating (rendered as stars)
- Itch, Redness, Dryness as visual progress bars (colored: itch=orange, redness=red, dryness=tan)
- All logged variables grouped by category with chips/tags
- Notes (full text)
- Photo (full-width, tappable to expand)
- “Edit” button → navigates to `/log/:id/edit`
- “Delete” button → shows confirmation dialog → deletes entry and redirects to `/history`

-----

### FEATURE 1.5 — Edit Log Entry (`/log/:id/edit`)

Same layout as New Log Entry form but pre-populated with existing data. All fields editable. Submit button labeled “Update Entry”.

-----

### FEATURE 1.6 — History / Logbook (`/history`)

**A full table view of all past log entries.**

Table columns:

|Date  |Overall|Itch|Redness|Dryness|Top Variable|Photo|Actions    |
|------|-------|----|-------|-------|------------|-----|-----------|
|Mar 15|⭐⭐⭐    |4/10|6/10   |5/10   |Hot Shower  |📷    |View / Edit|

- **Sort** by date (default: newest first), or by any condition column
- **Filter** by date range (date picker: from → to)
- **Filter** by variable (dropdown: select a variable name, shows only entries where that variable was logged)
- **Filter** by minimum overall rating
- Clicking any row navigates to `/log/:id`
- **Export to CSV** button — downloads all entries as a CSV file

-----

### FEATURE 1.7 — Profile Page (`/profile`)

- Display name (editable)
- Email (read-only)
- Skin type selector (dropdown: Normal, Dry, Oily, Combination, Sensitive)
- Diagnosis notes textarea (optional context field)
- “Save Changes” button
- **Manage Favorites** section: list of saved custom variables with ability to delete or re-order them
- **Change Password** section: input current password, new password, confirm — uses Supabase updateUser
- **Delete Account** button (with double confirmation dialog — type “DELETE” to confirm)

-----

## 8. FEATURE REQUIREMENTS — PHASE 2 (INSIGHTS)

> 🧠 **Phase 2 Goal:** Give the user meaningful visual data so they can understand their skin trends and identify triggers.

-----

### FEATURE 2.1 — Insights Page (`/insights`)

#### Sub-section A: Condition Trends Chart

- **Chart type:** Line chart (using Recharts)
- **X-axis:** Date
- **Y-axis:** Score (1–10)
- **Lines:** Three lines — Itch (orange), Redness (red), Dryness (tan)
- **Time range selector:** Last 7 days / 30 days / 90 days / All time
- **Tooltip on hover:** Shows exact values for that date
- **Overall Rating as a 4th line** (optional toggle, shown in gold)

#### Sub-section B: Condition Heatmap Calendar

- Calendar view showing each day color-coded by overall rating
- 1 = deep red, 5 = deep green, no entry = grey
- Clicking a day navigates to that log entry

#### Sub-section C: Trigger Analysis — “What Makes It Worse?”

This is the most valuable feature.

**Algorithm logic (to be implemented in frontend):**

1. For each unique variable the user has ever logged, calculate:
- Average itch/redness/dryness score on days when that variable WAS logged
- Average itch/redness/dryness score on days when that variable was NOT logged
- The **difference** = the variable’s “impact score”
1. Sort variables by highest negative impact (variables that correlate with higher scores = potential triggers)
1. Display as a ranked list

**Display format:**

```
🔴 HOT SHOWER          — Avg condition score: 7.2/10 (logged 18 times)
🟠 TIDE DETERGENT      — Avg condition score: 6.8/10 (logged 12 times)
🟡 SPICY FOOD          — Avg condition score: 5.5/10 (logged 8 times)
🟢 CERAVE MOISTURIZER  — Avg condition score: 3.1/10 (logged 22 times)
```

- Show minimum 5 logged instances before including variable in analysis (to avoid misleading data)
- Add a disclaimer: “This is based on correlation, not causation. Consult your dermatologist.”

#### Sub-section D: Variable Frequency Chart

- Horizontal bar chart showing how many times each variable was logged
- Filter by category (product / environment / food / activity)
- Helps user see which variables they log most

#### Sub-section E: Weekly Summary Card

- Best day this week (lowest average score)
- Worst day this week (highest average score)
- Most logged variable this week
- Change vs. last week (e.g. “Itch level improved by 15% compared to last week”)

-----

### FEATURE 2.2 — Smart Notifications (Optional Enhancement)

- If user hasn’t logged in 2 days: show in-app banner “Don’t forget to log your skin today!”
- After 30 days of data: show “You have enough data to check your insights! 🎉”

-----

## 9. FEATURE REQUIREMENTS — PHASE 3 (POLISH)

> ✨ **Phase 3 Goal:** Make the app feel professional, fast, and delightful to use every day.

-----

### FEATURE 3.1 — Onboarding Flow

- After signup, show a 3-step onboarding wizard:
1. “Welcome! Tell us about your skin” (fill in profile/skin type)
1. “Add your common products” (pre-populate custom variables)
1. “Log your first entry” (guided first log)
- Progress bar at top of wizard
- Skip button on each step

### FEATURE 3.2 — Mobile-First Responsive Design

- All pages must be fully functional on screens 375px wide (iPhone SE size) and above
- Bottom navigation bar on mobile (Dashboard, New Log, History, Insights, Profile)
- Side navigation bar on desktop
- All tap targets minimum 44×44px (accessibility standard)

### FEATURE 3.3 — Dark Mode

- Toggle in profile settings and in header
- Respect system preference by default (`prefers-color-scheme`)
- Persist user’s preference in `localStorage`

### FEATURE 3.4 — Loading & Empty States

- Every data-fetching operation must show a skeleton loader
- Every list/table must have an empty state illustration + message
  - e.g. History page empty: “No entries yet. Start logging to see your history here! 📓”
- Error states: if API call fails, show retry button

### FEATURE 3.5 — PWA (Progressive Web App)

- Add a `manifest.json` so the app can be “installed” on mobile home screen
- App icon: a simple open book with a leaf/skin tone
- App name: “Good Book”
- Background color: app’s primary color

-----

## 10. UI/UX GUIDELINES & DESIGN SYSTEM

> 💡 **What is a Design System?**  
> A design system is like a style guide for your app. It defines the colors, fonts, spacing, and button styles so everything looks consistent — like a brand identity.

### Color Palette

|Name         |Hex Code |Usage                             |
|-------------|---------|----------------------------------|
|Primary Green|`#3D7A5E`|Main buttons, active states, links|
|Light Green  |`#E8F5EE`|Backgrounds, cards, hover states  |
|Itch Orange  |`#F4845F`|Itch level indicators             |
|Redness Red  |`#E05C5C`|Redness level indicators          |
|Dryness Tan  |`#C9A87C`|Dryness level indicators          |
|Good Gold    |`#F5C842`|Star ratings                      |
|Dark Text    |`#1A1A2E`|Main body text                    |
|Mid Grey     |`#6B7280`|Secondary text, placeholders      |
|Light Grey   |`#F3F4F6`|Page backgrounds                  |
|White        |`#FFFFFF`|Card backgrounds                  |
|Error Red    |`#DC2626`|Error messages                    |
|Success Green|`#16A34A`|Success toasts/messages           |

### Typography

|Element            |Font                             |Size|Weight|
|-------------------|---------------------------------|----|------|
|App Name / H1      |`Playfair Display` (Google Fonts)|32px|700   |
|Page Titles / H2   |`Playfair Display`               |24px|600   |
|Section Titles / H3|`Inter`                          |18px|600   |
|Body Text          |`Inter`                          |16px|400   |
|Small / Caption    |`Inter`                          |13px|400   |
|Button Labels      |`Inter`                          |15px|500   |

### Spacing System (use multiples of 4px)

- xs: 4px, sm: 8px, md: 16px, lg: 24px, xl: 32px, 2xl: 48px

### Border Radius

- Small elements (badges, chips): 6px
- Cards: 12px
- Buttons: 8px
- Modal dialogs: 16px

### Shadows

- Card shadow: `0 2px 8px rgba(0, 0, 0, 0.08)`
- Modal shadow: `0 8px 32px rgba(0, 0, 0, 0.16)`

### Buttons

- **Primary:** Green background (`#3D7A5E`), white text, 8px radius, 12px 24px padding
- **Secondary:** White background, green border, green text
- **Danger:** Red background (`#DC2626`), white text
- **Disabled state:** 50% opacity, `cursor: not-allowed`
- All buttons must have `:hover` and `:active` states

### Form Inputs

- Border: `1px solid #D1D5DB`
- Focus border: `2px solid #3D7A5E`
- Error border: `2px solid #DC2626`
- Border radius: 8px
- Padding: 12px 16px
- Label above input, not placeholder-only (accessibility requirement)

-----

## 11. PAGE-BY-PAGE WIREFRAME DESCRIPTIONS

### Landing Page (`/`)

```
┌─────────────────────────────────┐
│  🌿 Good Book          [Login]  │
├─────────────────────────────────┤
│                                 │
│   Your skin journal.            │
│   Understand your triggers.     │
│                                 │
│   [Get Started — It's Free]     │
│                                 │
├─────────────────────────────────┤
│  ✓ Daily condition logging      │
│  ✓ Track your triggers          │
│  ✓ See patterns over time       │
│  ✓ Photo documentation          │
└─────────────────────────────────┘
```

### Dashboard (`/dashboard`)

```
┌─────────────────────────────────┐
│  🌿 Good Book     👤 Sofia      │
├─────────────────────────────────┤
│  TODAY — March 15, 2026         │
│  ┌─────────────────────────┐    │
│  │ ⭐⭐⭐ Overall: 3/5     │    │
│  │ Itch: ████░░ 6/10       │    │
│  │ Redness: ███░░░ 5/10    │    │
│  │ Dryness: ████░░ 6/10   │    │
│  │         [Edit Today]    │    │
│  └─────────────────────────┘    │
│                                 │
│  RECENT ENTRIES                 │
│  [Mar 14] ⭐⭐⭐⭐ | 📷       │
│  [Mar 13] ⭐⭐    | Hot Shower │
│  [Mar 12] ⭐⭐⭐⭐⭐ |         │
└─────────────────────────────────┘
```

### New Log Entry (`/log/new`)

```
┌─────────────────────────────────┐
│  ← New Entry    Mar 15, 2026   │
├─────────────────────────────────┤
│  HOW'S YOUR SKIN?               │
│  Overall: ⭐ ⭐ ⭐ ☆ ☆         │
│                                 │
│  Itch    [━━━━━━━━──] 7        │
│  Redness [━━━━━─────] 6        │
│  Dryness [━━━━━━────] 5        │
├─────────────────────────────────┤
│  WHAT HAPPENED TODAY?           │
│  ▼ 🧴 Products                 │
│  ▶ 🌤️ Environment              │
│  ▶ 🍎 Food & Drink             │
│  ▶ 🏃 Activities               │
├─────────────────────────────────┤
│  NOTES                          │
│  ┌─────────────────────────┐   │
│  │ Typed notes here...     │   │
│  └─────────────────────────┘   │
├─────────────────────────────────┤
│  PHOTO                          │
│  [📷 Upload Photo]              │
├─────────────────────────────────┤
│        [Save Log Entry]         │
└─────────────────────────────────┘
```

-----

## 12. API & EXTERNAL SERVICES

### Supabase Setup Instructions (for Gemini)

1. Create a new Supabase project at https://supabase.com
1. Create all tables as defined in Section 6 using the Supabase SQL editor
1. Enable Row Level Security (RLS) on all tables
1. Add RLS policies so users can only access their own rows:
   
   ```sql
   -- Example policy for log_entries
   CREATE POLICY "Users can only see own entries"
   ON log_entries FOR ALL
   USING (auth.uid() = user_id);
   ```
1. Create a `.env` file with:
   
   ```
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```
1. Never commit `.env` to Git — add it to `.gitignore`

> 💡 **What is RLS (Row Level Security)?**  
> RLS is a database safety rule. It means even though all user data is in the same table, each user can ONLY see their own rows — like everyone having their own locked drawer in a shared filing cabinet.

### Google Fonts

Import in `index.html` or via CSS:

```
Playfair Display: weights 600, 700
Inter: weights 400, 500, 600
```

URL: `https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Inter:wght@400;500;600&display=swap`

-----

## 13. SECURITY & PRIVACY REQUIREMENTS

- **Never** display one user’s data to another user
- All Supabase tables must have RLS enabled
- Photos stored in Supabase Storage must be in **private buckets** — generate signed URLs for display
- Passwords are never stored in plain text — Supabase handles hashing automatically
- `.env` file must be in `.gitignore`
- Input fields must be sanitized — no raw HTML injection (React handles this by default, but be vigilant)
- The app handles health-adjacent data — add a disclaimer in the UI: “Good Book is not a medical tool. Always consult a healthcare professional.”

-----

## 14. FILE & FOLDER STRUCTURE

> 💡 **What is a Folder Structure?**  
> Just like organizing files on your computer into folders, a good folder structure keeps your code organized so you (and Gemini) can always find things easily.

```
good-book/
├── public/
│   ├── favicon.ico
│   └── manifest.json          ← PWA config (Phase 3)
├── src/
│   ├── assets/                ← Images, icons, static files
│   ├── components/            ← Reusable UI pieces
│   │   ├── ui/                ← Generic: Button, Input, Card, Modal
│   │   ├── layout/            ← Navbar, Sidebar, BottomNav
│   │   ├── log/               ← LogCard, VariableAccordion, RatingSlider
│   │   └── charts/            ← TrendChart, HeatmapCalendar, TriggerList
│   ├── pages/                 ← One file per route/page
│   │   ├── Landing.jsx
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── Dashboard.jsx
│   │   ├── NewLogEntry.jsx
│   │   ├── ViewLogEntry.jsx
│   │   ├── EditLogEntry.jsx
│   │   ├── History.jsx
│   │   ├── Insights.jsx
│   │   └── Profile.jsx
│   ├── hooks/                 ← Custom React hooks
│   │   ├── useAuth.js         ← Authentication state
│   │   ├── useLogs.js         ← Fetch/mutate log entries
│   │   └── useVariables.js    ← Fetch/mutate variables
│   ├── lib/                   ← Utility files
│   │   ├── supabase.js        ← Supabase client initialization
│   │   └── utils.js           ← Helper functions (date format, etc.)
│   ├── context/               ← React Context for global state
│   │   └── AuthContext.jsx    ← Auth state provider
│   ├── styles/                ← Global styles
│   │   └── index.css          ← Tailwind imports + custom CSS variables
│   ├── App.jsx                ← Main app with router setup
│   └── main.jsx               ← React entry point
├── .env                       ← Environment variables (DO NOT COMMIT)
├── .gitignore
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

-----

## 15. DEVELOPMENT PHASES SUMMARY

> 📋 **Instructions for Gemini:** Execute these phases in order. Complete and test each phase before starting the next. Ask for confirmation before moving to the next phase.

-----

### ✅ PHASE 1 — Foundation & Core Logging

**Estimated complexity:** Medium  
**Goal:** Working app with auth, log entry form, and history view

Steps:

1. Initialize Vite + React project
1. Install and configure Tailwind CSS
1. Install Supabase JS client, Recharts, React Router DOM
1. Set up Supabase project: create all tables from Section 6 with RLS
1. Build authentication (Login, Signup pages + AuthContext)
1. Build protected route wrapper component
1. Build the New Log Entry form (Feature 1.3) — most important screen
1. Build Dashboard (Feature 1.2)
1. Build History table (Feature 1.6)
1. Build View/Edit/Delete log entry (Features 1.4, 1.5)
1. Build Profile page (Feature 1.7)
1. Implement responsive mobile layout (bottom nav + desktop sidebar)
1. Test all CRUD operations and auth flows

**Definition of Done for Phase 1:**  
A user can sign up, log in, create a full daily log entry with variables and a photo, view their history, and edit/delete entries.

-----

### ✅ PHASE 2 — Insights & Analytics

**Estimated complexity:** Medium-High  
**Goal:** Meaningful charts and trigger analysis

Steps:

1. Install and configure Recharts
1. Build Insights page shell with tab navigation
1. Build Condition Trends Line Chart (Feature 2.1A)
1. Build Heatmap Calendar (Feature 2.1B)
1. Build Trigger Analysis algorithm and display (Feature 2.1C)
1. Build Variable Frequency Bar Chart (Feature 2.1D)
1. Build Weekly Summary card (Feature 2.1E)
1. Add time range filter (7d / 30d / 90d / all)
1. Test with realistic dummy data for multiple users

**Definition of Done for Phase 2:**  
A user with 30+ log entries can see line charts of their condition over time and a ranked list of their top potential triggers.

-----

### ✅ PHASE 3 — Polish & Production Ready

**Estimated complexity:** Low-Medium  
**Goal:** App is delightful, professional, and installable

Steps:

1. Build onboarding wizard (Feature 3.1)
1. Add dark mode with toggle and system preference detection (Feature 3.3)
1. Add loading skeleton states to all data-fetching components (Feature 3.4)
1. Add empty states with illustrations to all list/table pages (Feature 3.4)
1. Add PWA manifest and icons (Feature 3.5)
1. Audit all pages for mobile responsiveness at 375px width
1. Add CSV export to History page
1. Final accessibility audit: all inputs labeled, color contrast checked, tap targets 44px+
1. Add medical disclaimer banner to Insights page
1. Deploy to Vercel

**Definition of Done for Phase 3:**  
The app can be installed on a phone home screen, looks polished on all screen sizes, handles errors gracefully, and is deployed live on Vercel.

-----

## 🎉 FINAL NOTE TO GEMINI

This document is the complete source of truth for the Good Book application. When building:

- **Prioritize mobile UX** — the primary user logs from her phone
- **Prioritize the log entry form** — it must be fast, smooth, and require minimal taps
- **Keep the UI calm and clean** — this is a health app, use soft greens and whites, never loud or busy
- **Write comments in your code** — the project owner is learning to code and wants to understand what each part does
- **Use TypeScript-style JSDoc comments** on functions where helpful, even in `.jsx` files
- Ask for clarification before building anything not explicitly defined in this document

Good luck! 🌿

-----

*End of PRD — Good Book v1.0*