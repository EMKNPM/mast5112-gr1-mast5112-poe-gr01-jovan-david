# Chef's Menu

**MAST5112 — Mobile Application Development: Portfolio of Evidence (Part 3)**

| | |
|---|---|
| **Student** | Jovan David |
| **Student number** | ST10510821 |
| **Module** | MAST5112 |
| **Assessment** | Portfolio of Evidence — Part 3 |
| **Platform** | React Native (Expo SDK 54) + TypeScript |
| **Runs in** | Expo Go on Android (including BlueStacks) and in the browser |

Chef's Menu is a restaurant menu manager for a small kitchen. The chef can add dishes, edit them, mark them sold out and delete them, search and filter the menu, and see live statistics that describe the menu's pricing and balance across starters, mains and desserts.

This repository is the Part 3 submission. It builds on the Part 2 menu concept and adds full menu management, search and filtering, statistics, and a more polished, reusable implementation.

---

## Table of contents

1. [Requirement coverage](#requirement-coverage)
2. [Screenshots](#screenshots)
3. [Features](#features)
4. [How the app is built](#how-the-app-is-built)
5. [Getting started](#getting-started)
6. [Running in Expo Go on BlueStacks](#running-in-expo-go-on-bluestacks)
7. [Data and persistence](#data-and-persistence)
8. [Validation rules](#validation-rules)
9. [Verification](#verification)
10. [Project structure](#project-structure)
11. [Declaration](#declaration)

---

## Requirement coverage

| Part 3 requirement | Marks | Where it is implemented |
|---|---|---|
| **Manage menu items** — add, edit and delete dishes with every change reflected immediately | 25 | `MenuForm`, `ItemFormScreen`, `MenuScreen`, `useMenu` hook, `menuStorage` |
| **Search and filter menu items** — accurate, responsive search and filtering | 20 | `SearchBar`, `FilterBar`, `utils/searchFilter.ts` |
| **Display menu statistics** — accurate, meaningful statistics | 20 | `StatisticsScreen`, `StatTile`, `BarChart`, `CourseBreakdown`, `utils/statistics.ts` |
| **Enhance the application** — better organisation, reusable components, validation, naming and structure | 25 | Typed domain model, pure utility modules, reusable UI kit, single source of truth for menu state |
| **User experience** — consistent layout, validation, success and error feedback, intuitive navigation | 10 | Toast notifications, confirmation dialogs, inline validation, empty states, accessible labels, bottom-tab navigation |

---

## Screenshots

All screenshots were captured from the running application.

### Browsing the menu

<img src="docs/screenshots/01-menu.png" width="330" alt="Menu screen showing dish cards grouped by course" />

Dishes are grouped into Starters, Mains and Desserts. Each card shows the course, price, availability and description, with quick **Edit** and **Delete** actions.

### Search and filtering

<img src="docs/screenshots/02-search-and-filters.png" width="330" alt="Course filter and advanced filter panel with price range and sorting" />

Course chips filter instantly, while the expandable panel adds availability, a minimum and maximum price range and sorting. The result summary shows how many dishes match and offers a one-tap reset.

### Deleting a dish

<img src="docs/screenshots/03-delete-confirmation.png" width="330" alt="Delete confirmation dialog for a dish" />

Every destructive action asks for confirmation and names the dish being removed.

### Adding a menu item

<img src="docs/screenshots/04-add-dish-form.png" width="330" alt="Add a menu item form with course, description, price and availability" />

The same form is reused for adding and editing. Required fields are marked, and the description and price have helper text.

### Validation feedback

<img src="docs/screenshots/05-form-validation.png" width="330" alt="Form showing validation errors for missing name and price" />

Invalid input is explained inline and summarised at the top of the form, so the user always knows what to fix.

### Editing a dish

<img src="docs/screenshots/06-edit-dish.png" width="330" alt="Edit menu item form pre-filled with an existing dish" />

Editing loads the current values. Saving updates the menu immediately and confirms with a toast.

### Menu statistics

<img src="docs/screenshots/07-statistics-overview.png" width="330" alt="Statistics overview with total dishes, average price, availability and menu value" />

Headline figures update live as dishes are added, edited or deleted.

<img src="docs/screenshots/08-statistics-charts.png" width="330" alt="Course breakdown, price distribution and menu insights" />

Charts break the menu down by course and price bracket, and the insights section explains what the numbers mean.

---

## Features

### Managing menu items

- **Add** a dish with a name, course, description, price and availability.
- **Edit** any dish; the menu list and statistics update straight away.
- **Delete** a dish after a confirmation dialog.
- **Mark dishes available or sold out** without deleting them, so the menu stays complete.
- **Prices in Rand** are stored as numbers (never strings), keeping totals and averages accurate.
- **Restore sample data** from the statistics screen to reset the demonstration menu.

### Search and filtering

- Search matches the dish **name, description and course**, ignores case and supports multiple words (for example `lamb red wine`).
- Filter by **course** with live counts for every chip.
- Filter by **availability** (available or sold out).
- Filter by a **minimum and maximum price**.
- Sort by **name**, **price (low to high)**, **price (high to low)** or **recently added**.
- A **result summary** shows how many dishes match, and **Clear all** resets every filter and the search text.
- Filters, search and sorting combine, so the chef can answer questions such as "which available mains cost more than R 150?".

### Menu statistics

The statistics screen is calculated from the live menu and includes:

- total dishes, dishes available and dishes sold out;
- average price, median price and the total value of the menu;
- the most expensive and most affordable dish;
- the most common course;
- dishes per course, average price per course, each course's share of the menu and its total value;
- a price distribution across four bands (under R 75, R 75–R 150, R 150–R 250 and R 250+);
- written insights that explain the figures in plain language.

### User experience

- Consistent warm restaurant theme, typography and spacing on every screen.
- Bottom-tab navigation between **Menu**, **Add dish** and **Statistics**.
- Success, error and information **toasts** for every change.
- **Confirmation dialogs** before deleting or discarding unsaved edits.
- **Inline validation** with a summary banner and messages under each field.
- Purposeful **empty states** for an empty menu, an empty search result and an empty statistics page.
- Accessible labels and roles on buttons, tabs, filters and inputs.
- Keyboard handling on the form and a loading state while saved data is read.

---

## How the app is built

The app follows a small, layered structure:

- **Domain types** (`src/types.ts`) describe menu items, form drafts, filters, sort options and the courses. Course names and sort options are single sources of truth.
- **Pure utilities** (`src/utils/`) contain all business logic and can be reasoned about without React:
  - `validation.ts` — price parsing, duplicate detection, field rules and draft conversion;
  - `searchFilter.ts` — search matching, filtering, sorting, course grouping and active-filter counts;
  - `statistics.ts` — averages, median, per-course breakdowns, price buckets and insights;
  - `format.ts` — Rand formatting, pluralisation and dates.
- **The `useMenu` hook** owns the menu: it loads saved data, exposes `addItem`, `updateItem`, `deleteItem` and `restoreSamples`, updates the UI first and then persists.
- **Screens** compose reusable components and receive data and callbacks as props, so they stay easy to test and change.
- **Reusable components** are split into `ui` (buttons, cards, badges, chips, fields, dialogs, toasts), `menu` (dish cards, section headers, search, filters, form) and `stats` (tiles, bar chart, course breakdown).

There is no global state library: one hook and props are enough for an app of this size.

---

## Getting started

### Prerequisites

- Node.js 18 or newer and npm
- The Expo Go app (SDK 54) on an Android device or emulator, **or** a web browser

### Install and run

```bash
cd chefs-menu
npm install
npx expo start
```

Then choose a target:

- press **a** to open the app in a connected Android device or emulator;
- press **w** to open the web build in a browser (web support is already installed);
- or scan the QR code with Expo Go on a phone.

Useful scripts:

| Command | What it does |
|---|---|
| `npm start` | Starts the Expo development server |
| `npm run android` | Starts Expo and opens the app on Android |
| `npm run web` | Starts Expo and opens the web build |
| `npx tsc --noEmit` | Type-checks the project |

---

## Running in Expo Go on BlueStacks

**Yes — this app runs in Expo Go inside BlueStacks.** It uses only modules that are bundled inside Expo Go, so no custom development build or Android Studio project is required.

| Package used | Version | Available in Expo Go? |
|---|---|---|
| `expo` | SDK 54 | Yes (the Expo Go 54 app) |
| `@react-native-async-storage/async-storage` | 2.2.0 | Yes — bundled in Expo Go |
| `@react-native-picker/picker` | 2.11.1 | Yes — bundled in Expo Go |
| `expo-status-bar` | 3.0.9 | Yes |

### Step by step

1. **Use a 64-bit Android 9 (Pie) or Android 11 instance** in BlueStacks 5. Expo Go 54 requires a modern Android version, and x86_64 is supported.
2. **Install Expo Go** from the Play Store inside BlueStacks (or sideload the Expo Go 54 APK).
3. On the computer, start the development server:

   ```bash
   cd chefs-menu
   npm install
   npx expo start
   ```

4. Connect BlueStacks to the server using **either** option:

   **Option A — open the URL manually (no adb needed).** In Expo Go, choose *Enter URL manually* and type the address shown in the terminal, for example:

   ```
   exp://192.168.1.20:8081
   ```

   Both the computer and BlueStacks must be able to reach each other on the same network.

   **Option B — let Expo open the app over adb.** In BlueStacks open **Settings → Advanced → Android Debug Bridge** and switch it on. The screen shows an address such as `127.0.0.1:5555`. Then, from the computer:

   ```bash
   adb connect 127.0.0.1:5555
   adb devices
   npx expo start
   ```

   Press **a** in the Expo terminal and the app opens in Expo Go.

5. If BlueStacks cannot reach the LAN address (BlueStacks' NAT can block inbound connections), start Expo in tunnel mode and open the tunnel URL in Expo Go:

   ```bash
   npx expo start --tunnel
   ```

### Troubleshooting

- **"Something went wrong" in Expo Go** — make sure Expo Go is the SDK 54 version and that you ran `npm install` in the `chefs-menu` folder.
- **Connection refused / stuck loading** — use tunnel mode, and allow Node.js through the Windows firewall.
- **`adb devices` is empty** — enable the ADB toggle in BlueStacks, restart the instance, then run `adb connect 127.0.0.1:5555` again.
- **BlueStacks feels slow** — give the instance at least 4 GB of RAM and 4 CPU cores in BlueStacks settings.

---

## Data and persistence

- The menu is stored on the device with **AsyncStorage** under the key `chefs-menu:items:v1`.
- On first launch the app seeds **ten sample dishes** across the three courses.
- Every add, edit, delete and availability change is written back immediately, so the menu survives closing the app.
- Stored values are validated on load; anything that no longer matches the expected shape is ignored rather than crashing the app.
- **Restore sample menu** on the statistics screen replaces the current data with the original sample menu.

---

## Validation rules

| Field | Rule |
|---|---|
| Dish name | Required, 2–40 characters, must be unique on the menu |
| Course | Required; one of Starter, Main or Dessert |
| Description | Optional, up to 120 characters |
| Price | Required, numeric, between R 1 and R 5 000, at most two decimals |
| Available | On or off; sold-out dishes remain on the menu and are marked clearly |

Prices accept `95`, `95.5`, `95,50` and `R95`. Validation runs when a field loses focus and again on submit, and the first error is described in plain language.

---

## Verification

What was checked while building this submission:

- `npx tsc --noEmit` passes with strict TypeScript enabled.
- The Expo web build bundles and runs; the screenshots in this README were captured from that running app.
- A scripted browser pass exercised the main flows:
  - adding a dish immediately increases the menu count and the new dish appears in the list;
  - the new dish is still present after a full page reload (AsyncStorage persistence);
  - searching for it narrows the menu to that single dish;
  - deleting it removes it from the list;
  - submitting an empty form shows the name and price validation messages;
  - course, price and availability filters update the visible results and the result summary.

Not verified in this environment: a run on a physical Android device or inside BlueStacks, because no Android device was attached while the repository was prepared. The app is Expo Go compatible because every native dependency it uses is bundled in Expo Go (see the table above).

---

## Project structure

```text
chefs-menu/
├── App.tsx                     # App shell, safe area, toast provider
├── index.ts                    # Expo entry point
├── app.json                    # App name, icons, Android package, web settings
├── package.json
├── tsconfig.json
├── assets/                     # Icons and splash assets
└── src/
    ├── components/
    │   ├── menu/               # Dish card, course header, search, filters, form
    │   ├── stats/              # Stat tile, bar chart, course breakdown
    │   └── ui/                 # Button, card, badge, chip, field, dialog, toast
    ├── data/
    │   └── seedMenu.ts         # Ten sample dishes
    ├── hooks/
    │   └── useMenu.ts          # Menu state and CRUD operations
    ├── navigation/
    │   ├── AppNavigator.tsx    # Active tab, editing state
    │   └── TabBar.tsx          # Bottom tab bar
    ├── screens/
    │   ├── MenuScreen.tsx      # Browse, search, filter, delete
    │   ├── ItemFormScreen.tsx  # Add and edit a dish
    │   └── StatisticsScreen.tsx
    ├── storage/
    │   └── menuStorage.ts      # AsyncStorage read/write and validation
    ├── utils/
    │   ├── format.ts
    │   ├── searchFilter.ts
    │   ├── statistics.ts
    │   └── validation.ts
    ├── theme.ts                # Colours, spacing, typography, shadows
    └── types.ts                # Domain types
```

---

## Declaration

I, **Jovan David (ST10510821)**, declare that this Portfolio of Evidence is my own work and that I have not copied it from any other student or source. Where I have used the work, ideas or documentation of others, it has been acknowledged below.

**AI assistance:** I used **Codebuff (Buffy)**, an AI coding agent, to help scaffold the Expo project, review the code structure and draft parts of this documentation. I reviewed the final application, verified the functionality described in the Verification section, and I understand how the code works.

**Tools and libraries acknowledged:**

- Expo SDK 54 and React Native, including Expo Go for running the app on Android
- `@react-native-async-storage/async-storage` for on-device persistence
- `@react-native-picker/picker` for the course selector
- The Independent Institute of Education (IIE) MAST5112 brief and Part 3 marking rubric

*Jovan David — November 2026*
