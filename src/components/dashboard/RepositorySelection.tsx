import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Search, GitBranch, Clock, Shield } from 'lucide-react';

interface Repository {
  id: string;
  name: string;
  description: string;
  language: string;
  lastActivity: string;
  isPrivate: boolean;
  cicdEnabled: boolean;
}

const mockRepositories: Repository[] = [
  {
    id: '1',
    name: 'frontend-app',
    description: 'React TypeScript application with CI/CD',
    language: 'TypeScript',
    lastActivity: '2 hours ago',
    isPrivate: true,
    cicdEnabled: true
  },
  {
    id: '2',
    name: 'api-service',
    description: 'Node.js REST API with automated testing',
    language: 'JavaScript',
    lastActivity: '1 day ago',
    isPrivate: true,
    cicdEnabled: true
  },
  {
    id: '3',
    name: 'data-pipeline',
    description: 'Python data processing pipeline',
    language: 'Python',
    lastActivity: '3 days ago',
    isPrivate: false,
    cicdEnabled: true
  },
  {
    id: '4',
    name: 'mobile-app',
    description: 'React Native mobile application',
    language: 'TypeScript',
    lastActivity: '1 week ago',
    isPrivate: true,
    cicdEnabled: false
  }
];

interface RepositorySelectionProps {
  onRepoSelect: (repoName: string) => void;
  selectedRepo: string | null;
}

const RepositorySelection = ({ onRepoSelect, selectedRepo }: RepositorySelectionProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredRepos = mockRepositories.filter(repo =>
    repo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    repo.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Card className="gradient-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <GitBranch className="w-5 h-5" />
          Select Repository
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
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {filteredRepos.map((repo) => (
            <div
              key={repo.id}
              className={`p-4 rounded-lg border cursor-pointer transition-all ${
                selectedRepo === repo.name
                  ? 'border-primary bg-primary/10'
                  : 'border-border hover:border-primary/50'
              }`}
              onClick={() => repo.cicdEnabled && onRepoSelect(repo.name)}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium text-sm">{repo.name}</h4>
                  <div className="flex gap-1">
                    {repo.isPrivate && (
                      <Badge variant="secondary" className="text-xs">Private</Badge>
                    )}
                    {repo.cicdEnabled ? (
                      <Badge variant="default" className="text-xs">
                        <Shield className="w-3 h-3 mr-1" />
                        CI/CD
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="text-xs">No CI/CD</Badge>
                    )}
                  </div>
                </div>
                
                <p className="text-xs text-muted-foreground line-clamp-2">
                  {repo.description}
                </p>
                
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{repo.language}</span>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {repo.lastActivity}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {selectedRepo && (
          <div className="pt-4 border-t border-border">
            <p className="text-sm text-muted-foreground">
              Monitoring <span className="font-medium text-primary">{selectedRepo}</span>
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default RepositorySelection;