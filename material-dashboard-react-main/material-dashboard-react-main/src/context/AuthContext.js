import React, { createContext, useContext, useState } from "react";
import PropTypes from "prop-types";

// Create the context
const AuthContext = createContext();

// AuthProvider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    const savedToken = localStorage.getItem("token");
    const savedRole = localStorage.getItem("userRole");

    if (savedToken && savedRole) {
      return {
        username: savedUser || "User",
        role: savedRole,
        token: savedToken,
      };
    }
    return null;
  });

  const handleSetUser = (userData) => {
    if (userData) {
      localStorage.setItem("token", userData.token);
      localStorage.setItem("userRole", userData.role);
      localStorage.setItem("user", userData.username);
    } else {
      localStorage.removeItem("token");
      localStorage.removeItem("userRole");
      localStorage.removeItem("user");
    }
    setUser(userData);
  };

  return <AuthContext.Provider value={{ user, setUser: handleSetUser }}>{children}</AuthContext.Provider>;
};

// PropTypes validation
AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

// Custom hook to use the AuthContext
export const useAuth = () => useContext(AuthContext);
