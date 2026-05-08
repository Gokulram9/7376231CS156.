# Notification System Design - Stage 1

## Overview
This document outlines the approach taken to implement the Priority Inbox and Notification management system for the Campus Notifications application.

## Priority Calculation Approach
The priority of a notification is determined by two primary factors:
1.  **Type Weight**: `Placement` notifications carry the highest importance, followed by `Result` notifications, and finally `Event` notifications.
    *   `Placement`: Weight 3
    *   `Result`: Weight 2
    *   `Event`: Weight 1
2.  **Recency**: Within the same weight class, notifications are sorted by their timestamp in descending order (most recent first).

**Algorithm:**
```javascript
Score = (TypeWeight * 10^12) + TimestampUnix
```
This ensures that any notification of a higher weight always outranks any notification of a lower weight, regardless of how recent the lower-weight notification is.

## Efficient Maintenance of Top 10
To maintain the Top 10 efficiently as new notifications arrive:
1.  **Frontend State**: The application uses a custom React hook `useNotifications` that maintains an internal state of fetched notifications.
2.  **Memoized Computation**: We use `useMemo` to compute the Priority list only when the base notification set or the "viewed" status changes.
3.  **Client-Side Status**: Since the API is stateless regarding user read status, we maintain a `viewedIds` set in `localStorage`.
4.  **Sorting**: When new notifications are fetched, they are merged into the state, and the priority filter is re-applied to select the top 10 unread items.

## Implementation Details
- **Tech Stack**: React 18, Vite, Material UI.
- **Persistence**: `localStorage` is used to persist viewed notifications across sessions.
- **Logging**: A custom `LoggingService` was implemented to track application behavior without relying on native `console.log`.

## Scaling Considerations
- For a high volume of notifications, we implement server-side filtering using the `limit`, `page`, and `notification_type` query parameters provided by the API.
- The "Priority Inbox" specifically fetches a larger buffer and filters down to the top 10 on the client to ensure the best UX for identifying "Unread" priority items.
