import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuthCheckQuery } from "@/store/api";
import { CircularProgress, Box } from '@mui/material';

const PublicRoute = () => {
    // Check if token exists for initial quick check
    const token = localStorage.getItem("token");
    
    // Use RTK Query to validate token if it exists
    const { data: authData, isLoading, error } = useAuthCheckQuery(undefined, {
        // Skip query if no token exists
        skip: !token,
    });
    
    // Show loading state while validating token
    if (token && isLoading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
                <CircularProgress />
            </Box>
        );
    }
    
    // If token exists and is valid according to API response, redirect to dashboard
    // Otherwise, allow access to public routes like login
    return (token && !error && authData?.success) ? <Navigate to="/dashboard" /> : <Outlet />;
};

export default PublicRoute;

