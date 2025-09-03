import React, { useState } from 'react'
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Chip,
  TextField,
  InputAdornment,
  Tabs,
  Tab,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Avatar,
  Divider,
  LinearProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material'
import {
  Search,
  Work,
  Add,
  Business,
  Schedule,
  LocationOn,
  CheckCircle,
  Pending,
  Star
} from '@mui/icons-material'
import { useRetrieveQuery, useCreateMutation } from '@/store/api'

const StudentInternship = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [activeTab, setActiveTab] = useState(0)
  const [openDialog, setOpenDialog] = useState(false)
  const [newApplication, setNewApplication] = useState({
    company: '',
    position: '',
    coverLetter: ''
  })

  const { data: internshipData, isLoading, refetch } = useRetrieveQuery({
    url: 'student/internships',
    data: { search: searchTerm }
  })

  const [createApplication] = useCreateMutation()

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue)
  }

  const handleApply = async () => {
    try {
      await createApplication({
        url: 'student/internships/apply',
        data: newApplication
      }).unwrap()
      setOpenDialog(false)
      setNewApplication({ company: '', position: '', coverLetter: '' })
      refetch()
    } catch (error) {
      console.error('Failed to apply:', error)
    }
  }

  const availableInternships = internshipData?.available || []
  const myApplications = internshipData?.applications || []
  const currentInternship = internshipData?.current || null

  const getStatusColor = (status) => {
    switch (status) {
      case 'accepted': return 'success'
      case 'pending': return 'warning'
      case 'rejected': return 'error'
      case 'completed': return 'info'
      default: return 'default'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'accepted': return <CheckCircle color="success" />
      case 'pending': return <Pending color="warning" />
      case 'rejected': return <Work color="error" />
      case 'completed': return <Star color="info" />
      default: return <Work color="primary" />
    }
  }

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">
          Internship Program
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => setOpenDialog(true)}
        >
          Apply for Internship
        </Button>
      </Box>

      {/* Search */}
      <Box sx={{ mb: 3 }}>
        <TextField
          fullWidth
          placeholder="Search internships..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
        />
      </Box>

      {/* Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={activeTab} onChange={handleTabChange}>
          <Tab label="Available" />
          <Tab label="My Applications" />
          <Tab label="Current Internship" />
        </Tabs>
      </Box>

      <Grid container spacing={3}>
        {/* Available Internships */}
        {activeTab === 0 && (
          <Grid item xs={12}>
            <Grid container spacing={3}>
              {availableInternships.map((internship) => (
                <Grid item xs={12} sm={6} md={4} key={internship.id}>
                  <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <Avatar sx={{ bgcolor: 'primary.main', mr: 2 }}>
                          <Business />
                        </Avatar>
                        <Box>
                          <Typography variant="h6">{internship.company}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            {internship.position}
                          </Typography>
                        </Box>
                      </Box>

                      <Typography variant="body2" sx={{ mb: 2 }}>
                        {internship.description}
                      </Typography>

                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <LocationOn sx={{ fontSize: 16, mr: 1 }} />
                        <Typography variant="body2">
                          {internship.location}
                        </Typography>
                      </Box>

                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <Schedule sx={{ fontSize: 16, mr: 1 }} />
                        <Typography variant="body2">
                          {internship.duration} months
                        </Typography>
                      </Box>

                      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                        <Chip 
                          label={internship.type} 
                          size="small" 
                          color="primary" 
                          variant="outlined"
                        />
                        <Chip 
                          label={internship.stipend ? `₹${internship.stipend}` : 'Unpaid'} 
                          size="small" 
                          color="secondary" 
                          variant="outlined"
                        />
                      </Box>
                    </CardContent>

                    <CardActions sx={{ p: 2, pt: 0 }}>
                      <Button variant="contained" fullWidth>
                        Apply Now
                      </Button>
                    </CardActions>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Grid>
        )}

        {/* My Applications */}
        {activeTab === 1 && (
          <Grid item xs={12}>
            <Card>
              <CardContent>
                <List>
                  {myApplications.map((application, index) => (
                    <React.Fragment key={application.id}>
                      <ListItem>
                        <ListItemIcon>
                          {getStatusIcon(application.status)}
                        </ListItemIcon>
                        <ListItemText
                          primary={
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Typography variant="h6">{application.position}</Typography>
                              <Typography variant="body2" color="text.secondary">
                                at {application.company}
                              </Typography>
                            </Box>
                          }
                          secondary={
                            <Box>
                              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                                Applied on: {application.appliedDate}
                              </Typography>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                  <LocationOn sx={{ fontSize: 16, mr: 0.5 }} />
                                  <Typography variant="body2">
                                    {application.location}
                                  </Typography>
                                </Box>
                                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                  <Schedule sx={{ fontSize: 16, mr: 0.5 }} />
                                  <Typography variant="body2">
                                    {application.duration} months
                                  </Typography>
                                </Box>
                              </Box>
                            </Box>
                          }
                        />
                        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 1 }}>
                          <Chip 
                            label={application.status} 
                            size="small"
                            color={getStatusColor(application.status)}
                          />
                          {application.status === 'accepted' && (
                            <Button size="small" variant="outlined">
                              View Details
                            </Button>
                          )}
                        </Box>
                      </ListItem>
                      {index < myApplications.length - 1 && <Divider />}
                    </React.Fragment>
                  ))}
                </List>
                {myApplications.length === 0 && (
                  <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 4 }}>
                    No applications found
                  </Typography>
                )}
              </CardContent>
            </Card>
          </Grid>
        )}

        {/* Current Internship */}
        {activeTab === 2 && currentInternship && (
          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <Avatar sx={{ bgcolor: 'success.main', mr: 2, width: 56, height: 56 }}>
                    <Work />
                  </Avatar>
                  <Box>
                    <Typography variant="h5">{currentInternship.position}</Typography>
                    <Typography variant="h6" color="text.secondary">
                      {currentInternship.company}
                    </Typography>
                  </Box>
                </Box>

                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        Progress
                      </Typography>
                      <LinearProgress 
                        variant="determinate" 
                        value={currentInternship.progress} 
                        sx={{ height: 8, borderRadius: 1 }}
                      />
                      <Typography variant="body2" sx={{ mt: 1 }}>
                        {currentInternship.progress}% completed
                      </Typography>
                    </Box>

                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Typography variant="body2">Start Date:</Typography>
                        <Typography variant="body2" fontWeight="bold">
                          {currentInternship.startDate}
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Typography variant="body2">End Date:</Typography>
                        <Typography variant="body2" fontWeight="bold">
                          {currentInternship.endDate}
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Typography variant="body2">Mentor:</Typography>
                        <Typography variant="body2" fontWeight="bold">
                          {currentInternship.mentor}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <Typography variant="h6" gutterBottom>
                      Recent Activities
                    </Typography>
                    <List>
                      {currentInternship.activities?.map((activity, index) => (
                        <ListItem key={index} sx={{ px: 0 }}>
                          <ListItemText
                            primary={activity.title}
                            secondary={activity.date}
                          />
                        </ListItem>
                      ))}
                    </List>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>
        )}

        {activeTab === 2 && !currentInternship && (
          <Grid item xs={12}>
            <Card>
              <CardContent sx={{ textAlign: 'center', py: 4 }}>
                <Work sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
                <Typography variant="h6" color="text.secondary">
                  No Active Internship
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  You don't have any active internship at the moment
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        )}
      </Grid>

      {/* Apply Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Apply for Internship</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
            <TextField
              fullWidth
              label="Company"
              value={newApplication.company}
              onChange={(e) => setNewApplication(prev => ({ ...prev, company: e.target.value }))}
            />
            <TextField
              fullWidth
              label="Position"
              value={newApplication.position}
              onChange={(e) => setNewApplication(prev => ({ ...prev, position: e.target.value }))}
            />
            <TextField
              fullWidth
              label="Cover Letter"
              multiline
              rows={4}
              value={newApplication.coverLetter}
              onChange={(e) => setNewApplication(prev => ({ ...prev, coverLetter: e.target.value }))}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={handleApply} variant="contained">
            Submit Application
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default StudentInternship
