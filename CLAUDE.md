# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Tasker is a minimalistic vanilla JavaScript todo application with no CSS framework dependencies. The entire application is contained in a single `index.html` file with inline JavaScript.

## Architecture

### Single-File Structure
All HTML, JavaScript, and minimal inline styling are contained in `index.html`. This is intentional - the project uses semantic HTML for organization instead of CSS.

### Data Model
The application manages two main entities stored in localStorage:

**Projects** (localStorage key: `'projects'`)
```javascript
{
  id: Number,        // Timestamp-based unique ID
  name: String       // Project name
}
```

**Tasks** (localStorage key: `'tasks'`)
```javascript
{
  id: Number,          // Timestamp-based unique ID
  text: String,        // Task description
  projectId: Number,   // Reference to parent project
  completed: Boolean,  // Completion status
  dependencies: Array  // Array of task IDs this task depends on
}
```

### Key Features & Implementation

**1. Project Grouping**
- Tasks must belong to a project
- Filter view by project using the "View Project" dropdown
- When viewing "All Projects", tasks display with `[Project Name]` prefix

**2. Task Dependencies**
- Uses a chip-based UI for adding/removing dependencies
- Dependencies are enforced: tasks with incomplete dependencies have disabled checkboxes
- Only incomplete tasks can be dependencies
- Circular dependencies are prevented by excluding the current task from its own dependency list

**3. Inline Editing**
- Click "Edit" to modify task text, project, and dependencies
- Edit interface replaces the task item inline with form controls
- Dependencies use the same chip-based UI as task creation

### State Management

Global state variables:
- `tasks` - Array of all tasks
- `projects` - Array of all projects
- `currentProjectId` - Currently selected project filter (empty string = "All Projects")
- `currentDependencies` - Temporary array tracking dependencies being added to a new task

### Rendering Functions

The app uses a re-render pattern where state changes trigger complete UI updates:

- `renderProjects()` - Updates project dropdowns across the UI
- `renderTasks()` - Renders filtered task list and updates dependency dropdown
- `renderDependenciesDropdown(excludeTaskId, excludeList)` - Populates dependency selector with available tasks
- `renderDependencyChips(dependencies, container, onRemove)` - Creates removable chip UI for dependencies

### Development Guidelines

**No CSS Framework**
- Use semantic HTML elements (`<fieldset>`, `<legend>`, `<label>`) for structure
- Minimal inline styles only where necessary (e.g., dependency chips)
- Browser default styling provides organization

**Dependency Management UX**
- Single-select dropdown + "Add Dependency" button pattern (not multi-select)
- Visual chips with × button for removal
- Real-time filtering to exclude already-selected dependencies

**Data Persistence**
- All changes immediately save to localStorage
- Call `saveTasks()` or `saveProjects()` after mutations
- Load data on page load with `loadData()`

**Task Completion Enforcement**
- `areDependenciesMet(task)` validates all dependencies are completed
- Alert users if they try to complete a task with pending dependencies
- Disable checkboxes visually when dependencies aren't met

## Running the Application

Simply open `index.html` in any modern web browser. No build process, bundler, or development server required.
