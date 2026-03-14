# Design Document

## Overview

The personal dashboard is a single-page web application built with vanilla HTML, CSS, and JavaScript. It runs entirely in the browser with no backend, no build tools, and no external dependencies. All state is persisted to `localStorage`. The app must work when opened directly as a `file://` URL.

The dashboard is composed of four independent components rendered on one page:

- **Greeting** — displays current time, date, and a time-of-day message
- **Focus Timer** — 25-minute countdown with start/stop/reset controls
- **To-Do List** — add, edit, complete, and delete tasks
- **Quick Links** — save and open favourite URLs

All logic lives in a single `js/app.js` file; all styles in `css/style.css`.

---

## Architecture

The app follows a simple module pattern inside `app.js`. There is no framework, no virtual DOM, and no build step. Each component owns its own DOM subtree, its own state object, and its own `localStorage` key.

```
index.html
├── css/style.css
└── js/app.js
    ├── Greeting module
    ├── Timer module
    ├── TaskList module
    └── LinkPanel module
```

Each module exposes an `init()` function called once on `DOMContentLoaded`. Modules communicate only through the DOM (e.g., the timer fires a browser `Notification` or updates a DOM element — it does not call into other modules).

```mermaid
graph TD
    HTML[index.html] --> CSS[css/style.css]
    HTML --> JS[js/app.js]
    JS --> G[Greeting.init]
    JS --> T[Timer.init]
    JS --> TL[TaskList.init]
    JS --> LP[LinkPanel.init]
    TL --> LS[(localStorage\ntasks)]
    LP --> LS2[(localStorage\nlinks)]
```

### Data Flow

1. On `DOMContentLoaded`, each module's `init()` reads from `localStorage` and renders its initial state.
2. User interactions trigger event handlers within the relevant module.
3. After any state change, the module serialises its state to `localStorage` and re-renders the affected DOM nodes.

---

## Components and Interfaces

### Greeting

Responsible for displaying time, date, and greeting text.

```
Greeting
  init()          — sets up the DOM, starts the clock interval
  render()        — writes time, date, greeting text to the DOM
  getGreeting(h)  — pure function: hour (0–23) → greeting string
  formatTime(d)   — pure function: Date → "HH:MM"
  formatDate(d)   — pure function: Date → "Weekday, Month DD, YYYY"
```

The clock interval fires every 60 seconds (aligned to the next minute boundary on init to avoid drift).

### Timer

Manages the 25-minute countdown.

```
Timer
  init()          — sets up DOM, binds button events
  start()         — begins setInterval(tick, 1000)
  stop()          — clears the interval
  reset()         — stops, resets remaining to 1500 s, renders
  tick()          — decrements remaining; if 0, stops and notifies
  render()        — writes "MM:SS" to the display element
  notify()        — shows a visible on-page notification banner
```

State: `{ remaining: number, running: boolean }` — held in memory only (timer state is not persisted).

### TaskList

Manages the to-do list.

```
TaskList
  init()          — loads from localStorage, renders all tasks
  addTask(text)   — validates, creates Task object, saves, renders
  editTask(id, text) — validates, updates Task, saves, renders
  deleteTask(id)  — removes Task, saves, renders
  toggleTask(id)  — flips completed flag, saves, renders
  save()          — JSON.stringify(tasks) → localStorage[TASKS_KEY]
  load()          — JSON.parse(localStorage[TASKS_KEY]) → tasks[]
  renderList()    — rebuilds the task list DOM from state
```

### LinkPanel

Manages quick links.

```
LinkPanel
  init()          — loads from localStorage, renders all links
  addLink(label, url) — validates, creates Link object, saves, renders
  deleteLink(id)  — removes Link, saves, renders
  save()          — JSON.stringify(links) → localStorage[LINKS_KEY]
  load()          — JSON.parse(localStorage[LINKS_KEY]) → links[]
  renderList()    — rebuilds the link list DOM from state
```

### Storage Utility

A thin wrapper around `localStorage` that catches `SecurityError` / `QuotaExceededError` and surfaces a warning banner if storage is unavailable.

```
Storage
  isAvailable()   — boolean: can we read/write localStorage?
  get(key)        — returns parsed JSON or null
  set(key, value) — serialises and writes; returns false on error
```

---

## Data Models

### Task

```js
{
  id: string,          // crypto.randomUUID() or Date.now().toString()
  description: string, // non-empty, trimmed
  completed: boolean,  // false on creation
  createdAt: number    // Date.now()
}
```

Stored as a JSON array under the key `"pd_tasks"`.

### Link

```js
{
  id: string,   // crypto.randomUUID() or Date.now().toString()
  label: string, // non-empty, trimmed
  url: string    // non-empty; must pass URL validation
}
```

Stored as a JSON array under the key `"pd_links"`.

### Timer State (in-memory only)

```js
{
  remaining: number, // seconds remaining, 0–1500
  running: boolean
}
```

### URL Validation

A URL is considered valid if it can be parsed by `new URL(value)` without throwing. This accepts `https://`, `http://`, and other schemes. Empty strings are rejected before this check.

---
