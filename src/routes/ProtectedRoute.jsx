import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuthCheckQuery } from "@/store/api";
import { CircularProgress, Box } from '@mui/material';

const ProtectedRoute = () => {
    // Check if token exists for initial quick check
    const token = localStorage.getItem("token");
    
    // Make sure token is valid
    const isValidToken = token && token !== 'undefined' && token !== 'null';
    
    // Use RTK Query to validate token if it exists
    const { data: authData, isLoading, error } = useAuthCheckQuery(undefined, {
        // Skip query if no token exists or is invalid
        skip: !isValidToken,
    });
    
    // If token is invalid, clear it
    React.useEffect(() => {
        if (token && !isValidToken) {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
        }
    }, [token, isValidToken]);
    
    // Show loading state while validating token
    if (isValidToken && isLoading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
                <CircularProgress />
            </Box>
        );
    }
    
    // Handle API error case
    if (error) {
        console.error("Auth check failed:", error);
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        return <Navigate to="/login" />;
    }
    
    // If token exists and is valid according to API response, allow access
    // If token is invalid or if no token exists, redirect to login
    return (isValidToken && authData?.success) ? <Outlet /> : <Navigate to="/login" />;
};

export default ProtectedRoute;

