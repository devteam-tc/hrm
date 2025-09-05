// Mock reports API
export const reportsApi = {
  getAttendanceReport: async (filters = {}) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const { startDate, endDate, department } = filters;
    
    return {
      summary: {
        totalEmployees: 48,
        averageAttendance: 92.5,
        totalWorkingDays: 22,
        presentDays: 980,
        absentDays: 76,
        lateDays: 45,
      },
      departmentStats: [
        {
          department: 'Engineering',
          employees: 25,
          attendance: 94.2,
          present: 520,
          absent: 30,
          late: 15,
        },
        {
          department: 'Sales',
          employees: 15,
          attendance: 89.8,
          present: 296,
          absent: 34,
          late: 18,
        },
        {
          department: 'HR',
          employees: 8,
          attendance: 96.5,
          present: 170,
          absent: 6,
          late: 2,
        },
      ],
      trends: [
        { date: '2024-01-01', attendance: 91.5 },
        { date: '2024-01-08', attendance: 92.8 },
        { date: '2024-01-15', attendance: 93.2 },
        { date: '2024-01-22', attendance: 94.1 },
        { date: '2024-01-29', attendance: 92.5 },
      ],
    };
  },

  getLeaveReport: async (filters = {}) => {
    await new Promise(resolve => setTimeout(resolve, 900));
    
    return {
      summary: {
        totalRequests: 156,
        approvedRequests: 142,
        pendingRequests: 8,
        rejectedRequests: 6,
        totalDaysTaken: 720,
        averageDaysPerEmployee: 15,
      },
      leaveTypeStats: [
        {
          type: 'vacation',
          label: 'Vacation Leave',
          requests: 89,
          days: 445,
          percentage: 61.8,
        },
        {
          type: 'sick',
          label: 'Sick Leave',
          requests: 34,
          days: 102,
          percentage: 14.2,
        },
        {
          type: 'personal',
          label: 'Personal Leave',
          requests: 23,
          days: 69,
          percentage: 9.6,
        },
        {
          type: 'maternity',
          label: 'Maternity Leave',
          requests: 10,
          days: 104,
          percentage: 14.4,
        },
      ],
      monthlyTrends: [
        { month: 'Jan', requests: 12, days: 58 },
        { month: 'Feb', requests: 15, days: 72 },
        { month: 'Mar', requests: 18, days: 89 },
        { month: 'Apr', requests: 22, days: 110 },
        { month: 'May', requests: 16, days: 78 },
        { month: 'Jun', requests: 28, days: 142 },
      ],
    };
  },

  getPayrollReport: async (filters = {}) => {
    await new Promise(resolve => setTimeout(resolve, 1100));
    
    return {
      summary: {
        totalPayouts: 4680000,
        employeeCount: 48,
        averageSalary: 97500,
        totalTax: 1248000,
        totalDeductions: 1560000,
        netPayouts: 3120000,
      },
      departmentBreakdown: [
        {
          department: 'Engineering',
          employees: 25,
          totalPayout: 2250000,
          averageSalary: 90000,
          percentage: 48.1,
        },
        {
          department: 'Sales',
          employees: 15,
          totalPayout: 1200000,
          averageSalary: 80000,
          percentage: 25.6,
        },
        {
          department: 'Marketing',
          employees: 8,
          totalPayout: 680000,
          averageSalary: 85000,
          percentage: 14.5,
        },
      ],
      salaryRanges: [
        { range: '$50k-$70k', count: 12, percentage: 25 },
        { range: '$70k-$90k', count: 18, percentage: 37.5 },
        { range: '$90k-$110k', count: 15, percentage: 31.25 },
        { range: '$110k+', count: 3, percentage: 6.25 },
      ],
    };
  },

  getHeadcountReport: async (filters = {}) => {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    return {
      current: {
        totalEmployees: 48,
        activeEmployees: 46,
        inactiveEmployees: 2,
        newHires: 8,
        departures: 3,
        netGrowth: 5,
      },
      departmentDistribution: [
        { department: 'Engineering', count: 25, percentage: 52.1 },
        { department: 'Sales', count: 15, percentage: 31.3 },
        { department: 'Marketing', count: 8, percentage: 16.6 },
      ],
      growthTrends: [
        { month: 'Jan', headcount: 42 },
        { month: 'Feb', headcount: 43 },
        { month: 'Mar', headcount: 45 },
        { month: 'Apr', headcount: 46 },
        { month: 'May', headcount: 47 },
        { month: 'Jun', headcount: 48 },
      ],
      demographics: {
        ageGroups: [
          { range: '20-30', count: 18, percentage: 37.5 },
          { range: '30-40', count: 22, percentage: 45.8 },
          { range: '40-50', count: 6, percentage: 12.5 },
          { range: '50+', count: 2, percentage: 4.2 },
        ],
        tenure: [
          { range: '0-1 year', count: 12, percentage: 25 },
          { range: '1-3 years', count: 20, percentage: 41.7 },
          { range: '3-5 years', count: 14, percentage: 29.2 },
          { range: '5+ years', count: 2, percentage: 4.1 },
        ],
      },
    };
  },

  generateCustomReport: async (reportConfig) => {
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Mock custom report generation
    return {
      id: `CUSTOM-${Date.now()}`,
      name: reportConfig.name,
      type: 'custom',
      generatedDate: new Date().toISOString(),
      status: 'completed',
      downloadUrl: '/api/reports/download/custom-report.pdf',
      filters: reportConfig.filters,
      columns: reportConfig.columns,
      dataPoints: 1250,
    };
  },

  getReportHistory: async () => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return [
      {
        id: 'RPT-001',
        name: 'Monthly Attendance Report',
        type: 'attendance',
        generatedDate: '2024-02-01',
        generatedBy: 'HR Manager',
        status: 'completed',
        downloadUrl: '/api/reports/download/attendance-jan-2024.pdf',
      },
      {
        id: 'RPT-002',
        name: 'Q1 Payroll Summary',
        type: 'payroll',
        generatedDate: '2024-01-31',
        generatedBy: 'Finance Manager',
        status: 'completed',
        downloadUrl: '/api/reports/download/payroll-q1-2024.pdf',
      },
      {
        id: 'RPT-003',
        name: 'Leave Analysis Report',
        type: 'leave',
        generatedDate: '2024-01-28',
        generatedBy: 'HR Manager',
        status: 'processing',
        downloadUrl: null,
      },
    ];
  },
};