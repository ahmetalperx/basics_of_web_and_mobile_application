# Basics of Web and Mobile Application

![Kotlin](https://img.shields.io/badge/Kotlin-2.2-7F52FF?style=for-the-badge&logo=kotlin&logoColor=white)
![Jetpack Compose](https://img.shields.io/badge/Jetpack%20Compose-Material%203-4285F4?style=for-the-badge&logo=jetpackcompose&logoColor=white)
![Android Studio](https://img.shields.io/badge/Android%20Studio-IDE-3DDC84?style=for-the-badge&logo=androidstudio&logoColor=white)
![FERIT Osijek](https://img.shields.io/badge/FERIT-Osijek-005A9C?style=for-the-badge)

This repository contains the laboratory implementations for the **Basics of Web and Mobile Application** course at **FERIT (Faculty of Electrical Engineering, Computer Science and Information Technology Osijek)**.

---

## 📌 Overview

| # | Exercise | Core Concepts | Files |
|---|----------|---------------|-------|
| 01 | **Digital Library Management System** | Kotlin OOP, `data class`, `MutableList`, sorting & filtering | [`Main.kt`](./exercise-01/Main.kt) |
| 02 | **Task List Screen (Static)** | Static Jetpack Compose UI, `Column`, `Row`, `Card`, `Checkbox`, `@Preview` | [`MainActivity.kt`](./exercise-02/MainActivity.kt) · [Preview](./exercise-02/preview.png) |
| 03 | **Task List Screen Extension** | Compose State (`mutableStateOf`), `LazyColumn`, live search, custom theme colors | [`MainActivity.kt`](./exercise-03/MainActivity.kt) · [`Task.kt`](./exercise-03/Task.kt) · [Preview](./exercise-03/preview.png) |
| 04 | **Task Details & Screen Navigation** | `NavHost`, `NavController`, route arguments (`details/{taskId}`), `popBackStack()` | [`MainActivity.kt`](./exercise-04/MainActivity.kt) · [`Navigation.kt`](./exercise-04/Navigation.kt) · [`TaskDetailsScreen.kt`](./exercise-04/TaskDetailsScreen.kt) · [`Task.kt`](./exercise-04/Task.kt) |
| 05 | **Task List & Details Animations** | `Modifier.animateItem()`, `animateColorAsState()`, `tween()`, state-driven transitions | [`MainActivity.kt`](./exercise-05/MainActivity.kt) · [`Navigation.kt`](./exercise-05/Navigation.kt) · [`TaskDetailsScreen.kt`](./exercise-05/TaskDetailsScreen.kt) · [`Task.kt`](./exercise-05/Task.kt) · [Demo](./exercise-05/preview.gif) |

---

## 📁 Repository Structure

```text
basics_of_web_and_mobile_application/
├── README.md
├── exercise-01/
│   └── Main.kt
├── exercise-02/
│   ├── MainActivity.kt
│   └── preview.png
├── exercise-03/
│   ├── MainActivity.kt
│   ├── Task.kt
│   ├── tasklist.png
│   └── preview.png
├── exercise-04/
│   ├── MainActivity.kt
│   ├── Navigation.kt
│   ├── TaskDetailsScreen.kt
│   ├── Task.kt
│   ├── tasklist.png
│   ├── preview_list.png
│   └── preview_details.png
└── exercise-05/
    ├── MainActivity.kt
    ├── Navigation.kt
    ├── TaskDetailsScreen.kt
    ├── Task.kt
    ├── tasklist.png
    └── preview.gif
```

---

## 📚 Exercise 01: Digital Library Management System

A console-based Kotlin application implementing a digital book catalog using object-oriented programming principles ([`exercise-01/Main.kt`](./exercise-01/Main.kt)).

* **`Book` (`data class`):** Encapsulates `title`, `author`, `publication_year`, `number_of_pages`, and `rating`.
* **`LibraryManager` (`class`):** Manages an internal `book_collection` (`MutableList<Book>`) with the following operations:
  * `add_book(book)` — Appends a new `Book` instance to the collection.
  * `remove_book(title)` — Removes matching books from the collection by exact title.
  * `sort_by_year()` — Returns a list of books sorted chronologically from newest to oldest.
  * `sort_by_author(author_name)` — Filters and returns books matching the given author name.
  * `display_collection()` — Prints all books in the collection in a structured table format.

### 🖥️ Program Output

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

## 📱 Exercise 02: Task List Screen (Static UI)

A static Android task list screen built with **Jetpack Compose** and **Material 3** ([`exercise-02/MainActivity.kt`](./exercise-02/MainActivity.kt)).

* **`TaskSummaryHeader(title, remaining, progress)`:** Renders a summary `Card` showing the category title (`Today`), remaining task count (`2 tasks left`), and a continuous `LinearProgressIndicator`.
* **`TaskItem(title, due_date, is_completed)`:** Displays an individual task card with a `Checkbox`, title, due date, and `TextDecoration.LineThrough` styling for completed items.
* **`TaskListScreen()`:** Combines `TaskSummaryHeader` and static `TaskItem` cards inside a vertically spaced `Column`.
* **`TaskListScreenPreview()`:** Android Studio `@Preview` composable for visual verification.

### 📸 Preview

<img src="./exercise-02/preview.png" alt="Exercise 02 Task List Screen Preview" width="270" />

---

## 🚀 Exercise 03: Task List Screen Extension (Dynamic & Interactive)

Extends the static Task List Screen with reactive **Compose State**, interactive item toggling, live search filtering, a `LazyColumn` list, header iconography, and custom card colors ([`exercise-03/MainActivity.kt`](./exercise-03/MainActivity.kt), [`exercise-03/Task.kt`](./exercise-03/Task.kt)).

### 🏗️ UI State & Component Flow

```mermaid
flowchart TD
    DATA["Task.kt (create_tasks - 20 Tasks)"] --> SCREEN["TaskListScreen()"]
    SCREEN --> HEADER["Header Row (tasklist.png + 'My Tasks')"]
    SCREEN --> SUMMARY["TaskSummaryHeader (Live Remaining & Progress)"]
    SCREEN --> SEARCH["OutlinedTextField (query state -> visible_tasks)"]
    SEARCH --> LIST["LazyColumn (key = it.id)"]
    LIST --> ITEM["TaskItem(task) (Click / Checkbox toggles is_done)"]
    ITEM -. Triggers Recomposition .-> SUMMARY
```

### ✨ Key Features

* **`Task` Data Model (`Task.kt`):**
  * `data class Task` with `id`, `title`, `due_date`, and observable `is_done: MutableState<Boolean>`.
  * `create_tasks()` instantiates 20 distinct tasks with varied titles and due dates.
* **Interactive `TaskItem(task)`:**
  * Tapping anywhere on a card or its `Checkbox` toggles `task.is_done.value`, immediately updating the checkbox, strikethrough text, remaining counter, and progress bar.
* **Live Search & `LazyColumn`:**
  * `OutlinedTextField` updates a `query` state variable on every keystroke and filters tasks case-insensitively by title.
  * Filtered tasks are rendered inside a scrollable `LazyColumn` using stable item keys (`key = { it.id }`).
* **Custom Color Palette:**
  * `task_item_color` (`#EAF2FA`) applied to all `TaskItem` cards.
  * `summary_header_color` (`#D0E4F7`) applied to the `TaskSummaryHeader` card.

### 📸 Preview

<img src="./exercise-03/preview.png" alt="Exercise 03 Interactive Search & State Preview" width="270" />

---

## 🧭 Exercise 04: Task Details & Screen Navigation

Extends the application with multi-screen navigation using **Jetpack Compose Navigation** (`androidx.navigation:navigation-compose:2.8.9`), allowing users to open a dedicated details view for any task and navigate back ([`exercise-04/Navigation.kt`](./exercise-04/Navigation.kt), [`exercise-04/TaskDetailsScreen.kt`](./exercise-04/TaskDetailsScreen.kt), [`exercise-04/MainActivity.kt`](./exercise-04/MainActivity.kt)).

### 🔀 Navigation Graph

```mermaid
flowchart LR
    APP["AppNavigation() (rememberNavController + shared tasks)"] --> LIST["Route: 'list' (TaskListScreen)"]
    LIST -- "Click TaskItem card -> navigate('details/{taskId}')" --> DETAILS["Route: 'details/{taskId}' (TaskDetailsScreen)"]
    DETAILS -- "Click 'Back' -> popBackStack()" --> LIST
```

### ✨ Key Features

* **`TaskDetailsScreen(task, on_back)` (`TaskDetailsScreen.kt`):**
  * Displays the `"Task Details"` heading, task title, due date, completion status (`Status: Done` / `Status: Not done`), and `Task ID: {id}`.
  * Anchors a full-width `"Back"` button at the bottom of the screen via `Modifier.weight(1f)`.
* **`AppNavigation()` (`Navigation.kt`):**
  * Instantiates `nav_controller = rememberNavController()` and hoists the shared `tasks` list (`create_tasks()`).
  * Configures a `NavHost` with `"list"` as `startDestination` and `"details/{taskId}"` for task details, resolving the selected `Task` by ID and supporting single-top navigation (`launchSingleTop = true`).
* **Updated `TaskItem(task, on_click)` (`MainActivity.kt`):**
  * Tapping a task card invokes `on_click` to open its details screen, while the `Checkbox` continues to toggle `task.is_done.value` directly.
  * Preserves the search query across navigation using `rememberSaveable`.

### 📸 Previews

<p>
  <img src="./exercise-04/preview_list.png" alt="Exercise 04 Task List Screen" width="260" />
  <img src="./exercise-04/preview_details.png" alt="Exercise 04 Task Details Screen" width="260" />
</p>

---

## ✨ Exercise 05: Task List & Details — Adding Simple Animations

Extends the multi-screen Task List application with smooth, state-driven **Jetpack Compose Animations**, while keeping search filtering, task completion, and screen navigation intact ([`exercise-05/MainActivity.kt`](./exercise-05/MainActivity.kt)).

### 🎬 Animated Features

* **Filtered List Transitions (`Modifier.animateItem()` in `TaskListScreen`):**
  * Each `TaskItem` inside `LazyColumn` uses `Modifier.animateItem()` paired with a stable key (`key = { it.id }`).
  * Typing or clearing the search query smoothly fades removed items out, fades returning items in, and slides remaining cards to their updated positions.
* **Completion Color Transition (`animateColorAsState()` in `TaskItem`):**
  * Animates each card's background color over `400 ms` (`tween(durationMillis = 400)`) based on `task.is_done.value`:
    * Incomplete task: `task_item_color` (`#D8EBFA`)
    * Completed task: `task_item_completed_color` (`#E8ECEF`)

### 🎞️ Demo

<img src="./exercise-05/preview.gif" alt="Exercise 05 Animations Demo" width="270" />

---

## ⚙️ How to Run

1. **Clone the repository:**
   ```bash
   git clone https://github.com/ahmetalperx/basics_of_web_and_mobile_application.git
   cd basics_of_web_and_mobile_application
   ```

2. **Exercise 01 (Kotlin Console):**
   * Open [`exercise-01/Main.kt`](./exercise-01/Main.kt) in [Kotlin Playground](https://play.kotlinlang.org/) or Android Studio / IntelliJ IDEA and execute `main()`.

3. **Exercises 02–05 (Android / Jetpack Compose):**
   * Open the corresponding project in **Android Studio**, allow Gradle sync to complete, and inspect the `@Preview` composables in **Split / Design** mode or launch on an Android emulator/device.
