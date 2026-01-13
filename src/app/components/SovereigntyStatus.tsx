import { Shield, MapPin, Server, CircleCheck } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

interface SovereigntyStatusProps {
  country: string;
  compliant: boolean;
  servers: Array<{
    id: string;
    name: string;
    location: string;
    status: 'active' | 'inactive';
  }>;
}

export function SovereigntyStatus({ country, compliant, servers }: SovereigntyStatusProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Data Sovereignty</CardTitle>
            <CardDescription>Boundary compliance tracking</CardDescription>
          </div>
          <Badge 
            variant={compliant ? 'default' : 'destructive'} 
            className="gap-1"
          >
            {compliant ? (
              <>
                <CircleCheck className="size-3" />
                Compliant
              </>
            ) : (
              <>
                <Shield className="size-3" />
                Non-Compliant
              </>
            )}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Sovereignty info */}
        <div className="rounded-lg border bg-muted/50 p-4">
          <div className="flex items-center gap-2 mb-2">
            <MapPin className="size-4 text-primary" />
            <span className="font-medium">Sovereign Boundary</span>
          </div>
          <p className="text-2xl font-semibold">{country}</p>
          <p className="text-sm text-muted-foreground mt-1">
            All data processing and storage occurs within {country} borders
          </p>
        </div>

        {/* Server list */}
        <div>
          <h4 className="text-sm font-medium mb-3">Active Servers ({servers.filter(s => s.status === 'active').length})</h4>
          <div className="space-y-2">
            {servers.map((server) => (
              <div 
                key={server.id}
                className="flex items-center justify-between rounded-lg border p-3"
              >
                <div className="flex items-center gap-3">
                  <div className={`rounded-full p-2 ${
                    server.status === 'active' 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-gray-100 text-gray-500'
                  }`}>
                    <Server className="size-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{server.name}</p>
                    <p className="text-xs text-muted-foreground">{server.location}</p>
                  </div>
                </div>
                <Badge variant={server.status === 'active' ? 'default' : 'secondary'}>
                  {server.status}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
