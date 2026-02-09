import React from 'react';
import { Navigate } from 'react-router-dom';

const PublicRoute = ({ children }) => {
    const token = localStorage.getItem('accessToken');

    if (token) {
        return <Navigate to="/" />; // Redirect to home page if already authenticated
    }

    return children; // Render the child components if not authenticated
};

export default PublicRoute;
