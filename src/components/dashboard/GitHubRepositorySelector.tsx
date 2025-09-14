import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';
import { Search, GitBranch, Clock, Shield, RefreshCw, ExternalLink } from 'lucide-react';
import { useAuth } from '@/components/AuthProvider';
import { supabase } from '@/integrations/supabase/client';

interface GitHubRepository {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  language: string | null;
  updated_at: string;
  private: boolean;
  has_actions: boolean;
  workflows: Array<{
    id: number;
    name: string;
    state: string;
  }>;
}

interface GitHubRepositorySelectorProps {
  onRepoSelect: (repo: GitHubRepository) => void;
  selectedRepo: GitHubRepository | null;
}

const GitHubRepositorySelector = ({ onRepoSelect, selectedRepo }: GitHubRepositorySelectorProps) => {
  const [repositories, setRepositories] = useState<GitHubRepository[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const { user, session, signInWithGitHub } = useAuth();
  const { toast } = useToast();

  const fetchRepositories = async () => {
    if (!user || !session?.provider_token) return;
    
    setIsLoading(true);
    try {
      // Call GitHub API directly using the access token from session
      const response = await fetch('https://api.github.com/user/repos?per_page=100&sort=updated', {
        headers: {
          'Authorization': `token ${session.provider_token}`,
          'Accept': 'application/vnd.github.v3+json',
          'User-Agent': 'AI-Detection-Pipeline'
        }
      });

      if (!response.ok) {
        throw new Error(`GitHub API error: ${response.status}`);
      }

      const repos = await response.json();
      
      // Check which repos have GitHub Actions
      const reposWithActions = await Promise.all(
        repos.map(async (repo: any) => {
          try {
            const actionsResponse = await fetch(`https://api.github.com/repos/${repo.full_name}/actions/workflows`, {
              headers: {
                'Authorization': `token ${session.provider_token}`,
                'Accept': 'application/vnd.github.v3+json',
                'User-Agent': 'AI-Detection-Pipeline'
              }
            });
            
            const workflows = actionsResponse.ok ? await actionsResponse.json() : { workflows: [] };
            
            return {
              id: repo.id,
              name: repo.name,
              full_name: repo.full_name,
              description: repo.description,
              private: repo.private,
              language: repo.language,
              updated_at: repo.updated_at,
              has_actions: workflows.workflows?.length > 0,
              workflows: workflows.workflows || []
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

      setRepositories(reposWithActions);
      setIsAuthenticated(true);
      
      toast({
        title: "Repositories loaded",
        description: `Found ${reposWithActions.length} repositories`,
      });
    } catch (error) {
      console.error('Error fetching repositories:', error);
      toast({
        title: "Error",
        description: "Failed to fetch repositories. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (user && session?.provider_token) {
      fetchRepositories();
    }
  }, [user, session?.provider_token]);

  const filteredRepos = repositories.filter(repo =>
    repo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (repo.description && repo.description.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const formatLastActivity = (updatedAt: string) => {
    const date = new Date(updatedAt);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffHours / 24);

    if (diffHours < 1) return 'Just now';
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  if (!user) {
    return (
      <Card className="gradient-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <GitBranch className="w-5 h-5" />
            GitHub Integration
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center py-8">
          <p className="text-muted-foreground mb-4">
            Connect your GitHub account to access repositories and CI/CD pipelines
          </p>
          <Button onClick={signInWithGitHub} className="gap-2">
            <ExternalLink className="w-4 h-4" />
            Sign in with GitHub
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="gradient-card">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <GitBranch className="w-5 h-5" />
            GitHub Repositories
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={fetchRepositories}
            disabled={isLoading}
            className="gap-2"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search repositories..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>

        {/* Repository List */}
        <ScrollArea className="h-96">
          <div className="space-y-3 pr-4">
            {isLoading ? (
              <div className="text-center py-8">
                <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">Loading repositories...</p>
              </div>
            ) : filteredRepos.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-sm text-muted-foreground">
                  {searchTerm ? 'No repositories match your search' : 'No repositories found'}
                </p>
              </div>
            ) : (
              filteredRepos.map((repo) => (
                <div
                  key={repo.id}
                  className={`p-4 rounded-lg border cursor-pointer transition-all ${
                    selectedRepo?.id === repo.id
                      ? 'border-primary bg-primary/10'
                      : 'border-border hover:border-primary/50'
                  } ${!repo.has_actions ? 'opacity-60' : ''}`}
                  onClick={() => repo.has_actions && onRepoSelect(repo)}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-sm truncate mr-2">{repo.name}</h4>
                      <div className="flex gap-1 flex-shrink-0">
                        {repo.private && (
                          <Badge variant="secondary" className="text-xs">Private</Badge>
                        )}
                        {repo.has_actions ? (
                          <Badge variant="default" className="text-xs">
                            <Shield className="w-3 h-3 mr-1" />
                            Actions
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="text-xs">No Actions</Badge>
                        )}
                      </div>
                    </div>
                    
                    {repo.description && (
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {repo.description}
                      </p>
                    )}
                    
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{repo.language || 'Unknown'}</span>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {formatLastActivity(repo.updated_at)}
                      </div>
                    </div>

                    {repo.workflows && repo.workflows.length > 0 && (
                      <div className="flex gap-1 flex-wrap">
                        {repo.workflows.slice(0, 3).map((workflow) => (
                          <Badge key={workflow.id} variant="outline" className="text-xs">
                            {workflow.name}
                          </Badge>
                        ))}
                        {repo.workflows.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{repo.workflows.length - 3} more
                          </Badge>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </ScrollArea>

        {selectedRepo && (
          <div className="pt-4 border-t border-border">
            <p className="text-sm text-muted-foreground">
              Monitoring <span className="font-medium text-primary">{selectedRepo.full_name}</span>
            </p>
            {selectedRepo.workflows && selectedRepo.workflows.length > 0 && (
              <p className="text-xs text-muted-foreground mt-1">
                {selectedRepo.workflows.length} workflow(s) available
              </p>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default GitHubRepositorySelector;