-- Create table for storing GitHub repositories
CREATE TABLE public.github_repositories (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  github_id BIGINT NOT NULL,
  name TEXT NOT NULL,
  full_name TEXT NOT NULL,
  description TEXT,
  private BOOLEAN NOT NULL DEFAULT false,
  html_url TEXT NOT NULL,
  clone_url TEXT NOT NULL,
  default_branch TEXT DEFAULT 'main',
  language TEXT,
  topics TEXT[],
  has_actions BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  github_created_at TIMESTAMP WITH TIME ZONE,
  github_updated_at TIMESTAMP WITH TIME ZONE,
  UNIQUE(user_id, github_id)
);

-- Create table for storing GitHub workflow runs
CREATE TABLE public.github_workflow_runs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  repository_id UUID NOT NULL REFERENCES public.github_repositories(id) ON DELETE CASCADE,
  github_run_id BIGINT NOT NULL,
  workflow_name TEXT NOT NULL,
  workflow_id BIGINT NOT NULL,
  run_number INTEGER NOT NULL,
  status TEXT NOT NULL, -- queued, in_progress, completed
  conclusion TEXT, -- success, failure, neutral, cancelled, skipped, timed_out, action_required
  branch TEXT NOT NULL,
  commit_sha TEXT NOT NULL,
  commit_message TEXT,
  actor_login TEXT NOT NULL,
  run_started_at TIMESTAMP WITH TIME ZONE,
  run_completed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id, github_run_id)
);

-- Create table for storing workflow logs and anomaly detection
CREATE TABLE public.workflow_logs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  workflow_run_id UUID NOT NULL REFERENCES public.github_workflow_runs(id) ON DELETE CASCADE,
  step_name TEXT NOT NULL,
  log_content TEXT NOT NULL,
  log_level TEXT DEFAULT 'info', -- debug, info, warning, error, critical
  anomaly_score DECIMAL(5,4), -- 0.0000 to 1.0000
  is_anomaly BOOLEAN DEFAULT false,
  anomaly_reason TEXT,
  processed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create table for storing user GitHub tokens (encrypted)
CREATE TABLE public.user_github_tokens (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL UNIQUE,
  access_token_hash TEXT NOT NULL, -- We'll store a hash for security
  token_scope TEXT NOT NULL,
  expires_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.github_repositories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.github_workflow_runs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.workflow_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_github_tokens ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for github_repositories
CREATE POLICY "Users can view their own repositories" 
ON public.github_repositories 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own repositories" 
ON public.github_repositories 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own repositories" 
ON public.github_repositories 
FOR UPDATE 
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own repositories" 
ON public.github_repositories 
FOR DELETE 
USING (auth.uid() = user_id);

-- Create RLS policies for github_workflow_runs
CREATE POLICY "Users can view their own workflow runs" 
ON public.github_workflow_runs 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own workflow runs" 
ON public.github_workflow_runs 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own workflow runs" 
ON public.github_workflow_runs 
FOR UPDATE 
USING (auth.uid() = user_id);

-- Create RLS policies for workflow_logs
CREATE POLICY "Users can view their own workflow logs" 
ON public.workflow_logs 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own workflow logs" 
ON public.workflow_logs 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own workflow logs" 
ON public.workflow_logs 
FOR UPDATE 
USING (auth.uid() = user_id);

-- Create RLS policies for user_github_tokens
CREATE POLICY "Users can view their own tokens" 
ON public.user_github_tokens 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own tokens" 
ON public.user_github_tokens 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own tokens" 
ON public.user_github_tokens 
FOR UPDATE 
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own tokens" 
ON public.user_github_tokens 
FOR DELETE 
USING (auth.uid() = user_id);

-- Create indexes for better performance
CREATE INDEX idx_github_repositories_user_id ON public.github_repositories(user_id);
CREATE INDEX idx_github_workflow_runs_user_id ON public.github_workflow_runs(user_id);
CREATE INDEX idx_github_workflow_runs_repository_id ON public.github_workflow_runs(repository_id);
CREATE INDEX idx_workflow_logs_user_id ON public.workflow_logs(user_id);
CREATE INDEX idx_workflow_logs_workflow_run_id ON public.workflow_logs(workflow_run_id);
CREATE INDEX idx_workflow_logs_anomaly ON public.workflow_logs(is_anomaly) WHERE is_anomaly = true;

-- Add triggers for updated_at columns
CREATE TRIGGER update_github_repositories_updated_at
BEFORE UPDATE ON public.github_repositories
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_github_workflow_runs_updated_at
BEFORE UPDATE ON public.github_workflow_runs
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_user_github_tokens_updated_at
BEFORE UPDATE ON public.user_github_tokens
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();