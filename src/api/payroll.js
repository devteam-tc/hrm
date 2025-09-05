// Mock payroll API
export const payrollApi = {
  getPayrollRuns: async (filters = {}) => {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const { year, status } = filters;
    
    const mockPayrollRuns = [
      {
        id: 'PR-2024-01',
        period: 'January 2024',
        startDate: '2024-01-01',
        endDate: '2024-01-31',
        payDate: '2024-02-05',
        status: 'completed',
        employeeCount: 45,
        totalAmount: 387500,
        createdBy: 'HR Manager',
        createdDate: '2024-01-30',
      },
      {
        id: 'PR-2024-02',
        period: 'February 2024',
        startDate: '2024-02-01',
        endDate: '2024-02-29',
        payDate: '2024-03-05',
        status: 'pending',
        employeeCount: 47,
        totalAmount: 394200,
        createdBy: 'HR Manager',
        createdDate: '2024-02-28',
      },
      {
        id: 'PR-2024-03',
        period: 'March 2024',
        startDate: '2024-03-01',
        endDate: '2024-03-31',
        payDate: '2024-04-05',
        status: 'draft',
        employeeCount: 48,
        totalAmount: 401600,
        createdBy: null,
        createdDate: null,
      },
    ];
    
    let filteredRuns = [...mockPayrollRuns];
    
    if (year) {
      filteredRuns = filteredRuns.filter(run => 
        run.startDate.includes(year.toString())
      );
    }
    
    if (status) {
      filteredRuns = filteredRuns.filter(run => run.status === status);
    }
    
    return filteredRuns;
  },

  getPayslips: async (filters = {}) => {
    await new Promise(resolve => setTimeout(resolve, 700));
    
    const { userId, payrollRunId, year } = filters;
    
    const mockPayslips = [
      {
        id: 'PS-001-2024-01',
        employeeId: 'EMP001',
        employeeName: 'John Doe',
        payrollRunId: 'PR-2024-01',
        period: 'January 2024',
        payDate: '2024-02-05',
        basicSalary: 8000,
        allowances: {
          transport: 500,
          medical: 300,
          food: 200,
        },
        deductions: {
          tax: 1200,
          insurance: 400,
          pf: 800,
        },
        grossPay: 9000,
        netPay: 6600,
        currency: 'USD',
      },
      {
        id: 'PS-001-2024-02',
        employeeId: 'EMP001',
        employeeName: 'John Doe',
        payrollRunId: 'PR-2024-02',
        period: 'February 2024',
        payDate: '2024-03-05',
        basicSalary: 8000,
        allowances: {
          transport: 500,
          medical: 300,
          food: 200,
        },
        deductions: {
          tax: 1200,
          insurance: 400,
          pf: 800,
        },
        grossPay: 9000,
        netPay: 6600,
        currency: 'USD',
      },
    ];
    
    let filteredPayslips = [...mockPayslips];
    
    if (userId) {
      filteredPayslips = filteredPayslips.filter(slip => slip.employeeId === userId);
    }
    
    if (payrollRunId) {
      filteredPayslips = filteredPayslips.filter(slip => slip.payrollRunId === payrollRunId);
    }
    
    if (year) {
      filteredPayslips = filteredPayslips.filter(slip => 
        slip.period.includes(year.toString())
      );
    }
    
    return filteredPayslips;
  },

  getPayslip: async (id) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return {
      id: id,
      employeeId: 'EMP001',
      employeeName: 'John Doe',
      employeeEmail: 'john.doe@company.com',
      department: 'Engineering',
      position: 'Senior Software Engineer',
      payrollRunId: 'PR-2024-01',
      period: 'January 2024',
      payDate: '2024-02-05',
      workingDays: 22,
      presentDays: 21,
      leaves: 1,
      overtime: 8,
      basicSalary: 8000,
      allowances: {
        transport: 500,
        medical: 300,
        food: 200,
        overtime: 400,
      },
      deductions: {
        tax: 1200,
        insurance: 400,
        pf: 800,
        loan: 200,
      },
      grossPay: 9400,
      totalDeductions: 2600,
      netPay: 6800,
      currency: 'USD',
      generatedDate: '2024-02-01',
    };
  },

  generatePayroll: async (runData) => {
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const newRun = {
      id: `PR-${Date.now()}`,
      ...runData,
      status: 'draft',
      createdBy: 'Current User',
      createdDate: new Date().toISOString().split('T')[0],
    };
    
    return newRun;
  },

  processPayroll: async (runId) => {
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    return {
      id: runId,
      status: 'completed',
      processedDate: new Date().toISOString(),
      processedBy: 'Current User',
    };
  },

  getPayrollSummary: async (period = 'year') => {
    await new Promise(resolve => setTimeout(resolve, 600));
    
    return {
      period: period,
      totalRuns: 12,
      completedRuns: 10,
      pendingRuns: 2,
      totalEmployees: 48,
      totalPayouts: 4680000,
      averagePayout: 97500,
      trends: {
        monthlyGrowth: 2.5,
        yearOverYear: 8.3,
      },
    };
  },
};