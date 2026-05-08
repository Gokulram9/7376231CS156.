import React, { useState } from 'react';
import { 
  Box, Typography, Tabs, Tab, Skeleton, 
  Select, MenuItem, FormControl, InputLabel, 
  Stack, Button, Alert, Pagination
} from '@mui/material';
import FilterIcon from '@mui/icons-material/FilterList';
import RefreshIcon from '@mui/icons-material/Refresh';
import DoneIcon from '@mui/icons-material/CheckCircle';
import NotificationCard from './NotificationCard';
import logger from '../services/logger';

const NotificationList = ({ 
  notifications, 
  priorityNotifications, 
  viewedIds, 
  loading, 
  error, 
  filters, 
  setFilters, 
  markAsViewed,
  markAllAsViewed,
  refresh 
}) => {
  const [tab, setTab] = useState(0);

  const handleTypeChange = (event) => {
    logger.info('Changing notification type filter', { type: event.target.value });
    setFilters(prev => ({ ...prev, notification_type: event.target.value, page: 1 }));
  };

  const handlePageChange = (event, value) => {
    setFilters(prev => ({ ...prev, page: value }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentList = tab === 0 ? priorityNotifications : notifications;

  return (
    <Box>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <Tabs 
          value={tab} 
          onChange={(e, v) => setTab(v)}
          sx={{
            '& .MuiTabs-indicator': { height: 3, borderRadius: '3px' }
          }}
        >
          <Tab 
            label={
              <Stack direction="row" spacing={1} alignItems="center">
                <span>Priority Inbox</span>
                <Box 
                  sx={{ 
                    bgcolor: 'secondary.main', 
                    color: 'white', 
                    px: 1, 
                    borderRadius: 1, 
                    fontSize: '0.75rem',
                    fontWeight: 700
                  }}
                >
                  {priorityNotifications.length}
                </Box>
              </Stack>
            } 
          />
          <Tab label="All Notifications" />
        </Tabs>

        <Stack direction="row" spacing={2} alignItems="center">
          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel>Type</InputLabel>
            <Select
              value={filters.notification_type}
              label="Type"
              onChange={handleTypeChange}
            >
              <MenuItem value="All">All Types</MenuItem>
              <MenuItem value="Placement">Placements</MenuItem>
              <MenuItem value="Result">Results</MenuItem>
              <MenuItem value="Event">Events</MenuItem>
            </Select>
          </FormControl>
          
          <Button 
            startIcon={<RefreshIcon />} 
            variant="outlined" 
            size="small"
            onClick={refresh}
            disabled={loading}
          >
            Refresh
          </Button>
          
          <Button 
            startIcon={<DoneIcon />} 
            variant="contained" 
            size="small"
            onClick={markAllAsViewed}
            disabled={loading || notifications.length === 0}
          >
            Mark All Read
          </Button>
        </Stack>
      </Stack>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {loading ? (
        <Box>
          {[1, 2, 3, 4, 5].map(i => (
            <Skeleton key={i} variant="rounded" height={80} sx={{ mb: 2, borderRadius: 3 }} />
          ))}
        </Box>
      ) : currentList.length === 0 ? (
        <Box sx={{ py: 10, textAlign: 'center', opacity: 0.5 }}>
          <Typography variant="h6">No notifications found</Typography>
          <Typography variant="body2">Try changing your filters or refreshing</Typography>
        </Box>
      ) : (
        <Box>
          {tab === 0 && (
            <Typography variant="body2" sx={{ mb: 2, opacity: 0.7 }}>
              Showing top 10 most important unread notifications based on type and recency.
            </Typography>
          )}
          {currentList.map(n => (
            <NotificationCard 
              key={n.ID} 
              notification={n} 
              isViewed={viewedIds.includes(n.ID)}
              onMarkViewed={markAsViewed}
            />
          ))}
          
          {tab === 1 && notifications.length > 0 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
              <Pagination 
                count={10} // Mocking total pages since API doesn't provide it easily
                page={filters.page} 
                onChange={handlePageChange}
                color="primary"
              />
            </Box>
          )}
        </Box>
      )}
    </Box>
  );
};

export default NotificationList;
