import { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { Box, Container } from '@mui/material';
import { useAuth } from '../hooks/useAuth.jsx';
import LoginForm from '../components/forms/LoginForm';

const Login = () => {
  const { isAuthenticated, isLoading } = useAuth();

  // Redirect if already authenticated
  if (!isLoading && isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  // Show loading state
  if (isLoading) {
    return null;
  }

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        py: 4,
      }}
    >
      <Container maxWidth="sm">
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <LoginForm />
        </Box>
      </Container>
    </Box>
  );
};

export default Login;