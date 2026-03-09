import { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext({
  token: '',
  isAuthenticated: false,
  user: null,
  authenticate: (token, user) => {},
  logout: () => {},
});

function AuthContextProvider({ children }) {
  const [authToken, setAuthToken] = useState();
  const [user, setUser] = useState();

  function authenticate(token, userData) {
    setAuthToken(token);
    setUser(userData);
  }

  function logout() {
    setAuthToken(null);
    setUser(null);
  }

  const value = {
    token: authToken,
    isAuthenticated: !!authToken,
    user: user,
    authenticate: authenticate,
    logout: logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthContextProvider;