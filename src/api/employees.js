// Mock employees API
export const employeesApi = {
  getEmployees: async (filters = {}) => {
    await new Promise(resolve => setTimeout(resolve, 900));
    
    const { department, status, search } = filters;
    
    const mockEmployees = [
      {
        id: 'EMP001',
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@company.com',
        phone: '(555) 123-4567',
        department: 'Engineering',
        position: 'Senior Software Engineer',
        manager: 'Alice Johnson',
        startDate: '2022-01-15',
        status: 'active',
        avatar: null,
        salary: 95000,
        location: 'New York',
      },
      {
        id: 'EMP002',
        firstName: 'Jane',
        lastName: 'Smith',
        email: 'jane.smith@company.com',
        phone: '(555) 234-5678',
        department: 'Human Resources',
        position: 'HR Manager',
        manager: 'CEO',
        startDate: '2021-03-20',
        status: 'active',
        avatar: null,
        salary: 85000,
        location: 'New York',
      },
      {
        id: 'EMP003',
        firstName: 'Bob',
        lastName: 'Johnson',
        email: 'bob.johnson@company.com',
        phone: '(555) 345-6789',
        department: 'Engineering',
        position: 'Frontend Developer',
        manager: 'John Doe',
        startDate: '2023-06-10',
        status: 'active',
        avatar: null,
        salary: 75000,
        location: 'San Francisco',
      },
      {
        id: 'EMP004',
        firstName: 'Sarah',
        lastName: 'Wilson',
        email: 'sarah.wilson@company.com',
        phone: '(555) 456-7890',
        department: 'Marketing',
        position: 'Marketing Manager',
        manager: 'CEO',
        startDate: '2022-09-01',
        status: 'active',
        avatar: null,
        salary: 80000,
        location: 'Chicago',
      },
      {
        id: 'EMP005',
        firstName: 'Mike',
        lastName: 'Brown',
        email: 'mike.brown@company.com',
        phone: '(555) 567-8901',
        department: 'Sales',
        position: 'Sales Representative',
        manager: 'Sarah Wilson',
        startDate: '2023-02-15',
        status: 'inactive',
        avatar: null,
        salary: 65000,
        location: 'Remote',
      },
    ];
    
    let filteredEmployees = [...mockEmployees];
    
    if (department) {
      filteredEmployees = filteredEmployees.filter(emp => 
        emp.department.toLowerCase().includes(department.toLowerCase())
      );
    }
    
    if (status) {
      filteredEmployees = filteredEmployees.filter(emp => emp.status === status);
    }
    
    if (search) {
      const searchLower = search.toLowerCase();
      filteredEmployees = filteredEmployees.filter(emp =>
        emp.firstName.toLowerCase().includes(searchLower) ||
        emp.lastName.toLowerCase().includes(searchLower) ||
        emp.email.toLowerCase().includes(searchLower) ||
        emp.department.toLowerCase().includes(searchLower) ||
        emp.position.toLowerCase().includes(searchLower)
      );
    }
    
    return {
      data: filteredEmployees,
      total: filteredEmployees.length,
      page: 1,
      limit: 50,
    };
  },

  getEmployee: async (id) => {
    await new Promise(resolve => setTimeout(resolve, 600));
    
    const employee = {
      id: id,
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@company.com',
      phone: '(555) 123-4567',
      department: 'Engineering',
      position: 'Senior Software Engineer',
      manager: 'Alice Johnson',
      startDate: '2022-01-15',
      status: 'active',
      avatar: null,
      salary: 95000,
      location: 'New York',
      address: '123 Main St, New York, NY 10001',
      emergencyContact: {
        name: 'Jane Doe',
        relationship: 'Spouse',
        phone: '(555) 123-4568',
      },
      skills: ['JavaScript', 'React', 'Node.js', 'Python'],
      certifications: ['AWS Certified Developer'],
      performanceRating: 4.5,
      lastReviewDate: '2023-12-15',
    };
    
    return employee;
  },

  createEmployee: async (employeeData) => {
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    const newEmployee = {
      id: `EMP${Date.now()}`,
      ...employeeData,
      status: 'active',
      startDate: new Date().toISOString().split('T')[0],
    };
    
    return newEmployee;
  },

  updateEmployee: async (id, updates) => {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    return {
      id: id,
      ...updates,
      updatedAt: new Date().toISOString(),
    };
  },

  deleteEmployee: async (id) => {
    await new Promise(resolve => setTimeout(resolve, 600));
    
    return { success: true, id: id };
  },

  searchEmployees: async (query) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // This would normally search through all employees
    // For demo, returning a subset
    return [
      {
        id: 'EMP001',
        firstName: 'John',
        lastName: 'Doe',
        position: 'Senior Software Engineer',
        department: 'Engineering',
        avatar: null,
      },
      {
        id: 'EMP002',
        firstName: 'Jane',
        lastName: 'Smith',
        position: 'HR Manager',
        department: 'Human Resources',
        avatar: null,
      },
    ];
  },

  getDepartments: async () => {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return [
      { id: 'engineering', name: 'Engineering', employeeCount: 25 },
      { id: 'hr', name: 'Human Resources', employeeCount: 8 },
      { id: 'marketing', name: 'Marketing', employeeCount: 12 },
      { id: 'sales', name: 'Sales', employeeCount: 15 },
      { id: 'finance', name: 'Finance', employeeCount: 6 },
      { id: 'operations', name: 'Operations', employeeCount: 10 },
    ];
  },
};