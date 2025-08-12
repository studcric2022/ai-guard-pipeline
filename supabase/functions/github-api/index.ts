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
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      {
        global: {
          headers: { Authorization: req.headers.get('Authorization')! },
        },
      }
    );

    // Get current user
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      throw new Error('Unauthorized');
    }

    const url = new URL(req.url);
    const action = url.searchParams.get('action');
    
    console.log('GitHub API action:', action);

    // Get user's GitHub token (you'd need to implement secure token storage/retrieval)
    const { data: tokenData } = await supabase
      .from('user_github_tokens')
      .select('*')
      .eq('user_id', user.id)
      .single();

    if (!tokenData) {
      throw new Error('GitHub token not found. Please re-authenticate.');
    }

    // Note: In production, you'd need to securely store and retrieve the actual token
    // For now, we'll use a placeholder - implement proper token encryption/decryption
    const githubToken = Deno.env.get('GITHUB_TOKEN'); // Fallback for development

    if (action === 'repositories') {
      // Fetch user repositories
      const reposResponse = await fetch('https://api.github.com/user/repos?type=all&sort=updated&per_page=100', {
        headers: {
          'Authorization': `Bearer ${githubToken}`,
          'Accept': 'application/vnd.github.v3+json',
        },
      });

      if (!reposResponse.ok) {
        throw new Error('Failed to fetch repositories');
      }

      const repos = await reposResponse.json();
      
      // Filter repositories that have GitHub Actions
      const reposWithActions = [];
      for (const repo of repos) {
        try {
          const workflowsResponse = await fetch(`https://api.github.com/repos/${repo.full_name}/actions/workflows`, {
            headers: {
              'Authorization': `Bearer ${githubToken}`,
              'Accept': 'application/vnd.github.v3+json',
            },
          });
          
          if (workflowsResponse.ok) {
            const workflows = await workflowsResponse.json();
            reposWithActions.push({
              ...repo,
              has_actions: workflows.total_count > 0,
              workflows: workflows.workflows || []
            });
          } else {
            reposWithActions.push({
              ...repo,
              has_actions: false,
              workflows: []
            });
          }
        } catch (error) {
          console.error(`Error checking workflows for ${repo.full_name}:`, error);
          reposWithActions.push({
            ...repo,
            has_actions: false,
            workflows: []
          });
        }
      }

      return new Response(JSON.stringify({ repositories: reposWithActions }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (action === 'workflow-runs') {
      const owner = url.searchParams.get('owner');
      const repo = url.searchParams.get('repo');
      
      if (!owner || !repo) {
        throw new Error('Owner and repo parameters required');
      }

      // Fetch recent workflow runs
      const runsResponse = await fetch(`https://api.github.com/repos/${owner}/${repo}/actions/runs?per_page=50`, {
        headers: {
          'Authorization': `Bearer ${githubToken}`,
          'Accept': 'application/vnd.github.v3+json',
        },
      });

      if (!runsResponse.ok) {
        throw new Error('Failed to fetch workflow runs');
      }

      const runs = await runsResponse.json();

      return new Response(JSON.stringify({ workflow_runs: runs.workflow_runs }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    if (action === 'workflow-logs') {
      const owner = url.searchParams.get('owner');
      const repo = url.searchParams.get('repo');
      const runId = url.searchParams.get('run_id');
      
      if (!owner || !repo || !runId) {
        throw new Error('Owner, repo, and run_id parameters required');
      }

      // Fetch workflow run logs
      const logsResponse = await fetch(`https://api.github.com/repos/${owner}/${repo}/actions/runs/${runId}/logs`, {
        headers: {
          'Authorization': `Bearer ${githubToken}`,
          'Accept': 'application/vnd.github.v3+json',
        },
      });

      if (!logsResponse.ok) {
        throw new Error('Failed to fetch workflow logs');
      }

      // The response is a zip file, we'd need to process it
      const logsBlob = await logsResponse.blob();
      
      // For now, return basic info - implement log processing as needed
      return new Response(JSON.stringify({ 
        message: 'Logs fetched successfully',
        size: logsBlob.size,
        run_id: runId 
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ error: 'Invalid action' }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('GitHub API error:', error);
    return new Response(JSON.stringify({ 
      error: error.message || 'Internal server error' 
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});