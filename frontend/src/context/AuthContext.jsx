import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [customer, setCustomer] = useState(() => {
    const saved = localStorage.getItem('sp_customer');
    return saved ? JSON.parse(saved) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('sp_token') || null);
  const [role, setRole] = useState(() => localStorage.getItem('sp_role') || null);

  const login = (customerData, jwtToken) => {
    setCustomer(customerData);
    setToken(jwtToken);
    setRole(customerData.role);
    localStorage.setItem('sp_customer', JSON.stringify(customerData));
    localStorage.setItem('sp_token', jwtToken);
    localStorage.setItem('sp_role', customerData.role);
  };

  const logout = () => {
    setCustomer(null);
    setToken(null);
    setRole(null);
    localStorage.removeItem('sp_customer');
    localStorage.removeItem('sp_token');
    localStorage.removeItem('sp_role');
  };

  return (
    <AuthContext.Provider value={{ customer, token, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
