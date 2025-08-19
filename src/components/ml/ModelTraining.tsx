import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Brain, Play, Square, TrendingUp, Target, Activity, Zap } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/components/AuthProvider';

interface Dataset {
  id: string;
  name: string;
  dataset_type: string;
  preprocessing_status: string;
  record_count?: number;
  feature_count?: number;
}

interface MLModel {
  id: string;
  name: string;
  training_status: string;
  performance_metrics?: any;
  training_dataset_id?: string;
  created_at: string;
  is_active?: boolean;
}

export const ModelTraining: React.FC = () => {
  const [datasets, setDatasets] = useState<Dataset[]>([]);
  const [models, setModels] = useState<MLModel[]>([]);
  const [training, setTraining] = useState(false);
  const [selectedModel, setSelectedModel] = useState<string | null>(null);
  const { toast } = useToast();
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    dataset_id: '',
    epochs: 100,
    batch_size: 32,
    learning_rate: 0.001
  });

  useEffect(() => {
    loadDatasets();
    loadModels();
  }, []);

  const loadDatasets = async () => {
    try {
      const { data, error } = await supabase
        .from('datasets')
        .select('*')
        .eq('preprocessing_status', 'completed')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setDatasets(data || []);
    } catch (error) {
      console.error('Error loading datasets:', error);
    }
  };

  const loadModels = async () => {
    try {
      const { data, error } = await supabase
        .from('ml_models')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setModels(data || []);
    } catch (error) {
      console.error('Error loading models:', error);
    }
  };

  const startTraining = async () => {
    if (!formData.name || !formData.dataset_id) {
      toast({
        title: "Error",
        description: "Please provide model name and select a dataset",
        variant: "destructive"
      });
      return;
    }

    setTraining(true);

    try {
      // Create model record
      const { data: model, error } = await supabase
        .from('ml_models')
        .insert([
          {
            name: formData.name,
            model_type: 'CNN-LSTM',
            training_dataset_id: formData.dataset_id,
            training_status: 'pending',
            user_id: user?.id,
            architecture: {
              cnn_layers: 3,
              lstm_layers: 2,
              dense_layers: 2,
              total_parameters: 'TBD'
            },
            training_config: {
              epochs: formData.epochs,
              batch_size: formData.batch_size,
              learning_rate: formData.learning_rate,
              optimizer: 'adam',
              loss: 'categorical_crossentropy'
            }
          }
        ])
        .select()
        .single();

      if (error) throw error;

      // Start training via edge function
      const { error: trainingError } = await supabase.functions.invoke('ml-model-training', {
        body: {
          action: 'start_training',
          modelId: model.id,
          datasetId: formData.dataset_id,
          config: {
            epochs: formData.epochs,
            batch_size: formData.batch_size,
            learning_rate: formData.learning_rate
          }
        }
      });

      if (trainingError) throw trainingError;

      setSelectedModel(model.id);
      setModels(prev => [...prev, model]);
      setFormData({ name: '', dataset_id: '', epochs: 100, batch_size: 32, learning_rate: 0.001 });

      toast({
        title: "Success",
        description: "Model training started successfully",
      });

      // Poll for training status
      pollTrainingStatus(model.id);
    } catch (error) {
      console.error('Training error:', error);
      toast({
        title: "Error",
        description: "Failed to start model training",
        variant: "destructive"
      });
      setTraining(false);
    }
  };

  const pollTrainingStatus = async (modelId: string) => {
    const pollInterval = setInterval(async () => {
      try {
        const { data, error } = await supabase.functions.invoke('ml-model-training', {
          body: { action: 'get_training_status', modelId }
        });

        if (error) throw error;

        const updatedModel = data.model;
        setModels(prev => prev.map(m => m.id === modelId ? updatedModel : m));

        if (updatedModel.training_status === 'completed' || updatedModel.training_status === 'failed') {
          clearInterval(pollInterval);
          setTraining(false);
          
          if (updatedModel.training_status === 'completed') {
            toast({
              title: "Training Complete",
              description: `Model ${updatedModel.name} trained successfully`,
            });
          } else {
            toast({
              title: "Training Failed",
              description: `Model ${updatedModel.name} training failed`,
              variant: "destructive"
            });
          }
        }
      } catch (error) {
        console.error('Status polling error:', error);
        clearInterval(pollInterval);
        setTraining(false);
      }
    }, 2000);
  };

  const activateModel = async (modelId: string) => {
    try {
      // Deactivate all other models
      await supabase
        .from('ml_models')
        .update({ is_active: false })
        .neq('id', modelId);

      // Activate selected model
      await supabase
        .from('ml_models')
        .update({ is_active: true })
        .eq('id', modelId);

      loadModels();
      toast({
        title: "Success",
        description: "Model activated successfully",
      });
    } catch (error) {
      console.error('Activation error:', error);
      toast({
        title: "Error",
        description: "Failed to activate model",
        variant: "destructive"
      });
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'secondary';
      case 'training': return 'secondary';
      case 'failed': return 'destructive';
      default: return 'outline';
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5" />
            CNN-LSTM Model Training
          </CardTitle>
          <CardDescription>
            Train a hybrid CNN-LSTM deep learning model for anomaly detection
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="model-name">Model Name</Label>
              <Input
                id="model-name"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Enter model name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dataset-select">Training Dataset</Label>
              <Select
                value={formData.dataset_id}
                onValueChange={(value) => setFormData(prev => ({ ...prev, dataset_id: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select dataset" />
                </SelectTrigger>
                <SelectContent>
                  {datasets.map((dataset) => (
                    <SelectItem key={dataset.id} value={dataset.id}>
                      {dataset.name} ({dataset.record_count?.toLocaleString()} records)
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="epochs">Epochs</Label>
              <Input
                id="epochs"
                type="number"
                value={formData.epochs}
                onChange={(e) => setFormData(prev => ({ ...prev, epochs: parseInt(e.target.value) }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="batch-size">Batch Size</Label>
              <Input
                id="batch-size"
                type="number"
                value={formData.batch_size}
                onChange={(e) => setFormData(prev => ({ ...prev, batch_size: parseInt(e.target.value) }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="learning-rate">Learning Rate</Label>
              <Input
                id="learning-rate"
                type="number"
                step="0.0001"
                value={formData.learning_rate}
                onChange={(e) => setFormData(prev => ({ ...prev, learning_rate: parseFloat(e.target.value) }))}
              />
            </div>
          </div>

          <Button 
            onClick={startTraining} 
            disabled={training || datasets.length === 0}
            className="w-full"
          >
            {training ? (
              <>
                <Square className="mr-2 h-4 w-4" />
                Training in Progress...
              </>
            ) : (
              <>
                <Play className="mr-2 h-4 w-4" />
                Start Training
              </>
            )}
          </Button>

          {datasets.length === 0 && (
            <p className="text-sm text-muted-foreground text-center">
              No preprocessed datasets available. Please upload and preprocess a dataset first.
            </p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Trained Models</CardTitle>
          <CardDescription>
            Manage your trained CNN-LSTM models and view performance metrics
          </CardDescription>
        </CardHeader>
        <CardContent>
          {models.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">
              No models trained yet. Train your first model above.
            </p>
          ) : (
            <div className="space-y-4">
              {models.map((model) => (
                <div 
                  key={model.id}
                  className="p-4 border rounded-lg space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Brain className="h-5 w-5" />
                      <div>
                        <h3 className="font-medium flex items-center gap-2">
                          {model.name}
                          {model.is_active && <Badge variant="secondary">Active</Badge>}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          Created {new Date(model.created_at).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={getStatusColor(model.training_status) as any}>
                        {model.training_status}
                      </Badge>
                      {model.training_status === 'completed' && !model.is_active && (
                        <Button 
                          size="sm" 
                          onClick={() => activateModel(model.id)}
                        >
                          <Zap className="mr-2 h-4 w-4" />
                          Activate
                        </Button>
                      )}
                    </div>
                  </div>

                  {model.performance_metrics && (
                    <>
                      <Separator />
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="text-center">
                          <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
                            <Target className="h-4 w-4" />
                            Accuracy
                          </div>
                          <p className="text-lg font-semibold">
                            {(model.performance_metrics.accuracy * 100).toFixed(1)}%
                          </p>
                        </div>
                        <div className="text-center">
                          <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
                            <TrendingUp className="h-4 w-4" />
                            Precision
                          </div>
                          <p className="text-lg font-semibold">
                            {(model.performance_metrics.precision * 100).toFixed(1)}%
                          </p>
                        </div>
                        <div className="text-center">
                          <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
                            <Activity className="h-4 w-4" />
                            Recall
                          </div>
                          <p className="text-lg font-semibold">
                            {(model.performance_metrics.recall * 100).toFixed(1)}%
                          </p>
                        </div>
                        <div className="text-center">
                          <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
                            <Brain className="h-4 w-4" />
                            F1 Score
                          </div>
                          <p className="text-lg font-semibold">
                            {(model.performance_metrics.f1_score * 100).toFixed(1)}%
                          </p>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};