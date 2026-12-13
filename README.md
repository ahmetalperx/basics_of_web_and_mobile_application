<div align="center">

<img src="./images/logo.png" alt="REUNION Emblem" width="60" height="60">

# 🌐 Basics of Web and Mobile Application

**REUNION Web Exhibition & Kotlin / Jetpack Compose Laboratory Portfolio — FERIT Osijek**

[![HTML5](https://img.shields.io/badge/HTML5-W3C%20Valid-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4%20CDN-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B%20Modular-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Kotlin](https://img.shields.io/badge/Kotlin-2.2.10-7F52FF?style=for-the-badge&logo=kotlin&logoColor=white)](https://kotlinlang.org/)
[![Jetpack Compose](https://img.shields.io/badge/Jetpack%20Compose-Material%203-4285F4?style=for-the-badge&logo=jetpackcompose&logoColor=white)](https://developer.android.com/compose)
[![Navigation Compose](https://img.shields.io/badge/Navigation-2.8.9-0F9D58?style=for-the-badge&logo=android&logoColor=white)](https://developer.android.com/develop/ui/compose/navigation)
[![Android Studio](https://img.shields.io/badge/Android%20Studio-API%2024%E2%80%9337-3DDC84?style=for-the-badge&logo=androidstudio&logoColor=white)](https://developer.android.com/studio)
[![FERIT Osijek](https://img.shields.io/badge/FERIT-Osijek-005A9C?style=for-the-badge)](https://www.ferit.unios.hr/)

*Course portfolio uniting the **Web Development** final project (`REUNION`, built with HTML5, Tailwind CSS v4, and modular Vanilla JavaScript) and the **Mobile Development** laboratory track covering Kotlin OOP, declarative Jetpack Compose layouts, reactive state management, multi-screen navigation, and animations.*

[![Live Site](https://img.shields.io/badge/Live%20Site-GitHub%20Pages-d27024?style=for-the-badge)](https://ahmetalperx.github.io/basics_of_web_and_mobile_application/)

[Overview](#-overview) · [Web Project](#-part-1--web-development-reunion-exhibition) · [Mobile Exercises](#-part-2--mobile-development-kotlin--jetpack-compose) · [Structure](#-repository-structure) · [Tech Stack](#️-tech-stack--environment) · [How to Run](#️-how-to-run)

</div>

---

## 📌 Overview

This repository documents the projects and laboratory assignments completed for the **Basics of Web and Mobile Application** (*Osnove razvoja web i mobilnih aplikacija*) course at **FERIT (Faculty of Electrical Engineering, Computer Science and Information Technology Osijek)**. It spans both pillars of the course:

1. **Web Development (`index.html`, `collection.html`, `reservation.html`)**: A conceptual three-page dark-gallery exhibition site (**REUNION**) uniting 99 iconic paintings with semantic HTML5, responsive Flexbox & CSS Grid layouts, custom SVG framing, and feature-isolated JavaScript modules.
2. **Mobile Development (`exercise-01` – `exercise-05`)**: Incremental Kotlin and Android exercises advancing from console OOP programming to an animated multi-screen **Jetpack Compose** & **Material 3** task application.

| Track / # | Project / Exercise | Focus Area | Key Technologies & Concepts | Files |
| :---: | :--- | :--- | :--- | :--- |
| **Web** | [**REUNION — Historic Masterworks Exhibition**](#-part-1--web-development-reunion-exhibition) | Responsive Web & DOM JS | Semantic HTML5, Flexbox/Grid, SVG `border-image`, `<dialog>`, JS validation | [`index.html`](./index.html) · [`collection.html`](./collection.html) · [`reservation.html`](./reservation.html) |
| **01** | [**Digital Library Management System**](#-exercise-01-digital-library-management-system) | Kotlin OOP & Collections | `data class`, `MutableList`, `sortedByDescending`, `filter` | [`Main.kt`](./exercise-01/Main.kt) |
| **02** | [**Task List Screen (Static UI)**](#-exercise-02-task-list-screen-static-ui) | Declarative Layouts | `@Composable`, `Column`, `Row`, `Card`, `Checkbox`, `LinearProgressIndicator` | [`MainActivity.kt`](./exercise-02/MainActivity.kt) · [Preview](./exercise-02/preview.png) |
| **03** | [**Task List Screen Extension**](#-exercise-03-task-list-screen-extension-dynamic--interactive) | State, Lists & Search | `mutableStateOf`, `remember`, `LazyColumn`, `OutlinedTextField`, custom colors | [`MainActivity.kt`](./exercise-03/MainActivity.kt) · [`Task.kt`](./exercise-03/Task.kt) · [Preview](./exercise-03/preview.png) |
| **04** | [**Task Details & Screen Navigation**](#-exercise-04-task-details--screen-navigation) | Multi-Screen Routing | `NavHost`, `NavController`, route arguments (`details/{taskId}`), `rememberSaveable` | [`MainActivity.kt`](./exercise-04/MainActivity.kt) · [`Navigation.kt`](./exercise-04/Navigation.kt) · [`TaskDetailsScreen.kt`](./exercise-04/TaskDetailsScreen.kt) · [`Task.kt`](./exercise-04/Task.kt) |
| **05** | [**Task List & Details Animations**](#-exercise-05-task-list--details--adding-simple-animations) | State-Driven Animations | `Modifier.animateItem()`, `animateColorAsState()`, `tween()` | [`MainActivity.kt`](./exercise-05/MainActivity.kt) · [`Navigation.kt`](./exercise-05/Navigation.kt) · [`TaskDetailsScreen.kt`](./exercise-05/TaskDetailsScreen.kt) · [`Task.kt`](./exercise-05/Task.kt) · [Demo](./exercise-05/preview.gif) |

---

## 🖼️ Part 1 — Web Development: REUNION Exhibition

**REUNION** is a responsive three-page front-end web application created for the web module of the course (*"Legendary originals. Reunited under one roof."*). Built with **zero `<style>` blocks** and **zero external `.css` files**, all styling relies on **Tailwind CSS v4** utility/arbitrary classes paired with 15 root CSS Custom Properties on `<body>`. All local links and assets use strict relative paths so the site runs directly on **GitHub Pages**.

### 📄 Pages & Core Capabilities

| Page | File | Layout & Core Components | Scripts Loaded (`defer`) |
| :--- | :--- | :--- | :--- |
| **Home / Vitrine** | [`index.html`](./index.html) | 12-column hero Grid (`7 / 5`), spotlight canvas, adaptive 9-slice SVG gold frame matching artwork ratio, synchronized blur crossfade | `nav.js`, `works.js`, `hero.js`, `scroll-top.js` |
| **Gallery** | [`collection.html`](./collection.html) | 99 fame-ordered paintings dynamically built into a `1 / 2 / 3`-column CSS Grid (`h-64` stage symmetry, `33` full desktop rows), native `<dialog>` lightbox | `nav.js`, `works.js`, `collection.js`, `lightbox.js`, `scroll-top.js` |
| **Timed Entry** | [`reservation.html`](./reservation.html) | Equal-height 2-panel Grid (`7/5` on `lg:`, `6/6` on `xl:`), semantic admission `<table>`, 4 museum info cards, JS-validated `novalidate` booking form & full-width pass card | `nav.js`, `reservation.js`, `scroll-top.js` |

---

### 🖥️ Desktop Previews (`1440×900`)

<table>
  <tr>
    <td align="center" width="50%"><b>Home Showcase (<code>index.html</code>)</b></td>
    <td align="center" width="50%"><b>Collection Grid &amp; Hover Spotlight (<code>collection.html</code>)</b></td>
  </tr>
  <tr>
    <td><img src="./images/previews/home_desktop.jpg" alt="REUNION Home Desktop Showcase" width="100%" /></td>
    <td><img src="./images/previews/collection_desktop.jpg" alt="REUNION Collection 3-Column Grid with Hover Spotlight" width="100%" /></td>
  </tr>
  <tr>
    <td align="center"><b>Native <code>&lt;dialog&gt;</code> Lightbox Modal</b></td>
    <td align="center"><b>Scrolled Archive &amp; SVG Progress Ring (<code>#scroll-top</code>)</b></td>
  </tr>
  <tr>
    <td><img src="./images/previews/collection_lightbox.jpg" alt="REUNION Collection Native Dialog Lightbox" width="100%" /></td>
    <td><img src="./images/previews/collection_scroll_top.jpg" alt="REUNION Collection Scrolled with Scroll-to-Top SVG Progress Ring" width="100%" /></td>
  </tr>
  <tr>
    <td align="center" colspan="2"><b>Hours, Admission Table &amp; Booking Form (<code>reservation.html</code>)</b></td>
  </tr>
  <tr>
    <td colspan="2" align="center"><img src="./images/previews/reservation_desktop.jpg" alt="REUNION Reservation Desktop Two-Column Layout" width="82%" /></td>
  </tr>
</table>

---

### 📱 Responsive Breakpoints (`768px` Tablet & `375px` Mobile)

All three pages follow a **mobile-first** architecture (`sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`, `2xl: 1536px`) and maintain **0 horizontal overflow** (`scrollWidth === innerWidth`) across every tested viewport.

<table>
  <tr>
    <td align="center" width="33%"><b>Mobile Home (<code>375px</code>)</b></td>
    <td align="center" width="33%"><b>Mobile Collection (<code>375px</code>)</b></td>
    <td align="center" width="33%"><b>Tablet Collection (<code>768px</code>)</b></td>
  </tr>
  <tr>
    <td align="center" valign="top"><img src="./images/previews/home_mobile.jpg" alt="REUNION Home Mobile 375px" width="210" /></td>
    <td align="center" valign="top"><img src="./images/previews/collection_mobile.jpg" alt="REUNION Collection Mobile 375px" width="210" /></td>
    <td align="center" valign="top"><img src="./images/previews/collection_tablet.jpg" alt="REUNION Collection Tablet 768px" width="270" /></td>
  </tr>
  <tr>
    <td align="center"><b>Mobile Reservation (<code>375px</code>)</b></td>
    <td align="center" colspan="2"><b>Tablet Reservation (<code>768px</code>)</b></td>
  </tr>
  <tr>
    <td align="center" valign="top"><img src="./images/previews/reservation_mobile.jpg" alt="REUNION Reservation Mobile 375px" width="210" /></td>
    <td align="center" colspan="2" valign="top"><img src="./images/previews/reservation_tablet.jpg" alt="REUNION Reservation Tablet 768px" width="360" /></td>
  </tr>
</table>

| Viewport | `index.html` | `collection.html` | `reservation.html` |
| :--- | :--- | :--- | :--- |
| **Mobile (`< 640px`)** | Centered header, single-column hero (text above, `h-64` frame below), `10px` frame border | 1-column gallery (`99` rows), `#lightbox` `max-w-[calc(92vw-20px)]` | Stacked panels, 1-column form inputs &amp; info cards, `overflow-x-auto` table scroll |
| **Tablet (`640px–1023px`)** | Logo left / nav right, `sm:h-72` frame, `sm:border-[14px]`, `md:text-6xl` heading | `sm:grid-cols-2` (2-column grid), `16px` lightbox border | `sm:grid-cols-2` paired form fields &amp; `2×2` museum info cards |
| **Laptop (`1024px–1279px`)** | `lg:grid-cols-12` (`7` text / `5` artwork), `lg:h-80` frame | `lg:grid-cols-3` (`3` columns, `33` complete rows) | `7 / 5` equal-height panels (`items-stretch`), full-width `lg:col-span-12` feedback |
| **Desktop (`1280px+`)** | `xl:text-7xl` display heading, `2xl:px-0` aligned to `max-w-7xl` | `2xl:px-0` flush container alignment | Balanced `xl:col-span-6` / `xl:col-span-6` panels, larger table spacing |

---

### 🛡️ Form Validation, Domain Rules & Confirmation Pass

Using `novalidate` on `#reservation-form` suppresses default browser white popups so [`js/reservation.js`](./js/reservation.js) can enforce museum-specific rules, highlight invalid fields in `--border-color` (`#d27024`), announce results via `role="status" aria-live="polite"`, and render a full-width pass card below the two columns (preventing asymmetric vertical stretching).

<table>
  <tr>
    <td align="center" width="33%"><b>1. Empty Submit Validation</b></td>
    <td align="center" width="33%"><b>2. Monday Conservation Rule</b></td>
    <td align="center" width="33%"><b>3. Confirmed Horizontal Pass</b></td>
  </tr>
  <tr>
    <td><img src="./images/previews/reservation_error_empty.jpg" alt="Empty Reservation Form Validation Errors" width="100%" /></td>
    <td><img src="./images/previews/reservation_error_monday.jpg" alt="Monday Conservation Closure Error State" width="100%" /></td>
    <td><img src="./images/previews/reservation_pass_confirmed.jpg" alt="Confirmed Full-Width REU-XXXX Pass Card" width="100%" /></td>
  </tr>
  <tr>
    <td><sub>All invalid fields receive orange borders; the first priority error renders in <code>#form-feedback</code>.</sub></td>
    <td><sub>Picking a Monday triggers <code>picked_day === 1</code> protection and highlights the Visit Date input.</sub></td>
    <td><sub><code>Private Vault</code> + <code>2x</code> passes + <code>Monograph</code> calculates <code>€625</code> and prints a <code>REU-XXXX</code> pass.</sub></td>
  </tr>
</table>

* **Past-Date Lock & Full-Input Date Picker:** Sets `visit_date_input.min` to today's ISO date and calls `visit_date_input.showPicker()` on click anywhere inside the input box.
* **Timezone-Safe Day Parsing (`T12:00:00`):** Appends local noon (`T12:00:00`) before calling `.getDay()` or `Intl.DateTimeFormat` so UTC midnight offsets never shift the selected date backward by one day.
* **Smart Tier & Slot Automation:**
  * Selecting Saturday/Sunday automatically switches `Weekday Pass` -> `Weekend Pass` (and Tuesday–Friday switches `Weekend Pass` -> `Weekday Pass`).
  * Bidirectional lock between `Private Vault` and the `20:30 - 20:45` slot; restricted on submit to Fridays and Saturdays (`picked_day === 5 || picked_day === 6`).
  * `Student Pass` is restricted to Tuesday–Friday (`picked_day !== 0 && picked_day !== 6`), `guests` is validated as an integer in `1..4`, and email is validated by regex.
* **Live Total & Pass Rendering:** `update_total()` multiplies unit `data-price` by clamped passes (`1..4`) and adds `+€45` when `Hardcover Monograph` is checked. On valid submission, `render_pass()` builds a 12-column horizontal pass card via `createElement` + `replaceChildren()`, scrolls it into view, and resets the form.

---

### 📐 Layout Architecture: Flexbox vs CSS Grid

| Element / Area | Model | Tailwind Classes & Location | Purpose |
| :--- | :--- | :--- | :--- |
| **Page Shell (`<body>`)** | Flexbox (Column) | `min-h-dvh flex flex-col` (`index.html:61`) | Expands `<main>` with `flex-1` across the dynamic viewport height |
| **Header & Navigation** | Flexbox | `flex flex-col sm:flex-row sm:justify-between` (`index.html:79, 93`) | Aligns emblem left and 3 route links right; stacks cleanly on mobile |
| **Hero Vitrine** | CSS Grid (12-col) | `grid grid-cols-1 lg:grid-cols-12 items-center` (`index.html:113`) | Splits desktop copy (`7` cols) and framed artwork (`5` cols) |
| **99-Painting Archive** | CSS Grid (1/2/3-col) | `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3` (`collection.html:125`) | Uniform 2D matrix dividing 99 items cleanly into 33 desktop rows |
| **Reservation Layout** | CSS Grid (12-col) | `grid grid-cols-1 lg:grid-cols-12 items-stretch` (`reservation.html:121`) | Keeps Admission & Form panels equal height (`min-w-0` prevents table blowout) |
| **Museum Info Cards** | CSS Grid (1/2-col) | `grid grid-cols-1 sm:grid-cols-2 gap-4` (`reservation.html:229`) | Symmetrical `2×2` grid for facility & security highlights |
| **Confirmation Pass Card** | CSS Grid (12-col) | `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12` (`js/reservation.js:146`) | Aligns guest name (`5`), date (`3`), window (`2`), and total fee (`2`) horizontally |

---

### 🏛️ Visual Engineering, Performance & Modular JavaScript

```mermaid
flowchart LR
    NAV["nav.js<br/>Active route underline"] --> PAGES["index.html · collection.html · reservation.html"]
    TOP["scroll-top.js<br/>250px reveal + SVG progress ring"] --> PAGES
    WORKS["works.js<br/>99-item Single Source of Truth"] --> HERO["hero.js<br/>Fisher-Yates · decode() · fit_frame()"]
    WORKS --> COLL["collection.js<br/>createElement + DocumentFragment + lazy"]
    COLL --> LB["lightbox.js<br/>Event delegation + native &lt;dialog&gt;"]
    RES["reservation.js<br/>Live pricing · rules · REU-XXXX pass"] --> PAGES
```

* **Curated Canon of 99 Works (`image_01.jpg` – `image_99.jpg`):** Ordered by global recognition (starting from *Mona Lisa*, *The Starry Night*, *The Scream*, and *The Persistence of Memory*), compressed into `85.04–274.73 KiB` JPEGs (`22.33 MiB` total).
* **Procedural Wall Texture & Nine-Slice Gold Frame:** Inline SVG `<filter id="wall-grain">` (`<feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3">`, `opacity-[0.075]`, `pointer-events-none`) adds matte plaster grain without network requests. All 99 paintings remain uncropped and frameless; a single `96×96` vector [`images/frame.svg`](./images/frame.svg) with 9 molding layers and 45-degree miter seams is stretched across any aspect ratio via CSS `[border-image-slice:32]`.
* **Synchronized Hero Showcase ([`js/hero.js`](./js/hero.js)):**
  * Starts on *Mona Lisa* with pre-measured `{ naturalWidth: 960, naturalHeight: 1431 }` bounds to eliminate Cumulative Layout Shift (`CLS = 0`), then shuffles all 99 indices via non-repeating Fisher–Yates (`build_deck`).
  * Uses lazy lookahead preloading (`get_image`), `document.hidden` tab-pause protection, `await next_img.decode()`, double `requestAnimationFrame`, `offsetHeight` forced reflow on instant resize, and Web Animations API (`hero_canvas.animate`) to peak `blur(12px)` at `250ms` right as `#hero-title` and `#hero-artist` swap.
* **High-Speed Gallery & Native Lightbox ([`js/collection.js`](./js/collection.js), [`js/lightbox.js`](./js/lightbox.js)):**
  * Builds all 99 cards using `createElement` + `textContent` (zero `innerHTML`, XSS-safe) inside a `DocumentFragment` (single DOM insertion / 1 reflow), applying `loading="lazy"` to indices `>= 3`.
  * Uses `max-w-[90%] -> max-w-full` and `max-h-[calc(16rem*0.9-20px)] -> max-h-[calc(16rem-20px)]` (`cubic-bezier(0.22,1,0.36,1)`) instead of `transform: scale()` so frame borders stay crisp.
  * Attaches a single delegated `click` listener (`e.target.closest('article.group')`) on `#collection-grid` to open `<dialog id="lightbox" closedby="any">` via `showModal()`, with `@starting-style` (`starting:open:opacity-0`) fade-in and a `pointerdown`/`pointerup` `getBoundingClientRect()` outside-click fallback for older browsers.
* **Route Highlighting & Scroll Progress ([`js/nav.js`](./js/nav.js), [`js/scroll-top.js`](./js/scroll-top.js)):**
  * `nav.js` extracts `location.pathname.split('/').pop() || 'index.html'` (supporting root GitHub Pages URLs) and highlights the matching `<nav>` link.
  * `scroll-top.js` uses a `{ passive: true }` scroll listener, reveals `#scroll-top` past `250px`, and updates `strokeDashoffset` on a `r="20"` SVG circle (`2πr ≈ 125.66`, `-rotate-90`) in real time.

| Module | Role | Pages | Key Highlights |
| :--- | :--- | :--- | :--- |
| [`nav.js`](./js/nav.js) | Active link state | All 3 pages | Parses `location.pathname` with `index.html` root fallback |
| [`works.js`](./js/works.js) | Exhibition catalog | `index.html`, `collection.html` | Single-source 99-item metadata array (`src`, `title`, `artist`) |
| [`hero.js`](./js/hero.js) | Slideshow & framing | `index.html` | `get_image()`, Fisher–Yates `build_deck()`, `fit_frame()`, `next_slide()` |
| [`collection.js`](./js/collection.js) | Gallery DOM builder | `collection.html` | XSS-safe `createElement` + `DocumentFragment` + `loading="lazy"` |
| [`lightbox.js`](./js/lightbox.js) | Artwork modal | `collection.html` | Event delegation (`closest`), `showModal()`, `pointerdown/up` fallback |
| [`reservation.js`](./js/reservation.js) | Booking & validation | `reservation.html` | `update_total()`, Monday/weekend/vault rules, `showPicker()`, `render_pass()` |
| [`scroll-top.js`](./js/scroll-top.js) | Floating return trigger | All 3 pages | `250px` reveal threshold + live `125.66` SVG `<circle>` progress ring |

---

### 🎨 Design System, Accessibility & W3C Validation

All 15 palette tokens are declared as CSS Custom Properties directly on `<body>` and consumed via `var(--...)`:

| Token | Value | Role & WCAG Contrast vs `#080706` |
| :--- | :--- | :--- |
| `--background-color` | `#080706` | Deep warm obsidian gallery wall & primary button ink |
| `--border-color` | `#d27024` | Burnished orange accent, active underline, primary CTA (`5.83:1` AA) |
| `--primary-hover-color` | `#bc5f1b` | Matte darkened hover state for primary CTAs (`4.59:1` AA) |
| `--text-color` | `#f4efe6` | Museum ivory primary headings & body (`17.57:1` AAA) |
| `--secondary-text-color` | `#d1cac0` | Limestone secondary labels & navigation (`12.38:1` AAA) |
| `--muted-text-color` | `#9c9488` | Travertine captions, descriptions & footnotes (`6.71:1` AA/AAA-large) |
| `--subtle-border-color` | `#2b2722` | Hairline bronze borders for panels, tables & inputs |
| `--secondary-bg-color` / `--secondary-hover-bg-color` / `--secondary-border-color` | `#100e0c` / `#0b0908` / `#6e6557` | Obsidian secondary button, feedback banner & pass card surfaces |
| `--frame-bg-color` / `--frame-border-color` | `#1f1608` / `#8f5116` | Dark wood canvas backing & fallback frame border |
| `--spotlight-color` / `--backdrop-color` | `rgba(218,118,44,0.18)` / `rgba(8,7,6,0.92)` | Warm gallery spotlight glow & blurred modal/button backdrop |
| `--hover-bg-color` | `#e5dfd5` | Reserved light-stone hover token |

* **Typography, Accessibility & Compliance:** Pairs `Cormorant Garamond` display headings with `Inter` UI copy (`tabular-nums` on pricing/schedules); includes `aria-hidden="true"` on decorative SVGs, `caption.sr-only` + `scope="col"` + `tabindex="0" role="region"` on the admission table, `role="status" aria-live="polite"` on booking feedback, `min-h-11` touch targets, `select-none` with `select-text` on inputs/pass IDs, `[color-scheme:dark]` native controls, and passes **W3C Nu HTML5 Validator** with **0 HTML errors** across all three pages.

---

## 📱 Part 2 — Mobile Development: Kotlin & Jetpack Compose

### 🔄 Curriculum Progression

```mermaid
flowchart LR
    E1["01 · Kotlin OOP<br/>(Book & LibraryManager)"] --> E2["02 · Static Compose UI<br/>(Cards, Progress & Layout)"]
    E2 --> E3["03 · Interactive State<br/>(20 Tasks, Search & LazyColumn)"]
    E3 --> E4["04 · Navigation Graph<br/>(List <-> TaskDetailsScreen)"]
    E4 --> E5["05 · Compose Animations<br/>(animateItem & animateColorAsState)"]
```

---

## 📁 Repository Structure

```text
basics_of_web_and_mobile_application/
├── README.md
├── index.html                      # Hero landing page & adaptive artwork showcase
├── collection.html                 # 99-painting responsive CSS Grid & native <dialog> lightbox
├── reservation.html                # Semantic admission table & JS-validated booking form
├── js/
│   ├── nav.js                      # Dynamic active navigation underline
│   ├── works.js                    # Shared 99 masterworks catalog array
│   ├── hero.js                     # Fisher–Yates shuffle, frame sizing & blur crossfade
│   ├── collection.js               # Dynamic DOM card builder from works.js
│   ├── lightbox.js                 # Collection <dialog> modal & outside-click dismissal
│   ├── reservation.js              # Live ticket total, validation rules & full-width pass UI
│   └── scroll-top.js               # Scroll-to-top trigger with SVG progress indicator
├── images/
│   ├── logo.png                    # Voronoi REUNION emblem (256x256, 11 KB)
│   ├── frame.svg                   # 96x96 nine-slice gold museum frame vector
│   ├── previews/                   # Desktop, tablet, mobile, error & pass card screenshots (13 JPEGs)
│   └── image_01.jpg ... image_99.jpg  # 99 optimized artworks (85.04–274.73 KiB each, 22.33 MiB total)
├── exercise-01/
│   └── Main.kt                     # Pure Kotlin console application (Book & LibraryManager)
├── exercise-02/
│   ├── MainActivity.kt             # Static Task List UI + @Preview
│   └── preview.png                 # Rendered Android Studio preview
├── exercise-03/
│   ├── MainActivity.kt             # Interactive UI, live search, LazyColumn & custom colors
│   ├── Task.kt                     # Task data class + 20 sample tasks
│   ├── tasklist.png                # Header icon asset (drawable)
│   └── preview.png                 # Search filtering & state toggle screenshot
├── exercise-04/
│   ├── MainActivity.kt             # AppNavigation host & click-to-navigate TaskItem
│   ├── Navigation.kt               # NavHost, routes ('list' & 'details/{taskId}')
│   ├── TaskDetailsScreen.kt        # Task details screen & bottom Back button
│   ├── Task.kt                     # Shared Task model & dataset
│   ├── tasklist.png                # Header icon asset (drawable)
│   ├── preview_list.png            # Home screen screenshot
│   └── preview_details.png         # Task details screen screenshot
└── exercise-05/
    ├── MainActivity.kt             # animateItem() list transitions & animateColorAsState() cards
    ├── Navigation.kt               # Preserved NavHost & route arguments
    ├── TaskDetailsScreen.kt        # Preserved TaskDetailsScreen
    ├── Task.kt                     # Shared Task model & dataset
    ├── tasklist.png                # Header icon asset (drawable)
    └── preview.gif                 # Live screen recording of animations & navigation
```

---

## 🧩 Exercises

### 📚 Exercise 01: Digital Library Management System

A console-based Kotlin application modeling a digital library catalog using object-oriented design and Kotlin collection transformations ([`exercise-01/Main.kt`](./exercise-01/Main.kt)).

#### Architecture & API

* **`data class Book(title, author, publication_year, number_of_pages, rating)`**
  Encapsulates publication metadata using Kotlin's built-in `data class` semantics (`toString`, `equals`, `copy`).
* **`class LibraryManager`**
  Maintains a private `book_collection` (`MutableList<Book>`) and exposes five catalog operations:

| Method | Return Type | Behavior |
| :--- | :--- | :--- |
| `add_book(book : Book)` | `Unit` | Appends a `Book` instance to `book_collection`. |
| `remove_book(title : String)` | `Unit` | Removes all entries matching the exact `title`. |
| `sort_by_year()` | `List<Book>` | Returns a sorted copy ordered chronologically from newest to oldest (`sortedByDescending`). |
| `sort_by_author(author_name : String)` | `List<Book>` | Filters and returns books matching `author_name`. |
| `display_collection()` | `Unit` | Outputs every book in a pipe-delimited table format. |

#### 🖥️ Program Output

```text
library_manager.display_collection()

| book_1 | author_1 | 2021 | 221 | 4.1 |
| book_2 | author_2 | 2022 | 222 | 4.2 |
| book_3 | author_3 | 2023 | 223 | 4.3 |
| book_4 | author_4 | 2024 | 224 | 4.4 |
| book_5 | author_5 | 2025 | 225 | 4.5 |

library_manager.sort_by_year()

| book_5 | 2025 |
| book_4 | 2024 |
| book_3 | 2023 |
| book_2 | 2022 |
| book_1 | 2021 |

library_manager.sort_by_author("author_1")

| book_1 | 2021 |

library_manager.remove_book("book_3")

library_manager.display_collection()

| book_1 | author_1 | 2021 | 221 | 4.1 |
| book_2 | author_2 | 2022 | 222 | 4.2 |
| book_4 | author_4 | 2024 | 224 | 4.4 |
| book_5 | author_5 | 2025 | 225 | 4.5 |
```

---

### 📱 Exercise 02: Task List Screen (Static UI)

Introduces **Jetpack Compose** and **Material 3** by decomposing a static task list screen into modular, reusable `@Composable` components ([`exercise-02/MainActivity.kt`](./exercise-02/MainActivity.kt)).

#### Composable Architecture

| Component | Parameters | Responsibility |
| :--- | :--- | :--- |
| `TaskSummaryHeader` | `title : String`, `remaining : Int`, `progress : Float` | Renders the top summary `Card` with category heading, remaining task label, and a continuous `LinearProgressIndicator` (`gapSize = 0.dp`, `drawStopIndicator = {}`). |
| `TaskItem` | `title : String`, `due_date : String`, `is_completed : Boolean` | Renders a task `Card` containing a `Row` with `Checkbox`, title, due date, and `TextDecoration.LineThrough` styling for completed tasks. |
| `TaskListScreen` | `—` | Top-level `Column` combining `TaskSummaryHeader` and 4 static `TaskItem` rows with `12.dp` vertical spacing. |
| `TaskListScreenPreview` | `—` | `@Preview(showBackground = true)` entry point for visual inspection in Android Studio. |

#### 📸 Preview

<img src="./exercise-02/preview.png" alt="Exercise 02 Static Task List Preview" width="260" />

---

### 🚀 Exercise 03: Task List Screen Extension (Dynamic & Interactive)

Upgrades the static screen into an interactive, state-driven application featuring 20 tasks, live search filtering, `LazyColumn` rendering, header iconography, and a custom card palette ([`exercise-03/MainActivity.kt`](./exercise-03/MainActivity.kt), [`exercise-03/Task.kt`](./exercise-03/Task.kt)).

#### 🏗️ State & Recomposition Flow

```mermaid
flowchart TD
    DATA["Task.kt · create_tasks() (20 Tasks)"] --> SCREEN["TaskListScreen()"]
    SCREEN --> HEADER["Header Row (tasklist.png + 'My Tasks')"]
    SCREEN --> SUMMARY["TaskSummaryHeader (Live remaining_count & progress)"]
    SCREEN --> SEARCH["OutlinedTextField (query state -> visible_tasks)"]
    SEARCH --> LIST["LazyColumn (key = it.id)"]
    LIST --> ITEM["TaskItem(task) (Card / Checkbox toggles is_done)"]
    ITEM -. Triggers Recomposition .-> SUMMARY
```

#### ✨ Key Implementations

* **Observable Data Model (`Task.kt`):**
  Defines `data class Task(id, title, due_date, is_done : MutableState<Boolean>)` and `create_tasks()` containing 20 distinct tasks.
* **Interactive Completion Toggling (`TaskItem`):**
  Tapping anywhere on a card or its `Checkbox` toggles `task.is_done.value`, triggering automatic recomposition of the item styling and top summary card.
* **Live Search & Performant List (`TaskListScreen`):**
  `OutlinedTextField` binds to `query` (`remember { mutableStateOf("") }`) and dynamically filters tasks via `task.title.contains(query.trim(), ignoreCase = true)` inside a `LazyColumn` keyed by `task.id`.
* **Custom Color Styling:**
  * `summary_header_color` (`#D0E4F7`) — Background for `TaskSummaryHeader`.
  * `task_item_color` (`#EAF2FA`) — Background for all `TaskItem` cards.

#### 📸 Preview

<img src="./exercise-03/preview.png" alt="Exercise 03 Interactive Search & State Preview" width="260" />

---

### 🧭 Exercise 04: Task Details & Screen Navigation

Adds multi-screen navigation using **Jetpack Compose Navigation** (`androidx.navigation:navigation-compose:2.8.9`), keeping `NavController` encapsulated inside `AppNavigation()` and passing event lambdas (`on_task_click`, `on_back`) to screen composables ([`exercise-04/Navigation.kt`](./exercise-04/Navigation.kt), [`exercise-04/TaskDetailsScreen.kt`](./exercise-04/TaskDetailsScreen.kt), [`exercise-04/MainActivity.kt`](./exercise-04/MainActivity.kt)).

#### 🔀 Navigation Graph

```mermaid
flowchart LR
    APP["AppNavigation()<br/>rememberNavController() + shared tasks"] --> LIST["Route: 'list'<br/>TaskListScreen(tasks, on_task_click)"]
    LIST -- "Card click -> navigate('details/{taskId}')<br/>(launchSingleTop = true)" --> DETAILS["Route: 'details/{taskId}'<br/>TaskDetailsScreen(task, on_back)"]
    DETAILS -- "Back button -> popBackStack()" --> LIST
```

#### ✨ Key Implementations

* **`Navigation.kt` (`AppNavigation`):**
  * Hoists the shared `tasks` state (`remember { create_tasks() }`) so completion changes persist across both screens.
  * Configures `NavHost` with `"list"` as `startDestination` and `"details/{taskId}"` to resolve the selected `Task` by ID safely (`toIntOrNull()` / `firstOrNull`).
* **`TaskDetailsScreen.kt` (`TaskDetailsScreen`):**
  * Displays `"Task Details"`, task title, due date, dynamic completion status (`Status: Done` / `Status: Not done`), `Task ID: {id}`, and a full-width `"Back"` button anchored to the bottom via `Modifier.weight(1f)`.
* **Separation of Card Click & Checkbox (`MainActivity.kt`):**
  * Tapping a `TaskItem` card navigates to `TaskDetailsScreen`; tapping its `Checkbox` toggles `task.is_done.value` directly on the list.
  * Search text uses `rememberSaveable` so the active filter survives navigation transitions.

#### 📸 Previews

<table>
  <tr>
    <td align="center"><b>Task List Screen</b></td>
    <td align="center"><b>Task Details Screen</b></td>
  </tr>
  <tr>
    <td><img src="./exercise-04/preview_list.png" alt="Exercise 04 Task List Screen" width="250" /></td>
    <td><img src="./exercise-04/preview_details.png" alt="Exercise 04 Task Details Screen" width="250" /></td>
  </tr>
</table>

---

### ✨ Exercise 05: Task List & Details — Adding Simple Animations

Enhances the multi-screen task manager with two state-driven **Jetpack Compose Animations** while keeping all search, state, and navigation behavior intact ([`exercise-05/MainActivity.kt`](./exercise-05/MainActivity.kt)).

#### 🎬 Animation Breakdown

| Feature | Target | Compose API | Behavior |
| :--- | :--- | :--- | :--- |
| **List Filtering Transitions** | `LazyColumn` in `TaskListScreen` | `Modifier.animateItem()` with `key = { it.id }` | Cards removed by search smoothly fade out, returning items fade in, and remaining items slide into their updated positions. |
| **Completion Color Transition** | `TaskItem` card background | `animateColorAsState` + `tween(durationMillis = 400)` | Smoothly interpolates card background between `task_item_color` (`#D8EBFA`, incomplete) and `task_item_completed_color` (`#E8ECEF`, completed). |

#### 🎞️ Demo

<img src="./exercise-05/preview.gif" alt="Exercise 05 Animations & Navigation Demo" width="270" />

---

## 🛠️ Tech Stack & Environment

### Web Track (`index.html`, `collection.html`, `reservation.html`)

| Component | Version / Configuration |
| :--- | :--- |
| **Markup** | HTML5 (W3C Validated, semantic landmarks & native `<dialog>`) |
| **Styling** | Tailwind CSS v4 Browser CDN (`@tailwindcss/browser@4`) + CSS Custom Properties |
| **Scripting** | Modular ES6+ Vanilla JavaScript (7 feature-isolated files) |
| **Icons & Typography** | Font Awesome `7.3.1` · Google Fonts (`Cormorant Garamond`, `Inter`) |

### Mobile Track (`exercise-01` – `exercise-05`)

| Component | Version / Configuration |
| :--- | :--- |
| **Language** | Kotlin `2.2.10` |
| **Android Gradle Plugin** | `9.5.3` |
| **Compose BOM** | `2026.02.01` (Material 3, Foundation, Animation, UI Tooling) |
| **Navigation** | `androidx.navigation:navigation-compose:2.8.9` |
| **SDK Targets** | `minSdk = 24` · `compileSdk = 37` · `targetSdk = 37` |
| **JVM Target** | Java `11` |

---

## ⚙️ How to Run

1. **Clone the repository:**
   ```bash
   git clone https://github.com/ahmetalperx/basics_of_web_and_mobile_application.git
   cd basics_of_web_and_mobile_application
   ```

2. **Web Project (REUNION Exhibition):**
   * **Live site:** [ahmetalperx.github.io/basics_of_web_and_mobile_application](https://ahmetalperx.github.io/basics_of_web_and_mobile_application/) (GitHub Pages: **Settings → Pages → Branch: `main` / `/ (root)`**).
   * **Local server:** Run `python -m http.server 8000` inside the repository root and open `http://localhost:8000/index.html`.

3. **Exercise 01 (Kotlin Console):**
   * Open [`exercise-01/Main.kt`](./exercise-01/Main.kt) in [Kotlin Playground](https://play.kotlinlang.org/), IntelliJ IDEA, or Android Studio and run `main()`.

4. **Exercises 02–05 (Android / Jetpack Compose):**
   * Open the corresponding exercise project in **Android Studio** and allow **Gradle Sync** to finish.
   * Use **Split / Design** view to inspect `@Preview` composables (Exercises 02–04), or press **Run (`▶`)** on an Android emulator/device to test live search, navigation, and animations (Exercises 03–05).
