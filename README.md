# HRMS Pro - Production Ready HR Management System

A modern, production-ready HRMS web application built with React 19, Vite, Material UI, and Tailwind CSS.

## 🚀 Features

- **Role-based Authentication** (User, HR, Admin)
- **Responsive Dashboard** with KPI cards and charts
- **Professional Design System** with Tailwind + MUI integration
- **Mock API Services** with React Query
- **Real-time State Management**
- **Dark/Light Theme Support**
- **Mobile-responsive Design**

## 🛠 Tech Stack

- **Frontend**: React 19, Vite, JavaScript
- **UI**: Material UI v6 + Tailwind CSS
- **Routing**: React Router v6.27+
- **State**: React Query (TanStack)
- **Forms**: React Hook Form
- **Charts**: Recharts
- **Icons**: MUI Icons + Lucide React

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 🔧 Environment Setup

Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=https://your-api.example.com
```

## 👥 Demo Credentials

- **Admin**: admin@company.com / password
- **HR**: hr@company.com / password  
- **User**: user@company.com / password

## 🏗 Architecture

### Role-based Features
- **User**: Dashboard, Profile, Attendance, Leave, Payslips, Tasks, Helpdesk
- **HR**: Employee management, Leave approvals, Recruitment, Reports
- **Admin**: System settings, Payroll, User management, Audit logs

### API Configuration
Edit `src/api/endpoints.js` to match your backend API endpoints.

### Navigation
Update `src/routes/navConfig.js` to modify sidebar navigation for each role.

## 🎨 Design System

The app uses a comprehensive design system with:
- Semantic color tokens
- Consistent spacing and typography  
- Custom component variants
- Professional animations
- Responsive breakpoints

## 📱 Responsive Design

- **Desktop**: Full sidebar with all features
- **Tablet**: Collapsible sidebar  
- **Mobile**: Overlay sidebar with touch-friendly navigation

## 🔐 Authentication Flow

1. Login with email/password
2. JWT token stored in cookies (fallback to localStorage)
3. Role-based route protection
4. Automatic token refresh
5. Secure logout with cache clearing

## 📊 Dashboard Features

- **KPI Cards**: Key metrics with trend indicators
- **Charts**: Interactive data visualization
- **Real-time Updates**: Live data refresh
- **Role-specific Widgets**: Customized for each user type

Built with ❤️ for modern HR teams.