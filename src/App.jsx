import "./App.css";
import React, { useState, useEffect } from 'react';
import LoginPage from "./pages/loginPage/LoginPage";
import DashboardCompareForm from "./pages/compareDashboardPage/DashboardCompareForm";
import ResultPage from "./pages/resultPage/ResultPage";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

function App() {

  const [backgroundColor, setBackgroundColor] = useState('#f5f5f5'); 

  useEffect(() => {
    // This effect runs whenever 'backgroundColor' changes
    document.body.style.backgroundColor = '#f5f5f5';
  }, [backgroundColor]); // Dependency array: re-run effect if 'backgroundColor' changes


  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
          <Route path="/main" element={<PrivateRoute><DashboardCompareForm /></PrivateRoute>} />
          <Route path="/result" element={<PrivateRoute><ResultPage /></PrivateRoute>} />
          <Route path="/" element={<PublicRoute><LoginPage /></PublicRoute>} />
        </Routes>
      </div>
    </Router>
  );
}


const PrivateRoute = ({ children }) => {
  const isLoggedIn = localStorage.getItem("access_token"); 
  return isLoggedIn ? children : <Navigate to="/login" replace />;
};

const PublicRoute = ({ children }) => {
  const isLoggedIn = localStorage.getItem("access_token");
  return isLoggedIn ? <Navigate to="/main" replace /> : children;
};

export default App;


