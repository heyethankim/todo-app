import { Activity, Server, Shield, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

interface MonitoringDashboardProps {
  systemHealth: {
    status: 'healthy' | 'warning' | 'critical';
    uptime: string;
    activeWorkloads: number;
  };
  securityStatus: {
    compliant: boolean;
    enclavesActive: number;
    lastAudit: string;
  };
}

export function MonitoringDashboard({ systemHealth, securityStatus }: MonitoringDashboardProps) {
  const getHealthColor = (status: string) => {
    switch (status) {
      case 'healthy': return 'text-green-600';
      case 'warning': return 'text-orange-600';
      case 'critical': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getHealthBadge = (status: string) => {
    switch (status) {
      case 'healthy': return 'default';
      case 'warning': return 'secondary';
      case 'critical': return 'destructive';
      default: return 'outline';
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-normal">Monitoring</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Real-time system health and performance metrics
        </p>
      </div>

      {/* System Status Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium flex items-center gap-2">
              <Activity className="size-4" />
              System Health
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Badge variant={getHealthBadge(systemHealth.status) as any} className="mb-2">
                {systemHealth.status.toUpperCase()}
              </Badge>
              <div className="text-sm">
                <p className="text-muted-foreground">Uptime</p>
                <p className="font-medium">{systemHealth.uptime}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium flex items-center gap-2">
              <Server className="size-4" />
              Active Workloads
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <p className="text-3xl font-semibold">{systemHealth.activeWorkloads}</p>
              <p className="text-xs text-muted-foreground">
                Across all GPU clusters
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium flex items-center gap-2">
              <Shield className="size-4" />
              Security Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Badge variant={securityStatus.compliant ? 'default' : 'destructive'} className="mb-2">
                {securityStatus.compliant ? 'COMPLIANT' : 'NON-COMPLIANT'}
              </Badge>
              <div className="text-sm">
                <p className="text-muted-foreground">Active Enclaves</p>
                <p className="font-medium">{securityStatus.enclavesActive}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Infrastructure Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Infrastructure Overview</CardTitle>
          <CardDescription>Resource utilization across all clusters</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">GPU Utilization</span>
                <span className="text-sm font-medium">67%</span>
              </div>
              <Progress value={67} className="h-2" />
              <p className="text-xs text-muted-foreground mt-1">
                6 of 6 GPUs active
              </p>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Memory Usage</span>
                <span className="text-sm font-medium">58%</span>
              </div>
              <Progress value={58} className="h-2" />
              <p className="text-xs text-muted-foreground mt-1">
                278 GB of 480 GB used
              </p>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Storage</span>
                <span className="text-sm font-medium">42%</span>
              </div>
              <Progress value={42} className="h-2" />
              <p className="text-xs text-muted-foreground mt-1">
                8.4 TB of 20 TB used
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Performance Trends */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="size-5" />
            Performance Trends
          </CardTitle>
          <CardDescription>Last 7 days</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Average GPU Utilization</p>
                <p className="text-xs text-muted-foreground">Increased by 12%</p>
              </div>
              <p className="text-2xl font-semibold text-green-600">↑ 72%</p>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Model Training Jobs</p>
                <p className="text-xs text-muted-foreground">Decreased by 5%</p>
              </div>
              <p className="text-2xl font-semibold text-red-600">↓ 38</p>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Security Compliance Score</p>
                <p className="text-xs text-muted-foreground">Stable</p>
              </div>
              <p className="text-2xl font-semibold">100%</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
