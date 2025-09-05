// Mock attendance API
export const attendanceApi = {
  getAttendance: async (filters = {}) => {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const { from, to, userId } = filters;
    
    // Generate mock attendance data
    const mockData = [];
    const startDate = new Date(from || '2024-01-01');
    const endDate = new Date(to || '2024-01-31');
    
    for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
      const dayOfWeek = d.getDay();
      
      // Skip weekends for regular attendance
      if (dayOfWeek === 0 || dayOfWeek === 6) continue;
      
      mockData.push({
        id: `att-${d.toISOString().split('T')[0]}`,
        date: d.toISOString().split('T')[0],
        punchIn: '09:00:00',
        punchOut: '18:00:00',
        totalHours: 8,
        status: Math.random() > 0.1 ? 'present' : 'late',
        location: 'Office',
        notes: null,
      });
    }
    
    return {
      data: mockData,
      summary: {
        totalDays: mockData.length,
        presentDays: mockData.filter(d => d.status === 'present').length,
        lateDays: mockData.filter(d => d.status === 'late').length,
        absentDays: mockData.filter(d => d.status === 'absent').length,
        totalHours: mockData.reduce((sum, d) => sum + d.totalHours, 0),
      },
    };
  },

  punch: async (type) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const now = new Date();
    const time = now.toTimeString().split(' ')[0];
    
    return {
      success: true,
      type: type, // 'in' or 'out'
      time: time,
      date: now.toISOString().split('T')[0],
      location: 'Office',
    };
  },

  getAttendanceSummary: async (period = 'month') => {
    await new Promise(resolve => setTimeout(resolve, 600));
    
    return {
      period: period,
      totalWorkingDays: 22,
      presentDays: 20,
      absentDays: 1,
      lateDays: 1,
      totalHours: 176,
      averageHours: 8.8,
      attendancePercentage: 95.5,
    };
  },

  getAttendanceExceptions: async () => {
    await new Promise(resolve => setTimeout(resolve, 700));
    
    return [
      {
        id: 1,
        employeeId: 'EMP001',
        employeeName: 'John Doe',
        date: '2024-01-15',
        type: 'late_arrival',
        description: 'Arrived 30 minutes late',
        status: 'pending',
      },
      {
        id: 2,
        employeeId: 'EMP002',
        employeeName: 'Jane Smith',
        date: '2024-01-14',
        type: 'early_departure',
        description: 'Left 1 hour early',
        status: 'approved',
      },
    ];
  },
};