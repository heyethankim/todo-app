import { Key, RotateCw, Shield, Clock, AlertCircle, Copy } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { toast } from 'sonner';

interface KeyInfo {
  id: string;
  name: string;
  type: string;
  algorithm: string;
  status: 'active' | 'rotated' | 'expired';
  createdAt: string;
  expiresAt: string;
  lastRotation?: string;
  usedBy: string[];
}

interface KeyManagementProps {
  keys: KeyInfo[];
  onRotateKey: (keyId: string) => void;
}

export function KeyManagement({ keys, onRotateKey }: KeyManagementProps) {
  const activeKeys = keys.filter(k => k.status === 'active').length;
  const expiringSoon = keys.filter(k => {
    if (k.status !== 'active') return false;
    const expiryDate = new Date(k.expiresAt);
    const daysUntilExpiry = Math.floor((expiryDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
    return daysUntilExpiry <= 30;
  }).length;

  const handleCopyKeyId = (keyId: string) => {
    navigator.clipboard.writeText(keyId);
    toast.success('Key ID copied to clipboard');
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Key className="size-5" />
              Key Management
            </CardTitle>
            <CardDescription>Manage encryption keys and rotation policies</CardDescription>
          </div>
          <div className="flex gap-2">
            <Badge variant="outline">
              {activeKeys} Active
            </Badge>
            {expiringSoon > 0 && (
              <Badge variant="destructive">
                <AlertCircle className="size-3 mr-1" />
                {expiringSoon} Expiring Soon
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {keys.map((key) => {
            const expiryDate = new Date(key.expiresAt);
            const daysUntilExpiry = Math.floor((expiryDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
            const isExpiringSoon = daysUntilExpiry <= 30 && key.status === 'active';

            return (
              <div
                key={key.id}
                className={`rounded-lg border p-4 ${
                  isExpiringSoon ? 'border-orange-300 bg-orange-50/50' : ''
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium">{key.name}</h4>
                      <Badge 
                        variant={
                          key.status === 'active' 
                            ? 'default' 
                            : key.status === 'rotated' 
                            ? 'secondary' 
                            : 'destructive'
                        }
                      >
                        {key.status}
                      </Badge>
                      {isExpiringSoon && (
                        <Badge variant="outline" className="text-orange-700 border-orange-700">
                          <AlertCircle className="size-3 mr-1" />
                          Expires in {daysUntilExpiry} days
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>{key.type}</span>
                      <span>•</span>
                      <span>{key.algorithm}</span>
                    </div>
                  </div>
                  {key.status === 'active' && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onRotateKey(key.id)}
                      className="gap-1"
                    >
                      <RotateCw className="size-3" />
                      Rotate
                    </Button>
                  )}
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-muted-foreground min-w-[80px]">Key ID:</span>
                    <code className="rounded bg-muted px-2 py-0.5 font-mono text-xs">
                      {key.id.substring(0, 24)}...
                    </code>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleCopyKeyId(key.id)}
                      className="h-6 w-6 p-0"
                    >
                      <Copy className="size-3" />
                    </Button>
                  </div>

                  <div className="grid gap-2 sm:grid-cols-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Clock className="size-3 text-muted-foreground" />
                      <span className="text-muted-foreground">Created:</span>
                      <span>{key.createdAt}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="size-3 text-muted-foreground" />
                      <span className="text-muted-foreground">Expires:</span>
                      <span>{key.expiresAt}</span>
                    </div>
                  </div>

                  {key.lastRotation && (
                    <div className="flex items-center gap-2 text-sm">
                      <RotateCw className="size-3 text-muted-foreground" />
                      <span className="text-muted-foreground">Last Rotation:</span>
                      <span>{key.lastRotation}</span>
                    </div>
                  )}

                  {key.usedBy.length > 0 && (
                    <div className="mt-3 pt-3 border-t">
                      <p className="text-xs font-medium text-muted-foreground mb-2">Used by:</p>
                      <div className="flex flex-wrap gap-1.5">
                        {key.usedBy.map((usage, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            <Shield className="size-2.5 mr-1" />
                            {usage}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-4 rounded-lg border bg-muted/50 p-4">
          <h4 className="text-sm font-medium mb-2">Key Rotation Policy</h4>
          <ul className="space-y-1 text-xs text-muted-foreground">
            <li>• Keys are automatically rotated every 90 days</li>
            <li>• Manual rotation available at any time</li>
            <li>• Old keys retained for 30 days for decryption purposes</li>
            <li>• All keys stored in hardware security module (HSM)</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
