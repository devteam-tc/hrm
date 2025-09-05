// Centralized API endpoints configuration
// Edit these paths to match your backend API

export const endpoints = {
  // Authentication
  auth: {
    login: '/auth/login',
    logout: '/auth/logout',
    me: '/auth/me',
    refresh: '/auth/refresh',
  },

  // User Profile
  profile: {
    me: '/profile/me',
    update: '/profile/me',
    avatar: '/profile/avatar',
  },

  // Attendance
  attendance: {
    list: '/attendance',
    punch: '/attendance/punch',
    summary: '/attendance/summary',
    exceptions: '/attendance/exceptions',
  },

  // Leave Management
  leave: {
    list: '/leave',
    create: '/leave',
    update: (id) => `/leave/${id}`,
    approve: (id) => `/leave/${id}/approve`,
    reject: (id) => `/leave/${id}/reject`,
    balance: '/leave/balance',
    types: '/leave/types',
    holidays: '/leave/holidays',
  },

  // Employee Management
  employees: {
    list: '/employees',
    detail: (id) => `/employees/${id}`,
    create: '/employees',
    update: (id) => `/employees/${id}`,
    delete: (id) => `/employees/${id}`,
    search: '/employees/search',
  },

  // Payroll
  payroll: {
    runs: '/payroll/runs',
    payslips: '/payroll/payslips',
    payslip: (id) => `/payroll/payslips/${id}`,
    generate: '/payroll/generate',
  },

  // Reports
  reports: {
    attendance: '/reports/attendance',
    leave: '/reports/leave',
    payroll: '/reports/payroll',
    headcount: '/reports/headcount',
    custom: '/reports/custom',
  },

  // Recruitment
  recruitment: {
    jobs: '/recruitment/jobs',
    applications: '/recruitment/applications',
    candidates: '/recruitment/candidates',
    interviews: '/recruitment/interviews',
  },

  // Organization
  organization: {
    settings: '/organization/settings',
    departments: '/organization/departments',
    roles: '/organization/roles',
    policies: '/organization/policies',
  },

  // Helpdesk
  helpdesk: {
    tickets: '/helpdesk/tickets',
    create: '/helpdesk/tickets',
    update: (id) => `/helpdesk/tickets/${id}`,
    categories: '/helpdesk/categories',
  },

  // System
  system: {
    audit: '/system/audit',
    notifications: '/system/notifications',
    settings: '/system/settings',
  },
};