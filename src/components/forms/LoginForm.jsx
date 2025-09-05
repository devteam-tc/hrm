import { useState } from 'react';
import { 
  Box, 
  TextField, 
  Button, 
  Typography, 
  Alert,
  Paper,
  InputAdornment,
  IconButton,
} from '@mui/material';
import { 
  EmailOutlined, 
  LockOutlined, 
  VisibilityOutlined, 
  VisibilityOffOutlined 
} from '@mui/icons-material';
import { useForm } from 'react-hook-form';
import { useAuth } from '../../hooks/useAuth.jsx';

const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const { loginUser, isLoading } = useAuth();
  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      setError('');
      await loginUser({
        username: data.username,
        password: data.password
      });
    } catch (err) {
      setError('Invalid username or password');
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <Paper
      elevation={8}
      sx={{
        p: 4,
        width: '100%',
        maxWidth: 400,
        borderRadius: 3,
        background: 'linear-gradient(145deg, #ffffff, #f8fafc)',
      }}
    >
      {/* Header */}
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Box
          sx={{
            width: 64,
            height: 64,
            bgcolor: 'primary.main',
            borderRadius: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 16px',
            background: 'linear-gradient(135deg, #2563eb, #3b82f6)',
          }}
        >
          <Typography
            variant="h5"
            fontWeight={700}
            color="white"
          >
            HR
          </Typography>
        </Box>
        
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Welcome Back
        </Typography>
        
        <Typography variant="body2" color="text.secondary">
          Sign in to your HRMS account
        </Typography>
      </Box>

      {/* Error Alert */}
      {loginError && (
        <Alert 
          severity="error" 
          sx={{ mb: 3, borderRadius: 2 }}
        >
          {loginError.message}
        </Alert>
      )}

      {/* Login Form */}
      <Box component="form" onSubmit={handleSubmit(onSubmit)}>
        {/* Email Field */}
        <TextField
          fullWidth
          label="Email Address"
          type="email"
          autoComplete="email"
          autoFocus
          margin="normal"
          error={!!errors.email}
          helperText={errors.email?.message}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <EmailOutlined color="action" />
              </InputAdornment>
            ),
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: 2,
            },
          }}
          {...register('email', {
            required: 'Email is required',
            pattern: {
              value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
              message: 'Invalid email address',
            },
          })}
        />

        {/* Password Field */}
        <TextField
          fullWidth
          label="Password"
          type={showPassword ? 'text' : 'password'}
          autoComplete="current-password"
          margin="normal"
          error={!!errors.password}
          helperText={errors.password?.message}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <LockOutlined color="action" />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={togglePasswordVisibility}
                  edge="end"
                  size="small"
                >
                  {showPassword ? <VisibilityOffOutlined /> : <VisibilityOutlined />}
                </IconButton>
              </InputAdornment>
            ),
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: 2,
            },
          }}
          {...register('password', {
            required: 'Password is required',
            minLength: {
              value: 6,
              message: 'Password must be at least 6 characters',
            },
          })}
        />

        {/* Submit Button */}
        <Button
          type="submit"
          fullWidth
          variant="contained"
          size="large"
          disabled={isLoginLoading}
          sx={{
            mt: 3,
            mb: 2,
            py: 1.5,
            borderRadius: 2,
            fontWeight: 600,
            textTransform: 'none',
            background: 'linear-gradient(135deg, #2563eb, #3b82f6)',
            '&:hover': {
              background: 'linear-gradient(135deg, #1d4ed8, #2563eb)',
            },
          }}
        >
          {isLoginLoading ? 'Signing in...' : 'Sign In'}
        </Button>
      </Box>

      {/* Demo Credentials */}
      <Box
        sx={{
          mt: 3,
          p: 2,
          bgcolor: 'grey.50',
          borderRadius: 2,
          border: 1,
          borderColor: 'grey.200',
        }}
      >
        <Typography variant="body2" fontWeight={600} gutterBottom>
          Demo Credentials:
        </Typography>
        <Typography variant="caption" display="block" color="text.secondary">
          Admin: admin@company.com / demo
        </Typography>
        <Typography variant="caption" display="block" color="text.secondary">
          HR: hr@company.com / demo
        </Typography>
        <Typography variant="caption" display="block" color="text.secondary">
          User: user@company.com / demo
        </Typography>
      </Box>
    </Paper>
  );
};

export default LoginForm;