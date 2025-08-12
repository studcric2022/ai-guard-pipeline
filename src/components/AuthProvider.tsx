import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';

interface AuthContextType {
  user: User | null;
  session: Session | null;
  isLoading: boolean;
  signInWithGitHub: () => Promise<void>;
  signOut: () => Promise<void>;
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
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Set up auth state listener FIRST
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        console.log('Auth state change:', event, session?.user?.id);
        setSession(session);
        setUser(session?.user ?? null);
        setIsLoading(false);
      }
    );

    // THEN check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      setIsLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signInWithGitHub = async () => {
    try {
      setIsLoading(true);
      
      // Call our GitHub OAuth edge function
      const response = await fetch(`https://ltwclupwoyxsiloxzjwo.supabase.co/functions/v1/github-oauth?action=authorize`, {
        headers: {
          'Authorization': `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx0d2NsdXB3b3l4c2lsb3h6andvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ0MjA2MzksImV4cCI6MjA2OTk5NjYzOX0.0pplko1V8FG4ZIcm0i5mgoE51FBaGhqRwTGZjQEL8Ws`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to initiate GitHub OAuth');
      }

      const { authUrl } = await response.json();
      
      // Redirect to GitHub OAuth
      window.location.href = authUrl;
    } catch (error) {
      console.error('GitHub sign-in error:', error);
      setIsLoading(false);
      throw error;
    }
  };

  const signOut = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
    } catch (error) {
      console.error('Sign out error:', error);
      throw error;
    }
  };

  return (
    <AuthContext.Provider value={{ user, session, isLoading, signInWithGitHub, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};