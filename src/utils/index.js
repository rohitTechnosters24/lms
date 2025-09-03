/**
 * Handle API response transformations
 * @param {Object} response - API response from server
 * @returns {Object} Transformed response
 */
export const responseHandler = (response) => {
  // Standard successful response handler
  return response;
};

/**
 * Handle API error transformations
 * @param {Object} error - API error from server
 * @returns {Object} Transformed error
 */
export const errorHandler = (error) => {
  // Transform error object to a standard format
  if (error.data) {
    return {
      status: error.status,
      message: error.data.message || 'An error occurred',
      errors: error.data.errors || [],
    };
  }
  
  return {
    status: error.status || 500,
    message: 'Network error or server unavailable',
    errors: [],
  };
};

