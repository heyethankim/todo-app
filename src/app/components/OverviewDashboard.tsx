import { FileText, Server, Activity, Plus, Eye } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';

interface OverviewDashboardProps {
  onNavigate: (view: string) => void;
  stats: {
    models: number;
    vms: {
      total: number;
      running: number;
      stopped: number;
      error: number;
    };
    gpus: {
      total: number;
      active: number;
      available: number;
    };
  };
}

export function OverviewDashboard({ onNavigate, stats }: OverviewDashboardProps) {
  return (
    <div className="space-y-6">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-normal">Overview</h1>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        {/* AI Models Card */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium flex items-center gap-2">
              <div className="flex size-8 items-center justify-center rounded bg-green-100 text-green-700">
                <FileText className="size-4" />
              </div>
              AI Models
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              <p className="text-3xl font-semibold">{stats.models}</p>
              <p className="text-xs text-muted-foreground">tracked with chain of custody</p>
            </div>
          </CardContent>
        </Card>

        {/* Virtual Machines Card */}
        <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => onNavigate('vm')}>
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium flex items-center gap-2">
              <div className="flex size-8 items-center justify-center rounded bg-blue-100 text-blue-700">
                <Server className="size-4" />
              </div>
              Virtual Machines
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              <p className="text-3xl font-semibold">{stats.vms.total}</p>
              <p className="text-xs text-muted-foreground">
                {stats.vms.running} running · {stats.vms.stopped} stopped · {stats.vms.error} error
              </p>
            </div>
          </CardContent>
        </Card>

        {/* GPU Resources Card */}
        <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => onNavigate('gpu')}>
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium flex items-center gap-2">
              <div className="flex size-8 items-center justify-center rounded bg-purple-100 text-purple-700">
                <Activity className="size-4" />
              </div>
              GPU Resources
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              <p className="text-3xl font-semibold">{stats.gpus.total}</p>
              <p className="text-xs text-muted-foreground">
                {stats.gpus.active} active · {stats.gpus.available} available
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg font-medium mb-3">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => onNavigate('vm')} className="gap-2">
            <Plus className="size-4" />
            Create VM
          </Button>
          <Button variant="outline" onClick={() => onNavigate('vm')} className="gap-2">
            <Eye className="size-4" />
            View Templates
          </Button>
          <Button variant="outline" onClick={() => onNavigate('gpu')} className="gap-2">
            <Activity className="size-4" />
            GPU Telemetry
          </Button>
          <Button variant="outline" onClick={() => onNavigate('custody')} className="gap-2">
            <FileText className="size-4" />
            View Chain of Custody
          </Button>
        </div>
      </div>
    </div>
  );
}
