# Technical Design

## Architecture

The OpenClaw Sentinel-Todo is a client-side React application built with Vite and Tailwind CSS.

### Components

- `App.jsx`: The root and only component. It contains:
  - State management for `todos` array and `input` string.
  - Integration with `localStorage` for data persistence.
  - UI layout and Tailwind styling for the list.

### State Management

- `todos`: An array of objects containing `id` (string timestamp), `text` (string), and `completed` (boolean).
- `input`: A controlled string for the form text input.
- `useEffect`: Triggers when `todos` changes to persist the JSON stringified data to `localStorage`.

### Persistence

The application initializes its `todos` state lazily by attempting to parse `localStorage.getItem('todos')`. If the payload is corrupted, it safely catches the error, clears the corrupted data, and falls back to an empty array.