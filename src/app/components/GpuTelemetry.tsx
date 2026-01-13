import { useState, useEffect } from 'react';
import { Cpu, Thermometer, Zap, HardDrive, Activity, AlertTriangle, CircleCheck, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface GpuMetrics {
  id: string;
  name: string;
  server: string;
  location: string;
  utilization: number;
  memory: {
    used: number;
    total: number;
    percentage: number;
  };
  temperature: number;
  powerUsage: number;
  powerLimit: number;
  clockSpeed: number;
  fanSpeed: number;
  health: 'healthy' | 'warning' | 'critical';
  uptime: string;
  currentTask?: string;
}

interface GpuTelemetryProps {
  gpus: GpuMetrics[];
  historicalData: Array<{
    timestamp: string;
    avgUtilization: number;
    avgTemperature: number;
    avgPower: number;
  }>;
}

export function GpuTelemetry({ gpus, historicalData }: GpuTelemetryProps) {
  const [selectedGpu, setSelectedGpu] = useState<string>(gpus[0]?.id || '');

  const selectedGpuData = gpus.find(g => g.id === selectedGpu);
  
  const healthyGpus = gpus.filter(g => g.health === 'healthy').length;
  const warningGpus = gpus.filter(g => g.health === 'warning').length;
  const criticalGpus = gpus.filter(g => g.health === 'critical').length;
  
  const avgUtilization = Math.round(gpus.reduce((acc, gpu) => acc + gpu.utilization, 0) / gpus.length);
  const avgTemperature = Math.round(gpus.reduce((acc, gpu) => acc + gpu.temperature, 0) / gpus.length);

  const getHealthColor = (health: string) => {
    switch (health) {
      case 'healthy': return 'text-green-600 bg-green-100';
      case 'warning': return 'text-orange-600 bg-orange-100';
      case 'critical': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getHealthBadge = (health: string) => {
    switch (health) {
      case 'healthy': return 'default';
      case 'warning': return 'secondary';
      case 'critical': return 'destructive';
      default: return 'outline';
    }
  };

  const getUtilizationColor = (utilization: number) => {
    if (utilization >= 90) return 'text-red-600';
    if (utilization >= 70) return 'text-orange-600';
    return 'text-green-600';
  };

  const getTempColor = (temp: number) => {
    if (temp >= 80) return 'text-red-600';
    if (temp >= 70) return 'text-orange-600';
    return 'text-green-600';
  };

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total GPUs</p>
                <p className="text-3xl font-semibold">{gpus.length}</p>
              </div>
              <div className="rounded-full bg-blue-100 p-3 text-blue-700">
                <Cpu className="size-6" />
              </div>
            </div>
            <div className="mt-3 flex gap-2 text-xs">
              <Badge variant="outline" className="gap-1">
                <CircleCheck className="size-3 text-green-600" />
                {healthyGpus} Healthy
              </Badge>
              {warningGpus > 0 && (
                <Badge variant="outline" className="gap-1">
                  <AlertTriangle className="size-3 text-orange-600" />
                  {warningGpus} Warning
                </Badge>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Utilization</p>
                <p className={`text-3xl font-semibold ${getUtilizationColor(avgUtilization)}`}>
                  {avgUtilization}%
                </p>
              </div>
              <div className="rounded-full bg-purple-100 p-3 text-purple-700">
                <Activity className="size-6" />
              </div>
            </div>
            <div className="mt-3">
              <Progress value={avgUtilization} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Temperature</p>
                <p className={`text-3xl font-semibold ${getTempColor(avgTemperature)}`}>
                  {avgTemperature}°C
                </p>
              </div>
              <div className="rounded-full bg-orange-100 p-3 text-orange-700">
                <Thermometer className="size-6" />
              </div>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Operating temperature: Normal
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Power Usage</p>
                <p className="text-3xl font-semibold">
                  {Math.round(gpus.reduce((acc, gpu) => acc + gpu.powerUsage, 0))}W
                </p>
              </div>
              <div className="rounded-full bg-green-100 p-3 text-green-700">
                <Zap className="size-6" />
              </div>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              Across all {gpus.length} GPUs
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Historical Charts */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Trends</CardTitle>
          <CardDescription>Last 24 hours of GPU metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Utilization Chart */}
            <div>
              <h4 className="text-sm font-medium mb-3">GPU Utilization Over Time</h4>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={historicalData}>
                  <defs>
                    <linearGradient id="colorUtil" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#8884d8" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="timestamp" 
                    tick={{ fontSize: 12 }}
                    stroke="#888888"
                  />
                  <YAxis 
                    tick={{ fontSize: 12 }}
                    stroke="#888888"
                    domain={[0, 100]}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '6px'
                    }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="avgUtilization" 
                    stroke="#8884d8" 
                    fillOpacity={1} 
                    fill="url(#colorUtil)"
                    name="Utilization %"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Temperature & Power Chart */}
            <div>
              <h4 className="text-sm font-medium mb-3">Temperature & Power Consumption</h4>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={historicalData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="timestamp" 
                    tick={{ fontSize: 12 }}
                    stroke="#888888"
                  />
                  <YAxis 
                    yAxisId="left"
                    tick={{ fontSize: 12 }}
                    stroke="#888888"
                  />
                  <YAxis 
                    yAxisId="right" 
                    orientation="right"
                    tick={{ fontSize: 12 }}
                    stroke="#888888"
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '6px'
                    }}
                  />
                  <Legend />
                  <Line 
                    yAxisId="left"
                    type="monotone" 
                    dataKey="avgTemperature" 
                    stroke="#f97316" 
                    strokeWidth={2}
                    name="Temperature (°C)"
                    dot={false}
                  />
                  <Line 
                    yAxisId="right"
                    type="monotone" 
                    dataKey="avgPower" 
                    stroke="#10b981" 
                    strokeWidth={2}
                    name="Power (W)"
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Individual GPU Status */}
      <Card>
        <CardHeader>
          <CardTitle>Individual GPU Status</CardTitle>
          <CardDescription>Real-time metrics for each GPU</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {gpus.map((gpu) => (
              <div
                key={gpu.id}
                onClick={() => setSelectedGpu(gpu.id)}
                className={`rounded-lg border-2 p-4 cursor-pointer transition-all ${
                  selectedGpu === gpu.id 
                    ? 'border-primary bg-primary/5' 
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium">{gpu.name}</h4>
                      <Badge variant={getHealthBadge(gpu.health) as any}>
                        {gpu.health}
                      </Badge>
                      {gpu.currentTask && (
                        <Badge variant="outline" className="text-xs">
                          {gpu.currentTask}
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span>{gpu.server}</span>
                      <span>•</span>
                      <span>{gpu.location}</span>
                      <span>•</span>
                      <span>Uptime: {gpu.uptime}</span>
                    </div>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {/* Utilization */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-1.5">
                        <Activity className="size-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">Utilization</span>
                      </div>
                      <span className={`text-sm font-medium ${getUtilizationColor(gpu.utilization)}`}>
                        {gpu.utilization}%
                      </span>
                    </div>
                    <Progress value={gpu.utilization} className="h-1.5" />
                  </div>

                  {/* Memory */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-1.5">
                        <HardDrive className="size-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">Memory</span>
                      </div>
                      <span className="text-sm font-medium">
                        {gpu.memory.used}/{gpu.memory.total}GB
                      </span>
                    </div>
                    <Progress value={gpu.memory.percentage} className="h-1.5" />
                  </div>

                  {/* Temperature */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-1.5">
                        <Thermometer className="size-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">Temperature</span>
                      </div>
                      <span className={`text-sm font-medium ${getTempColor(gpu.temperature)}`}>
                        {gpu.temperature}°C
                      </span>
                    </div>
                    <Progress value={(gpu.temperature / 100) * 100} className="h-1.5" />
                  </div>

                  {/* Power */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-1.5">
                        <Zap className="size-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">Power</span>
                      </div>
                      <span className="text-sm font-medium">
                        {gpu.powerUsage}W
                      </span>
                    </div>
                    <Progress value={(gpu.powerUsage / gpu.powerLimit) * 100} className="h-1.5" />
                  </div>
                </div>

                {/* Additional Details for Selected GPU */}
                {selectedGpu === gpu.id && (
                  <div className="mt-4 pt-4 border-t grid gap-3 sm:grid-cols-3">
                    <div className="text-sm">
                      <span className="text-muted-foreground">Clock Speed:</span>
                      <span className="ml-2 font-medium">{gpu.clockSpeed} MHz</span>
                    </div>
                    <div className="text-sm">
                      <span className="text-muted-foreground">Fan Speed:</span>
                      <span className="ml-2 font-medium">{gpu.fanSpeed}%</span>
                    </div>
                    <div className="text-sm">
                      <span className="text-muted-foreground">Power Limit:</span>
                      <span className="ml-2 font-medium">{gpu.powerLimit}W</span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Alerts & Recommendations */}
      {(warningGpus > 0 || criticalGpus > 0) && (
        <Card className="border-orange-300 bg-orange-50/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="size-5 text-orange-600" />
              Attention Required
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm">
              {gpus.filter(g => g.health !== 'healthy').map(gpu => (
                <li key={gpu.id} className="flex items-start gap-2">
                  <span className="text-orange-600">•</span>
                  <span>
                    <span className="font-medium">{gpu.name}</span> - 
                    {gpu.temperature >= 80 && ' High temperature detected.'}
                    {gpu.utilization >= 95 && ' GPU running at maximum capacity.'}
                    {gpu.memory.percentage >= 90 && ' Memory usage critical.'}
                  </span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
