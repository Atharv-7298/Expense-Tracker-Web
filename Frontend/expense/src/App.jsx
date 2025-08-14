import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate
} from 'react-router-dom';

import {Toaster} from 'react-hot-toast';

// Pages
import Login from './pages/Auth/Login.jsx';
import SignUp from './pages/Auth/SignUp.jsx';
import Home from './pages/Dashboard/Home.jsx';
import Income from './pages/Dashboard/Income.jsx';
import Expense from './pages/Dashboard/Expense.jsx';

// Layouts
import AuthLayout from './components/layouts/AuthLayout.jsx';
import DashboardLayout from './components/layouts/DashboardLayout.jsx';

// Context
import UserProvider from './context/userContext.jsx';

const App = () => {
  return (
    <UserProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Root />} />

          {/* Auth Layout */}
          <Route
            path="/login"
            element={
              <AuthLayout>
                <Login />
              </AuthLayout>
            }
          />
          <Route
            path="/signup"
            element={
              <AuthLayout>
                <SignUp />
              </AuthLayout>
            }
          />

          {/* Dashboard Layout */}
          <Route
            path="/dashboard"
            element={
              <DashboardLayout activeMenu="Dashboard">
                <Home />
              </DashboardLayout>
            }
          />
          <Route
            path="/income"
            element={
              <DashboardLayout activeMenu="Income">
                <Income />
              </DashboardLayout>
            }
          />
          <Route
            path="/expense"
            element={
              <DashboardLayout activeMenu="Expense">
                <Expense />
              </DashboardLayout>
            }
          />
        </Routes>
      </Router>


      <Toaster
        toastOptions = {{
          className : "",
          style:{
            fontSize :'13px'
          }, 
        }}
      />

    </UserProvider>
  );
};

const Root = () => {
  const isAuthenticated = !!localStorage.getItem('token');
  return isAuthenticated ? <Navigate to="/dashboard" /> : <Navigate to="/login" />;
};

export default App;
