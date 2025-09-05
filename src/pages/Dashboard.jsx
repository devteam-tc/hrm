import { Grid, Box } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { 
  PeopleOutlined, 
  AccessTimeOutlined, 
  EventAvailableOutlined, 
  PaymentOutlined,
  TrendingUpOutlined,
  WorkOutlined,
} from '@mui/icons-material';
import { useAuth } from '../hooks/useAuth.jsx';
import { useRole } from '../hooks/useRole';
import PageHeader from '../components/common/PageHeader';
import KPICard from '../components/common/KPICard';
import StatCard from '../components/common/StatCard';
import ChartMini from '../components/common/ChartMini';
import AppShell from '../components/app/AppShell';

// Mock dashboard data
const mockDashboardData = {
  user: {
    attendance: { present: 20, total: 22, percentage: 91 },
    leaveBalance: { used: 8, total: 20, remaining: 12 },
    payslip: { amount: 6800, month: 'January 2024' },
    tasks: { completed: 15, total: 20, pending: 5 },
    attendanceTrend: [
      { date: 'Mon', hours: 8.5 },
      { date: 'Tue', hours: 8.2 },
      { date: 'Wed', hours: 8.8 },
      { date: 'Thu', hours: 8.1 },
      { date: 'Fri', hours: 8.6 },
    ],
  },
  hr: {
    employees: { total: 48, active: 46, newHires: 8 },
    leaveApprovals: { pending: 12, approved: 34, rejected: 2 },
    attendance: { average: 92.5, exceptions: 8 },
    recruitment: { openPositions: 5, interviews: 12 },
    departmentStats: [
      { name: 'Engineering', value: 25 },
      { name: 'Sales', value: 15 },
      { name: 'Marketing', value: 8 },
    ],
  },
  admin: {
    employees: { total: 48, growth: 8.3 },
    payroll: { monthly: 394200, pending: 2 },
    systems: { uptime: 99.9, alerts: 2 },
    audit: { activities: 156, critical: 3 },
    revenueGrowth: [
      { month: 'Jan', revenue: 380000 },
      { month: 'Feb', revenue: 394200 },
      { month: 'Mar', revenue: 401600 },
    ],
  },
};

const Dashboard = () => {
  const { user } = useAuth();
  const { role, isUser, isHR, isAdmin } = useRole();

  // Simulate API call for dashboard data
  const { data: dashboardData, isLoading } = useQuery({
    queryKey: ['dashboard', role],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 800));
      return mockDashboardData[role] || mockDashboardData.user;
    },
  });

  const renderUserDashboard = () => (
    <Grid container spacing={3}>
      {/* KPI Cards */}
      <Grid item xs={12} sm={6} md={3}>
        <KPICard
          title="Attendance This Month"
          value={`${dashboardData?.attendance?.present || 0}/${dashboardData?.attendance?.total || 0}`}
          subtitle={`${dashboardData?.attendance?.percentage || 0}% present`}
          trend="up"
          trendValue="+2%"
          icon={AccessTimeOutlined}
          color="success"
          loading={isLoading}
        />
      </Grid>
      
      <Grid item xs={12} sm={6} md={3}>
        <KPICard
          title="Leave Balance"
          value={`${dashboardData?.leaveBalance?.remaining || 0} days`}
          subtitle={`${dashboardData?.leaveBalance?.used || 0} used of ${dashboardData?.leaveBalance?.total || 0}`}
          icon={EventAvailableOutlined}
          color="info"
          loading={isLoading}
        />
      </Grid>
      
      <Grid item xs={12} sm={6} md={3}>
        <KPICard
          title="Latest Payslip"
          value={`$${dashboardData?.payslip?.amount?.toLocaleString() || 0}`}
          subtitle={dashboardData?.payslip?.month || 'N/A'}
          icon={PaymentOutlined}
          color="primary"
          loading={isLoading}
        />
      </Grid>
      
      <Grid item xs={12} sm={6} md={3}>
        <KPICard
          title="My Tasks"
          value={`${dashboardData?.tasks?.pending || 0} pending`}
          subtitle={`${dashboardData?.tasks?.completed || 0} completed`}
          icon={WorkOutlined}
          color="warning"
          loading={isLoading}
        />
      </Grid>

      {/* Charts */}
      <Grid item xs={12} md={8}>
        <ChartMini
          title="Weekly Attendance Hours"
          data={dashboardData?.attendanceTrend || []}
          type="area"
          dataKey="hours"
          xAxisKey="date"
          color="success"
          height={250}
          loading={isLoading}
          valuePrefix=""
          valueSuffix="h"
        />
      </Grid>

      <Grid item xs={12} md={4}>
        <StatCard
          title="Leave Usage"
          value={dashboardData?.leaveBalance?.used || 0}
          total={dashboardData?.leaveBalance?.total || 0}
          percentage={((dashboardData?.leaveBalance?.used || 0) / (dashboardData?.leaveBalance?.total || 1)) * 100}
          variant="progress"
          color="info"
          loading={isLoading}
        />
      </Grid>
    </Grid>
  );

  const renderHRDashboard = () => (
    <Grid container spacing={3}>
      {/* KPI Cards */}
      <Grid item xs={12} sm={6} md={3}>
        <KPICard
          title="Total Employees"
          value={dashboardData?.employees?.total || 0}
          subtitle={`${dashboardData?.employees?.newHires || 0} new hires this month`}
          trend="up"
          trendValue="+5%"
          icon={PeopleOutlined}
          color="primary"
          loading={isLoading}
        />
      </Grid>
      
      <Grid item xs={12} sm={6} md={3}>
        <KPICard
          title="Leave Approvals"
          value={`${dashboardData?.leaveApprovals?.pending || 0} pending`}
          subtitle={`${dashboardData?.leaveApprovals?.approved || 0} approved`}
          icon={EventAvailableOutlined}
          color="warning"
          loading={isLoading}
        />
      </Grid>
      
      <Grid item xs={12} sm={6} md={3}>
        <KPICard
          title="Avg Attendance"
          value={`${dashboardData?.attendance?.average || 0}%`}
          subtitle={`${dashboardData?.attendance?.exceptions || 0} exceptions`}
          trend="up"
          trendValue="+1.2%"
          icon={AccessTimeOutlined}
          color="success"
          loading={isLoading}
        />
      </Grid>
      
      <Grid item xs={12} sm={6} md={3}>
        <KPICard
          title="Open Positions"
          value={dashboardData?.recruitment?.openPositions || 0}
          subtitle={`${dashboardData?.recruitment?.interviews || 0} interviews scheduled`}
          icon={WorkOutlined}
          color="info"
          loading={isLoading}
        />
      </Grid>

      {/* Charts */}
      <Grid item xs={12} md={8}>
        <ChartMini
          title="Department Distribution"
          data={dashboardData?.departmentStats || []}
          type="pie"
          dataKey="value"
          xAxisKey="name"
          color="primary"
          height={300}
          loading={isLoading}
          showValue={false}
        />
      </Grid>

      <Grid item xs={12} md={4}>
        <StatCard
          title="Active Employees"
          value={dashboardData?.employees?.active || 0}
          total={dashboardData?.employees?.total || 0}
          percentage={((dashboardData?.employees?.active || 0) / (dashboardData?.employees?.total || 1)) * 100}
          variant="progress"
          color="success"
          loading={isLoading}
        />
      </Grid>
    </Grid>
  );

  const renderAdminDashboard = () => (
    <Grid container spacing={3}>
      {/* KPI Cards */}
      <Grid item xs={12} sm={6} md={3}>
        <KPICard
          title="Total Employees"
          value={dashboardData?.employees?.total || 0}
          subtitle="Active workforce"
          trend="up"
          trendValue={`+${dashboardData?.employees?.growth || 0}%`}
          icon={PeopleOutlined}
          color="primary"
          loading={isLoading}
        />
      </Grid>
      
      <Grid item xs={12} sm={6} md={3}>
        <KPICard
          title="Monthly Payroll"
          value={`$${(dashboardData?.payroll?.monthly || 0).toLocaleString()}`}
          subtitle={`${dashboardData?.payroll?.pending || 0} pending runs`}
          icon={PaymentOutlined}
          color="success"
          loading={isLoading}
        />
      </Grid>
      
      <Grid item xs={12} sm={6} md={3}>
        <KPICard
          title="System Uptime"
          value={`${dashboardData?.systems?.uptime || 0}%`}
          subtitle={`${dashboardData?.systems?.alerts || 0} alerts`}
          trend="up"
          trendValue="99.9%"
          icon={TrendingUpOutlined}
          color="info"
          loading={isLoading}
        />
      </Grid>
      
      <Grid item xs={12} sm={6} md={3}>
        <KPICard
          title="Audit Activities"
          value={dashboardData?.audit?.activities || 0}
          subtitle={`${dashboardData?.audit?.critical || 0} critical`}
          icon={WorkOutlined}
          color="warning"
          loading={isLoading}
        />
      </Grid>

      {/* Charts */}
      <Grid item xs={12} md={8}>
        <ChartMini
          title="Revenue Growth"
          data={dashboardData?.revenueGrowth || []}
          type="line"
          dataKey="revenue"
          xAxisKey="month"
          color="success"
          height={300}
          loading={isLoading}
          valuePrefix="$"
        />
      </Grid>

      <Grid item xs={12} md={4}>
        <StatCard
          title="System Health"
          value="Excellent"
          percentage={99.9}
          variant="status"
          status="success"
          description="All systems operational"
          color="success"
          loading={isLoading}
        />
      </Grid>
    </Grid>
  );

  const getDashboardTitle = () => {
    const titles = {
      user: `Welcome back, ${user?.firstName || 'User'}!`,
      hr: 'HR Dashboard',
      admin: 'Admin Dashboard',
    };
    return titles[role] || 'Dashboard';
  };

  const getDashboardSubtitle = () => {
    const subtitles = {
      user: 'Here\'s your personal overview and recent activity',
      hr: 'Manage your workforce and HR operations',
      admin: 'Monitor and control all system operations',
    };
    return subtitles[role] || 'Welcome to your dashboard';
  };

  const renderDashboard = () => {
    if (isUser) return renderUserDashboard();
    if (isHR) return renderHRDashboard();
    if (isAdmin) return renderAdminDashboard();
    return renderUserDashboard();
  };

  return (
    <AppShell>
      <PageHeader
        title={getDashboardTitle()}
        subtitle={getDashboardSubtitle()}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Dashboard' },
        ]}
      />

      {renderDashboard()}
    </AppShell>
  );
};

export default Dashboard;