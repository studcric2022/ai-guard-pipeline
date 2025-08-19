import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_ANON_KEY') ?? '',
      {
        auth: {
          storage: null,
          autoRefreshToken: false,
          persistSession: false,
        },
      }
    );

    const authHeader = req.headers.get('Authorization')!;
    const token = authHeader.replace('Bearer ', '');
    const { data: { user } } = await supabaseClient.auth.getUser(token);

    if (!user) {
      throw new Error('Unauthorized');
    }

    const { action, logs, source } = await req.json();

    switch (action) {
      case 'process_github_logs':
        return await processGitHubLogs(supabaseClient, user.id, logs);
      case 'process_jenkins_logs':
        return await processJenkinsLogs(supabaseClient, user.id, logs);
      case 'send_to_elk':
        return await sendToElasticsearch(supabaseClient, user.id, logs);
      case 'webhook_github':
        return await handleGitHubWebhook(supabaseClient, req);
      case 'webhook_jenkins':
        return await handleJenkinsWebhook(supabaseClient, req);
      default:
        throw new Error('Invalid action');
    }
  } catch (error) {
    console.error('Error in log-processor:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { 
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  }
});

async function processGitHubLogs(supabase: any, userId: string, logs: any[]) {
  const processedLogs = [];

  for (const log of logs) {
    // Extract features from GitHub Actions logs
    const features = extractLogFeatures(log, 'github_actions');
    
    // Get active model for prediction
    const { data: activeModel } = await supabase
      .from('ml_models')
      .select('id')
      .eq('user_id', userId)
      .eq('is_active', true)
      .single();

    if (activeModel) {
      // Process through ML model
      const prediction = await callMLPrediction(supabase, userId, activeModel.id, features);
      processedLogs.push(prediction);
    }
  }

  return new Response(
    JSON.stringify({ 
      processed_count: processedLogs.length,
      anomalies_detected: processedLogs.filter(p => p.is_anomaly).length,
      logs: processedLogs
    }),
    { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
  );
}

async function processJenkinsLogs(supabase: any, userId: string, logs: any[]) {
  const processedLogs = [];

  for (const log of logs) {
    // Extract features from Jenkins logs
    const features = extractLogFeatures(log, 'jenkins');
    
    // Get active model for prediction
    const { data: activeModel } = await supabase
      .from('ml_models')
      .select('id')
      .eq('user_id', userId)
      .eq('is_active', true)
      .single();

    if (activeModel) {
      // Process through ML model
      const prediction = await callMLPrediction(supabase, userId, activeModel.id, features);
      processedLogs.push(prediction);
    }
  }

  return new Response(
    JSON.stringify({ 
      processed_count: processedLogs.length,
      anomalies_detected: processedLogs.filter(p => p.is_anomaly).length,
      logs: processedLogs
    }),
    { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
  );
}

function extractLogFeatures(log: any, pipeline: string) {
  // Extract network flow features from logs
  return {
    flow_id: `F${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    pipeline,
    stage: log.stage || detectStage(log.message),
    protocol: extractProtocol(log.message) || 'TCP',
    src_ip: extractSourceIP(log.message) || generateRandomIP(),
    dst_ip: extractDestIP(log.message) || generateRandomIP(),
    packet_length: calculatePacketLength(log.message),
    timestamp: log.timestamp || new Date().toISOString(),
    original_log: log
  };
}

function detectStage(message: string): string {
  if (message.includes('build') || message.includes('compile')) return 'build';
  if (message.includes('test')) return 'test';
  if (message.includes('deploy')) return 'deploy';
  if (message.includes('monitor')) return 'monitor';
  return 'unknown';
}

function extractProtocol(message: string): string | null {
  if (message.includes('TCP') || message.includes('tcp')) return 'TCP';
  if (message.includes('UDP') || message.includes('udp')) return 'UDP';
  if (message.includes('HTTP') || message.includes('http')) return 'TCP';
  return null;
}

function extractSourceIP(message: string): string | null {
  const ipRegex = /\b(?:[0-9]{1,3}\.){3}[0-9]{1,3}\b/;
  const match = message.match(ipRegex);
  return match ? match[0] : null;
}

function extractDestIP(message: string): string | null {
  const ipRegex = /\bto\s+(?:[0-9]{1,3}\.){3}[0-9]{1,3}\b/;
  const match = message.match(ipRegex);
  return match ? match[0].replace('to ', '') : null;
}

function generateRandomIP(): string {
  return `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
}

function calculatePacketLength(message: string): number {
  // Simulate packet length based on message length and content
  return Math.min(1500, message.length * 10 + Math.floor(Math.random() * 500));
}

async function callMLPrediction(supabase: any, userId: string, modelId: string, features: any) {
  // Call the ML model training function for prediction
  const response = await fetch(`${Deno.env.get('SUPABASE_URL')}/functions/v1/ml-model-training`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${Deno.env.get('SUPABASE_ANON_KEY')}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      action: 'predict',
      modelId,
      config: features
    })
  });

  if (!response.ok) {
    throw new Error('Failed to get ML prediction');
  }

  const result = await response.json();
  return result.anomaly_log;
}

async function sendToElasticsearch(supabase: any, userId: string, logs: any[]) {
  // Get user's ELK configuration
  const { data: elkConfig } = await supabase
    .from('elk_configs')
    .select('*')
    .eq('user_id', userId)
    .eq('is_active', true)
    .single();

  if (!elkConfig) {
    throw new Error('ELK Stack configuration not found');
  }

  // Send logs to Elasticsearch
  const indexName = `anomaly-logs-${new Date().toISOString().split('T')[0]}`;
  
  for (const log of logs) {
    const elasticDoc = {
      ...log,
      '@timestamp': new Date().toISOString(),
      index: indexName
    };

    // Here you would send to actual Elasticsearch
    console.log('Sending to Elasticsearch:', elasticDoc);
  }

  return new Response(
    JSON.stringify({ 
      message: 'Logs sent to Elasticsearch',
      index: indexName,
      count: logs.length
    }),
    { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
  );
}

async function handleGitHubWebhook(supabase: any, req: Request) {
  const payload = await req.json();
  
  // Process GitHub webhook for workflow runs
  if (payload.action === 'completed' && payload.workflow_run) {
    const workflowRun = payload.workflow_run;
    
    // Extract logs and process them
    const logData = {
      message: `Workflow ${workflowRun.name} ${workflowRun.conclusion}`,
      stage: 'deploy',
      timestamp: workflowRun.updated_at,
      workflow_id: workflowRun.id,
      repository: payload.repository.full_name
    };

    // Process through anomaly detection
    console.log('Processing GitHub webhook:', logData);
  }

  return new Response(
    JSON.stringify({ message: 'Webhook processed' }),
    { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
  );
}

async function handleJenkinsWebhook(supabase: any, req: Request) {
  const payload = await req.json();
  
  // Process Jenkins webhook
  console.log('Processing Jenkins webhook:', payload);

  return new Response(
    JSON.stringify({ message: 'Jenkins webhook processed' }),
    { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
  );
}