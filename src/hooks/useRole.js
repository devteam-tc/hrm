import { useAuth } from './useAuth.jsx';

export const useRole = () => {
  const { role, hasRole } = useAuth();

  const isUser = role === 'user';
  const isHR = role === 'hr';
  const isAdmin = role === 'admin';

  // Permission helpers
  const canViewEmployees = hasRole('hr');
  const canManagePayroll = hasRole('admin');
  const canViewReports = hasRole('hr');
  const canManageSettings = hasRole('admin');
  const canApproveLeave = hasRole('hr');
  const canViewAuditLogs = hasRole('admin');

  return {
    role,
    isUser,
    isHR,
    isAdmin,
    hasRole,
    permissions: {
      canViewEmployees,
      canManagePayroll,
      canViewReports,
      canManageSettings,
      canApproveLeave,
      canViewAuditLogs,
    },
  };
};