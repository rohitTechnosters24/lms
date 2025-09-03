import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormGroup,
  Grid,
  Radio,
  RadioGroup,
  Typography,
  useTheme,
  Chip,
  Stack
} from '@mui/material';
import CustomDialog from '../CustomDialog';
import { FilterAlt, Clear } from '@mui/icons-material';

const FilterDialog = ({
  open,
  onClose,
  categories,
  activeCategory,
  setActiveCategory,
  priceRanges,
  activePrice,
  setActivePrice,
  validityRanges,
  activeValidity,
  setActiveValidity,
  dataRanges,
  activeData,
  setActiveData,
  tags,
  activeTags,
  setActiveTags,
  onApplyFilters
}) => {
  const theme = useTheme();
  const [localActiveCategory, setLocalActiveCategory] = useState(activeCategory);
  const [localActivePrice, setLocalActivePrice] = useState(activePrice);
  const [localActiveValidity, setLocalActiveValidity] = useState(activeValidity);
  const [localActiveData, setLocalActiveData] = useState(activeData);
  const [localActiveTags, setLocalActiveTags] = useState(activeTags || []);

  // Reset local state when dialog opens
  useEffect(() => {
    if (open) {
      setLocalActiveCategory(activeCategory);
      setLocalActivePrice(activePrice);
      setLocalActiveValidity(activeValidity);
      setLocalActiveData(activeData);
      setLocalActiveTags(activeTags || []);
    }
  }, [open, activeCategory, activePrice, activeValidity, activeData, activeTags]);

  // Handle tag selection/deselection
  const handleTagToggle = (tag) => {
    setLocalActiveTags(prev => {
      if (prev.includes(tag)) {
        return prev.filter(t => t !== tag);
      } else {
        return [...prev, tag];
      }
    });
  };

  // Clear all filters
  const handleClearFilters = () => {
    setLocalActiveCategory('All');
    setLocalActivePrice('');
    setLocalActiveValidity('');
    setLocalActiveData('');
    setLocalActiveTags([]);
  };

  // Apply filters and close dialog
  const handleApplyFilters = () => {
    setActiveCategory(localActiveCategory);
    setActivePrice(localActivePrice);
    setActiveValidity(localActiveValidity);
    setActiveData(localActiveData);
    setActiveTags(localActiveTags);
    
    if (onApplyFilters) {
      onApplyFilters({
        category: localActiveCategory,
        price: localActivePrice,
        validity: localActiveValidity,
        data: localActiveData,
        tags: localActiveTags
      });
    }
    
    onClose();
  };

  // Filter content component
  const filterContent = (
    <Box sx={{ display: 'flex', height: '100%' }}>
      {/* Filter Categories - Left Side */}
      <Box
        sx={{
          width: '30%',
          borderRight: `1px solid ${theme.palette.divider}`,
          pr: 2,
          mr: 2,
        }}
      >
        <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 600 }}>
          Plan category
        </Typography>
        <Box>
          {categories.map((category) => (
            <Box
              key={category.id || category.label}
              onClick={() => setLocalActiveCategory(category.label)}
              sx={{
                py: 1.5,
                px: 2,
                cursor: 'pointer',
                borderRadius: 1,
                mb: 0.5,
                bgcolor: localActiveCategory === category.label ? 'primary.50' : 'transparent',
                color: localActiveCategory === category.label ? 'primary.main' : 'text.primary',
                '&:hover': {
                  bgcolor: localActiveCategory === category.label ? 'primary.50' : 'action.hover',
                },
                transition: 'all 0.2s ease',
              }}
            >
              <Typography variant="body2">
                {category.label}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>

      {/* Filter Options - Right Side */}
      <Box sx={{ width: '70%', overflowY: 'auto', pr: 1 }}>
        <Grid container spacing={3}>
          {/* Price Range Filter */}
          {priceRanges && priceRanges.length > 0 && (
            <Grid item xs={12}>
              <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                Price Range
              </Typography>
              <FormControl component="fieldset">
                <RadioGroup
                  value={localActivePrice}
                  onChange={(e) => setLocalActivePrice(e.target.value)}
                >
                  {priceRanges.map((range) => (
                    <FormControlLabel
                      key={range.value}
                      value={range.value}
                      control={<Radio size="small" />}
                      label={range.label}
                    />
                  ))}
                </RadioGroup>
              </FormControl>
            </Grid>
          )}

          {/* Validity Filter */}
          {validityRanges && validityRanges.length > 0 && (
            <Grid item xs={12}>
              <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                Validity
              </Typography>
              <FormControl component="fieldset">
                <RadioGroup
                  value={localActiveValidity}
                  onChange={(e) => setLocalActiveValidity(e.target.value)}
                >
                  {validityRanges.map((range) => (
                    <FormControlLabel
                      key={range.value}
                      value={range.value}
                      control={<Radio size="small" />}
                      label={range.label}
                    />
                  ))}
                </RadioGroup>
              </FormControl>
            </Grid>
          )}

          {/* Data Filter */}
          {dataRanges && dataRanges.length > 0 && (
            <Grid item xs={12}>
              <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                Data
              </Typography>
              <FormControl component="fieldset">
                <RadioGroup
                  value={localActiveData}
                  onChange={(e) => setLocalActiveData(e.target.value)}
                >
                  {dataRanges.map((range) => (
                    <FormControlLabel
                      key={range.value}
                      value={range.value}
                      control={<Radio size="small" />}
                      label={range.label}
                    />
                  ))}
                </RadioGroup>
              </FormControl>
            </Grid>
          )}

          {/* Tags Filter */}
          {tags && tags.length > 0 && (
            <Grid item xs={12}>
              <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 600 }}>
                Benefits
              </Typography>
              <FormGroup>
                {tags.map((tag) => (
                  <FormControlLabel
                    key={tag}
                    control={
                      <Checkbox
                        checked={localActiveTags.includes(tag)}
                        onChange={() => handleTagToggle(tag)}
                        size="small"
                      />
                    }
                    label={tag}
                  />
                ))}
              </FormGroup>
            </Grid>
          )}
        </Grid>

        {/* Active Filters Display */}
        {(localActiveCategory !== 'All' || 
          localActivePrice || 
          localActiveValidity || 
          localActiveData || 
          localActiveTags.length > 0) && (
          <Box sx={{ mt: 3 }}>
            <Typography variant="subtitle2" sx={{ mb: 1 }}>
              Active Filters:
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ gap: 1 }}>
              {localActiveCategory !== 'All' && (
                <Chip 
                  label={`Category: ${localActiveCategory}`}
                  onDelete={() => setLocalActiveCategory('All')}
                  size="small"
                  color="primary"
                  variant="outlined"
                />
              )}
              
              {localActivePrice && (
                <Chip 
                  label={`Price: ${localActivePrice}`}
                  onDelete={() => setLocalActivePrice('')}
                  size="small"
                  color="primary"
                  variant="outlined"
                />
              )}
              
              {localActiveValidity && (
                <Chip 
                  label={`Validity: ${localActiveValidity}`}
                  onDelete={() => setLocalActiveValidity('')}
                  size="small"
                  color="primary"
                  variant="outlined"
                />
              )}
              
              {localActiveData && (
                <Chip 
                  label={`Data: ${localActiveData}`}
                  onDelete={() => setLocalActiveData('')}
                  size="small"
                  color="primary"
                  variant="outlined"
                />
              )}
              
              {localActiveTags.map(tag => (
                <Chip 
                  key={tag}
                  label={tag}
                  onDelete={() => handleTagToggle(tag)}
                  size="small"
                  color="primary"
                  variant="outlined"
                />
              ))}
            </Stack>
          </Box>
        )}
      </Box>
    </Box>
  );

  // Dialog action buttons
  const dialogActions = (
    <>
      <Button 
        onClick={handleClearFilters}
        startIcon={<Clear />}
        color="inherit"
        variant="text"
      >
        Clear All
      </Button>
      <Button 
        onClick={handleApplyFilters}
        startIcon={<FilterAlt />}
        variant="contained"
        color="primary"
      >
        Apply Filters
      </Button>
    </>
  );

  return (
    <CustomDialog
      open={open}
      onClose={onClose}
      title="Filter Plans"
      content={filterContent}
      actions={dialogActions}
      maxWidth="md"
    />
  );
};

export default FilterDialog; 