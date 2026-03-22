# Task Tracker

a simple task management app built with React and TypeScript. Add, edit, complete, and filter tasks — all saved locally in your browser.

<img width="1919" height="826" alt="image" src="https://github.com/user-attachments/assets/7f8b0fe2-4a02-49e9-be9f-a60d947ff578" />


## Features

- **Add tasks** — type and press Enter or click Add
- **Complete tasks** — click the circle to toggle done/undone
- **Edit tasks** — pencil icon to rename inline
- **Delete tasks** — trash icon to remove
- **Filter view** — switch between All, Completed, and Incomplete
- **Persistent storage** — tasks survive page refreshes via `localStorage`

## Tech Stack

- [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/) 
- [Lucide React](https://lucide.dev/) for icons

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start the dev server

```bash
npm run dev
```

## Project Structure

```
src/
├── App.tsx       # Main TaskTracker component
├── App.css       # All styles
└── main.tsx      # React entry point
```

## Notes

- Tasks are stored under the key `tasktracker_tasks` in `localStorage`.
- To reset all tasks, run `localStorage.removeItem("tasktracker_tasks")` in the browser console.
