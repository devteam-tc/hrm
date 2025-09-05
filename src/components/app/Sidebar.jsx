import { 
  Box, 
  Drawer, 
  List, 
  ListItem, 
  ListItemButton, 
  ListItemIcon, 
  ListItemText,
  Typography,
  Divider,
  Badge,
  useTheme,
  Avatar,
} from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.jsx';
import { getNavItems } from '../../routes/navConfig';
import { formatInitials } from '../../utils/formatters';

const Sidebar = ({ open, collapsed, onClose, isMobile, width }) => {
  const theme = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const { user, role } = useAuth();

  const navItems = getNavItems(role);

  // Mock badge counts - in real app, these would come from API/context
  const badgeCounts = {
    pendingLeaveRequests: 2,
    openTasks: 5,
    openTickets: 3,
    attendanceExceptions: 4,
    pendingLeaveApprovals: 8,
    openPositions: 2,
    payrollRuns: 1,
  };

  const handleNavClick = (item) => {
    navigate(item.to);
    if (isMobile) {
      onClose();
    }
  };

  const isActiveRoute = (path) => {
    return location.pathname === path;
  };

  const sidebarContent = (
    <Box
      sx={{
        width: width,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.paper',
        borderRight: 1,
        borderColor: 'divider',
      }}
    >
      {/* Logo/Brand */}
      <Box
        sx={{
          p: 2,
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          borderBottom: 1,
          borderColor: 'divider',
          minHeight: 64,
        }}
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
          HR
        </Avatar>
        {!collapsed && (
          <Typography variant="h6" fontWeight={700} color="primary">
            HRMS Pro
          </Typography>
        )}
      </Box>

      {/* User Profile Section */}
      {!collapsed && user && (
        <Box
          sx={{
            p: 2,
            borderBottom: 1,
            borderColor: 'divider',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Avatar
              sx={{
                width: 40,
                height: 40,
                bgcolor: 'secondary.main',
                fontSize: '0.875rem',
                fontWeight: 600,
              }}
            >
              {formatInitials(user.firstName, user.lastName)}
            </Avatar>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography 
                variant="subtitle2" 
                fontWeight={600}
                noWrap
              >
                {user.firstName} {user.lastName}
              </Typography>
              <Typography 
                variant="caption" 
                color="text.secondary"
                noWrap
              >
                {user.position}
              </Typography>
            </Box>
          </Box>
        </Box>
      )}

      {/* Navigation */}
      <Box sx={{ flexGrow: 1, overflow: 'auto' }}>
        <List sx={{ p: 1 }}>
          {navItems.map((item, index) => {
            const isActive = isActiveRoute(item.to);
            const badgeCount = item.badgeCountKey ? badgeCounts[item.badgeCountKey] : null;
            const IconComponent = item.icon;

            return (
              <ListItem key={index} disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton
                  onClick={() => handleNavClick(item)}
                  sx={{
                    borderRadius: 2,
                    mx: 0.5,
                    ...(isActive && {
                      bgcolor: 'primary.main',
                      color: 'primary.contrastText',
                      '&:hover': {
                        bgcolor: 'primary.dark',
                      },
                    }),
                    ...(!isActive && {
                      '&:hover': {
                        bgcolor: 'action.hover',
                      },
                    }),
                    transition: theme.transitions.create(['background-color', 'transform'], {
                      duration: theme.transitions.duration.shorter,
                    }),
                    '&:hover': {
                      transform: 'translateX(4px)',
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: 40,
                      color: isActive ? 'inherit' : 'text.secondary',
                    }}
                  >
                    {badgeCount ? (
                      <Badge
                        badgeContent={badgeCount}
                        color="error"
                        overlap="circular"
                        anchorOrigin={{
                          vertical: 'top',
                          horizontal: 'right',
                        }}
                      >
                        <IconComponent fontSize="small" />
                      </Badge>
                    ) : (
                      <IconComponent fontSize="small" />
                    )}
                  </ListItemIcon>
                  
                  {!collapsed && (
                    <ListItemText
                      primary={item.label}
                      primaryTypographyProps={{
                        variant: 'body2',
                        fontWeight: isActive ? 600 : 500,
                      }}
                    />
                  )}
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
      </Box>

      {/* Footer */}
      {!collapsed && (
        <Box
          sx={{
            p: 2,
            borderTop: 1,
            borderColor: 'divider',
          }}
        >
          <Typography variant="caption" color="text.secondary">
            HRMS Pro v2.0
          </Typography>
        </Box>
      )}
    </Box>
  );

  if (isMobile) {
    return (
      <Drawer
        variant="temporary"
        open={open}
        onClose={onClose}
        ModalProps={{
          keepMounted: true, // Better open performance on mobile
        }}
        sx={{
          '& .MuiDrawer-paper': {
            width: 280,
            boxSizing: 'border-box',
          },
        }}
      >
        {sidebarContent}
      </Drawer>
    );
  }

  return (
    <Drawer
      variant="persistent"
      anchor="left"
      open={open}
      sx={{
        width: width,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: width,
          boxSizing: 'border-box',
          transition: theme.transitions.create('width', {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
          }),
        },
      }}
    >
      {sidebarContent}
    </Drawer>
  );
};

export default Sidebar;