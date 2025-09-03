import React from 'react'
import {
  Card,
  CardContent,
  Typography,
  Box,
  Avatar,
  IconButton,
  Skeleton,
} from '@mui/material'
import { ArrowForward as ArrowForwardIcon } from '@mui/icons-material'

const DashboardCard = ({
  title,
  value,
  subtitle,
  icon,
  color = 'primary',
  onClick,
  loading = false,
  trend,
  trendColor = 'success.main',
}) => {
  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        cursor: onClick ? 'pointer' : 'default',
        transition: 'all 0.2s ease-in-out',
        '&:hover': onClick ? {
          transform: 'translateY(-2px)',
          boxShadow: 4,
        } : {},
      }}
      onClick={onClick}
    >
      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            mb: 2,
          }}
        >
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {title}
            </Typography>
            {loading ? (
              <Skeleton variant="text" width="60%" height={40} />
            ) : (
              <Typography variant="h4" component="div" fontWeight="bold">
                {value}
              </Typography>
            )}
            {subtitle && (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                {subtitle}
              </Typography>
            )}
            {trend && (
              <Typography
                variant="body2"
                sx={{ color: trendColor, mt: 0.5, fontWeight: 500 }}
              >
                {trend}
              </Typography>
            )}
          </Box>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
            <Avatar
              sx={{
                bgcolor: `${color}.light`,
                color: `${color}.contrastText`,
                width: 48,
                height: 48,
              }}
            >
              {icon}
            </Avatar>
            {onClick && (
              <IconButton
                size="small"
                sx={{
                  bgcolor: `${color}.main`,
                  color: `${color}.contrastText`,
                  '&:hover': {
                    bgcolor: `${color}.dark`,
                  },
                }}
              >
                <ArrowForwardIcon fontSize="small" />
              </IconButton>
            )}
          </Box>
        </Box>
      </CardContent>
    </Card>
  )
}

const DashboardCards = ({ cards, loading = false }) => {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: '1fr',
          sm: 'repeat(2, 1fr)',
          md: 'repeat(3, 1fr)',
          lg: 'repeat(4, 1fr)',
        },
        gap: 3,
        mb: 4,
      }}
    >
      {cards.map((card, index) => (
        <DashboardCard key={index} {...card} loading={loading} />
      ))}
    </Box>
  )
}

export default DashboardCards




