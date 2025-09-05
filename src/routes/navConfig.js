import {
  DashboardOutlined,
  PersonOutlined,
  AccessTimeOutlined,
  EventAvailableOutlined,
  ReceiptOutlined,
  TaskOutlined,
  HelpOutlineOutlined,
  GroupOutlined,
  WorkOutlined,
  PaymentOutlined,
  AssessmentOutlined,
  BusinessOutlined,
  PeopleOutlined,
  SettingsOutlined,
  HistoryOutlined,
} from '@mui/icons-material';

// Navigation configuration for each role
export const navConfig = {
  user: [
    {
      label: 'Dashboard',
      icon: DashboardOutlined,
      to: '/dashboard',
      badgeCountKey: null,
    },
    {
      label: 'My Profile',
      icon: PersonOutlined,
      to: '/profile',
      badgeCountKey: null,
    },
    {
      label: 'Attendance',
      icon: AccessTimeOutlined,
      to: '/attendance',
      badgeCountKey: null,
    },
    {
      label: 'Leave',
      icon: EventAvailableOutlined,
      to: '/leave',
      badgeCountKey: 'pendingLeaveRequests',
    },
    {
      label: 'Payslips',
      icon: ReceiptOutlined,
      to: '/payslips',
      badgeCountKey: null,
    },
    {
      label: 'Tasks',
      icon: TaskOutlined,
      to: '/tasks',
      badgeCountKey: 'openTasks',
    },
    {
      label: 'Helpdesk',
      icon: HelpOutlineOutlined,
      to: '/helpdesk',
      badgeCountKey: 'openTickets',
    },
  ],

  hr: [
    {
      label: 'Dashboard',
      icon: DashboardOutlined,
      to: '/dashboard',
      badgeCountKey: null,
    },
    {
      label: 'Employees',
      icon: GroupOutlined,
      to: '/employees',
      badgeCountKey: null,
    },
    {
      label: 'Attendance',
      icon: AccessTimeOutlined,
      to: '/attendance',
      badgeCountKey: 'attendanceExceptions',
    },
    {
      label: 'Leave Approvals',
      icon: EventAvailableOutlined,
      to: '/leave',
      badgeCountKey: 'pendingLeaveApprovals',
    },
    {
      label: 'Recruitment',
      icon: WorkOutlined,
      to: '/recruitment',
      badgeCountKey: 'openPositions',
    },
    {
      label: 'Payroll',
      icon: PaymentOutlined,
      to: '/payroll',
      badgeCountKey: null,
      readonly: true,
    },
    {
      label: 'Reports',
      icon: AssessmentOutlined,
      to: '/reports',
      badgeCountKey: null,
    },
  ],

  admin: [
    {
      label: 'Dashboard',
      icon: DashboardOutlined,
      to: '/dashboard',
      badgeCountKey: null,
    },
    {
      label: 'Organization',
      icon: BusinessOutlined,
      to: '/organization',
      badgeCountKey: null,
    },
    {
      label: 'Users & Roles',
      icon: PeopleOutlined,
      to: '/users',
      badgeCountKey: null,
    },
    {
      label: 'Payroll',
      icon: PaymentOutlined,
      to: '/payroll',
      badgeCountKey: 'payrollRuns',
    },
    {
      label: 'Settings',
      icon: SettingsOutlined,
      to: '/settings',
      badgeCountKey: null,
    },
    {
      label: 'Audit Logs',
      icon: HistoryOutlined,
      to: '/audit',
      badgeCountKey: null,
    },
    {
      label: 'Reports',
      icon: AssessmentOutlined,
      to: '/reports',
      badgeCountKey: null,
    },
  ],
};

// Get navigation items for a specific role
export const getNavItems = (role) => {
  return navConfig[role] || navConfig.user;
};

// Get navigation item by path and role
export const getNavItemByPath = (path, role) => {
  const items = getNavItems(role);
  return items.find(item => item.to === path);
};