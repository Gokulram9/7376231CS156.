import logger from '../services/logger';

const TYPE_WEIGHTS = {
  'Placement': 3,
  'Result': 2,
  'Event': 1
};

/**
 * Calculates priority score for a notification.
 * Priority = weight (Placement > Result > Event) and recency.
 */
export const sortNotificationsByPriority = (notifications) => {
  logger.info('Sorting notifications by priority', { count: notifications.length });
  
  return [...notifications].sort((a, b) => {
    const weightA = TYPE_WEIGHTS[a.Type] || 0;
    const weightB = TYPE_WEIGHTS[b.Type] || 0;

    if (weightA !== weightB) {
      return weightB - weightA; // Higher weight first
    }

    // If same weight, sort by timestamp (recency)
    return new Date(b.Timestamp) - new Date(a.Timestamp);
  });
};

/**
 * Filters notifications by type.
 */
export const filterNotifications = (notifications, type) => {
  if (!type || type === 'All') return notifications;
  logger.info(`Filtering notifications by type: ${type}`);
  return notifications.filter(n => n.Type === type);
};
