# Requirements Document

## Introduction

A personal dashboard web app built with vanilla HTML, CSS, and JavaScript. It runs entirely in the browser with no backend, using Local Storage for persistence. The dashboard provides a greeting with current time and date, a focus timer, a to-do list, and a quick links panel — all in a clean, minimal interface.

## Glossary

- **Dashboard**: The single-page web application rendered in the browser.
- **Timer**: The focus countdown timer component set to 25 minutes.
- **Task**: A to-do item with a text description and a completion state.
- **Task_List**: The component that manages and displays all Tasks.
- **Link**: A saved quick-access entry consisting of a label and a URL.
- **Link_Panel**: The component that manages and displays all Links.
- **Local_Storage**: The browser's `localStorage` API used for client-side persistence.
- **Greeting**: The component that displays the current time, date, and a time-of-day message.

---

## Requirements

### Requirement 1: Greeting Display

**User Story:** As a user, I want to see the current time, date, and a contextual greeting, so that I have an at-a-glance sense of the moment when I open the dashboard.

#### Acceptance Criteria

1. THE Greeting SHALL display the current time in HH:MM format, updated every minute.
2. THE Greeting SHALL display the current date in a human-readable format (e.g., "Monday, July 14, 2025").
3. WHEN the current hour is between 05:00 and 11:59, THE Greeting SHALL display "Good morning".
4. WHEN the current hour is between 12:00 and 17:59, THE Greeting SHALL display "Good afternoon".
5. WHEN the current hour is between 18:00 and 21:59, THE Greeting SHALL display "Good evening".
6. WHEN the current hour is between 22:00 and 04:59, THE Greeting SHALL display "Good night".

---

### Requirement 2: Focus Timer

**User Story:** As a user, I want a 25-minute countdown timer with start, stop, and reset controls, so that I can time focused work sessions.

#### Acceptance Criteria

1. THE Timer SHALL initialise at 25:00 (twenty-five minutes, zero seconds) on page load.
2. WHEN the user activates the start control, THE Timer SHALL begin counting down one second at a time.
3. WHILE the Timer is counting down, THE Timer SHALL update the displayed time every second.
4. WHEN the user activates the stop control, THE Timer SHALL pause the countdown at the current value.
5. WHEN the user activates the reset control, THE Timer SHALL return to 25:00 and stop counting.
6. WHEN the countdown reaches 00:00, THE Timer SHALL stop automatically.
7. IF the Timer reaches 00:00, THEN THE Dashboard SHALL display a visible notification to the user.

---

### Requirement 3: To-Do List — Add and Display Tasks

**User Story:** As a user, I want to add tasks and see them listed, so that I can track what I need to do.

#### Acceptance Criteria

1. THE Task_List SHALL provide an input field and a submit control for adding new Tasks.
2. WHEN the user submits a non-empty task description, THE Task_List SHALL add the Task to the list and display it.
3. IF the user submits an empty task description, THEN THE Task_List SHALL not add a Task and SHALL keep the input field focused.
4. THE Task_List SHALL persist all Tasks to Local_Storage after every add, edit, delete, or completion-state change.
5. WHEN the Dashboard loads, THE Task_List SHALL restore all previously saved Tasks from Local_Storage.

---

### Requirement 4: To-Do List — Edit, Complete, and Delete Tasks

**User Story:** As a user, I want to edit, mark as done, and delete tasks, so that I can keep my list accurate and up to date.

#### Acceptance Criteria

1. WHEN the user activates the edit control on a Task, THE Task_List SHALL replace the task display with an editable input pre-filled with the current description.
2. WHEN the user confirms an edit with a non-empty value, THE Task_List SHALL update the Task description and return to display mode.
3. IF the user confirms an edit with an empty value, THEN THE Task_List SHALL discard the change and return to display mode with the original description.
4. WHEN the user activates the complete control on a Task, THE Task_List SHALL toggle the Task's completion state and apply a visual distinction to completed Tasks.
5. WHEN the user activates the delete control on a Task, THE Task_List SHALL remove the Task from the list and from Local_Storage.

---

### Requirement 5: Quick Links — Add and Display Links

**User Story:** As a user, I want to save favourite website links and open them with one click, so that I can navigate to frequently visited sites quickly.

#### Acceptance Criteria

1. THE Link_Panel SHALL provide input fields for a label and a URL, and a submit control for adding new Links.
2. WHEN the user submits a Link with a non-empty label and a valid URL, THE Link_Panel SHALL add the Link and display it as a clickable button.
3. IF the user submits a Link with an empty label or an empty URL, THEN THE Link_Panel SHALL not add the Link.
4. WHEN the user activates a Link button, THE Dashboard SHALL open the associated URL in a new browser tab.
5. THE Link_Panel SHALL persist all Links to Local_Storage after every add or delete.
6. WHEN the Dashboard loads, THE Link_Panel SHALL restore all previously saved Links from Local_Storage.

---

### Requirement 6: Quick Links — Delete Links

**User Story:** As a user, I want to remove saved links I no longer need, so that the link panel stays relevant.

#### Acceptance Criteria

1. WHEN the user activates the delete control on a Link, THE Link_Panel SHALL remove the Link from the panel and from Local_Storage.

---

### Requirement 7: Data Persistence and Storage

**User Story:** As a user, I want my tasks and links to survive page refreshes, so that I don't lose my data between sessions.

#### Acceptance Criteria

1. THE Dashboard SHALL store Task data under a dedicated Local_Storage key.
2. THE Dashboard SHALL store Link data under a separate dedicated Local_Storage key.
3. IF Local_Storage is unavailable, THEN THE Dashboard SHALL display a warning message and continue operating without persistence.

---

### Requirement 8: Layout and Visual Design

**User Story:** As a user, I want a clean, readable interface with a clear visual hierarchy, so that I can use the dashboard comfortably without distraction.

#### Acceptance Criteria

1. THE Dashboard SHALL render all four components (Greeting, Timer, Task_List, Link_Panel) on a single page without requiring scrolling on a 1280×800 viewport.
2. THE Dashboard SHALL use a single CSS file located at `css/style.css`.
3. THE Dashboard SHALL use a single JavaScript file located at `js/app.js`.
4. THE Dashboard SHALL use a legible font size of at least 14px for body text.
5. THE Dashboard SHALL provide sufficient colour contrast between text and background to be readable in normal lighting conditions.

---

### Requirement 9: Browser Compatibility

**User Story:** As a user, I want the dashboard to work in any modern browser, so that I'm not locked into a specific environment.

#### Acceptance Criteria

1. THE Dashboard SHALL function correctly in the current stable releases of Chrome, Firefox, Edge, and Safari.
2. THE Dashboard SHALL use only standard HTML, CSS, and vanilla JavaScript with no external frameworks or libraries.
3. THE Dashboard SHALL be openable as a local file (via `file://` protocol) without requiring a web server.
