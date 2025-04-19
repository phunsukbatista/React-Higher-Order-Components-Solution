// src/components/Login.js
import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';

const Login = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const history = useHistory();

    const handleLogin = () => {
        // Mock authentication process
        localStorage.setItem('isAuthenticated', 'true');
        setIsAuthenticated(true);
        history.push('/dashboard');  // Redirect to Dashboard after login
    };

    return (
        <div>
            <h1>Login Page</h1>
            <button onClick={handleLogin}>Login</button>
            {isAuthenticated && <p>You are now logged in!</p>}
        </div>
    );
};

export default Login;
