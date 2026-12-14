import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

interface User {
  id: string;
  name?: string;
  email: string;
  password: string;
  role: 'client' | 'seller' | 'admin';
  isVerified: boolean;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, role: 'client' | 'seller' | 'admin') => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('bafco_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
  }, []);

  // Save user to localStorage whenever it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('bafco_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('bafco_user');
    }
  }, [user]);

  const login = async (email: string, password: string) => {
    // Mock authentication - in a real app this would call an API
    // For demo purposes, we'll check against a hardcoded user
    if (email === 'test@example.com' && password === 'password123') {
      const mockUser: User = {
        id: '1',
        email,
        password,
        role: 'client',
        isVerified: true,
      };
      setUser(mockUser);
      setIsAuthenticated(true);
    } else {
      throw new Error('Identifiants invalides');
    }
  };

  const register = async (email: string, password: string, role: 'client' | 'seller' | 'admin') => {
    // Mock registration - in a real app this would call an API
    if (role === 'admin') {
      throw new Error('Inscription admin non disponible dans cette version gratuite');
    }
    const mockUser: User = {
      id: Date.now().toString(),
      email,
      password,
      role,
      isVerified: true,
    };
    setUser(mockUser);
    setIsAuthenticated(true);
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};