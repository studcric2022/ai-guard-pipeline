import React, { createContext, useContext, useEffect, useState } from 'react';

interface User {
  id: string;
  login: string;
  name: string;
  avatar_url: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  signInWithGitHub: () => void;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in
    const storedUser = localStorage.getItem('github_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const signInWithGitHub = () => {
    // In a real app, this would redirect to GitHub OAuth
    // For prototype, simulate successful login
    const mockUser: User = {
      id: '12345',
      login: 'developer',
      name: 'John Developer',
      avatar_url: 'https://github.com/github.png',
      email: 'john@example.com'
    };
    
    setUser(mockUser);
    localStorage.setItem('github_user', JSON.stringify(mockUser));
  };

  const signOut = () => {
    setUser(null);
    localStorage.removeItem('github_user');
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, signInWithGitHub, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};