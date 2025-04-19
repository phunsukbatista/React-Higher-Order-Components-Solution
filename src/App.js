// src/App.js
import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Home from './components/Home';
import Dashboard from './components/Dashboard';
import Login from './components/Login';
import withAuth from './HOC/withAuth';

// Wrap Dashboard component with withAuth HOC to make it protected
const ProtectedDashboard = withAuth(Dashboard);

const App = () => {
  return (
    <Router>
      <div>
        <h1>Authentication App</h1>
        <Switch>
          <Route exact path="/" component={Home} />
          <Route path="/login" component={Login} />
          <Route path="/dashboard" component={ProtectedDashboard} />
        </Switch>
      </div>
    </Router>
  );
};

export default App;
