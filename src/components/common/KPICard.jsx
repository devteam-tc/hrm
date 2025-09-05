import { 
  Card, 
  CardContent, 
  Typography, 
  Box, 
  useTheme,
  Skeleton,
} from '@mui/material';
import { TrendingUpOutlined, TrendingDownOutlined } from '@mui/icons-material';

const KPICard = ({ 
  title, 
  value, 
  subtitle, 
  trend, 
  trendValue, 
  icon: IconComponent,
  color = 'primary',
  loading = false,
  onClick
}) => {
  const theme = useTheme();

  const getTrendColor = () => {
    if (!trend) return 'text.secondary';
    return trend === 'up' ? 'success.main' : 'error.main';
  };

  const getTrendIcon = () => {
    if (!trend) return null;
    return trend === 'up' ? <TrendingUpOutlined /> : <TrendingDownOutlined />;
  };

  if (loading) {
    return (
      <Card 
        sx={{ 
          height: '100%',
          '&:hover': {
            boxShadow: theme.shadows[4],
          },
        }}
      >
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
            <Box sx={{ flex: 1 }}>
              <Skeleton variant="text" width="60%" height={24} />
              <Skeleton variant="text" width="40%" height={40} sx={{ my: 1 }} />
              <Skeleton variant="text" width="80%" height={20} />
            </Box>
            <Skeleton variant="circular" width={48} height={48} />
          </Box>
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
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
          {/* Content */}
          <Box sx={{ flex: 1, minWidth: 0 }}>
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
            <Typography
              variant="h4"
              component="div"
              fontWeight={700}
              color="text.primary"
              sx={{ 
                mb: 1,
                fontSize: { xs: '1.5rem', sm: '2rem' },
                lineHeight: 1.2,
              }}
            >
              {value}
            </Typography>

            {/* Subtitle and Trend */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              {subtitle && (
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ flex: 1, minWidth: 0 }}
                >
                  {subtitle}
                </Typography>
              )}

              {trend && trendValue && (
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 0.5,
                    color: getTrendColor(),
                  }}
                >
                  {getTrendIcon()}
                  <Typography
                    variant="body2"
                    fontWeight={600}
                    sx={{ color: 'inherit' }}
                  >
                    {trendValue}
                  </Typography>
                </Box>
              )}
            </Box>
          </Box>

          {/* Icon */}
          {IconComponent && (
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 2,
                bgcolor: `${color}.light`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <IconComponent 
                sx={{ 
                  fontSize: 24,
                  color: `${color}.main`,
                }} 
              />
            </Box>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

export default KPICard;