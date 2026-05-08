# Stage 1

## Priority Inbox Implementation

This repository includes a working priority inbox implementation in `stage1-priority-inbox.js`.

### Approach

- Priority is determined by a combination of notification type and recency.
- Notification types are ranked by weight:
  - `Placement` → highest priority
  - `Result` → medium priority
  - `Event` → lowest priority
- Within the same priority weight, newer notifications appear before older ones.

### How it works

- The script fetches notifications from the protected API at:
  `http://4.224.186.213/evaluation-service/notifications`
- It accepts an authorization token from the environment variable `NOTIF_API_TOKEN` or `NOTIF_AUTH_TOKEN`.
- The top `n` notifications are selected using a min-heap of capacity `n`.
- This keeps memory and processing efficient for streaming or incremental updates.

### Efficient maintenance for new notifications

To maintain the top `n` notifications as new items arrive:

- Use a min-heap of size `n` keyed by the current priority comparator.
- For each new notification:
  1. If the heap has fewer than `n` items, add it.
  2. Otherwise, compare it with the root (lowest-ranked item in the heap).
  3. If the new notification is higher priority, replace the root with the new one.
- This is `O(log n)` per incoming notification, which scales well for a live stream.

### Running the script

1. Set your authorization token:

```bash
export NOTIF_API_TOKEN="your-token-here"
```

2. Run the script with a desired top-N value:

```bash
node stage1-priority-inbox.js 15
```

3. The script writes the resulting notifications to `top-notifications.json`.

### Notes

- The implementation does not hard-code notifications.
- It is built to work with the provided API and can be adapted to any protected header format.
- If the API returns a JSON object with a `notifications` array, the script uses that. Otherwise, it uses the top-level returned data.
