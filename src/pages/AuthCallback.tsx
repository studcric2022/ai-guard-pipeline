import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';

const AuthCallback = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const handleAuthCallback = async () => {
      try {
        const urlParams = new URLSearchParams(window.location.search);
        const code = urlParams.get('code');
        const state = urlParams.get('state');

        if (!code) {
          console.error('No authorization code received');
          navigate('/dashboard?error=auth_failed');
          return;
        }

        // Call the GitHub OAuth edge function to handle the callback
        const { data, error } = await supabase.functions.invoke('github-oauth', {
          body: { action: 'callback', code, state }
        });

        if (error) {
          console.error('GitHub OAuth error:', error);
          navigate('/dashboard?error=auth_failed');
          return;
        }

        // Success - redirect to dashboard
        navigate('/dashboard?github_auth=success');
      } catch (error) {
        console.error('Auth callback error:', error);
        navigate('/dashboard?error=auth_failed');
      }
    };

    handleAuthCallback();
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
        <p className="text-muted-foreground">Completing GitHub authentication...</p>
      </div>
    </div>
  );
};

export default AuthCallback;