import type { Permission } from '@/store/navbar/navslice';
import { createContext, useState, useContext, useEffect, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  permissions: Permission[];
}

interface AuthContextType {
  isAuthenticated: boolean;
  isLoading: boolean;
  user: User | null;
  setUser: (user: User | null) => void;
 
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    const token = localStorage.getItem('authToken');
    return !!token;
  });
  const [user, setUser] = useState<User | null>(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) return null;
    try {
      const parsedUser = JSON.parse(storedUser);
      // Validate user structure
      if (
        parsedUser &&
        typeof parsedUser === 'object' &&
        'id' in parsedUser &&
        'email' in parsedUser &&
        'firstName' in parsedUser &&
        'lastName' in parsedUser &&
        'role' in parsedUser &&
        'permissions' in parsedUser &&
        Array.isArray(parsedUser.permissions)
      ) {
        return parsedUser as User;
      }

      localStorage.removeItem('user');
      return null;
    } catch (error) {
    
      localStorage.removeItem('user');
      return null;
    }
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const validateAuth = async () => {
      const token = localStorage.getItem('authToken');
      console.log("token in the authcontext",token);
      if (token) {
        const storedUser = localStorage.getItem('user');
        try {
          const parsedUser = storedUser ? JSON.parse(storedUser) : null;
          console.log("parsedUser in the authcontext",parsedUser);
          if (
            parsedUser &&
            typeof parsedUser === 'object' &&
            'id' in parsedUser &&
            'email' in parsedUser &&
            'firstName' in parsedUser &&
            'lastName' in parsedUser &&
            'role' in parsedUser &&
            'permissions' in parsedUser &&
            Array.isArray(parsedUser.permissions)
          ) {
            setUser(parsedUser as User);
            setIsAuthenticated(true);
          } else {
   
            localStorage.removeItem('authToken');
            localStorage.removeItem('user');
            setUser(null);
            setIsAuthenticated(false);
            navigate('/login', { replace: true });
          }
        } catch (error) {

          localStorage.removeItem('authToken');
          localStorage.removeItem('user');
          setUser(null);
          setIsAuthenticated(false);
          navigate('/login', { replace: true });
        }
      } else {
        setIsAuthenticated(false);
        setUser(null);
        localStorage.removeItem('user');
        navigate('/login', { replace: true });
      }
      setIsLoading(false);
    };

    validateAuth();
  }, [navigate]);



  return (
    <AuthContext.Provider value={{ isAuthenticated, isLoading, user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  console.log('useAuth:', context);
  return context;
};