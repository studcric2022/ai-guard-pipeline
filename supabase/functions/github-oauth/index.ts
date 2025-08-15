import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.45.0';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const url = new URL(req.url);
    let action = url.searchParams.get('action');
    
    // If no action in query params, check the request body
    if (!action && req.method === 'POST') {
      try {
        const body = await req.json();
        action = body.action;
      } catch (e) {
        // If body parsing fails, continue with query param approach
      }
    }
    
    console.log('GitHub OAuth action:', action);

    if (action === 'authorize') {
      // Generate GitHub OAuth URL
      const clientId = Deno.env.get('GITHUB_CLIENT_ID');
      // Use the redirect URI that matches the frontend callback URL
      const redirectUri = `https://ai-detection-pipeline.lovable.app/auth/callback`;
      
      if (!clientId) {
        throw new Error('GitHub Client ID not configured');
      }

      // Required scopes for comprehensive CI/CD monitoring
      const scopes = [
        'repo',                 // Full control of repositories (code, commit statuses, deployments)
        'workflow',             // Update GitHub Actions workflows and runs
        'admin:repo_hook',      // Read and write repository hooks (webhooks)
        'read:org',             // Read organization membership
        'read:user',            // Read user profile data
        'user:email',           // Access user email addresses
        'security_events',      // Read security events
        'admin:org_hook'        // Organization webhooks (if needed for org-level monitoring)
      ].join(' ');

      const githubAuthUrl = new URL('https://github.com/login/oauth/authorize');
      githubAuthUrl.searchParams.set('client_id', clientId);
      githubAuthUrl.searchParams.set('redirect_uri', redirectUri);
      githubAuthUrl.searchParams.set('scope', scopes);
      githubAuthUrl.searchParams.set('state', crypto.randomUUID());

      return new Response(JSON.stringify({ 
        authUrl: githubAuthUrl.toString() 
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (action === 'callback') {
      // Handle OAuth callback
      const code = url.searchParams.get('code');
      const state = url.searchParams.get('state');
      
      if (!code) {
        throw new Error('No authorization code received');
      }

      // Exchange code for access token
      const clientId = Deno.env.get('GITHUB_CLIENT_ID');
      const clientSecret = Deno.env.get('GITHUB_CLIENT_SECRET');
      
      if (!clientId || !clientSecret) {
        throw new Error('GitHub OAuth credentials not configured');
      }

      const tokenResponse = await fetch('https://github.com/login/oauth/access_token', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          client_id: clientId,
          client_secret: clientSecret,
          code: code,
        }),
      });

      const tokenData = await tokenResponse.json();
      
      if (tokenData.error) {
        throw new Error(`GitHub OAuth error: ${tokenData.error_description}`);
      }

      const accessToken = tokenData.access_token;
      const scope = tokenData.scope;

      // Get user info from GitHub
      const userResponse = await fetch('https://api.github.com/user', {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Accept': 'application/vnd.github.v3+json',
        },
      });

      const userData = await userResponse.json();

      if (!userResponse.ok) {
        throw new Error('Failed to fetch user data from GitHub');
      }

      // Store token hash and user data (implement secure storage)
      const supabase = createClient(
        Deno.env.get('SUPABASE_URL') ?? '',
        Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
      );

      // Create a hash of the token for security
      const encoder = new TextEncoder();
      const data = encoder.encode(accessToken);
      const hashBuffer = await crypto.subtle.digest('SHA-256', data);
      const tokenHash = Array.from(new Uint8Array(hashBuffer))
        .map(b => b.toString(16).padStart(2, '0'))
        .join('');

      // Create or sign in user
      const { data: authUser, error: authError } = await supabase.auth.admin.createUser({
        email: userData.email || `${userData.login}@github.local`,
        user_metadata: {
          github_id: userData.id,
          github_login: userData.login,
          full_name: userData.name,
          avatar_url: userData.avatar_url,
          provider: 'github'
        },
        email_confirm: true
      });

      if (authError && !authError.message.includes('already registered')) {
        console.error('Auth error:', authError);
        throw new Error('Failed to create user account');
      }

      let userId = authUser?.user?.id;
      
      // If user already exists, get their ID
      if (!userId) {
        const { data: existingUser } = await supabase.auth.admin.listUsers();
        const user = existingUser.users.find(u => 
          u.user_metadata?.github_id === userData.id
        );
        userId = user?.id;
      }

      if (userId) {
        // Store GitHub token
        const { error: tokenError } = await supabase
          .from('user_github_tokens')
          .upsert({
            user_id: userId,
            access_token_hash: tokenHash,
            token_scope: scope,
            expires_at: null, // GitHub tokens don't expire unless revoked
          });

        if (tokenError) {
          console.error('Token storage error:', tokenError);
        }
      }

      // Redirect to dashboard with success
      const dashboardUrl = `${url.origin}/dashboard?github_auth=success`;
      
      return new Response(null, {
        status: 302,
        headers: {
          ...corsHeaders,
          'Location': dashboardUrl,
        },
      });
    }

    return new Response(JSON.stringify({ error: 'Invalid action' }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('GitHub OAuth error:', error);
    return new Response(JSON.stringify({ 
      error: error.message || 'Internal server error' 
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});