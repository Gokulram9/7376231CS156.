import { useState, useEffect, useCallback, useMemo } from 'react';
import { fetchNotifications } from '../services/api';
import logger from '../services/logger';
import { sortNotificationsByPriority } from '../utils/priority';

const VIEWED_KEY = 'affordmed_viewed_notifications';

export const useNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [viewedIds, setViewedIds] = useState(() => {
    const saved = localStorage.getItem(VIEWED_KEY);
    return saved ? JSON.parse(saved) : [];
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    limit: 50,
    page: 1,
    notification_type: 'All'
  });

  const loadNotifications = useCallback(async () => {
    setLoading(true);
    setError(null);
    logger.info('Loading notifications in hook', filters);

    try {
      const apiParams = { ...filters };
      if (apiParams.notification_type === 'All') delete apiParams.notification_type;
      
      const data = await fetchNotifications(apiParams);
      setNotifications(data);
      logger.success('Notifications loaded successfully in hook');
    } catch (err) {
      setError('Could not load notifications. Please try again later.');
      logger.error('Error loading notifications in hook', { error: err.message });
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadNotifications();
  }, [loadNotifications]);

  const markAsViewed = useCallback((id) => {
    setViewedIds((prev) => {
      if (prev.includes(id)) return prev;
      const newViewed = [...prev, id];
      localStorage.setItem(VIEWED_KEY, JSON.stringify(newViewed));
      logger.info(`Notification marked as viewed: ${id}`);
      return newViewed;
    });
  }, []);

  const markAllAsViewed = useCallback(() => {
    const allIds = notifications.map(n => n.ID);
    setViewedIds(allIds);
    localStorage.setItem(VIEWED_KEY, JSON.stringify(allIds));
    logger.info('All current notifications marked as viewed');
  }, [notifications]);

  const priorityNotifications = useMemo(() => {
    // Return top 'n' most important unread notifications
    const unread = notifications.filter(n => !viewedIds.includes(n.ID));
    return sortNotificationsByPriority(unread).slice(0, 10); // Default to top 10 as per Stage 1
  }, [notifications, viewedIds]);

  return {
    notifications,
    viewedIds,
    loading,
    error,
    filters,
    setFilters,
    markAsViewed,
    markAllAsViewed,
    priorityNotifications,
    refresh: loadNotifications
  };
};
