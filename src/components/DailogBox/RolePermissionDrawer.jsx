import React from 'react';
import {
  Drawer,
  Box,
  Typography,
  Button,
  FormControlLabel,
  Checkbox,
  Divider,
  CircularProgress,
  IconButton,
} from '@mui/material';
import { Close as CloseIcon } from '@mui/icons-material';

const RolePermissionDrawer = ({
  openDrawer,
  selectedRole,
  setOpenDrawer,
  permissionsLoading,
  categorizedPermissions,
  rolePermissions,
  handleCategorySelect,
  handlePermissionChange,
  saveChanges,
}) => {
  const handleClose = () => setOpenDrawer(false);

  return (
    <Drawer anchor="right" open={openDrawer} onClose={handleClose}>
      <Box sx={{ width: 400, p: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6">
            Edit Permissions - {selectedRole?.roleName || selectedRole?.name}
          </Typography>
          <IconButton onClick={handleClose}>
            <CloseIcon />
          </IconButton>
        </Box>

        {permissionsLoading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            <CircularProgress />
          </Box>
        ) : (
          <>
            {Object.entries(categorizedPermissions).map(([category, permissions]) => (
              <Box key={category} sx={{ mb: 3 }}>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={permissions.every(p => rolePermissions.includes(p.id))}
                      indeterminate={
                        permissions.some(p => rolePermissions.includes(p.id)) &&
                        !permissions.every(p => rolePermissions.includes(p.id))
                      }
                      onChange={() => handleCategorySelect(category)}
                    />
                  }
                  label={
                    <Typography variant="subtitle1" fontWeight="bold">
                      {category.toUpperCase()}
                    </Typography>
                  }
                />
                
                <Box sx={{ pl: 3 }}>
                  {permissions.map((permission) => (
                    <FormControlLabel
                      key={permission.id}
                      control={
                        <Checkbox
                          checked={rolePermissions.includes(permission.id)}
                          onChange={() => handlePermissionChange(permission.id)}
                        />
                      }
                      label={permission.name}
                      sx={{ display: 'block' }}
                    />
                  ))}
                </Box>
                <Divider sx={{ mt: 1 }} />
              </Box>
            ))}

            <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
              <Button variant="contained" onClick={saveChanges} fullWidth>
                Save Changes
              </Button>
              <Button variant="outlined" onClick={handleClose} fullWidth>
                Cancel
              </Button>
            </Box>
          </>
        )}
      </Box>
    </Drawer>
  );
};

export default RolePermissionDrawer;

