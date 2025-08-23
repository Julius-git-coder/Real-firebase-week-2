import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Signup from "./Auth/Signup";
import Signin from "./Auth/Signin";

import useAuthStore from "./store/AuthStore";
import Dashboard from "./components/Pages/Dashboard";


const App = () => {
  const { initializing, initialize, isAuthenticated } = useAuthStore();

  // Setup Firebase auth listener
  useEffect(() => {
    const unsubscribe = initialize();
    return () => unsubscribe && unsubscribe();
  }, [initialize]);

  if (initializing) {
    return (
      <div className="flex justify-center items-center h-screen">
        Loading...
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route path="/signup" element={<Signup />} />
        <Route path="/signin" element={<Signin />} />

        {/* Protected route */}
        <Route
          path="/dashboard"
          element={isAuthenticated ? <Dashboard /> : <Navigate to="/signin" />}
        />

        {/* Default route */}
        <Route
          path="*"
          element={<Navigate to={isAuthenticated ? "/dashboard" : "/signin"} />}
        />
      </Routes>
    </Router>
  );
};

export default App;
