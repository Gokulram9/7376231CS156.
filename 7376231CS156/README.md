# Stage 2 Notifications UI

This folder contains the Stage 2 React notification frontend implemented as a standalone subdirectory.

## Features

- Responsive React application built with Vite and Material UI
- Supports two pages:
  - **All Notifications** — paginated notification list, type filter, and page controls
  - **Priority Inbox** — top `n` priority notifications, filter by notification type, and real-time refresh
- Differentiates between new and viewed notifications using local storage
- Handles API errors and missing tokens gracefully
- Runs exclusively on `http://localhost:3000`

## Running locally

In the `stage2-app` directory:

```bash
cd stage2-app
npm install
npm run dev
```

Visit `http://localhost:3000` in your browser.

## Notes

- The application expects a valid API token for the protected notification endpoint.
- Enter the token using the info icon in the top-right corner.
- Once the token is set, the app uses the API query parameters `limit`, `page`, and `notification_type`.
- Priority ranking is computed on the frontend by weight (`Placement` > `Result` > `Event`) and recency.
