// src/context/AuthContext.tsx
import React, { createContext, useContext, useState, useEffect } from 'react';

interface AuthContextType {
  user: UserType | null;
  token: string | null;
  login: (userData: userType) => void;
  logout: () => void;
  loading: boolean;
}
interface UserType {
  name: string;
  email:string;
  role: string;
  token: string;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  token: null,
  login: () => {},
  logout: () => {},
  loading: true,
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [user, setUser] = useState<UserType | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedToken = localStorage.getItem("token");
     // console.log("Restoring from localStorage:", { storedUser, storedToken });
    if(storedUser && storedToken) {
      try{
         // console.log("Parsed user from localStorage:", JSON.parse(storedUser)); // 👈 Check if role is present
      const parsedUser: UserType = JSON.parse(storedUser);
      setUser(parsedUser);
      // console.log('✅ Restored user from localStorage:', parsedUser);
      setToken(storedToken)
    } catch(err) {
      console.error("Failed to parse user from localStorage:", err);
      setUser(null);
      setToken(null);
      }
    }
    setLoading(false);
  }, []);

  const login = (userData: UserType) =>{
    setUser(userData);
    setToken(userData.token || "")
    localStorage.setItem('user', JSON.stringify(userData))
    localStorage.setItem('token', userData.token || "")
    console.log("User data at login:", userData)
 };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
