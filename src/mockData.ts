//import enums.ts if any
export enum PipelineStatus {
    ACTIVE = 'active',
    INACTIVE = 'inactive',
    ERROR = 'error',
    PENDING = 'pending'
  }
  
  export enum ConnectionStatus {
    CONNECTED = 'connected',
    DISCONNECTED = 'disconnected',
    CONNECTING = 'connecting',
    ERROR = 'error'
  }
  
  export enum AlertSeverity {
    LOW = 'low',
    MEDIUM = 'medium',
    HIGH = 'high',
    CRITICAL = 'critical'
  }
  
  export enum LogType {
    BUILD = 'build',
    TEST = 'test',
    DEPLOY = 'deploy',
    MONITOR = 'monitor'
  }
  
  export enum RepositoryProvider {
    GITHUB = 'github',
    GITLAB = 'gitlab',
    BITBUCKET = 'bitbucket'
  }
  
  export enum MonitoringStatus {
    ENABLED = 'enabled',
    DISABLED = 'disabled',
    PAUSED = 'paused'
  }
  
  // Data for global state store
  export const mockStore = {
    user: {
      id: "user-123",
      username: "john-doe",
      email: "john.doe@example.com",
      avatar: "https://i.pravatar.cc/150?img=1",
      githubConnected: true,
      connectedAt: "2024-01-15T10:30:00Z" as const
    },
    repositories: [
      {
        id: "repo-1",
        name: "frontend-app",
        fullName: "john-doe/frontend-app",
        provider: RepositoryProvider.GITHUB as const,
        connectionStatus: ConnectionStatus.CONNECTED as const,
        monitoringStatus: MonitoringStatus.ENABLED as const,
        pipelineStatus: PipelineStatus.ACTIVE as const,
        lastActivity: "2024-01-20T14:30:00Z" as const,
        totalPipelines: 45,
        successRate: 94.2,
        threatsDetected: 3
      },
      {
        id: "repo-2",
        name: "backend-api",
        fullName: "john-doe/backend-api",
        provider: RepositoryProvider.GITHUB as const,
        connectionStatus: ConnectionStatus.CONNECTED as const,
        monitoringStatus: MonitoringStatus.ENABLED as const,
        pipelineStatus: PipelineStatus.ACTIVE as const,
        lastActivity: "2024-01-20T16:45:00Z" as const,
        totalPipelines: 67,
        successRate: 97.8,
        threatsDetected: 1
      },
      // ... existing code ...
    ],
    dashboardMetrics: {
      totalRepositories: 3,
      activeMonitoring: 2,
      totalThreats: 4,
      avgResponseTime: 1.2,
      uptime: 99.9
    }
  };
  
  // Data returned by API queries
  export const mockQuery = {
    pipelineLogs: [
      {
        id: "log-1",
        repositoryId: "repo-1",
        pipelineName: "deploy-production",
        logType: LogType.DEPLOY as const,
        timestamp: "2024-01-20T14:30:00Z" as const,
        duration: 180,
        status: "success" as const,
        logSize: 2048576,
        featuresExtracted: 156,
        anomaliesDetected: 0
      },
      // ... existing code ...
    ],
    recentAlerts: [
      {
        id: "alert-1",
        repositoryId: "repo-1",
        pipelineName: "deploy-production",
        severity: AlertSeverity.HIGH as const,
        title: "Suspicious script execution detected",
        description: "Anomalous behavior detected in production pipeline",
        timestamp: "2024-01-20T14:28:00Z" as const,
        confidence: 94
      },
      // ... existing code ...
    ]
  };
  
  // Data passed as props to the root component
  export const mockRootProps = {
    isAuthenticated: true,
    showOnboarding: false,
    defaultView: "dashboard" as const
  };