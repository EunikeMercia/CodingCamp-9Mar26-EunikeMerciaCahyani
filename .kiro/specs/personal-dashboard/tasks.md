# Implementation Plan: Personal Dashboard

## Overview

Build a single-page personal dashboard using vanilla HTML, CSS, and JavaScript. No build tools, no frameworks, no backend. All state persisted to `localStorage`. Openable as a `file://` URL.

## Tasks

- [x] 1. Set up project structure and base HTML
  - Create `index.html` with semantic layout sections for all four components (Greeting, Timer, Task List, Quick Links)
  - Create empty `css/style.css` and `js/app.js` files
  - Link stylesheet and script in `index.html`
  - Add basic HTML structure with proper semantic elements and IDs for each component
  - _Requirements: 8.1, 8.2, 8.3, 9.3_

- [x] 2. Implement Storage utility and error handling
  - [x] 2.1 Write the `Storage` module in `app.js`
    - Implement `isAvailable()`, `get(key)`, `set(key, value)` with try/catch for `SecurityError` and `QuotaExceededError`
    - Show a warning banner in the DOM when storage is unavailable
    - Handle JSON parsing errors gracefully
    - _Requirements: 7.1, 7.2, 7.3_
  - [ ]* 2.2 Write property test for Storage error handling
    - **Property 1: Storage.get returns null for missing keys and invalid JSON**
    - **Validates: Requirements 7.3**

- [x] 3. Implement Greeting component with time management
  - [x] 3.1 Implement core Greeting module functions
    - Write `getGreeting(h)` function that maps hour ranges (5-11: morning, 12-17: afternoon, 18-21: evening, 22-4: night)
    - Write `formatTime(d)` function that returns "HH:MM" format
    - Write `formatDate(d)` function that returns "Weekday, Month DD, YYYY" format
    - _Requirements: 1.3, 1.4, 1.5, 1.6, 1.1, 1.2_
  - [ ]* 3.2 Write property tests for Greeting time functions
    - **Property 2: getGreeting covers all 24 hours with correct mappings**
    - **Validates: Requirements 1.3, 1.4, 1.5, 1.6**
    - **Property 3: formatTime always produces valid HH:MM pattern**
    - **Validates: Requirements 1.1**
  - [x] 3.3 Implement Greeting display and clock interval
    - Write `init()` and `render()` functions
    - Set up clock interval that fires every 60 seconds, aligned to next minute boundary
    - Update DOM elements with current time, date, and greeting
    - _Requirements: 1.1, 1.2_

- [x] 4. Implement Focus Timer component with controls
  - [x] 4.1 Implement Timer state management and core functions
    - Write Timer module with state: `{ remaining: 1500, running: false }`
    - Implement `tick()` function that decrements remaining and stops at 0
    - Implement `render()` function that displays time in "MM:SS" format
    - _Requirements: 2.1, 2.6_
  - [x] 4.2 Implement Timer controls and notification
    - Write `start()`, `stop()`, `reset()` functions
    - Bind button events in `init()` function
    - Implement `notify()` function that shows visible on-page notification banner
    - _Requirements: 2.2, 2.3, 2.4, 2.5, 2.7_
  - [ ]* 4.3 Write property test for Timer boundary conditions
    - **Property 4: Timer remaining never goes below 0 and stops automatically**
    - **Validates: Requirements 2.6, 2.7**

- [x] 5. Implement Task List data model and persistence
  - [x] 5.1 Define Task data model and implement storage functions
    - Define Task shape: `{ id, description, completed, createdAt }`
    - Implement `TaskList.save()` and `TaskList.load()` using `"pd_tasks"` localStorage key
    - Use `Storage.get` / `Storage.set` with proper error handling
    - _Requirements: 3.4, 3.5, 7.1_
  - [x] 5.2 Implement task creation and validation
    - Write `TaskList.addTask(text)` with non-empty text validation
    - Generate unique IDs using `crypto.randomUUID()` or `Date.now().toString()`
    - Keep input focused when empty text is submitted
    - Implement `TaskList.renderList()` to rebuild DOM from state
    - _Requirements: 3.1, 3.2, 3.3_
  - [ ]* 5.3 Write property test for task validation
    - **Property 5: addTask with empty or whitespace-only strings never increases task count**
    - **Validates: Requirements 3.3**

- [ ] 6. Implement Task List editing and completion features
  - [x] 6.1 Implement task editing functionality
    - Write `TaskList.editTask(id, text)` with inline editing
    - Replace task display with editable input pre-filled with current description
    - Update description on non-empty confirm, discard changes on empty confirm
    - _Requirements: 4.1, 4.2, 4.3_
  - [x] 6.2 Implement task completion and deletion
    - Write `TaskList.toggleTask(id)` to flip completed flag
    - Apply visual distinction to completed tasks
    - Write `TaskList.deleteTask(id)` to remove tasks
    - _Requirements: 4.4, 4.5_
  - [ ]* 6.3 Write unit tests for task operations
    - Test edit with empty value discards changes
    - Test toggle correctly flips completion state
    - Test delete removes task from list and storage
    - _Requirements: 4.2, 4.3, 4.4, 4.5_

- [ ] 7. Checkpoint — Ensure core functionality works
  - Ensure all tests pass, ask the user if questions arise.

- [x] 8. Implement Quick Links data model and persistence
  - [x] 8.1 Define Link data model and implement storage functions
    - Define Link shape: `{ id, label, url }`
    - Implement `LinkPanel.save()` and `LinkPanel.load()` using `"pd_links"` localStorage key
    - Use `Storage.get` / `Storage.set` with proper error handling
    - _Requirements: 5.5, 5.6, 7.2_
  - [x] 8.2 Implement link creation with validation
    - Write `LinkPanel.addLink(label, url)` with validation for non-empty label and URL
    - Validate URLs using `new URL(value)` constructor
    - Implement `LinkPanel.renderList()` to create clickable buttons that open in new tabs
    - _Requirements: 5.1, 5.2, 5.3, 5.4_
  - [ ]* 8.3 Write property test for URL validation
    - **Property 6: addLink rejects any input where new URL(url) constructor throws**
    - **Validates: Requirements 5.2, 5.3**

- [x] 9. Implement Quick Links deletion and complete functionality
  - [x] 9.1 Implement link deletion
    - Write `LinkPanel.deleteLink(id)` to remove links from array and storage
    - Re-render list after deletion
    - _Requirements: 6.1_

- [x] 10. Apply CSS layout and visual design
  - [x] 10.1 Create responsive layout for all components
    - Write `css/style.css` to lay out all four components on a single page
    - Ensure layout fits within 1280×800 viewport without scrolling
    - Use CSS Grid or Flexbox for responsive component arrangement
    - _Requirements: 8.1_
  - [x] 10.2 Apply typography and visual styling
    - Set body font size to at least 14px for readability
    - Ensure sufficient colour contrast between text and background
    - Style completed tasks with visual distinction (strikethrough, muted colour)
    - Style timer notification banner and storage warning banner
    - _Requirements: 8.4, 8.5_

- [-] 11. Wire modules together and ensure browser compatibility
  - [x] 11.1 Initialize all modules and validate integration
    - Call each module's `init()` inside a single `DOMContentLoaded` listener in `app.js`
    - Initialize modules in order: Storage check → Greeting → Timer → TaskList → LinkPanel
    - Test that app works when opened as `file://` URL
    - _Requirements: 8.3, 9.1, 9.2, 9.3_
  - [ ]* 11.2 Write integration tests for module initialization
    - Verify each `init()` runs without throwing errors
    - Verify `localStorage` round-trip functionality for tasks and links
    - Test cross-browser compatibility in Chrome, Firefox, Edge, Safari
    - _Requirements: 3.4, 3.5, 5.5, 5.6, 9.1_

- [ ] 12. Final checkpoint — Complete testing and validation
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for a faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation
- Property tests validate universal correctness properties
- Unit tests validate specific examples and edge cases
