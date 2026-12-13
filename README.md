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

**REUNION** is a responsive three-page front-end web application created for the web module of the course. Built without any custom `<style>` blocks (relying on **Tailwind CSS v4** utility/arbitrary classes with root CSS custom properties on `<body>`), all assets use strict relative paths so the site runs directly on **GitHub Pages**.

### 📄 Pages & Key Features

| Page | File | Layout & Core Components | Scripts Loaded |
| :--- | :--- | :--- | :--- |
| **Home / Vitrine** | [`index.html`](./index.html) | 12-column hero Grid, spotlight canvas, adaptive SVG gold frame matching artwork ratio, blur crossfade | `nav.js`, `works.js`, `hero.js`, `scroll-top.js` |
| **Gallery** | [`collection.html`](./collection.html) | 99 fame-ordered paintings rendered dynamically into a 1 / 2 / 3-column CSS Grid (`h-64` symmetry), native `<dialog>` lightbox | `nav.js`, `works.js`, `collection.js`, `lightbox.js`, `scroll-top.js` |
| **Timed Entry** | [`reservation.html`](./reservation.html) | Equal-height 2-panel Grid, semantic admission `<table>` (`caption`, `thead`, `tbody`, `tfoot`), 4 info cards, validated booking form & full-width pass card | `nav.js`, `reservation.js`, `scroll-top.js` |

* **Curated Canon of 99 Works (`image_01.jpg` – `image_99.jpg`)**: Ordered by global recognition (from *Mona Lisa*, *The Starry Night*, *The Scream*, and *The Persistence of Memory* through modern and classical masters), compressed into `85–275 KB` progressive JPEGs (`22.34 MB` total) with `loading="lazy"` on cards `04`–`99`.
* **Procedural Wall Texture & Adaptive Gold Frame**: Inline SVG `<filter id="wall-grain">` (`<feTurbulence>`) matte wall texture paired with a nine-slice vector frame ([`images/frame.svg`](./images/frame.svg)) applied via CSS `border-image` (`[border-image-slice:32]`).
* **Synchronized Hero Showcase**: Lookahead image preloading and `.decode()` eliminate transition flicker while Web Animations API (`hero_canvas.animate`) crossfades and blurs both painting and caption as `#hero-frame` resizes smoothly to match `naturalWidth / naturalHeight`.
* **Native HTML5 `<dialog>` Lightbox**: Accessible full-viewport artwork inspection (`<dialog id="lightbox" closedby="any">`) with `::backdrop` blur, `starting:open:opacity-0` transition, keyboard `Esc` dismissal, and outside-click close handling.
* **Smart Timed-Entry Booking Engine**: Live calculation (`Weekday Pass €75`, `Weekend Pass €95`, `Student Pass €45`, `Private Vault €290`, optional monograph `+€45`), automatic weekend/weekday tier matching, bidirectional `Private Vault` / `20:30` lock, full-input date picker activation (`showPicker()`), and a full-width horizontal confirmation pass card (`REU-XXXX`).

### ⚙️ Modular JavaScript Architecture

Each interactive responsibility lives in its own `snake_case`, semicolon-free module under [`js/`](./js/), loaded with `defer` only where needed:

| Module | Role | Pages | Key Highlights |
| :--- | :--- | :--- | :--- |
| [`nav.js`](./js/nav.js) | Active link state | All 3 pages | Parses `location.pathname` to highlight the current route |
| [`works.js`](./js/works.js) | Exhibition catalog | `index.html`, `collection.html` | Single-source 99-item metadata catalog (`src`, `title`, `artist`) |
| [`hero.js`](./js/hero.js) | Slideshow & framing | `index.html` | Lookahead `get_image()`, Fisher–Yates `build_deck`, `fit_frame()`, `next_slide()` |
| [`collection.js`](./js/collection.js) | Gallery DOM builder | `collection.html` | Dynamically builds 99 accessible cards via `createElement` + `DocumentFragment` |
| [`lightbox.js`](./js/lightbox.js) | Artwork modal | `collection.html` | Event-delegated `<dialog>` trigger on `#collection-grid` & backdrop dismissal |
| [`reservation.js`](./js/reservation.js) | Booking validation & pass UI | `reservation.html` | `update_total()`, Monday closure / day-slot rules, `render_error()`, `render_pass()` |
| [`scroll-top.js`](./js/scroll-top.js) | Floating return trigger | All 3 pages | `250px` reveal threshold with live SVG `<circle>` scroll-progress ring |

### 🎨 Design System & W3C Validation

* **Palette Tokens (CSS Custom Properties on `<body>`)**: `#080706` deep warm obsidian gallery wall, `#d27024` warm burnished orange accent (`#bc5f1b` darker matte hover), `#f4efe6` museum ivory ink, `#d1cac0` limestone secondary ink, `#9c9488` travertine metadata, `#2b2722` bronze hairline borders, `#100e0c` / `#0b0908` / `#6e6557` obsidian secondary controls.
* **Typography & Compliance**: `Cormorant Garamond` display headings paired with `Inter` UI body copy (`tabular-nums` inside pricing/schedule cells); passes **W3C Nu HTML5 Validator** with **0 errors** across all three pages.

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
│   └── image_01.jpg ... image_99.jpg  # 99 optimized artworks (85–275 KB each, 22.34 MB total)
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
