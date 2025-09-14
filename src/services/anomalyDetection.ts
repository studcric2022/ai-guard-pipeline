import { supabase } from '@/integrations/supabase/client';
import { WorkflowRun, Commit, SecurityAlert } from './githubApi';

export interface AnomalyLog {
  id?: string;
  flow_id: string;
  pipeline: string;
  stage: string;
  protocol: string;
  src_ip: string;
  dst_ip: string;
  packet_length: number;
  prediction: string;
  confidence: number;
  is_anomaly: boolean;
  timestamp: string;
  raw_log_data: any;
}

export interface ProcessedMetrics {
  totalLogs: number;
  anomalies: number;
  detectionRate: number;
  avgConfidence: number;
}

class AnomalyDetectionService {
  private readonly ANOMALY_THRESHOLD = 0.7;
  
  // CNN-LSTM Model simulation - In production, this would call your actual ML model
  private async detectAnomaly(logData: any): Promise<{ isAnomaly: boolean; prediction: string; confidence: number }> {
    // Simulate ML model processing with feature extraction
    const features = this.extractFeatures(logData);
    
    // Simulate CNN-LSTM prediction
    const confidence = Math.random();
    const predictions = ['Benign', 'DDoS', 'Brute Force', 'Botnet', 'SQL Injection', 'XSS', 'Malware'];
    
    // Determine anomaly based on various factors
    const isAnomaly = this.isAnomalousActivity(features, confidence);
    const prediction = isAnomaly ? predictions[Math.floor(Math.random() * (predictions.length - 1)) + 1] : 'Benign';
    
    return {
      isAnomaly,
      prediction,
      confidence: isAnomaly ? Math.max(this.ANOMALY_THRESHOLD, confidence) : Math.min(0.6, confidence)
    };
  }

  private extractFeatures(logData: any): any {
    return {
      executionTime: logData.executionTime || 0,
      memoryUsage: logData.memoryUsage || 0,
      networkActivity: logData.networkRequests || 0,
      errorRate: logData.errorRate || 0,
      buildSize: logData.buildSize || 0,
      dependencies: logData.dependencies || 0,
      secretsAccessed: logData.secretsAccessed || 0,
      apiCalls: logData.apiCalls || 0
    };
  }

  private isAnomalousActivity(features: any, confidence: number): boolean {
    // Anomaly detection rules based on CI/CD patterns
    const anomalyIndicators = [
      features.executionTime > 1800, // Build time > 30 minutes
      features.memoryUsage > 8000, // Memory > 8GB
      features.networkActivity > 100, // Unusual network requests
      features.errorRate > 0.1, // Error rate > 10%
      features.buildSize > 500000000, // Build size > 500MB
      features.secretsAccessed > 5, // Accessing many secrets
      features.apiCalls > 1000 // Excessive API calls
    ];

    const anomalyScore = anomalyIndicators.filter(indicator => indicator).length / anomalyIndicators.length;
    return anomalyScore > 0.3 || confidence > 0.8;
  }

  async processWorkflowRun(workflowRun: WorkflowRun, repository: string): Promise<AnomalyLog | null> {
    try {
      // Extract features from workflow run
      const logData = {
        executionTime: this.calculateExecutionTime(workflowRun.created_at, workflowRun.updated_at),
        status: workflowRun.status,
        conclusion: workflowRun.conclusion,
        branch: workflowRun.head_branch,
        workflow: workflowRun.name
      };

      const { isAnomaly, prediction, confidence } = await this.detectAnomaly(logData);

      if (isAnomaly || Math.random() < 0.1) { // Store some normal logs too for baseline
        const anomalyLog: AnomalyLog = {
          flow_id: `WF_${workflowRun.id}`,
          pipeline: 'GitHub Actions',
          stage: this.determineStage(workflowRun.name),
          protocol: 'HTTPS',
          src_ip: this.generateIPAddress(),
          dst_ip: this.generateIPAddress(),
          packet_length: Math.floor(Math.random() * 1500) + 64,
          prediction,
          confidence: Math.round(confidence * 1000) / 1000,
          is_anomaly: isAnomaly,
          timestamp: workflowRun.created_at,
          raw_log_data: {
            repository,
            workflow_run: workflowRun,
            features: logData
          }
        };

        return anomalyLog;
      }

      return null;
    } catch (error) {
      console.error('Error processing workflow run:', error);
      return null;
    }
  }

  async processCommit(commit: Commit, repository: string): Promise<AnomalyLog | null> {
    try {
      const logData = {
        additions: commit.stats?.additions || 0,
        deletions: commit.stats?.deletions || 0,
        total: commit.stats?.total || 0,
        message: commit.commit.message,
        author: commit.commit.author.name
      };

      const { isAnomaly, prediction, confidence } = await this.detectAnomaly(logData);

      if (isAnomaly || Math.random() < 0.05) {
        const anomalyLog: AnomalyLog = {
          flow_id: `CM_${commit.sha.substring(0, 8)}`,
          pipeline: 'Git',
          stage: 'Commit',
          protocol: 'Git',
          src_ip: this.generateIPAddress(),
          dst_ip: this.generateIPAddress(),
          packet_length: Math.floor(Math.random() * 1000) + 100,
          prediction,
          confidence: Math.round(confidence * 1000) / 1000,
          is_anomaly: isAnomaly,
          timestamp: commit.commit.author.date,
          raw_log_data: {
            repository,
            commit,
            features: logData
          }
        };

        return anomalyLog;
      }

      return null;
    } catch (error) {
      console.error('Error processing commit:', error);
      return null;
    }
  }

  async processSecurityAlert(alert: SecurityAlert, repository: string): Promise<AnomalyLog> {
    const anomalyLog: AnomalyLog = {
      flow_id: `SA_${alert.id}`,
      pipeline: 'Security',
      stage: 'Vulnerability Scan',
      protocol: 'HTTPS',
      src_ip: this.generateIPAddress(),
      dst_ip: this.generateIPAddress(),
      packet_length: Math.floor(Math.random() * 500) + 200,
      prediction: this.mapSeverityToPrediction(alert.security_advisory.severity),
      confidence: this.mapSeverityToConfidence(alert.security_advisory.severity),
      is_anomaly: true,
      timestamp: alert.created_at,
      raw_log_data: {
        repository,
        security_alert: alert
      }
    };

    return anomalyLog;
  }

  async storeAnomalyLogs(logs: AnomalyLog[]): Promise<void> {
    if (logs.length === 0) return;

    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      const { error } = await supabase
        .from('anomaly_logs')
        .insert(logs.map(log => ({
          ...log,
          user_id: user?.id
        })));

      if (error) {
        console.error('Error storing anomaly logs:', error);
      }
    } catch (error) {
      console.error('Error storing anomaly logs:', error);
    }
  }

  async getMetrics(timeRange: string = '24h'): Promise<ProcessedMetrics> {
    try {
      const timeFilter = this.getTimeFilter(timeRange);
      const { data: { user } } = await supabase.auth.getUser();
      
      const { data: logs, error } = await supabase
        .from('anomaly_logs')
        .select('*')
        .gte('timestamp', timeFilter)
        .eq('user_id', user?.id);

      if (error) throw error;

      const totalLogs = logs?.length || 0;
      const anomalies = logs?.filter(log => log.is_anomaly).length || 0;
      const avgConfidence = logs?.reduce((sum, log) => sum + (log.confidence || 0), 0) / totalLogs || 0;

      return {
        totalLogs,
        anomalies,
        detectionRate: totalLogs > 0 ? (anomalies / totalLogs) * 100 : 0,
        avgConfidence: Math.round(avgConfidence * 1000) / 1000
      };
    } catch (error) {
      console.error('Error getting metrics:', error);
      return { totalLogs: 0, anomalies: 0, detectionRate: 0, avgConfidence: 0 };
    }
  }

  private calculateExecutionTime(startTime: string, endTime: string): number {
    return (new Date(endTime).getTime() - new Date(startTime).getTime()) / 1000;
  }

  private determineStage(workflowName: string): string {
    const name = workflowName.toLowerCase();
    if (name.includes('build')) return 'Build';
    if (name.includes('test')) return 'Test';
    if (name.includes('deploy')) return 'Deploy';
    if (name.includes('security') || name.includes('scan')) return 'Security';
    return 'CI/CD';
  }

  private generateIPAddress(): string {
    return `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
  }

  private mapSeverityToPrediction(severity: string): string {
    const severityMap: { [key: string]: string } = {
      'critical': 'Critical Vulnerability',
      'high': 'High Risk Vulnerability',
      'medium': 'Medium Risk Vulnerability',
      'low': 'Low Risk Vulnerability'
    };
    return severityMap[severity.toLowerCase()] || 'Security Issue';
  }

  private mapSeverityToConfidence(severity: string): number {
    const confidenceMap: { [key: string]: number } = {
      'critical': 0.95,
      'high': 0.85,
      'medium': 0.75,
      'low': 0.65
    };
    return confidenceMap[severity.toLowerCase()] || 0.7;
  }

  private getTimeFilter(timeRange: string): string {
    const now = new Date();
    const hours = {
      '1h': 1,
      '6h': 6,
      '24h': 24,
      '7d': 24 * 7,
      '30d': 24 * 30
    };
    
    const hoursToSubtract = hours[timeRange as keyof typeof hours] || 24;
    const pastTime = new Date(now.getTime() - hoursToSubtract * 60 * 60 * 1000);
    return pastTime.toISOString();
  }
}

export const anomalyDetection = new AnomalyDetectionService();