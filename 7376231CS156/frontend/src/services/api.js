import axios from 'axios';
import logger from './logger';

const API_BASE_URL = 'http://4.224.186.213/evaluation-service';

/**
 * Fetch notifications with optional query parameters.
 * @param {Object} params - Query parameters (limit, page, notification_type)
 */
export const fetchNotifications = async (params = {}) => {
  logger.info('Fetching notifications from API', params);
  
  try {
    const response = await axios.get(`${API_BASE_URL}/notifications`, { params });
    
    if (response.status === 200) {
      const data = response.data.notifications || [];
      logger.success(`Successfully fetched ${data.length} notifications`);
      return data;
    }
    
    throw new Error(`Unexpected status code: ${response.status}`);
  } catch (error) {
    logger.error('Failed to fetch notifications', {
      message: error.message,
      stack: error.stack,
      url: error.config?.url
    });
    throw error;
  }
};
