-- Create anomaly detection related tables

-- Table for storing datasets (CSE-CIC-IDS2017 & CSE-CIC-IDS2018)
CREATE TABLE public.datasets (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  name TEXT NOT NULL,
  file_path TEXT NOT NULL,
  file_size BIGINT NOT NULL,
  dataset_type TEXT NOT NULL CHECK (dataset_type IN ('CSE-CIC-IDS2017', 'CSE-CIC-IDS2018', 'custom')),
  preprocessing_status TEXT NOT NULL DEFAULT 'pending' CHECK (preprocessing_status IN ('pending', 'processing', 'completed', 'failed')),
  preprocessing_config JSONB,
  feature_count INTEGER,
  record_count INTEGER,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.datasets ENABLE ROW LEVEL SECURITY;

-- Create policies for datasets
CREATE POLICY "Users can manage their own datasets" 
ON public.datasets 
FOR ALL 
USING (auth.uid() = user_id);

-- Table for storing ML models
CREATE TABLE public.ml_models (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  name TEXT NOT NULL,
  model_type TEXT NOT NULL DEFAULT 'CNN-LSTM',
  architecture JSONB NOT NULL, -- Store model configuration
  training_dataset_id UUID,
  model_file_path TEXT, -- Path to saved .h5 model file
  training_status TEXT NOT NULL DEFAULT 'pending' CHECK (training_status IN ('pending', 'training', 'completed', 'failed')),
  training_config JSONB,
  performance_metrics JSONB, -- accuracy, precision, recall, f1_score
  is_active BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.ml_models ENABLE ROW LEVEL SECURITY;

-- Create policies for ml_models
CREATE POLICY "Users can manage their own models" 
ON public.ml_models 
FOR ALL 
USING (auth.uid() = user_id);

-- Table for storing anomaly logs (unified schema)
CREATE TABLE public.anomaly_logs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  flow_id TEXT NOT NULL,
  pipeline TEXT NOT NULL CHECK (pipeline IN ('github_actions', 'jenkins')),
  stage TEXT NOT NULL,
  protocol TEXT,
  src_ip INET,
  dst_ip INET,
  packet_length INTEGER,
  prediction TEXT NOT NULL, -- attack type: DDoS, Botnet, Brute Force, Benign, etc.
  confidence NUMERIC(5,4) NOT NULL CHECK (confidence >= 0 AND confidence <= 1),
  is_anomaly BOOLEAN NOT NULL DEFAULT true,
  raw_log_data JSONB,
  model_id UUID,
  processed_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  timestamp TIMESTAMP WITH TIME ZONE NOT NULL
);

-- Enable RLS
ALTER TABLE public.anomaly_logs ENABLE ROW LEVEL SECURITY;

-- Create policies for anomaly_logs
CREATE POLICY "Users can manage their own anomaly logs" 
ON public.anomaly_logs 
FOR ALL 
USING (auth.uid() = user_id);

-- Table for Jenkins integration
CREATE TABLE public.jenkins_configs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  jenkins_url TEXT NOT NULL,
  username TEXT NOT NULL,
  api_token_hash TEXT NOT NULL, -- encrypted token
  project_name TEXT NOT NULL,
  webhook_enabled BOOLEAN NOT NULL DEFAULT false,
  last_sync_at TIMESTAMP WITH TIME ZONE,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.jenkins_configs ENABLE ROW LEVEL SECURITY;

-- Create policies for jenkins_configs
CREATE POLICY "Users can manage their own Jenkins configs" 
ON public.jenkins_configs 
FOR ALL 
USING (auth.uid() = user_id);

-- Table for ELK Stack integration
CREATE TABLE public.elk_configs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  elasticsearch_url TEXT NOT NULL,
  kibana_url TEXT,
  logstash_url TEXT,
  index_pattern TEXT NOT NULL DEFAULT 'anomaly-logs-*',
  api_key_hash TEXT, -- encrypted API key
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.elk_configs ENABLE ROW LEVEL SECURITY;

-- Create policies for elk_configs
CREATE POLICY "Users can manage their own ELK configs" 
ON public.elk_configs 
FOR ALL 
USING (auth.uid() = user_id);

-- Table for Grafana dashboard configs
CREATE TABLE public.grafana_configs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  grafana_url TEXT NOT NULL,
  api_key_hash TEXT NOT NULL, -- encrypted API key
  dashboard_id TEXT,
  dashboard_config JSONB,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.grafana_configs ENABLE ROW LEVEL SECURITY;

-- Create policies for grafana_configs
CREATE POLICY "Users can manage their own Grafana configs" 
ON public.grafana_configs 
FOR ALL 
USING (auth.uid() = user_id);

-- Create indexes for better performance
CREATE INDEX idx_anomaly_logs_user_id ON public.anomaly_logs(user_id);
CREATE INDEX idx_anomaly_logs_timestamp ON public.anomaly_logs(timestamp);
CREATE INDEX idx_anomaly_logs_pipeline ON public.anomaly_logs(pipeline);
CREATE INDEX idx_anomaly_logs_prediction ON public.anomaly_logs(prediction);
CREATE INDEX idx_workflow_logs_anomaly_score ON public.workflow_logs(anomaly_score) WHERE anomaly_score IS NOT NULL;

-- Create trigger for updating timestamps
CREATE TRIGGER update_datasets_updated_at
BEFORE UPDATE ON public.datasets
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_ml_models_updated_at
BEFORE UPDATE ON public.ml_models
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_jenkins_configs_updated_at
BEFORE UPDATE ON public.jenkins_configs
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_elk_configs_updated_at
BEFORE UPDATE ON public.elk_configs
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_grafana_configs_updated_at
BEFORE UPDATE ON public.grafana_configs
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();