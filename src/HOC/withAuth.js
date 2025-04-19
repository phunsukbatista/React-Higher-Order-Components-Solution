// src/HOC/withAuth.js
import React from 'react';
import { Redirect } from 'react-router-dom';

// This is a mock function to simulate authentication check
export const isAuthenticated = () => {
    return localStorage.getItem("isAuthenticated") === "true";  // This would typically come from a backend or global state
};

const withAuth = (WrappedComponent) => {
    return (props) => {
        if (!isAuthenticated()) {
            // If not authenticated, redirect to Login page
            return <Redirect to="/login" />;
        }
        // If authenticated, return the wrapped component
        return <WrappedComponent {...props} />;
    };
};

export default withAuth;
