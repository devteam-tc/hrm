import { 
  Card, 
  CardContent, 
  Typography, 
  Box, 
  LinearProgress,
  Chip,
  useTheme,
  Skeleton,
} from '@mui/material';

const StatCard = ({ 
  title, 
  value, 
  total, 
  percentage, 
  status,
  description,
  color = 'primary',
  variant = 'default', // 'default', 'progress', 'status'
  loading = false,
  onClick
}) => {
  const theme = useTheme();

  const getStatusColor = (status) => {
    const statusColors = {
      success: 'success',
      warning: 'warning', 
      error: 'error',
      info: 'info',
      default: 'default',
    };
    return statusColors[status] || 'default';
  };

  if (loading) {
    return (
      <Card sx={{ height: '100%' }}>
        <CardContent>
          <Skeleton variant="text" width="70%" height={24} />
          <Skeleton variant="text" width="50%" height={32} sx={{ my: 1 }} />
          {variant === 'progress' && (
            <Skeleton variant="rectangular" width="100%" height={4} sx={{ mt: 2 }} />
          )}
          {variant === 'status' && (
            <Skeleton variant="rectangular" width={80} height={24} sx={{ mt: 1, borderRadius: 3 }} />
          )}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card 
      sx={{ 
        height: '100%',
        cursor: onClick ? 'pointer' : 'default',
        transition: theme.transitions.create(['box-shadow', 'transform'], {
          duration: theme.transitions.duration.shorter,
        }),
        '&:hover': {
          boxShadow: theme.shadows[4],
          ...(onClick && {
            transform: 'translateY(-2px)',
          }),
        },
      }}
      onClick={onClick}
    >
      <CardContent>
        {/* Title */}
        <Typography
          variant="body2"
          color="text.secondary"
          gutterBottom
          sx={{ fontWeight: 500 }}
        >
          {title}
        </Typography>

        {/* Value */}
        <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, mb: 1 }}>
          <Typography
            variant="h5"
            component="div"
            fontWeight={700}
            color={`${color}.main`}
          >
            {value}
          </Typography>
          
          {total && (
            <Typography
              variant="body2"
              color="text.secondary"
            >
              of {total}
            </Typography>
          )}
        </Box>

        {/* Progress Bar */}
        {variant === 'progress' && percentage !== undefined && (
          <Box sx={{ mt: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="body2" color="text.secondary">
                Progress
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {percentage}%
              </Typography>
            </Box>
            <LinearProgress
              variant="determinate"
              value={percentage}
              sx={{
                height: 6,
                borderRadius: 3,
                bgcolor: `${color}.light`,
                '& .MuiLinearProgress-bar': {
                  bgcolor: `${color}.main`,
                  borderRadius: 3,
                },
              }}
            />
          </Box>
        )}

        {/* Status Chip */}
        {variant === 'status' && status && (
          <Box sx={{ mt: 1 }}>
            <Chip
              label={status}
              size="small"
              color={getStatusColor(status)}
              variant="outlined"
            />
          </Box>
        )}

        {/* Description */}
        {description && (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mt: 1 }}
          >
            {description}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
};

export default StatCard;