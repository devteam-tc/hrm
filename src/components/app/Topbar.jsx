import { useState } from 'react';
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Box,
  InputBase,
  Badge,
  Menu,
  MenuItem,
  Avatar,
  Divider,
  useTheme,
  alpha,
} from '@mui/material';
import {
  MenuOutlined,
  SearchOutlined,
  NotificationsOutlined,
  SettingsOutlined,
  PersonOutlined,
  LogoutOutlined,
  DarkModeOutlined,
  LightModeOutlined,
} from '@mui/icons-material';
import { useAuth } from '../../hooks/useAuth.jsx';
import { formatInitials } from '../../utils/formatters';
import { cookieUtils } from '../../utils/cookies';

const Topbar = ({ onSidebarToggle, sidebarCollapsed, isMobile }) => {
  const theme = useTheme();
  const { user, logout } = useAuth();
  const [profileMenuAnchor, setProfileMenuAnchor] = useState(null);
  const [notificationMenuAnchor, setNotificationMenuAnchor] = useState(null);
  const [darkMode, setDarkMode] = useState(cookieUtils.getTheme() === 'dark');

  // Mock notifications
  const notifications = [
    {
      id: 1,
      title: 'Leave Request Approved',
      message: 'Your vacation request has been approved',
      time: '2 min ago',
      read: false,
    },
    {
      id: 2,
      title: 'New Payslip Available',
      message: 'January 2024 payslip is ready',
      time: '1 hour ago',
      read: false,
    },
    {
      id: 3,
      title: 'Team Meeting',
      message: 'Reminder: Team standup at 2 PM',
      time: '3 hours ago',
      read: true,
    },
  ];

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleProfileMenuOpen = (event) => {
    setProfileMenuAnchor(event.currentTarget);
  };

  const handleProfileMenuClose = () => {
    setProfileMenuAnchor(null);
  };

  const handleNotificationMenuOpen = (event) => {
    setNotificationMenuAnchor(event.currentTarget);
  };

  const handleNotificationMenuClose = () => {
    setNotificationMenuAnchor(null);
  };

  const handleThemeToggle = () => {
    const newTheme = darkMode ? 'light' : 'dark';
    setDarkMode(!darkMode);
    cookieUtils.setTheme(newTheme);
    // In a real app, you'd trigger theme change here
  };

  const handleLogout = () => {
    handleProfileMenuClose();
    logout();
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: 'background.paper',
        borderBottom: 1,
        borderColor: 'divider',
        color: 'text.primary',
      }}
    >
      <Toolbar sx={{ gap: 2 }}>
        {/* Sidebar Toggle */}
        <IconButton
          edge="start"
          onClick={onSidebarToggle}
          sx={{ 
            mr: 1,
            color: 'text.secondary',
            '&:hover': {
              bgcolor: 'action.hover',
            },
          }}
        >
          <MenuOutlined />
        </IconButton>

        {/* Page Title - only show on mobile when sidebar is collapsed */}
        {(isMobile || sidebarCollapsed) && (
          <Typography 
            variant="h6" 
            fontWeight={600}
            sx={{ flexGrow: { xs: 1, sm: 0 } }}
          >
            Dashboard
          </Typography>
        )}

        {/* Search Bar */}
        <Box
          sx={{
            position: 'relative',
            borderRadius: 2,
            bgcolor: alpha(theme.palette.common.black, 0.04),
            '&:hover': {
              bgcolor: alpha(theme.palette.common.black, 0.06),
            },
            marginLeft: { xs: 0, sm: 2 },
            width: { xs: '100%', sm: 'auto' },
            maxWidth: 400,
            flexGrow: { xs: 0, sm: 1 },
            display: { xs: 'none', sm: 'block' },
          }}
        >
          <Box
            sx={{
              padding: theme.spacing(0, 2),
              height: '100%',
              position: 'absolute',
              pointerEvents: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <SearchOutlined sx={{ color: 'text.secondary' }} />
          </Box>
          <InputBase
            placeholder="Search employees, leave requests..."
            inputProps={{ 'aria-label': 'search' }}
            sx={{
              color: 'inherit',
              width: '100%',
              '& .MuiInputBase-input': {
                padding: theme.spacing(1, 1, 1, 0),
                paddingLeft: `calc(1em + ${theme.spacing(4)})`,
                transition: theme.transitions.create('width'),
                width: '100%',
              },
            }}
          />
        </Box>

        {/* Actions */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {/* Theme Toggle */}
          <IconButton
            onClick={handleThemeToggle}
            sx={{ color: 'text.secondary' }}
          >
            {darkMode ? <LightModeOutlined /> : <DarkModeOutlined />}
          </IconButton>

          {/* Notifications */}
          <IconButton
            onClick={handleNotificationMenuOpen}
            sx={{ color: 'text.secondary' }}
          >
            <Badge badgeContent={unreadCount} color="error">
              <NotificationsOutlined />
            </Badge>
          </IconButton>

          {/* Profile */}
          <IconButton
            onClick={handleProfileMenuOpen}
            sx={{ p: 0.5 }}
          >
            <Avatar
              sx={{
                width: 32,
                height: 32,
                bgcolor: 'primary.main',
                fontSize: '0.875rem',
                fontWeight: 600,
              }}
            >
              {user ? formatInitials(user.firstName, user.lastName) : 'U'}
            </Avatar>
          </IconButton>
        </Box>

        {/* Profile Menu */}
        <Menu
          anchorEl={profileMenuAnchor}
          open={Boolean(profileMenuAnchor)}
          onClose={handleProfileMenuClose}
          onClick={handleProfileMenuClose}
          PaperProps={{
            elevation: 3,
            sx: {
              mt: 1.5,
              minWidth: 200,
              borderRadius: 2,
              '& .MuiMenuItem-root': {
                borderRadius: 1,
                mx: 1,
                mb: 0.5,
              },
            },
          }}
        >
          {user && (
            <Box sx={{ px: 2, py: 1 }}>
              <Typography variant="subtitle2" fontWeight={600}>
                {user.firstName} {user.lastName}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {user.email}
              </Typography>
            </Box>
          )}
          <Divider sx={{ my: 1 }} />
          <MenuItem>
            <PersonOutlined sx={{ mr: 2, fontSize: 20 }} />
            My Profile
          </MenuItem>
          <MenuItem>
            <SettingsOutlined sx={{ mr: 2, fontSize: 20 }} />
            Settings
          </MenuItem>
          <Divider sx={{ my: 1 }} />
          <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>
            <LogoutOutlined sx={{ mr: 2, fontSize: 20 }} />
            Logout
          </MenuItem>
        </Menu>

        {/* Notifications Menu */}
        <Menu
          anchorEl={notificationMenuAnchor}
          open={Boolean(notificationMenuAnchor)}
          onClose={handleNotificationMenuClose}
          PaperProps={{
            elevation: 3,
            sx: {
              mt: 1.5,
              maxWidth: 360,
              borderRadius: 2,
            },
          }}
        >
          <Box sx={{ px: 2, py: 1 }}>
            <Typography variant="subtitle2" fontWeight={600}>
              Notifications
            </Typography>
          </Box>
          <Divider />
          {notifications.map((notification) => (
            <MenuItem
              key={notification.id}
              onClick={handleNotificationMenuClose}
              sx={{
                flexDirection: 'column',
                alignItems: 'flex-start',
                px: 2,
                py: 1.5,
                whiteSpace: 'normal',
                ...(notification.read && { opacity: 0.7 }),
              }}
            >
              <Typography variant="body2" fontWeight={600} gutterBottom>
                {notification.title}
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                {notification.message}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {notification.time}
              </Typography>
            </MenuItem>
          ))}
        </Menu>
      </Toolbar>
    </AppBar>
  );
};

export default Topbar;