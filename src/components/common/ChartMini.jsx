import { 
  Card, 
  CardContent, 
  Typography, 
  Box, 
  useTheme,
  Skeleton,
} from '@mui/material';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

const ChartMini = ({ 
  title, 
  data = [], 
  type = 'line', // 'line', 'area', 'bar', 'pie'
  dataKey = 'value',
  xAxisKey = 'name',
  color = 'primary',
  height = 200,
  loading = false,
  showValue = true,
  valuePrefix = '',
  valueSuffix = '',
}) => {
  const theme = useTheme();

  const getColor = (colorName) => {
    const colors = {
      primary: theme.palette.primary.main,
      secondary: theme.palette.secondary.main,
      success: theme.palette.success.main,
      warning: theme.palette.warning.main,
      error: theme.palette.error.main,
      info: theme.palette.info.main,
    };
    return colors[colorName] || colors.primary;
  };

  const chartColor = getColor(color);

  // Calculate total/latest value for display
  const displayValue = () => {
    if (!data.length) return '0';
    
    if (type === 'pie') {
      const total = data.reduce((sum, item) => sum + (item[dataKey] || 0), 0);
      return `${valuePrefix}${total}${valueSuffix}`;
    }
    
    const latest = data[data.length - 1];
    return `${valuePrefix}${latest[dataKey] || 0}${valueSuffix}`;
  };

  if (loading) {
    return (
      <Card sx={{ height: '100%' }}>
        <CardContent>
          <Skeleton variant="text" width="60%" height={24} />
          {showValue && (
            <Skeleton variant="text" width="40%" height={32} sx={{ my: 1 }} />
          )}
          <Skeleton variant="rectangular" width="100%" height={height} />
        </CardContent>
      </Card>
    );
  }

  const renderChart = () => {
    switch (type) {
      case 'area':
        return (
          <AreaChart data={data}>
            <XAxis 
              dataKey={xAxisKey} 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: theme.palette.text.secondary }}
            />
            <YAxis hide />
            <Area
              type="monotone"
              dataKey={dataKey}
              stroke={chartColor}
              fill={chartColor}
              fillOpacity={0.1}
              strokeWidth={2}
            />
          </AreaChart>
        );

      case 'bar':
        return (
          <BarChart data={data}>
            <XAxis 
              dataKey={xAxisKey} 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: theme.palette.text.secondary }}
            />
            <YAxis hide />
            <Bar
              dataKey={dataKey}
              fill={chartColor}
              radius={[2, 2, 0, 0]}
            />
          </BarChart>
        );

      case 'pie':
        const COLORS = [
          chartColor,
          theme.palette.secondary.main,
          theme.palette.success.main,
          theme.palette.warning.main,
          theme.palette.error.main,
        ];

        return (
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={40}
              outerRadius={80}
              paddingAngle={2}
              dataKey={dataKey}
            >
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={COLORS[index % COLORS.length]} 
                />
              ))}
            </Pie>
          </PieChart>
        );

      default: // line
        return (
          <LineChart data={data}>
            <XAxis 
              dataKey={xAxisKey} 
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: theme.palette.text.secondary }}
            />
            <YAxis hide />
            <Line
              type="monotone"
              dataKey={dataKey}
              stroke={chartColor}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, fill: chartColor }}
            />
          </LineChart>
        );
    }
  };

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        {/* Header */}
        <Box sx={{ mb: 2 }}>
          <Typography
            variant="body2"
            color="text.secondary"
            gutterBottom
            sx={{ fontWeight: 500 }}
          >
            {title}
          </Typography>

          {showValue && (
            <Typography
              variant="h5"
              component="div"
              fontWeight={700}
              color="text.primary"
            >
              {displayValue()}
            </Typography>
          )}
        </Box>

        {/* Chart */}
        <Box sx={{ width: '100%', height: height }}>
          <ResponsiveContainer width="100%" height="100%">
            {renderChart()}
          </ResponsiveContainer>
        </Box>
      </CardContent>
    </Card>
  );
};

export default ChartMini;