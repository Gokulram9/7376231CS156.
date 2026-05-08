import React from 'react';
import { 
  AppBar, Toolbar, Typography, Drawer, List, ListItem, 
  ListItemIcon, ListItemText, ListItemButton, Box, Badge,
  Divider, IconButton, Avatar
} from '@mui/material';
import NotificationsIcon from '@mui/icons-material/Notifications';
import PriorityIcon from '@mui/icons-material/Star';
import SettingsIcon from '@mui/icons-material/Settings';
import DashboardIcon from '@mui/icons-material/Dashboard';
import HistoryIcon from '@mui/icons-material/History';

const drawerWidth = 260;

const Layout = ({ children, priorityNotifications }) => {
  return (
    <Box sx={{ display: 'flex', width: '100%' }}>
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: { 
            width: drawerWidth, 
            boxSizing: 'border-box',
            backgroundColor: 'background.paper',
            borderRight: '1px solid rgba(255, 255, 255, 0.05)'
          },
        }}
      >
        <Toolbar sx={{ my: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Avatar 
              sx={{ bgcolor: 'primary.main', width: 32, height: 32 }}
              src="/logo.png" // Placeholder
            >
              A
            </Avatar>
            <Typography variant="h6" sx={{ fontWeight: 800, color: 'primary.main' }}>
              AffordMed
            </Typography>
          </Box>
        </Toolbar>
        
        <Box sx={{ overflow: 'auto', px: 2 }}>
          <List>
            <ListItem disablePadding>
              <ListItemButton selected>
                <ListItemIcon><DashboardIcon /></ListItemIcon>
                <ListItemText primary="Overview" />
              </ListItemButton>
            </ListItem>
            
            <ListItem disablePadding>
              <ListItemButton>
                <ListItemIcon>
                  <Badge badgeContent={priorityNotifications.length} color="secondary">
                    <PriorityIcon />
                  </Badge>
                </ListItemIcon>
                <ListItemText primary="Priority Inbox" />
              </ListItemButton>
            </ListItem>

            <ListItem disablePadding>
              <ListItemButton>
                <ListItemIcon><NotificationsIcon /></ListItemIcon>
                <ListItemText primary="All Notifications" />
              </ListItemButton>
            </ListItem>
          </List>
          
          <Divider sx={{ my: 2 }} />
          
          <Typography variant="overline" sx={{ px: 2, opacity: 0.5 }}>
            Settings
          </Typography>
          
          <List>
            <ListItem disablePadding>
              <ListItemButton>
                <ListItemIcon><HistoryIcon /></ListItemIcon>
                <ListItemText primary="Logs" />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton>
                <ListItemIcon><SettingsIcon /></ListItemIcon>
                <ListItemText primary="Preferences" />
              </ListItemButton>
            </ListItem>
          </List>
        </Box>
      </Drawer>

      <Box component="main" sx={{ flexGrow: 1, p: 4, width: { sm: `calc(100% - ${drawerWidth}px)` } }}>
        <AppBar 
          position="static" 
          color="transparent" 
          elevation={0}
          sx={{ mb: 4, borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}
        >
          <Toolbar>
            <Typography variant="h4" component="div" sx={{ flexGrow: 1, fontWeight: 700 }}>
              Campus Notifications
            </Typography>
            <IconButton color="inherit">
              <Badge badgeContent={priorityNotifications.length} color="error">
                <NotificationsIcon />
              </Badge>
            </IconButton>
          </Toolbar>
        </AppBar>
        {children}
      </Box>
    </Box>
  );
};

export default Layout;
