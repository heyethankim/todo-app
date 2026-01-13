import { ShieldCheck, Lock, Key, Layers, Fingerprint, EyeOff, Activity, CircleCheck } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';

interface SecurityLayer {
  id: string;
  name: string;
  status: 'active' | 'verified' | 'inactive';
  description: string;
  details: string[];
}

interface ConfidentialComputingProps {
  modelName: string;
  securityLayers: SecurityLayer[];
  enclaveStatus: {
    active: boolean;
    type: string;
    attestationHash: string;
  };
  encryptionStatus: {
    atRest: boolean;
    inTransit: boolean;
    inUse: boolean;
  };
}

export function ConfidentialComputing({
  modelName,
  securityLayers,
  enclaveStatus,
  encryptionStatus
}: ConfidentialComputingProps) {
  const activeLayersCount = securityLayers.filter(l => l.status === 'active' || l.status === 'verified').length;
  const securityScore = Math.round((activeLayersCount / securityLayers.length) * 100);

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Confidential Computing</CardTitle>
              <CardDescription>Model: {modelName}</CardDescription>
            </div>
            <Badge variant="default" className="gap-1">
              <ShieldCheck className="size-3" />
              Protected
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Security Score */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Security Compliance</span>
                <span className="text-sm font-medium">{securityScore}%</span>
              </div>
              <Progress value={securityScore} className="h-2" />
              <p className="text-xs text-muted-foreground mt-2">
                {activeLayersCount} of {securityLayers.length} security layers active
              </p>
            </div>

            {/* Encryption Status Grid */}
            <div className="grid gap-3 sm:grid-cols-3">
              <div className={`rounded-lg border-2 p-3 ${
                encryptionStatus.atRest 
                  ? 'border-green-600 bg-green-50/50' 
                  : 'border-gray-300 bg-gray-50'
              }`}>
                <div className="flex items-center gap-2 mb-1">
                  <Lock className={`size-4 ${encryptionStatus.atRest ? 'text-green-700' : 'text-gray-500'}`} />
                  <span className="text-sm font-medium">At Rest</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  {encryptionStatus.atRest ? 'AES-256 Encrypted' : 'Not Encrypted'}
                </p>
              </div>

              <div className={`rounded-lg border-2 p-3 ${
                encryptionStatus.inTransit 
                  ? 'border-green-600 bg-green-50/50' 
                  : 'border-gray-300 bg-gray-50'
              }`}>
                <div className="flex items-center gap-2 mb-1">
                  <Activity className={`size-4 ${encryptionStatus.inTransit ? 'text-green-700' : 'text-gray-500'}`} />
                  <span className="text-sm font-medium">In Transit</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  {encryptionStatus.inTransit ? 'TLS 1.3' : 'Not Encrypted'}
                </p>
              </div>

              <div className={`rounded-lg border-2 p-3 ${
                encryptionStatus.inUse 
                  ? 'border-green-600 bg-green-50/50' 
                  : 'border-gray-300 bg-gray-50'
              }`}>
                <div className="flex items-center gap-2 mb-1">
                  <EyeOff className={`size-4 ${encryptionStatus.inUse ? 'text-green-700' : 'text-gray-500'}`} />
                  <span className="text-sm font-medium">In Use</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  {encryptionStatus.inUse ? 'TEE Protected' : 'Not Protected'}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Secure Enclave Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Layers className="size-5" />
            Trusted Execution Environment
          </CardTitle>
          <CardDescription>Hardware-based memory encryption and isolation</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between rounded-lg border bg-muted/50 p-4">
            <div className="flex items-center gap-3">
              <div className={`rounded-full p-2 ${
                enclaveStatus.active 
                  ? 'bg-green-100 text-green-700' 
                  : 'bg-gray-100 text-gray-500'
              }`}>
                <ShieldCheck className="size-5" />
              </div>
              <div>
                <p className="font-medium">Secure Enclave Status</p>
                <p className="text-sm text-muted-foreground">{enclaveStatus.type}</p>
              </div>
            </div>
            <Badge variant={enclaveStatus.active ? 'default' : 'secondary'}>
              {enclaveStatus.active ? 'Active' : 'Inactive'}
            </Badge>
          </div>

          {enclaveStatus.active && (
            <div className="space-y-3">
              <div className="rounded-lg border p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Fingerprint className="size-4 text-primary" />
                  <span className="text-sm font-medium">Attestation Verification</span>
                </div>
                <div className="rounded-md bg-muted px-3 py-2 font-mono text-xs break-all">
                  {enclaveStatus.attestationHash}
                </div>
                <div className="flex items-center gap-1 mt-2 text-xs text-green-700">
                  <CircleCheck className="size-3" />
                  <span>Verified at Jan 6, 2026 10:15 UTC</span>
                </div>
              </div>

              <div className="rounded-lg border bg-blue-50/50 p-4">
                <h4 className="text-sm font-medium mb-2">TEE Features Enabled</h4>
                <ul className="space-y-1.5 text-xs text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CircleCheck className="size-3 text-green-600" />
                    Memory encryption with CPU-generated keys
                  </li>
                  <li className="flex items-center gap-2">
                    <CircleCheck className="size-3 text-green-600" />
                    Isolated execution from OS and hypervisor
                  </li>
                  <li className="flex items-center gap-2">
                    <CircleCheck className="size-3 text-green-600" />
                    Remote attestation capabilities
                  </li>
                  <li className="flex items-center gap-2">
                    <CircleCheck className="size-3 text-green-600" />
                    Sealed storage for persistent data
                  </li>
                </ul>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Security Layers */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Key className="size-5" />
            Data Protection Lifecycle
          </CardTitle>
          <CardDescription>Security layers protecting your model at every stage</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {securityLayers.map((layer) => (
              <div
                key={layer.id}
                className={`rounded-lg border-2 p-4 transition-all ${
                  layer.status === 'active' || layer.status === 'verified'
                    ? 'border-green-600 bg-green-50/30'
                    : 'border-gray-300 bg-gray-50'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className={`rounded-full p-1.5 ${
                      layer.status === 'active' || layer.status === 'verified'
                        ? 'bg-green-600 text-white'
                        : 'bg-gray-400 text-white'
                    }`}>
                      <Lock className="size-3" />
                    </div>
                    <div>
                      <h4 className="font-medium">{layer.name}</h4>
                      <p className="text-sm text-muted-foreground">{layer.description}</p>
                    </div>
                  </div>
                  <Badge 
                    variant={layer.status === 'active' || layer.status === 'verified' ? 'default' : 'secondary'}
                  >
                    {layer.status}
                  </Badge>
                </div>
                
                {layer.details.length > 0 && (
                  <div className="mt-3 pl-8">
                    <ul className="space-y-1 text-xs text-muted-foreground">
                      {layer.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-primary">•</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
