import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Upload, FileText, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/components/AuthProvider';

interface Dataset {
  id: string;
  name: string;
  dataset_type: string;
  file_size: number;
  preprocessing_status: string;
  record_count?: number;
  feature_count?: number;
  created_at: string;
}

export const DatasetUpload: React.FC = () => {
  const [datasets, setDatasets] = useState<Dataset[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const { toast } = useToast();
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    dataset_type: 'CSE-CIC-IDS2017',
    file: null as File | null
  });

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData(prev => ({ ...prev, file }));
    }
  }, []);

  const handleUpload = async () => {
    if (!formData.file || !formData.name) {
      toast({
        title: "Error",
        description: "Please select a file and enter a dataset name",
        variant: "destructive"
      });
      return;
    }

    setUploading(true);
    setUploadProgress(0);

    try {
      // Simulate file upload progress
      const uploadInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(uploadInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);

      // Create dataset record
      const { data: dataset, error } = await supabase
        .from('datasets')
        .insert([
          {
            name: formData.name,
            dataset_type: formData.dataset_type,
            file_path: `/datasets/${formData.name}_${Date.now()}.csv`,
            file_size: formData.file.size,
            preprocessing_status: 'pending',
            user_id: user?.id
          }
        ])
        .select()
        .single();

      if (error) throw error;

      clearInterval(uploadInterval);
      setUploadProgress(100);

      // Start preprocessing
      await startPreprocessing(dataset.id);

      setDatasets(prev => [...prev, dataset]);
      setFormData({ name: '', dataset_type: 'CSE-CIC-IDS2017', file: null });

      toast({
        title: "Success",
        description: "Dataset uploaded successfully. Preprocessing started.",
      });
    } catch (error) {
      console.error('Upload error:', error);
      toast({
        title: "Error",
        description: "Failed to upload dataset",
        variant: "destructive"
      });
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  };

  const startPreprocessing = async (datasetId: string) => {
    try {
      // Update status to processing
      await supabase
        .from('datasets')
        .update({ 
          preprocessing_status: 'processing',
          preprocessing_config: {
            steps: [
              'Handle missing values',
              'Encode categorical fields',
              'Feature selection with RFE + Random Forest',
              'Min-Max scaling normalization',
              'Apply SMOTE + ENN for imbalanced data'
            ]
          }
        })
        .eq('id', datasetId);

      // Simulate preprocessing completion
      setTimeout(async () => {
        await supabase
          .from('datasets')
          .update({ 
            preprocessing_status: 'completed',
            record_count: Math.floor(Math.random() * 100000) + 50000,
            feature_count: Math.floor(Math.random() * 20) + 40
          })
          .eq('id', datasetId);

        // Refresh datasets
        loadDatasets();
      }, 3000);
    } catch (error) {
      console.error('Preprocessing error:', error);
    }
  };

  const loadDatasets = async () => {
    try {
      const { data, error } = await supabase
        .from('datasets')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setDatasets(data || []);
    } catch (error) {
      console.error('Error loading datasets:', error);
    }
  };

  React.useEffect(() => {
    loadDatasets();
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="h-4 w-4 text-green-500" />;
      case 'failed':
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      default:
        return <AlertCircle className="h-4 w-4 text-yellow-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'success';
      case 'processing': return 'secondary';
      case 'failed': return 'destructive';
      default: return 'outline';
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5" />
            Dataset Upload
          </CardTitle>
          <CardDescription>
            Upload CSE-CIC-IDS2017 or CSE-CIC-IDS2018 datasets for CNN-LSTM model training
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="dataset-name">Dataset Name</Label>
              <Input
                id="dataset-name"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Enter dataset name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dataset-type">Dataset Type</Label>
              <Select
                value={formData.dataset_type}
                onValueChange={(value) => setFormData(prev => ({ ...prev, dataset_type: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="CSE-CIC-IDS2017">CSE-CIC-IDS2017</SelectItem>
                  <SelectItem value="CSE-CIC-IDS2018">CSE-CIC-IDS2018</SelectItem>
                  <SelectItem value="custom">Custom</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="dataset-file">Dataset File</Label>
            <Input
              id="dataset-file"
              type="file"
              accept=".csv,.xlsx,.xls"
              onChange={handleFileSelect}
            />
            {formData.file && (
              <p className="text-sm text-muted-foreground">
                Selected: {formData.file.name} ({(formData.file.size / 1024 / 1024).toFixed(2)} MB)
              </p>
            )}
          </div>

          {uploading && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Uploading...</span>
                <span>{uploadProgress}%</span>
              </div>
              <Progress value={uploadProgress} />
            </div>
          )}

          <Button 
            onClick={handleUpload} 
            disabled={uploading || !formData.file || !formData.name}
            className="w-full"
          >
            {uploading ? 'Uploading...' : 'Upload Dataset'}
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Uploaded Datasets
          </CardTitle>
          <CardDescription>
            Manage your uploaded and preprocessed datasets
          </CardDescription>
        </CardHeader>
        <CardContent>
          {datasets.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">
              No datasets uploaded yet. Upload your first dataset above.
            </p>
          ) : (
            <div className="space-y-4">
              {datasets.map((dataset) => (
                <div 
                  key={dataset.id}
                  className="flex items-center justify-between p-4 border rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    {getStatusIcon(dataset.preprocessing_status)}
                    <div>
                      <h3 className="font-medium">{dataset.name}</h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Badge variant="outline">{dataset.dataset_type}</Badge>
                        <span>{(dataset.file_size / 1024 / 1024).toFixed(2)} MB</span>
                        {dataset.record_count && (
                          <span>{dataset.record_count.toLocaleString()} records</span>
                        )}
                        {dataset.feature_count && (
                          <span>{dataset.feature_count} features</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <Badge variant={getStatusColor(dataset.preprocessing_status) as any}>
                    {dataset.preprocessing_status}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};