import { Server, MapPin, Shield, CircleCheck, ArrowRight, Clock } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

interface CustodyEvent {
  id: string;
  timestamp: string;
  action: string;
  server: string;
  location: string;
  country: string;
  status: 'completed' | 'in-progress' | 'verified';
  hash?: string;
}

interface ChainOfCustodyProps {
  modelName: string;
  events: CustodyEvent[];
}

export function ChainOfCustody({ modelName, events }: ChainOfCustodyProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Chain of Custody</CardTitle>
            <CardDescription>Model: {modelName}</CardDescription>
          </div>
          <Badge variant="outline" className="gap-1">
            <Shield className="size-3" />
            Verified
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[19px] top-[14px] bottom-[14px] w-0.5 bg-border" />
          
          {/* Events */}
          <div className="space-y-6">
            {events.map((event, index) => (
              <div key={event.id} className="relative flex gap-4">
                {/* Timeline dot */}
                <div className={`relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border-2 ${
                  event.status === 'completed' || event.status === 'verified' 
                    ? 'border-green-600 bg-green-50' 
                    : 'border-blue-600 bg-blue-50'
                }`}>
                  {event.status === 'completed' || event.status === 'verified' ? (
                    <CircleCheck className="size-5 text-green-600" />
                  ) : (
                    <Clock className="size-5 text-blue-600" />
                  )}
                </div>

                {/* Event content */}
                <div className="flex-1 pb-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <p className="font-medium">{event.action}</p>
                        {event.status === 'in-progress' && (
                          <Badge variant="secondary" className="text-xs">In Progress</Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Server className="size-3" />
                          <span>{event.server}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="size-3" />
                          <span>{event.location}, {event.country}</span>
                        </div>
                      </div>
                      {event.hash && (
                        <div className="mt-2 rounded-md bg-muted px-3 py-2 font-mono text-xs">
                          Hash: {event.hash}
                        </div>
                      )}
                    </div>
                    <time className="shrink-0 text-xs text-muted-foreground">
                      {event.timestamp}
                    </time>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
