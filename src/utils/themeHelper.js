/**
 * Helper functions for theme management
 */

/**
 * Force apply dark mode styles by injecting a style element
 * This is a fallback in case the CSS variables don't apply correctly
 */
export const forceDarkModeStyles = () => {
  // Check if style element already exists
  const id = 'dark-mode-force-styles';
  let styleElement = document.getElementById(id);
  
  if (!styleElement) {
    styleElement = document.createElement('style');
    styleElement.id = id;
    // Highest specificity and !important for all rules
    styleElement.innerHTML = `
      html, body, #root, .MuiBox-root, .MuiContainer-root {
        background-color: #121212 !important;
        color: #ffffff !important;
      }
      
      html[data-theme="dark"] *, body.dark-mode *, [data-mui-color-scheme="dark"] * {
        --bg-color: #121212 !important;
        --text-color: #ffffff !important;
        --card-bg: #1e1e1e !important;
      }
      
      .MuiPaper-root, div[class*="MuiPaper-root"] {
        background-color: #1e1e1e !important;
        color: #ffffff !important;
      }
      
      .MuiCard-root, div[class*="MuiCard-root"] {
        background-color: #1e1e1e !important;
        color: #ffffff !important;
        border-color: #333 !important;
      }
      
      .MuiAppBar-root, div[class*="MuiAppBar-root"] {
        background-color: #272727 !important;
        color: #ffffff !important;
      }
      
      .MuiDrawer-paper, div[class*="MuiDrawer-paper"] {
        background-color: #1e1e1e !important;
        color: #ffffff !important;
      }
      
      .MuiTypography-root, *[class*="MuiTypography-root"] {
        color: #ffffff !important;
      }
      
      .MuiListItem-root, .MuiMenuItem-root, li[class*="MuiListItem-root"], li[class*="MuiMenuItem-root"] {
        color: #ffffff !important;
      }
      
      .MuiFormLabel-root, label[class*="MuiFormLabel-root"] {
        color: rgba(255, 255, 255, 0.7) !important;
      }
      
      .MuiInputBase-root, input, textarea, select, div[class*="MuiInputBase-root"] {
        color: #ffffff !important;
        border-color: rgba(255, 255, 255, 0.23) !important;
      }
      
      .MuiOutlinedInput-notchedOutline, fieldset[class*="MuiOutlinedInput-notchedOutline"] {
        border-color: rgba(255, 255, 255, 0.23) !important;
      }
      
      /* Force dark background on Switch components */
      .MuiSwitch-track {
        background-color: rgba(255, 255, 255, 0.3) !important;
      }
      
      /* Force text color on buttons */
      .MuiButton-outlined, .MuiButton-text {
        color: #ffffff !important;
      }
      
      /* Force proper color on selects and dropdowns */
      .MuiSelect-select {
        color: #ffffff !important;
      }
      
      .MuiMenu-paper {
        background-color: #1e1e1e !important;
      }
      
      /* Force all background divs to dark */
      div {
        background-color: transparent !important;
      }
      
      /* Special case for specific components */
      .MuiAlert-root {
        background-color: inherit !important;
      }
    `;
    document.head.appendChild(styleElement);
  }
};

/**
 * Remove force applied dark mode styles
 */
export const removeForceDarkModeStyles = () => {
  const styleElement = document.getElementById('dark-mode-force-styles');
  if (styleElement) {
    styleElement.remove();
  }
};

export default {
  forceDarkModeStyles,
  removeForceDarkModeStyles
};
