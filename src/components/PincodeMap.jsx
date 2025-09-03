import React, { useState, useEffect } from 'react';
import { Box, Paper, Typography, CircularProgress, Grid, Alert } from '@mui/material';
import { useRetrieveQuery } from '@/store/api';
import ReactECharts from 'echarts-for-react';
import * as echarts from 'echarts';

// This component will display a visualization of assigned pincodes using ECharts
const PincodeMap = () => {
  const [pincodeData, setPincodeData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [stats, setStats] = useState({
    total: 0,
    uniqueUsers: 0,
    regions: {}
  });

  // Fetch all pincodes data
  const { data, isLoading, isError, error: apiError } = useRetrieveQuery(
    { url: 'pincodes/All' },
    { skip: false }
  );

  // Load India GeoJSON data
  useEffect(() => {
    const loadIndiaMap = async () => {
      try {
        // Register a simple India map for demonstration
        // In production, you would use a proper GeoJSON file with pincode boundaries
        fetch('https://raw.githubusercontent.com/geohacker/india/master/state/india_state.geojson')
          .then(response => response.json())
          .then(geoJson => {
            echarts.registerMap('india', { geoJSON: geoJson });
            setMapLoaded(true);
          })
          .catch(err => {
            console.error('Failed to load India map:', err);
            setError('Failed to load India map data. Using fallback visualization.');
          });
      } catch (err) {
        console.error('Error loading map:', err);
        setError('Failed to load map data. Using fallback visualization.');
      }
    };

    loadIndiaMap();
  }, []);

  useEffect(() => {
    if (data && data.data) {
      setPincodeData(data.data.pincodes || []);
      
      // Calculate statistics
      const uniqueUsers = new Set();
      const regions = {};
      
      // Process pincode data
      (data.data.pincodes || []).forEach(item => {
        if (item.userId) uniqueUsers.add(item.userId);
        
        // Group by first two digits (region)
        const regionCode = item.pincode?.substring(0, 2) || 'Unknown';
        if (!regions[regionCode]) regions[regionCode] = 0;
        regions[regionCode]++;
      });
      
      setStats({
        total: data.data.pincodes?.length || 0,
        uniqueUsers: uniqueUsers.size,
        regions
      });
      
      setLoading(false);
    } else if (isError) {
      console.error('Error fetching pincode data:', apiError);
      setError('Failed to load pincode data. The API endpoint might not exist yet.');
      setLoading(false);
    }
  }, [data, isError, apiError]);

  // Generate mock data for demonstration if API fails
  const generateMockData = () => {
    const mockPincodes = [];
    const mockUsers = ['User A', 'User B', 'User C', 'User D', 'User E'];
    const regions = ['11', '12', '22', '33', '40', '50', '60', '70', '80', '90'];
    
    // Generate 50 random pincodes
    for (let i = 0; i < 50; i++) {
      const region = regions[Math.floor(Math.random() * regions.length)];
      const randomDigits = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
      const userId = Math.floor(Math.random() * 5) + 1;
      
      mockPincodes.push({
        id: i + 1,
        pincode: region + randomDigits,
        userId: userId,
        userName: mockUsers[userId - 1]
      });
    }
    
    return mockPincodes;
  };

  // Use mock data if API fails
  useEffect(() => {
    if (error && !pincodeData.length) {
      const mockData = generateMockData();
      setPincodeData(mockData);
      
      // Calculate statistics from mock data
      const uniqueUsers = new Set();
      const regions = {};
      
      mockData.forEach(item => {
        if (item.userId) uniqueUsers.add(item.userId);
        
        const regionCode = item.pincode.substring(0, 2);
        if (!regions[regionCode]) regions[regionCode] = 0;
        regions[regionCode]++;
      });
      
      setStats({
        total: mockData.length,
        uniqueUsers: uniqueUsers.size,
        regions
      });
    }
  }, [error, pincodeData.length]);

  // Prepare India map visualization
  const getIndiaMapOption = () => {
    // Create a heat map of pincode density by state
    // This is a simplified version - in production, you would map pincodes to actual states/regions
    
    // For demo, we'll create random data points across India
    const data = [];
    const stateNames = [
      'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
      'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
      'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
      'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana',
      'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
    ];
    
    // Create data points for each state
    stateNames.forEach(state => {
      // In production, you would map actual pincodes to states
      // For demo, we'll use random values
      const value = Math.floor(Math.random() * stats.total / 5);
      data.push({
        name: state,
        value: value
      });
    });
    
    return {
      title: {
        text: 'Pincode Distribution Across India',
        left: 'center'
      },
      tooltip: {
        trigger: 'item',
        formatter: '{b}: {c} pincodes'
      },
      visualMap: {
        min: 0,
        max: Math.max(...data.map(item => item.value)),
        text: ['High', 'Low'],
        realtime: false,
        calculable: true,
        inRange: {
          color: ['#e0f7fa', '#006064']
        }
      },
      series: [
        {
          name: 'Pincode Distribution',
          type: 'map',
          map: 'india',
          roam: true,
          emphasis: {
            label: {
              show: true
            }
          },
          data: data
        }
      ]
    };
  };

  // Prepare pie chart for region distribution
  const getRegionPieOption = () => {
    const regionData = Object.entries(stats.regions).map(([region, count]) => ({
      name: `Region ${region}`,
      value: count
    }));
    
    return {
      title: {
        text: 'Pincode Distribution by Region',
        left: 'center'
      },
      tooltip: {
        trigger: 'item',
        formatter: '{a} <br/>{b}: {c} ({d}%)'
      },
      legend: {
        orient: 'vertical',
        left: 'left',
        data: regionData.map(item => item.name)
      },
      series: [
        {
          name: 'Pincodes',
          type: 'pie',
          radius: ['50%', '70%'],
          avoidLabelOverlap: false,
          label: {
            show: false,
            position: 'center'
          },
          emphasis: {
            label: {
              show: true,
              fontSize: '18',
              fontWeight: 'bold'
            }
          },
          labelLine: {
            show: false
          },
          data: regionData
        }
      ]
    };
  };
  
  // Prepare bar chart for user distribution
  const getUserDistributionChart = () => {
    // Group pincodes by user
    const userPincodes = {};
    pincodeData.forEach(item => {
      const userId = item.userId || 'Unknown';
      const userName = item.userName || `User ${userId}`;
      if (!userPincodes[userName]) userPincodes[userName] = 0;
      userPincodes[userName]++;
    });
    
    // Convert to array and sort
    const userData = Object.entries(userPincodes)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10); // Top 10 users
      
    return {
      title: {
        text: 'Top Users by Pincode Assignments',
        left: 'center'
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow'
        }
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        containLabel: true
      },
      xAxis: {
        type: 'value'
      },
      yAxis: {
        type: 'category',
        data: userData.map(item => item.name),
        axisLabel: {
          interval: 0,
          rotate: 30
        }
      },
      series: [
        {
          name: 'Assigned Pincodes',
          type: 'bar',
          data: userData.map(item => item.count)
        }
      ]
    };
  };

  if ((loading && !error && isLoading) || (!mapLoaded && !error)) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" height="400px">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Paper sx={{ p: 3, borderRadius: 2, height: '100%' }}>
      <Typography variant="h6" gutterBottom>
        Pincode Assignments Overview
      </Typography>
      
      {error && (
        <Alert severity="info" sx={{ mb: 3 }}>
          {error} Using demonstration data for visualization.
        </Alert>
      )}
      
      {/* Stats summary */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ p: 2, textAlign: 'center' }}>
            <Typography variant="h4" color="primary">
              {stats.total}
            </Typography>
            <Typography variant="body1">Total Assigned Pincodes</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ p: 2, textAlign: 'center' }}>
            <Typography variant="h4" color="secondary">
              {stats.uniqueUsers}
            </Typography>
            <Typography variant="body1">Users with Assigned Pincodes</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ p: 2, textAlign: 'center' }}>
            <Typography variant="h4" color="success.main">
              {Object.keys(stats.regions).length}
            </Typography>
            <Typography variant="body1">Covered Regions</Typography>
          </Paper>
        </Grid>
      </Grid>
      
      {/* Charts */}
      {pincodeData.length > 0 ? (
        <Grid container spacing={3}>
          {/* India Map */}
          <Grid item xs={12}>
            <Paper elevation={1} sx={{ p: 2, mb: 3 }}>
              <ReactECharts 
                option={getIndiaMapOption()} 
                style={{ height: '500px', width: '100%' }}
              />
            </Paper>
          </Grid>
          
          {/* Region and User Distribution */}
          <Grid item xs={12} md={6}>
            <ReactECharts 
              option={getRegionPieOption()} 
              style={{ height: '400px', width: '100%' }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <ReactECharts 
              option={getUserDistributionChart()} 
              style={{ height: '400px', width: '100%' }}
            />
          </Grid>
        </Grid>
      ) : (
        <Box display="flex" justifyContent="center" alignItems="center" height="300px">
          <Typography variant="h6" color="text.secondary">
            No pincode data available
          </Typography>
        </Box>
      )}
    </Paper>
  );
};

export default PincodeMap; 