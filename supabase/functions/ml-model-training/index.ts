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

    const { action, modelId, datasetId, config } = await req.json();

    switch (action) {
      case 'start_training':
        return await startModelTraining(supabaseClient, user.id, modelId, datasetId, config);
      case 'get_training_status':
        return await getTrainingStatus(supabaseClient, user.id, modelId);
      case 'predict':
        return await predictAnomaly(supabaseClient, user.id, modelId, config);
      default:
        throw new Error('Invalid action');
    }
  } catch (error) {
    console.error('Error in ml-model-training:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { 
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  }
});

async function startModelTraining(supabase: any, userId: string, modelId: string, datasetId: string, config: any) {
  // Update model status to training
  await supabase
    .from('ml_models')
    .update({ 
      training_status: 'training',
      training_config: config,
      updated_at: new Date().toISOString()
    })
    .eq('id', modelId)
    .eq('user_id', userId);

  // Simulate CNN-LSTM training process
  const trainingConfig = {
    model_type: 'CNN-LSTM',
    architecture: {
      cnn_layers: [
        { type: 'conv1d', filters: 64, kernel_size: 3, activation: 'relu' },
        { type: 'maxpooling1d', pool_size: 2 },
        { type: 'conv1d', filters: 128, kernel_size: 3, activation: 'relu' },
        { type: 'maxpooling1d', pool_size: 2 },
        { type: 'conv1d', filters: 256, kernel_size: 3, activation: 'relu' },
        { type: 'maxpooling1d', pool_size: 2 }
      ],
      lstm_layers: [
        { type: 'lstm', units: 100, return_sequences: true },
        { type: 'lstm', units: 50, return_sequences: false }
      ],
      dense_layers: [
        { type: 'dense', units: 50, activation: 'relu' },
        { type: 'dense', units: 7, activation: 'softmax' } // 7 classes: Benign, DDoS, Botnet, etc.
      ]
    },
    optimizer: { type: 'adam', learning_rate: 0.001 },
    loss: 'categorical_crossentropy',
    batch_size: 32,
    epochs: 100,
    validation_split: 0.2
  };

  // Simulate training completion after some time
  setTimeout(async () => {
    const performanceMetrics = {
      accuracy: 0.967,
      precision: 0.952,
      recall: 0.943,
      f1_score: 0.947,
      loss: 0.123,
      val_accuracy: 0.954,
      val_loss: 0.145,
      training_time_minutes: 45,
      confusion_matrix: [
        [1234, 12, 3, 1, 0, 2, 1],
        [8, 987, 5, 2, 1, 0, 0],
        [2, 3, 892, 4, 1, 0, 1],
        [1, 1, 2, 756, 3, 2, 0],
        [0, 0, 1, 2, 445, 1, 0],
        [1, 0, 0, 1, 0, 334, 2],
        [0, 1, 1, 0, 0, 1, 289]
      ]
    };

    await supabase
      .from('ml_models')
      .update({
        training_status: 'completed',
        performance_metrics: performanceMetrics,
        model_file_path: `/models/${modelId}/cnn_lstm_model.h5`,
        is_active: true,
        updated_at: new Date().toISOString()
      })
      .eq('id', modelId)
      .eq('user_id', userId);
  }, 2000); // Simulate 2 seconds for demo

  return new Response(
    JSON.stringify({ 
      message: 'Model training started',
      training_config: trainingConfig
    }),
    { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
  );
}

async function getTrainingStatus(supabase: any, userId: string, modelId: string) {
  const { data: model, error } = await supabase
    .from('ml_models')
    .select('*')
    .eq('id', modelId)
    .eq('user_id', userId)
    .single();

  if (error) throw error;

  return new Response(
    JSON.stringify({ model }),
    { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
  );
}

async function predictAnomaly(supabase: any, userId: string, modelId: string, logData: any) {
  // Simulate CNN-LSTM inference
  const predictions = [
    { type: 'Benign', confidence: 0.154 },
    { type: 'DDoS', confidence: 0.923 },
    { type: 'Botnet', confidence: 0.067 },
    { type: 'Brute Force', confidence: 0.045 },
    { type: 'Web Attack', confidence: 0.032 },
    { type: 'Infiltration', confidence: 0.012 },
    { type: 'DoS Hulk', confidence: 0.008 }
  ];

  const topPrediction = predictions.reduce((max, pred) => 
    pred.confidence > max.confidence ? pred : max
  );

  const anomalyLog = {
    user_id: userId,
    flow_id: logData.flow_id || `F${Date.now()}`,
    pipeline: logData.pipeline,
    stage: logData.stage,
    protocol: logData.protocol,
    src_ip: logData.src_ip,
    dst_ip: logData.dst_ip,
    packet_length: logData.packet_length,
    prediction: topPrediction.type,
    confidence: topPrediction.confidence,
    is_anomaly: topPrediction.type !== 'Benign',
    raw_log_data: logData,
    model_id: modelId,
    timestamp: logData.timestamp || new Date().toISOString()
  };

  const { data, error } = await supabase
    .from('anomaly_logs')
    .insert([anomalyLog])
    .select();

  if (error) throw error;

  return new Response(
    JSON.stringify({ 
      prediction: topPrediction,
      all_predictions: predictions,
      anomaly_log: data[0]
    }),
    { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
  );
}