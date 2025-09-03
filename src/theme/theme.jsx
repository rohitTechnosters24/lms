import { createTheme } from "@mui/material/styles";

// Color palette
const colors = {
  // Primary colors
  primary: {
    main: '#1d8daf', // Your specified color
    light: '#4db8d9',
    dark: '#156b85',
    contrastText: '#ffffff'
  },
  // Secondary colors
  secondary: {
    main: '#af1d8d', // Complementary purple
    light: '#d94db8',
    dark: '#85156b',
    contrastText: '#ffffff'
  },
  // Success colors
  success: {
    main: '#1daf8d', // Teal variant
    light: '#4dd9b8',
    dark: '#15856b',
    contrastText: '#ffffff'
  },
  // Warning colors
  warning: {
    main: '#af8d1d', // Gold variant
    light: '#d9b84d',
    dark: '#856b15',
    contrastText: '#ffffff'
  },
  // Error colors
  error: {
    main: '#af1d1d', // Red variant
    light: '#d94d4d',
    dark: '#851515',
    contrastText: '#ffffff'
  },
  // Neutral colors
  neutral: {
    white: '#ffffff',
    lightGray: '#f5f7f8',
    gray: '#94a3b8',
    darkGray: '#334155',
    black: '#0f172a'
  }
};

// Function to get design tokens based on mode
export const getDesignTokens = (mode) => ({
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: mode === "light" ? colors.neutral.white : colors.neutral.black,
          color: mode === "light" ? colors.neutral.black : colors.neutral.white,
          boxShadow: mode === "light" 
            ? "0px 2px 4px rgba(29, 141, 175, 0.05)" 
            : "0px 2px 8px rgba(0, 0, 0, 0.3)",
          backdropFilter: 'blur(8px)',
          borderBottom: `1px solid ${mode === "light" ? colors.neutral.lightGray : colors.neutral.darkGray}`
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: mode === "light" ? colors.neutral.white : colors.neutral.black,
          borderRadius:10 ,
          boxShadow: mode === "light" 
            ? "0px 2px 8px rgba(29, 141, 175, 0.05)" 
            : "0px 4px 12px rgba(0, 0, 0, 0.3)",
          border: `1px solid ${mode === "light" ? colors.neutral.lightGray : colors.neutral.darkGray}`,
          transition: 'all 0.3s ease',
          '&:hover': {
            boxShadow: mode === "light" 
              ? "0px 4px 12px rgba(29, 141, 175, 0.1)" 
              : "0px 6px 16px rgba(0, 0, 0, 0.4)"
          }
        }
      }
    },
    MuiButton: {
      styleOverrides: {
        root: {
          // borderRadi piche e
          fontWeight: 600,
          textTransform: 'none',
          padding: '8px 16px',
          transition: 'all 0.2s ease',
          '&:hover': {
            transform: 'translateY(-1px)'
          }
        },
        contained: {
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0px 4px 12px rgba(29, 141, 175, 0.1)'
          }
        }
      }
    },
    MuiInputBase: {
      styleOverrides: {
        root: {
          backgroundColor: mode === "light" ? colors.neutral.white : colors.neutral.black,
          color: mode === "light" ? colors.neutral.black : colors.neutral.white,
          borderRadius: 8,
          transition: 'all 0.2s ease',
          '&:hover': {
            borderColor: colors.primary.main
          },
          '&.Mui-focused': {
            // borderColor: colors.primary.main,
            // boxShadow: `0 0 0 2px ${colors.primary.light}40`
          },
          '&.Mui-disabled': {
            backgroundColor: mode === "light" ? colors.neutral.lightGray : colors.neutral.darkGray,
            color: mode === "light" ? colors.neutral.gray : colors.neutral.gray
          }
        }
      }
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: mode === "light" ? colors.neutral.darkGray : colors.neutral.gray,
          '&.Mui-focused': {
            // color: colors.primary.main
          },
          '&.Mui-disabled': {
            color: mode === "light" ? colors.neutral.gray : colors.neutral.gray
          }
        }
      }
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          color: mode === "light" ? colors.neutral.darkGray : colors.neutral.white,
          transition: 'all 0.2s ease',
          '&:hover': {
            backgroundColor: mode === "light" 
              ? `${colors.primary.main}10` 
              : `${colors.primary.main}20`
          }
        }
      }
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          fontWeight: 500,
          display: 'inline-flex',
          justifyContent: 'center',
          alignItems: 'center',
          '& .MuiChip-label': {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0 12px'
          },
          '&.MuiChip-colorPrimary': {
            backgroundColor: `${colors.primary.main}15`,
            color: colors.primary.main
          },
          '&.MuiChip-colorSecondary': {
            backgroundColor: `${colors.secondary.main}15`,
            color: colors.secondary.main
          },
          '&.MuiChip-colorSuccess': {
            backgroundColor: `${colors.success.main}15`,
            color: colors.success.main
          },
          '&.MuiChip-colorError': {
            backgroundColor: `${colors.error.main}15`,
            color: colors.error.main
          }
        }
      }
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          borderRadius: 0,
        }
      }
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-notchedOutline': {
            // borderColor: '#1d8daf', // your primary color
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            // borderColor: '#156b85',
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            // borderColor: '#1d8daf',
            // boxShadow: `0 0 0 2px #4db8d933`
          }
        }
      }
    },
    MuiDataGrid: {
      defaultProps: {
        autoHeight: true,
        disableColumnMenu: true,
        disableSelectionOnClick: true,
      },
      styleOverrides: {
        root: {
          border: 'none',
          '& .MuiDataGrid-columnHeaders': {
            backgroundColor: colors.primary.main,
            color: colors.primary.contrastText,
            borderRadius: '8px 8px 0 0',
            '& .MuiDataGrid-columnHeader': {
              padding: '8px 16px',
              '& .MuiDataGrid-columnHeaderTitle': {
                fontWeight: 600,
                fontSize: '0.875rem',
                textAlign: 'center',
                width: '100%'
              }
            }
          },
          '& .MuiDataGrid-cell': {
            padding: '8px 16px',
            '& .MuiDataGrid-cellContent': {
              width: '100%',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center'
            },
            '& .MuiChip-root': {
              margin: '0 auto',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center'
            }
          },
          '& .MuiDataGrid-row': {
            '&:hover': {
              backgroundColor: `${colors.primary.main}10`
            }
          },
          '& .MuiDataGrid-columnSeparator': {
            display: 'none'
          },
          '& .MuiDataGrid-cell:focus': {
            outline: 'none'
          },
          '& .MuiDataGrid-footerContainer': {
            borderTop: `1px solid ${colors.neutral.lightGray}`
          }
        }
      }
    }
  },
  typography: {
    fontFamily: `'Poppins', sans-serif`,
    h1: {
      fontWeight: 700,
      fontSize: '2.5rem'
    },
    h2: {
      fontWeight: 700,
      fontSize: '2rem'
    },
    h3: {
      fontWeight: 600,
      fontSize: '1.75rem'
    },
    h4: {
      fontWeight: 600,
      fontSize: '1.5rem'
    },
    h5: {
      fontWeight: 600,
      fontSize: '1.25rem'
    },
    h6: {
      fontWeight: 600,
      fontSize: '1rem'
    },
    subtitle1: {
      fontWeight: 500,
      fontSize: '1rem'
    },
    subtitle2: {
      fontWeight: 500,
      fontSize: '0.875rem'
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.5
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.5
    },
    button: {
      fontWeight: 600,
      textTransform: 'none'
    }
  },
  palette: {
    mode,
    primary: colors.primary,
    secondary: colors.secondary,
    success: colors.success,
    warning: colors.warning,
    error: colors.error,
    background: {
      default: mode === "light" ? colors.neutral.lightGray : colors.neutral.black,
      paper: mode === "light" ? colors.neutral.white : colors.neutral.black
    },
    text: {
      primary: mode === "light" ? colors.neutral.black : colors.neutral.white,
      secondary: mode === "light" ? colors.neutral.darkGray : colors.neutral.gray
    }
  },
  shape: {
    borderRadius: 8
  },
  shadows: [
    'none',
    '0px 2px 4px rgba(29, 141, 175, 0.05)',
    '0px 4px 8px rgba(29, 141, 175, 0.05)',
    '0px 6px 12px rgba(29, 141, 175, 0.05)',
    '0px 8px 16px rgba(29, 141, 175, 0.05)',
    // ... add more shadows as needed
  ]
});

export default createTheme(getDesignTokens("light"));
