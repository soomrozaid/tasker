# Tasker - Minimalistic Todo App

A vanilla JavaScript todo application with AI-powered task suggestions using Claude API.

## Features

- ✅ **Project-based organization** - Group tasks into projects
- 🔗 **Task dependencies** - Set dependencies between tasks with enforcement
- ✨ **AI task suggestions** - Get intelligent task suggestions from Claude AI
- 💾 **Local storage** - All data persists in your browser
- 🎨 **No CSS frameworks** - Pure semantic HTML

## Quick Start

### 1. Install Node.js
If you don't have Node.js installed, download it from [nodejs.org](https://nodejs.org)

### 2. Start the Backend Server

```bash
node server.js
```

You should see:
```
✅ Tasker API server running at http://localhost:3000
   Open index.html in your browser to use the app
```

### 3. Open the App

Simply open `index.html` in your web browser (double-click the file or right-click → Open With → Browser)

## Usage

### Creating a Project with AI Suggestions

1. Enter a project name (e.g., "Build a personal website")
2. Enter a description (e.g., "A portfolio website showcasing my projects")
3. Click **✨ Suggest Tasks** to get AI-generated task suggestions
4. Review and uncheck any tasks you don't want
5. Click **Create Project** to create the project with selected tasks

### Managing Tasks

- **Add Task**: Select a project, enter task text, optionally add dependencies
- **Edit Task**: Click "Edit" to modify text, change project, or update dependencies
- **Complete Task**: Check the checkbox (tasks with incomplete dependencies are disabled)
- **Delete Task**: Click "Delete" to remove a task

### Dependencies

- Add dependencies using the dropdown + "Add Dependency" button
- Dependencies appear as removable chips
- Click the × on a chip to remove a dependency
- Tasks with incomplete dependencies cannot be marked as complete

## Technical Details

- **Frontend**: Single HTML file with vanilla JavaScript
- **Backend**: Simple Node.js HTTP server (for Claude API proxy)
- **AI**: Claude 3.5 Sonnet via Anthropic API
- **Storage**: Browser localStorage

## Files

- `index.html` - Main application (frontend)
- `server.js` - Backend API proxy for Claude
- `CLAUDE.md` - Guidance for Claude Code instances
- `README.md` - This file
