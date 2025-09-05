// Mock leave management API
export const leaveApi = {
  getLeaveRequests: async (filters = {}) => {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const { status, userId, type } = filters;
    
    const mockLeaveRequests = [
      {
        id: 1,
        employeeId: 'EMP001',
        employeeName: 'John Doe',
        type: 'vacation',
        startDate: '2024-02-15',
        endDate: '2024-02-19',
        days: 5,
        reason: 'Family vacation',
        status: 'pending',
        appliedDate: '2024-01-20',
        approvedBy: null,
        approvedDate: null,
      },
      {
        id: 2,
        employeeId: 'EMP002',
        employeeName: 'Jane Smith',
        type: 'sick',
        startDate: '2024-01-10',
        endDate: '2024-01-11',
        days: 2,
        reason: 'Flu symptoms',
        status: 'approved',
        appliedDate: '2024-01-09',
        approvedBy: 'HR Manager',
        approvedDate: '2024-01-09',
      },
      {
        id: 3,
        employeeId: 'EMP003',
        employeeName: 'Bob Johnson',
        type: 'personal',
        startDate: '2024-02-01',
        endDate: '2024-02-01',
        days: 1,
        reason: 'Personal appointment',
        status: 'rejected',
        appliedDate: '2024-01-25',
        approvedBy: 'HR Manager',
        approvedDate: '2024-01-26',
        rejectionReason: 'Insufficient notice period',
      },
    ];
    
    let filteredRequests = [...mockLeaveRequests];
    
    if (status) {
      filteredRequests = filteredRequests.filter(req => req.status === status);
    }
    if (userId) {
      filteredRequests = filteredRequests.filter(req => req.employeeId === userId);
    }
    if (type) {
      filteredRequests = filteredRequests.filter(req => req.type === type);
    }
    
    return filteredRequests;
  },

  createLeaveRequest: async (leaveData) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newRequest = {
      id: Date.now(),
      ...leaveData,
      status: 'pending',
      appliedDate: new Date().toISOString().split('T')[0],
      approvedBy: null,
      approvedDate: null,
    };
    
    return newRequest;
  },

  updateLeaveRequest: async (id, updates) => {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    return {
      id: id,
      ...updates,
      approvedDate: new Date().toISOString().split('T')[0],
    };
  },

  approveLeaveRequest: async (id, approverName) => {
    await new Promise(resolve => setTimeout(resolve, 600));
    
    return {
      id: id,
      status: 'approved',
      approvedBy: approverName,
      approvedDate: new Date().toISOString().split('T')[0],
    };
  },

  rejectLeaveRequest: async (id, reason, approverName) => {
    await new Promise(resolve => setTimeout(resolve, 600));
    
    return {
      id: id,
      status: 'rejected',
      approvedBy: approverName,
      approvedDate: new Date().toISOString().split('T')[0],
      rejectionReason: reason,
    };
  },

  getLeaveBalance: async (employeeId) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return {
      employeeId: employeeId,
      balances: [
        {
          type: 'vacation',
          label: 'Vacation Leave',
          allocated: 20,
          used: 8,
          remaining: 12,
          pending: 5,
        },
        {
          type: 'sick',
          label: 'Sick Leave',
          allocated: 10,
          used: 2,
          remaining: 8,
          pending: 0,
        },
        {
          type: 'personal',
          label: 'Personal Leave',
          allocated: 5,
          used: 1,
          remaining: 4,
          pending: 1,
        },
      ],
      year: new Date().getFullYear(),
    };
  },

  getLeaveTypes: async () => {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return [
      {
        id: 'vacation',
        label: 'Vacation Leave',
        description: 'Annual vacation time',
        maxDaysPerRequest: 15,
        requiresApproval: true,
        advanceNoticeRequired: 7,
      },
      {
        id: 'sick',
        label: 'Sick Leave',
        description: 'Medical leave for illness',
        maxDaysPerRequest: 5,
        requiresApproval: false,
        advanceNoticeRequired: 0,
      },
      {
        id: 'personal',
        label: 'Personal Leave',
        description: 'Personal time off',
        maxDaysPerRequest: 3,
        requiresApproval: true,
        advanceNoticeRequired: 3,
      },
      {
        id: 'maternity',
        label: 'Maternity Leave',
        description: 'Maternity/Paternity leave',
        maxDaysPerRequest: 90,
        requiresApproval: true,
        advanceNoticeRequired: 30,
      },
    ];
  },

  getHolidays: async (year = new Date().getFullYear()) => {
    await new Promise(resolve => setTimeout(resolve, 400));
    
    return [
      {
        id: 1,
        name: "New Year's Day",
        date: `${year}-01-01`,
        type: 'public',
      },
      {
        id: 2,
        name: 'Independence Day',
        date: `${year}-07-04`,
        type: 'public',
      },
      {
        id: 3,
        name: 'Christmas Day',
        date: `${year}-12-25`,
        type: 'public',
      },
      {
        id: 4,
        name: 'Company Day',
        date: `${year}-06-15`,
        type: 'company',
      },
    ];
  },
};