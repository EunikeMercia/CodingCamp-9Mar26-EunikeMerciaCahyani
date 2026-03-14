# Implementation Plan: Dashboard Enhancements

## Overview

This implementation plan adds three enhancement features to the existing personal dashboard: Light/Dark Mode Toggle, Customizable Pomodoro Timer Duration, and Task List Sorting. The enhancements integrate with the existing vanilla JavaScript architecture while maintaining localStorage persistence and the single-page layout.

## Tasks

- [ ] 1. Implement Light/Dark Mode Toggle
  - [ ] 1.1 Add theme toggle UI component to HTML structure
    - Add theme toggle button to the greeting section
    - Include appropriate accessibility attributes (aria-label, role)
    - _Requirements: 1.1, 5.1_
  
  - [ ] 1.2 Create Theme module in JavaScript
    - Implement theme state management and localStorage persistence
    - Add methods for switching themes and loading saved preferences
    - Use "dashboard-theme" localStorage key as specified
    - _Requirements: 1.5, 1.6, 1.7, 4.1_
  
  - [ ] 1.3 Add dark theme CSS variables and styles
    - Define CSS custom properties for light and dark color schemes
    - Apply theme styles to all existing components (greeting, timer, tasks, links)
    - Ensure proper contrast and readability in both themes
    - _Requirements: 1.3, 1.4, 5.5_
  
  - [ ] 1.4 Wire theme toggle functionality
    - Connect theme toggle button to Theme module methods
    - Implement immediate theme switching on user interaction
    - Initialize theme on page load from localStorage
    - _Requirements: 1.2, 1.6_

- [ ] 2. Implement Customizable Pomodoro Timer Duration
  - [ ] 2.1 Add timer settings UI component
    - Add duration input field near existing timer controls
    - Include validation for 1-120 minute range
    - Add clear labeling and user-friendly formatting
    - _Requirements: 2.1, 2.2, 5.2_
  
  - [ ] 2.2 Enhance Timer module with custom duration support
    - Add duration persistence using "dashboard-timer-duration" localStorage key
    - Modify timer initialization to use custom duration
    - Update reset functionality to use custom duration instead of hardcoded 25 minutes
    - _Requirements: 2.3, 2.5, 2.6, 2.7, 2.8, 4.2_
  
  - [ ] 2.3 Update timer display for custom durations
    - Ensure MM:SS format works correctly for all duration ranges (1-120 minutes)
    - Update timer display initialization and reset behavior
    - _Requirements: 2.4_

- [ ] 3. Implement Task List Sorting
  - [ ] 3.1 Add task sorting UI component
    - Add dropdown or button group with sorting options above task list
    - Include options: "Creation Order", "Alphabetical", "Completed First", "Incomplete First"
    - Position component within existing task list section
    - _Requirements: 3.1, 5.3_
  
  - [ ] 3.2 Enhance TaskList module with sorting functionality
    - Add sorting methods for each sort criteria
    - Implement sort persistence using "dashboard-task-sort" localStorage key
    - Maintain sort order when tasks are added, edited, or completion status changes
    - _Requirements: 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9, 4.3_
  
  - [ ] 3.3 Wire task sorting controls
    - Connect sorting UI to TaskList sorting methods
    - Initialize sort order on page load from localStorage
    - Update task display when sort criteria changes
    - _Requirements: 3.7, 3.8_

- [ ] 4. Checkpoint - Test core functionality
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 5. Enhance data persistence and error handling
  - [ ] 5.1 Add localStorage availability checks for new features
    - Extend Storage.showWarningIfUnavailable() to cover new preference keys
    - Ensure graceful degradation when localStorage is unavailable
    - _Requirements: 4.4_
  
  - [ ] 5.2 Verify backward compatibility
    - Test that existing task and link data storage continues to work
    - Ensure new features don't interfere with existing localStorage usage
    - _Requirements: 4.5, 5.7_

- [ ] 6. Integration and layout optimization
  - [ ] 6.1 Optimize component positioning and layout
    - Ensure all new UI components fit within 1280×800 viewport without scrolling
    - Adjust CSS grid layout if necessary to accommodate new controls
    - Maintain clean, intuitive interface design
    - _Requirements: 5.4_
  
  - [ ] 6.2 Initialize enhanced features in main application
    - Add Theme.init() call to DOMContentLoaded event handler
    - Ensure proper initialization order for all enhanced modules
    - Verify all existing functionality remains intact
    - _Requirements: 5.7_

- [ ] 7. Final checkpoint - Complete integration testing
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- All enhancements use vanilla JavaScript to maintain consistency with existing architecture
- New features integrate with existing localStorage-based persistence system
- UI components are positioned to maintain the clean, single-page layout
- Each task references specific requirements for traceability
- Implementation maintains backward compatibility with existing data