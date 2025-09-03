import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Chip,
  IconButton,
  TextField,
  MenuItem,
  Avatar,
  Tooltip,
  Grid,
  CircularProgress,
} from '@mui/material'
import DataTable from '../../components/Table/DataTable'
import CustomDialog from '../../components/CustomDialog'
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Person as PersonIcon,
  Search as SearchIcon,
} from '@mui/icons-material'
import { 
  fetchUsers, 
  createUser, 
  updateUserRole, 
  deleteUser, 
  selectUsers, 
  selectUsersLoading 
} from '../../store/slices/userSlice'
import { USER_ROLES, ROLE_LABELS } from '../../utils/constants'
import { formatDate } from '../../utils/helpers'

const Users = () => {
  const dispatch = useDispatch()
  const users = useSelector(selectUsers)
  const loading = useSelector(selectUsersLoading)

  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [searchTerm, setSearchTerm] = useState('')
  const [editDialog, setEditDialog] = useState(false)
  const [addDialog, setAddDialog] = useState(false)
  const [selectedUser, setSelectedUser] = useState(null)
  const [newRole, setNewRole] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  // New user form state
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    password: '',
    role: USER_ROLES.STUDENT
  })
  
  // Define table columns for DataTable
  const columns = [
    { 
      field: 'user',
      headerName: 'User', 
      minWidth: 250,
      renderCell: ({ row }) => (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Avatar sx={{ bgcolor: 'primary.main' }}>
            {row.name?.charAt(0)?.toUpperCase()}
          </Avatar>
          <Box>
            <Typography variant="body2" fontWeight="medium">
              {row.name}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {row.email}
            </Typography>
          </Box>
        </Box>
      )
    },
    { 
      field: 'roleName',
      headerName: 'Role',
      width: 150,
      renderCell: ({ row }) => (
        <Chip
        label={ROLE_LABELS[row.roleName] || row.roleName}
        size="small"
        color={getRoleColor(row.roleName)}
        sx={{ textTransform: 'capitalize' }}
        />
      )
    },
    { 
      field: 'status',
      headerName: 'Status',
      width: 120,
      renderCell: ({ row }) => (
        <Chip
        label={row.status || 'active'}
          size="small"
          color={row.status === 'active' ? 'success' : 'default'}
          />
        )
      },
      { 
        field: 'createdAt',
        headerName: 'Joined',
        width: 150,
        renderCell: ({ row }) => (
          <Typography variant="body2">
          {formatDate(row.createdAt)}
        </Typography>
      )
    },
    { 
      field: 'actions',
      headerName: 'Actions',
      width: 120,
      renderCell: ({ row }) => (
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <Tooltip title="Edit User">
            <IconButton size="small" onClick={() => handleEditUser(row)}>
              <EditIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete User">
            <IconButton 
              size="small" 
              color="error" 
              onClick={() => handleDeleteUser(row.id)}
              >
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      )
    }
  ]
  
  useEffect(() => {
    dispatch(fetchUsers())
  }, [dispatch])
  
  const filteredUsers = Array.isArray(users) ? users.filter(user =>
    user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role?.toLowerCase().includes(searchTerm.toLowerCase())
  ) : []
  
  const handleEditUser = (user) => {
    setSelectedUser(user)
    setNewRole(user.role)
    setEditDialog(true)
  }
  
  const handleUpdateRole = async () => {
    if (selectedUser && newRole) {
      setIsSubmitting(true)
      await dispatch(updateUserRole({ userId: selectedUser.id, role: newRole }))
      setIsSubmitting(false)
      setEditDialog(false)
      setSelectedUser(null)
      dispatch(fetchUsers())
    }
  }
  
  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      await dispatch(deleteUser(userId))
      dispatch(fetchUsers())
    }
  }
  
  const handleOpenAddDialog = () => {
    setNewUser({
      name: '',
      email: '',
      password: '',
      role: USER_ROLES.STUDENT
    });
    setAddDialog(true);
  };
  
  const handleCloseAddDialog = () => {
    setAddDialog(false);
  };
  
  const handleNewUserChange = (e) => {
    const { name, value } = e.target;
    setNewUser(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleAddUser = async () => {
    try {
      setIsSubmitting(true);
      await dispatch(createUser(newUser));
      setIsSubmitting(false);
      setAddDialog(false);
    } catch (error) {
      console.error('Error adding user:', error);
      setIsSubmitting(false);
    }
  };
  
  const getRoleColor = (role) => {
    switch (role) {
      case USER_ROLES.ADMIN:
        return 'error'
        case USER_ROLES.TRAINER:
          return 'warning'
          case USER_ROLES.STUDENT:
            return 'primary'
            default:
              return 'default'
            }
          }
          
          // Pagination is now handled by the DataTable component
          console.log(filteredUsers, "rpw----------------------");
          
          return (
            <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1">
          Users Management
        </Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={handleOpenAddDialog}>
          Add User
        </Button>
      </Box>

      {/* Search */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <TextField
            fullWidth
            placeholder="Search users by name, email, or role..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: <SearchIcon sx={{ mr: 1, color: 'action.active' }} />,
            }}
          />
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card>
        <CardContent>
          <DataTable
            rows={filteredUsers}
            columns={columns}
            loading={loading}
            paginationProps={{
              page,
              setPage,
              limit: rowsPerPage,
              setLimit: setRowsPerPage,
              total: filteredUsers.length
            }}
            customSx={{ boxShadow: 'none' }}
          />
        </CardContent>
      </Card>

      {/* Edit User Dialog */}
      <CustomDialog
        open={editDialog}
        onClose={() => setEditDialog(false)}
        title="Edit User Role"
        maxWidth="sm"
        content={
          <Box sx={{ pt: 2 }}>
            <Typography variant="body2" gutterBottom>
              User: {selectedUser?.name}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Email: {selectedUser?.email}
            </Typography>
            
            <TextField
              fullWidth
              select
              label="Role"
              value={newRole}
              onChange={(e) => setNewRole(e.target.value)}
              margin="normal"
            >
              {Object.values(USER_ROLES).map((role) => (
                <MenuItem key={role} value={role}>
                  {ROLE_LABELS[role]}
                </MenuItem>
              ))}
            </TextField>
          </Box>
        }
        actions={
          <>
            <Button onClick={() => setEditDialog(false)} disabled={isSubmitting}>Cancel</Button>
            <Button 
              variant="contained" 
              onClick={handleUpdateRole} 
              disabled={isSubmitting}
            >
              {isSubmitting ? <CircularProgress size={24} /> : 'Update Role'}
            </Button>
          </>
        }
      />

      {/* Add User Dialog */}
      <CustomDialog
        open={addDialog}
        onClose={handleCloseAddDialog}
        title="Add New User"
        maxWidth="sm"
        content={
          <Box sx={{ pt: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Name"
                  name="name"
                  value={newUser.name}
                  onChange={handleNewUserChange}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Email"
                  name="email"
                  type="email"
                  value={newUser.email}
                  onChange={handleNewUserChange}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Password"
                  name="password"
                  type="password"
                  value={newUser.password}
                  onChange={handleNewUserChange}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  select
                  label="Role"
                  name="role"
                  value={newUser.role}
                  onChange={handleNewUserChange}
                >
                  {Object.values(USER_ROLES).map((role) => (
                    <MenuItem key={role} value={role}>
                      {ROLE_LABELS[role]}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
            </Grid>
          </Box>
        }
        actions={
          <>
            <Button onClick={handleCloseAddDialog} disabled={isSubmitting}>Cancel</Button>
            <Button 
              variant="contained" 
              onClick={handleAddUser}
              disabled={isSubmitting || !newUser.name || !newUser.email || !newUser.password}
            >
              {isSubmitting ? <CircularProgress size={24} /> : 'Add User'}
            </Button>
          </>
        }
      />
    </Box>
  )
}

export default Users