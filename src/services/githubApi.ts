import { Session } from '@supabase/supabase-js';

export interface Repository {
  id: number;
  name: string;
  full_name: string;
  description: string;
  private: boolean;
  language: string;
  updated_at: string;
  has_actions: boolean;
  workflows: Workflow[];
}

export interface Workflow {
  id: number;
  name: string;
  path: string;
  state: string;
  created_at: string;
  updated_at: string;
}

export interface WorkflowRun {
  id: number;
  name: string;
  display_title: string;
  status: string;
  conclusion: string | null;
  workflow_id: number;
  head_branch: string;
  head_sha: string;
  run_attempt: number;
  created_at: string;
  updated_at: string;
  actor: {
    login: string;
    avatar_url: string;
  };
  head_commit: {
    message: string;
    author: {
      name: string;
    };
  };
}

export interface Commit {
  sha: string;
  commit: {
    message: string;
    author: {
      name: string;
      email: string;
      date: string;
    };
  };
  author: {
    login: string;
    avatar_url: string;
  };
  stats: {
    additions: number;
    deletions: number;
    total: number;
  };
}

export interface SecurityAlert {
  id: number;
  state: string;
  dependency: {
    package: {
      name: string;
      ecosystem: string;
    };
  };
  security_advisory: {
    ghsa_id: string;
    summary: string;
    severity: string;
  };
  created_at: string;
  updated_at: string;
}

export interface Issue {
  id: number;
  number: number;
  title: string;
  state: string;
  user: {
    login: string;
    avatar_url: string;
  };
  labels: Array<{
    name: string;
    color: string;
  }>;
  created_at: string;
  updated_at: string;
}

export interface PullRequest {
  id: number;
  number: number;
  title: string;
  state: string;
  user: {
    login: string;
    avatar_url: string;
  };
  created_at: string;
  updated_at: string;
  merged_at: string | null;
  draft: boolean;
}

class GitHubApiService {
  private baseUrl = 'https://api.github.com';
  
  private getHeaders(token: string): HeadersInit {
    return {
      'Authorization': `token ${token}`,
      'Accept': 'application/vnd.github.v3+json',
      'User-Agent': 'AI-Detection-Pipeline'
    };
  }

  private async fetchWithErrorHandling(url: string, options: RequestInit) {
    const response = await fetch(url, options);
    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.status} ${response.statusText}`);
    }
    return response.json();
  }

  async getRepositories(session: Session): Promise<Repository[]> {
    if (!session.provider_token) {
      throw new Error('No GitHub token available');
    }

    const repos = await this.fetchWithErrorHandling(
      `${this.baseUrl}/user/repos?per_page=100&sort=updated&affiliation=owner,collaborator,organization_member`,
      { headers: this.getHeaders(session.provider_token) }
    );

    // Check which repos have GitHub Actions
    const reposWithActions = await Promise.all(
      repos.map(async (repo: any) => {
        try {
          const workflows = await this.getWorkflows(session, repo.full_name);
          return {
            id: repo.id,
            name: repo.name,
            full_name: repo.full_name,
            description: repo.description,
            private: repo.private,
            language: repo.language,
            updated_at: repo.updated_at,
            has_actions: workflows.length > 0,
            workflows
          };
        } catch (error) {
          return {
            id: repo.id,
            name: repo.name,
            full_name: repo.full_name,
            description: repo.description,
            private: repo.private,
            language: repo.language,
            updated_at: repo.updated_at,
            has_actions: false,
            workflows: []
          };
        }
      })
    );

    return reposWithActions;
  }

  async getWorkflows(session: Session, fullName: string): Promise<Workflow[]> {
    if (!session.provider_token) {
      throw new Error('No GitHub token available');
    }

    const data = await this.fetchWithErrorHandling(
      `${this.baseUrl}/repos/${fullName}/actions/workflows`,
      { headers: this.getHeaders(session.provider_token) }
    );

    return data.workflows || [];
  }

  async getWorkflowRuns(session: Session, fullName: string, limit: number = 50): Promise<WorkflowRun[]> {
    if (!session.provider_token) {
      throw new Error('No GitHub token available');
    }

    const data = await this.fetchWithErrorHandling(
      `${this.baseUrl}/repos/${fullName}/actions/runs?per_page=${limit}`,
      { headers: this.getHeaders(session.provider_token) }
    );

    return data.workflow_runs || [];
  }

  async getCommits(session: Session, fullName: string, limit: number = 50): Promise<Commit[]> {
    if (!session.provider_token) {
      throw new Error('No GitHub token available');
    }

    const commits = await this.fetchWithErrorHandling(
      `${this.baseUrl}/repos/${fullName}/commits?per_page=${limit}`,
      { headers: this.getHeaders(session.provider_token) }
    );

    // Get detailed commit info with stats
    const commitsWithStats = await Promise.all(
      commits.slice(0, 10).map(async (commit: any) => {
        try {
          const detailedCommit = await this.fetchWithErrorHandling(
            `${this.baseUrl}/repos/${fullName}/commits/${commit.sha}`,
            { headers: this.getHeaders(session.provider_token) }
          );
          return {
            ...commit,
            stats: detailedCommit.stats
          };
        } catch (error) {
          return {
            ...commit,
            stats: { additions: 0, deletions: 0, total: 0 }
          };
        }
      })
    );

    return commitsWithStats;
  }

  async getSecurityAlerts(session: Session, fullName: string): Promise<SecurityAlert[]> {
    if (!session.provider_token) {
      throw new Error('No GitHub token available');
    }

    try {
      const data = await this.fetchWithErrorHandling(
        `${this.baseUrl}/repos/${fullName}/dependabot/alerts`,
        { headers: this.getHeaders(session.provider_token) }
      );
      return data || [];
    } catch (error) {
      // Security alerts might not be available for all repos
      console.warn('Security alerts not available:', error);
      return [];
    }
  }

  async getIssues(session: Session, fullName: string, limit: number = 20): Promise<Issue[]> {
    if (!session.provider_token) {
      throw new Error('No GitHub token available');
    }

    const data = await this.fetchWithErrorHandling(
      `${this.baseUrl}/repos/${fullName}/issues?per_page=${limit}&state=all`,
      { headers: this.getHeaders(session.provider_token) }
    );

    return data || [];
  }

  async getPullRequests(session: Session, fullName: string, limit: number = 20): Promise<PullRequest[]> {
    if (!session.provider_token) {
      throw new Error('No GitHub token available');
    }

    const data = await this.fetchWithErrorHandling(
      `${this.baseUrl}/repos/${fullName}/pulls?per_page=${limit}&state=all`,
      { headers: this.getHeaders(session.provider_token) }
    );

    return data || [];
  }

  async getRepositoryStats(session: Session, fullName: string) {
    if (!session.provider_token) {
      throw new Error('No GitHub token available');
    }

    try {
      const [repo, languages, contributors] = await Promise.all([
        this.fetchWithErrorHandling(
          `${this.baseUrl}/repos/${fullName}`,
          { headers: this.getHeaders(session.provider_token) }
        ),
        this.fetchWithErrorHandling(
          `${this.baseUrl}/repos/${fullName}/languages`,
          { headers: this.getHeaders(session.provider_token) }
        ),
        this.fetchWithErrorHandling(
          `${this.baseUrl}/repos/${fullName}/contributors?per_page=10`,
          { headers: this.getHeaders(session.provider_token) }
        )
      ]);

      return {
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        watchers: repo.watchers_count,
        openIssues: repo.open_issues_count,
        size: repo.size,
        languages,
        contributors: contributors.length
      };
    } catch (error) {
      console.error('Error fetching repository stats:', error);
      return {
        stars: 0,
        forks: 0,
        watchers: 0,
        openIssues: 0,
        size: 0,
        languages: {},
        contributors: 0
      };
    }
  }
}

export const githubApi = new GitHubApiService();