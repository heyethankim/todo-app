import { useState } from 'react';
import { Cpu, Server, HardDrive, Play } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Slider } from './ui/slider';
import { Badge } from './ui/badge';

interface GpuHost {
  id: string;
  name: string;
  location: string;
  availableGpus: number;
  gpuModel: string;
  totalMemory: string;
}

interface GpuRequestFormProps {
  hosts: GpuHost[];
  onSubmit: (request: {
    hostId: string;
    gpuCount: number;
    memory: number;
    duration: string;
  }) => void;
}

export function GpuRequestForm({ hosts, onSubmit }: GpuRequestFormProps) {
  const [selectedHost, setSelectedHost] = useState<string>('');
  const [gpuCount, setGpuCount] = useState<number[]>([1]);
  const [memory, setMemory] = useState<number[]>([16]);
  const [duration, setDuration] = useState<string>('1h');

  const selectedHostData = hosts.find(h => h.id === selectedHost);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedHost) {
      onSubmit({
        hostId: selectedHost,
        gpuCount: gpuCount[0],
        memory: memory[0],
        duration,
      });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Request GPU Resources</CardTitle>
        <CardDescription>
          Simple interface to provision GPUs across bare metal hosts
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Host Selection */}
          <div className="space-y-2">
            <Label htmlFor="host">Select Host</Label>
            <Select value={selectedHost} onValueChange={setSelectedHost}>
              <SelectTrigger id="host">
                <SelectValue placeholder="Choose a bare metal host..." />
              </SelectTrigger>
              <SelectContent>
                {hosts.map((host) => (
                  <SelectItem key={host.id} value={host.id}>
                    <div className="flex items-center gap-2">
                      <Server className="size-4" />
                      <span>{host.name}</span>
                      <Badge variant="outline" className="ml-2">
                        {host.availableGpus} GPUs
                      </Badge>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Host Details */}
          {selectedHostData && (
            <div className="rounded-lg border bg-muted/50 p-4 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">GPU Model:</span>
                <span className="font-medium">{selectedHostData.gpuModel}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Location:</span>
                <span className="font-medium">{selectedHostData.location}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Total Memory:</span>
                <span className="font-medium">{selectedHostData.totalMemory}</span>
              </div>
            </div>
          )}

          {/* GPU Count */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Number of GPUs</Label>
              <span className="text-sm font-medium">{gpuCount[0]}</span>
            </div>
            <Slider
              value={gpuCount}
              onValueChange={setGpuCount}
              min={1}
              max={selectedHostData?.availableGpus || 8}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>1 GPU</span>
              <span>{selectedHostData?.availableGpus || 8} GPUs</span>
            </div>
          </div>

          {/* Memory per GPU */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>Memory per GPU (GB)</Label>
              <span className="text-sm font-medium">{memory[0]} GB</span>
            </div>
            <Slider
              value={memory}
              onValueChange={setMemory}
              min={8}
              max={80}
              step={8}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>8 GB</span>
              <span>80 GB</span>
            </div>
          </div>

          {/* Duration */}
          <div className="space-y-2">
            <Label htmlFor="duration">Duration</Label>
            <Select value={duration} onValueChange={setDuration}>
              <SelectTrigger id="duration">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1h">1 hour</SelectItem>
                <SelectItem value="4h">4 hours</SelectItem>
                <SelectItem value="8h">8 hours</SelectItem>
                <SelectItem value="24h">24 hours</SelectItem>
                <SelectItem value="7d">7 days</SelectItem>
                <SelectItem value="30d">30 days</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Summary */}
          {selectedHost && (
            <div className="rounded-lg border bg-primary/5 p-4">
              <h4 className="font-medium mb-2">Request Summary</h4>
              <div className="space-y-1 text-sm">
                <div className="flex items-center gap-2">
                  <Cpu className="size-4 text-muted-foreground" />
                  <span>{gpuCount[0]} × {selectedHostData?.gpuModel}</span>
                </div>
                <div className="flex items-center gap-2">
                  <HardDrive className="size-4 text-muted-foreground" />
                  <span>{memory[0]} GB per GPU ({gpuCount[0] * memory[0]} GB total)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Server className="size-4 text-muted-foreground" />
                  <span>{selectedHostData?.name}</span>
                </div>
              </div>
            </div>
          )}

          {/* Submit */}
          <Button type="submit" className="w-full gap-2" disabled={!selectedHost}>
            <Play className="size-4" />
            Launch GPU Resources
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
