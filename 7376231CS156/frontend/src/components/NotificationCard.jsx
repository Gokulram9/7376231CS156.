import React from 'react';
import { 
  Card, CardContent, Typography, Box, Chip, 
  IconButton, Tooltip, Stack, alpha 
} from '@mui/material';
import ViewedIcon from '@mui/icons-material/CheckCircle';
import NewIcon from '@mui/icons-material/RadioButtonUnchecked';
import PlacementIcon from '@mui/icons-material/School';
import ResultIcon from '@mui/icons-material/EmojiEvents';
import EventIcon from '@mui/icons-material/Event';
import MoreIcon from '@mui/icons-material/MoreVert';
import { formatDistanceToNow } from 'date-fns';

const TYPE_CONFIG = {
  'Placement': {
    color: '#4dabf7',
    icon: <PlacementIcon />,
    label: 'Placement'
  },
  'Result': {
    color: '#ff6b6b',
    icon: <ResultIcon />,
    label: 'Result'
  },
  'Event': {
    color: '#51cf66',
    icon: <EventIcon />,
    label: 'Event'
  }
};

const NotificationCard = ({ notification, isViewed, onMarkViewed }) => {
  const config = TYPE_CONFIG[notification.Type] || { color: '#868e96', icon: <EventIcon />, label: notification.Type };
  
  return (
    <Card 
      sx={{ 
        mb: 2, 
        transition: 'all 0.2s ease',
        position: 'relative',
        cursor: 'pointer',
        '&:hover': {
          transform: 'translateY(-2px)',
          borderColor: alpha(config.color, 0.3),
          backgroundColor: alpha(config.color, 0.02),
        },
        borderLeft: `4px solid ${isViewed ? alpha(config.color, 0.3) : config.color}`,
        opacity: isViewed ? 0.8 : 1
      }}
      onClick={() => !isViewed && onMarkViewed(notification.ID)}
    >
      <CardContent sx={{ py: 2, '&:last-child': { pb: 2 } }}>
        <Stack direction="row" spacing={2} alignItems="center">
          <Box 
            sx={{ 
              p: 1.5, 
              borderRadius: '12px', 
              bgcolor: alpha(config.color, 0.1), 
              color: config.color,
              display: 'flex'
            }}
          >
            {config.icon}
          </Box>
          
          <Box sx={{ flexGrow: 1 }}>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
                {notification.Message}
              </Typography>
              {!isViewed && (
                <Chip 
                  label="NEW" 
                  size="small" 
                  color="primary" 
                  sx={{ height: 16, fontSize: '0.65rem', fontWeight: 900 }} 
                />
              )}
            </Stack>
            
            <Typography variant="body2" color="text.secondary">
              {formatDistanceToNow(new Date(notification.Timestamp), { addSuffix: true })} • {config.label}
            </Typography>
          </Box>

          <Stack direction="row" spacing={1}>
            <Tooltip title={isViewed ? "Already viewed" : "Mark as viewed"}>
              <IconButton 
                size="small" 
                onClick={(e) => {
                  e.stopPropagation();
                  onMarkViewed(notification.ID);
                }}
                disabled={isViewed}
                color={isViewed ? "default" : "primary"}
              >
                {isViewed ? <ViewedIcon fontSize="small" /> : <NewIcon fontSize="small" />}
              </IconButton>
            </Tooltip>
            <IconButton size="small">
              <MoreIcon fontSize="small" />
            </IconButton>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default NotificationCard;
