import { useState } from 'react';
import { AppHeader } from './components/AppHeader';
import { AppSidebar } from './components/AppSidebar';
import { NotificationDrawer } from './components/NotificationDrawer';
import { OverviewDashboard } from './components/OverviewDashboard';
import { MonitoringDashboard } from './components/MonitoringDashboard';
import { ChainOfCustody } from './components/ChainOfCustody';
import { SovereigntyStatus } from './components/SovereigntyStatus';
import { GpuRequestForm } from './components/GpuRequestForm';
import { VmRequestForm } from './components/VmRequestForm';
import { ConfidentialComputing } from './components/ConfidentialComputing';
import { KeyManagement } from './components/KeyManagement';
import { GpuTelemetry } from './components/GpuTelemetry';
import { toast } from 'sonner';
import { Toaster } from './components/ui/sonner';

// Mock data
const custodyEvents = [
  {
    id: '1',
    timestamp: 'Jan 3, 2026 14:23',
    action: 'Model Training Initiated',
    server: 'GPU-CLUSTER-CA-01',
    location: 'Toronto',
    country: 'Canada',
    status: 'completed' as const,
    hash: 'a3f5e2d9c1b8...'
  },
  {
    id: '2',
    timestamp: 'Jan 4, 2026 08:15',
    action: 'Training Dataset Verified',
    server: 'DATA-VAULT-CA-02',
    location: 'Montreal',
    country: 'Canada',
    status: 'completed' as const,
    hash: 'b7c4a1e8f2d3...'
  },
  {
    id: '3',
    timestamp: 'Jan 5, 2026 19:47',
    action: 'Model Checkpoint Saved',
    server: 'GPU-CLUSTER-CA-01',
    location: 'Toronto',
    country: 'Canada',
    status: 'completed' as const,
    hash: 'c2e9f5a7b1d6...'
  },
  {
    id: '4',
    timestamp: 'Jan 6, 2026 11:30',
    action: 'Training In Progress',
    server: 'GPU-CLUSTER-CA-03',
    location: 'Vancouver',
    country: 'Canada',
    status: 'in-progress' as const
  }
];

const sovereigntyData = {
  country: 'Canada',
  compliant: true,
  servers: [
    {
      id: 's1',
      name: 'GPU-CLUSTER-CA-01',
      location: 'Toronto, ON',
      status: 'active' as const
    },
    {
      id: 's2',
      name: 'DATA-VAULT-CA-02',
      location: 'Montreal, QC',
      status: 'active' as const
    },
    {
      id: 's3',
      name: 'GPU-CLUSTER-CA-03',
      location: 'Vancouver, BC',
      status: 'active' as const
    },
    {
      id: 's4',
      name: 'BACKUP-CA-04',
      location: 'Calgary, AB',
      status: 'inactive' as const
    }
  ]
};

const gpuHosts = [
  {
    id: 'h1',
    name: 'GPU-CLUSTER-CA-01',
    location: 'Toronto, Canada',
    availableGpus: 8,
    gpuModel: 'NVIDIA H100',
    totalMemory: '640 GB'
  },
  {
    id: 'h2',
    name: 'GPU-CLUSTER-CA-03',
    location: 'Vancouver, Canada',
    availableGpus: 4,
    gpuModel: 'NVIDIA A100',
    totalMemory: '320 GB'
  },
  {
    id: 'h3',
    name: 'GPU-CLUSTER-CA-05',
    location: 'Montreal, Canada',
    availableGpus: 16,
    gpuModel: 'NVIDIA H100',
    totalMemory: '1.28 TB'
  }
];

// Confidential Computing Data
const securityLayers = [
  {
    id: 'l1',
    name: 'Data Ingestion Security',
    status: 'verified' as const,
    description: 'Encryption during data collection and transfer',
    details: [
      'TLS 1.3 encryption for all data transfers',
      'Certificate pinning for API endpoints',
      'Secure data validation and sanitization'
    ]
  },
  {
    id: 'l2',
    name: 'Storage Encryption',
    status: 'active' as const,
    description: 'At-rest encryption for all model data and checkpoints',
    details: [
      'AES-256-GCM encryption for all stored data',
      'Encrypted file system with dm-crypt',
      'Hardware-backed key storage'
    ]
  },
  {
    id: 'l3',
    name: 'Training Environment Isolation',
    status: 'active' as const,
    description: 'Secure enclaves for model training',
    details: [
      'Intel SGX / AMD SEV-SNP trusted execution',
      'Memory encryption with CPU-generated keys',
      'No access from host OS or hypervisor'
    ]
  },
  {
    id: 'l4',
    name: 'Model Checkpoint Protection',
    status: 'verified' as const,
    description: 'Encrypted snapshots with integrity verification',
    details: [
      'Cryptographic signatures for each checkpoint',
      'Encrypted backup storage',
      'Version control with audit trail'
    ]
  },
  {
    id: 'l5',
    name: 'Inference Security',
    status: 'active' as const,
    description: 'Protected model serving and predictions',
    details: [
      'Encrypted model weights in memory',
      'Secure input/output handling',
      'Request authentication and rate limiting'
    ]
  },
  {
    id: 'l6',
    name: 'Audit & Compliance',
    status: 'verified' as const,
    description: 'Continuous monitoring and logging',
    details: [
      'Immutable audit logs with blockchain anchoring',
      'Real-time security monitoring',
      'Compliance reporting (SOC 2, ISO 27001)'
    ]
  }
];

const enclaveStatus = {
  active: true,
  type: 'Intel SGX with AMD SEV-SNP',
  attestationHash: '0x7f9a2b4c8e1d3f6a5b9c2e4d7a8f1b3c5e7d9a2b4c6e8f1a3d5b7c9e2f4a6b8d'
};

const encryptionStatus = {
  atRest: true,
  inTransit: true,
  inUse: true
};

const encryptionKeys = [
  {
    id: 'key-ae7f9c2b1d4e8a3f6b5c9e2d7a4f1b8c',
    name: 'Master Encryption Key',
    type: 'Root Key',
    algorithm: 'AES-256-GCM',
    status: 'active' as const,
    createdAt: 'Oct 15, 2025',
    expiresAt: 'Jan 13, 2026',
    lastRotation: 'Jan 3, 2026',
    usedBy: ['Data Storage', 'Model Checkpoints', 'Configuration']
  },
  {
    id: 'key-1c3e5a7b9d2f4e6a8c1b3d5e7f9a2b4c',
    name: 'Training Data Key',
    type: 'Data Encryption Key',
    algorithm: 'AES-256-GCM',
    status: 'active' as const,
    createdAt: 'Nov 20, 2025',
    expiresAt: 'Feb 18, 2026',
    usedBy: ['Training Datasets', 'Validation Data']
  },
  {
    id: 'key-9f2b4d6e8a1c3e5b7d9f2a4c6e8b1d3f',
    name: 'Model Weights Key',
    type: 'Data Encryption Key',
    algorithm: 'ChaCha20-Poly1305',
    status: 'active' as const,
    createdAt: 'Dec 1, 2025',
    expiresAt: 'Mar 1, 2026',
    usedBy: ['Model Parameters', 'Inference Engine']
  },
  {
    id: 'key-5e7a9c2b4d6f8a1c3e5b7d9f2a4c6e8b',
    name: 'Communication Key',
    type: 'Transport Encryption Key',
    algorithm: 'ECDH P-384',
    status: 'active' as const,
    createdAt: 'Dec 10, 2025',
    expiresAt: 'Jan 8, 2026',
    lastRotation: 'Jan 5, 2026',
    usedBy: ['API Gateway', 'Inter-Service Communication']
  }
];

// GPU Telemetry Data
const gpuTelemetryData = [
  {
    id: 'gpu-01',
    name: 'NVIDIA H100 #1',
    server: 'GPU-CLUSTER-CA-01',
    location: 'Toronto, Canada',
    utilization: 87,
    memory: {
      used: 68,
      total: 80,
      percentage: 85
    },
    temperature: 72,
    powerUsage: 680,
    powerLimit: 700,
    clockSpeed: 1980,
    fanSpeed: 75,
    health: 'healthy' as const,
    uptime: '15d 4h',
    currentTask: 'Training LLM-Canada-v2.1'
  },
  {
    id: 'gpu-02',
    name: 'NVIDIA H100 #2',
    server: 'GPU-CLUSTER-CA-01',
    location: 'Toronto, Canada',
    utilization: 92,
    memory: {
      used: 74,
      total: 80,
      percentage: 92
    },
    temperature: 76,
    powerUsage: 695,
    powerLimit: 700,
    clockSpeed: 1980,
    fanSpeed: 82,
    health: 'warning' as const,
    uptime: '15d 4h',
    currentTask: 'Training LLM-Canada-v2.1'
  },
  {
    id: 'gpu-03',
    name: 'NVIDIA A100 #1',
    server: 'GPU-CLUSTER-CA-03',
    location: 'Vancouver, Canada',
    utilization: 64,
    memory: {
      used: 26,
      total: 40,
      percentage: 65
    },
    temperature: 65,
    powerUsage: 280,
    powerLimit: 400,
    clockSpeed: 1410,
    fanSpeed: 60,
    health: 'healthy' as const,
    uptime: '22d 18h',
    currentTask: 'Inference API'
  },
  {
    id: 'gpu-04',
    name: 'NVIDIA A100 #2',
    server: 'GPU-CLUSTER-CA-03',
    location: 'Vancouver, Canada',
    utilization: 45,
    memory: {
      used: 18,
      total: 40,
      percentage: 45
    },
    temperature: 58,
    powerUsage: 195,
    powerLimit: 400,
    clockSpeed: 1410,
    fanSpeed: 45,
    health: 'healthy' as const,
    uptime: '22d 18h'
  },
  {
    id: 'gpu-05',
    name: 'NVIDIA H100 #3',
    server: 'GPU-CLUSTER-CA-05',
    location: 'Montreal, Canada',
    utilization: 78,
    memory: {
      used: 60,
      total: 80,
      percentage: 75
    },
    temperature: 70,
    powerUsage: 650,
    powerLimit: 700,
    clockSpeed: 1980,
    fanSpeed: 70,
    health: 'healthy' as const,
    uptime: '8d 12h',
    currentTask: 'Data Analysis'
  },
  {
    id: 'gpu-06',
    name: 'NVIDIA H100 #4',
    server: 'GPU-CLUSTER-CA-05',
    location: 'Montreal, Canada',
    utilization: 34,
    memory: {
      used: 22,
      total: 80,
      percentage: 28
    },
    temperature: 52,
    powerUsage: 285,
    powerLimit: 700,
    clockSpeed: 1980,
    fanSpeed: 40,
    health: 'healthy' as const,
    uptime: '8d 12h'
  }
];

const historicalGpuData = [
  { timestamp: '00:00', avgUtilization: 45, avgTemperature: 55, avgPower: 320 },
  { timestamp: '02:00', avgUtilization: 52, avgTemperature: 58, avgPower: 380 },
  { timestamp: '04:00', avgUtilization: 48, avgTemperature: 56, avgPower: 350 },
  { timestamp: '06:00', avgUtilization: 68, avgTemperature: 64, avgPower: 485 },
  { timestamp: '08:00', avgUtilization: 75, avgTemperature: 68, avgPower: 520 },
  { timestamp: '10:00', avgUtilization: 82, avgTemperature: 71, avgPower: 570 },
  { timestamp: '12:00', avgUtilization: 78, avgTemperature: 69, avgPower: 545 },
  { timestamp: '14:00', avgUtilization: 85, avgTemperature: 72, avgPower: 590 },
  { timestamp: '16:00', avgUtilization: 88, avgTemperature: 74, avgPower: 615 },
  { timestamp: '18:00', avgUtilization: 72, avgTemperature: 67, avgPower: 505 },
  { timestamp: '20:00', avgUtilization: 65, avgTemperature: 63, avgPower: 465 },
  { timestamp: '22:00', avgUtilization: 58, avgTemperature: 60, avgPower: 420 },
  { timestamp: 'Now', avgUtilization: 67, avgTemperature: 65, avgPower: 464 }
];

export default function App() {
  const [currentView, setCurrentView] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const handleGpuRequest = (request: {
    hostId: string;
    gpuCount: number;
    memory: number;
    duration: string;
  }) => {
    const host = gpuHosts.find(h => h.id === request.hostId);
    toast.success('GPU Request Submitted', {
      description: `${request.gpuCount} × ${host?.gpuModel} on ${host?.name} for ${request.duration}`
    });
  };

  const handleVmRequest = (request: {
    template: string;
    description: string;
    config: any;
  }) => {
    toast.success('VM Request Submitted', {
      description: `Your virtual machine is being provisioned. You'll receive access credentials once ready.`,
      duration: 5000
    });
  };

  const handleRotateKey = (keyId: string) => {
    toast.success('Key Rotation Initiated', {
      description: 'The encryption key will be rotated within the next 5 minutes.',
      duration: 4000
    });
  };

  const renderContent = () => {
    switch (currentView) {
      case 'overview':
        return (
          <OverviewDashboard
            onNavigate={setCurrentView}
            stats={{
              models: 1,
              vms: {
                total: 2,
                running: 0,
                stopped: 0,
                error: 0
              },
              gpus: {
                total: 6,
                active: 4,
                available: 2
              }
            }}
          />
        );

      case 'monitoring':
        return (
          <MonitoringDashboard
            systemHealth={{
              status: 'healthy',
              uptime: '45d 12h 34m',
              activeWorkloads: 3
            }}
            securityStatus={{
              compliant: true,
              enclavesActive: 6,
              lastAudit: 'Jan 3, 2026'
            }}
          />
        );

      case 'custody':
        return (
          <div>
            <div className="mb-6">
              <h1 className="text-2xl font-normal">Chain of Custody</h1>
              <p className="text-sm text-muted-foreground mt-1">
                Complete audit trail for LLM-Canada-v2.1
              </p>
            </div>
            <ChainOfCustody modelName="LLM-Canada-v2.1" events={custodyEvents} />
          </div>
        );

      case 'gpu':
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-normal">GPU Resources</h1>
              <p className="text-sm text-muted-foreground mt-1">
                Monitor and manage GPU infrastructure
              </p>
            </div>
            <GpuTelemetry gpus={gpuTelemetryData} historicalData={historicalGpuData} />
            <div className="max-w-2xl">
              <GpuRequestForm hosts={gpuHosts} onSubmit={handleGpuRequest} />
            </div>
          </div>
        );

      case 'vm':
        return (
          <div>
            <div className="mb-6">
              <h1 className="text-2xl font-normal">Virtual Machines</h1>
              <p className="text-sm text-muted-foreground mt-1">
                Request and manage virtual machine resources
              </p>
            </div>
            <div className="max-w-3xl">
              <VmRequestForm onSubmit={handleVmRequest} />
            </div>
          </div>
        );

      case 'confidential':
        return (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-normal">Confidential Computing</h1>
              <p className="text-sm text-muted-foreground mt-1">
                Hardware-based security and encryption management
              </p>
            </div>
            <ConfidentialComputing
              modelName="LLM-Canada-v2.1"
              securityLayers={securityLayers}
              enclaveStatus={enclaveStatus}
              encryptionStatus={encryptionStatus}
            />
            <KeyManagement keys={encryptionKeys} onRotateKey={handleRotateKey} />
          </div>
        );

      case 'sovereignty':
        return (
          <div>
            <div className="mb-6">
              <h1 className="text-2xl font-normal">Sovereignty Status</h1>
              <p className="text-sm text-muted-foreground mt-1">
                Verify data sovereignty compliance
              </p>
            </div>
            <SovereigntyStatus {...sovereigntyData} />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Toaster />
      
      <AppHeader 
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} 
        onToggleNotifications={() => setNotificationsOpen(!notificationsOpen)}
      />
      
      <AppSidebar
        currentView={currentView}
        onViewChange={setCurrentView}
        isOpen={sidebarOpen}
      />

      <NotificationDrawer
        isOpen={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
      />

      <main
        className={`transition-all duration-300 pt-14 ${
          sidebarOpen ? 'pl-52' : 'pl-0'
        }`}
      >
        <div className="container mx-auto px-6 py-8 max-w-7xl">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}