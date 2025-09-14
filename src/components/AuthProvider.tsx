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
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        console.log('Auth state change:', event, session?.user?.id);
  
        // Only synchronous state updates here
        setSession(session);
        setUser(session?.user ?? null);
        setIsLoading(false);
  
        // Defer Supabase calls with setTimeout to prevent deadlock
        if (session?.provider_token && session.user) {
          setTimeout(() => {
            supabase.from("user_github_tokens").upsert({
              user_id: session.user.id,
              access_token_hash: session.provider_token,
              token_scope: "repo workflow read:org read:user user:email security_events admin:repo_hook read:discussion read:packages admin:org",
              expires_at: session.expires_at ? new Date(session.expires_at * 1000).toISOString() : null
            }, {
              onConflict: 'user_id'
            }).then(({ error }) => {
              if (error && error.code !== '23505') {
                console.error("Error saving GitHub token:", error);
              } else {
                console.log("GitHub token saved for user:", session.user.id);
              }
            });
          }, 0);
        }
      }
    );
  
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
      
      // Use Supabase's built-in GitHub OAuth
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'github',
        options: {
          redirectTo: `https://preview--ai-detection-pipeline.lovable.app/dashboard`,
          scopes: 'repo workflow read:org read:user user:email security_events admin:repo_hook read:discussion read:packages admin:org'
        }
      });

      if (error) {
        console.error('GitHub sign-in error:', error);
        setIsLoading(false);
        throw error;
      }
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