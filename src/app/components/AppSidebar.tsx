import { LayoutDashboard, Monitor, Server, Box, FileText, ShieldCheck, Activity, ChevronDown } from 'lucide-react';
import { Button } from './ui/button';

interface AppSidebarProps {
  currentView: string;
  onViewChange: (view: string) => void;
  isOpen: boolean;
}

export function AppSidebar({ currentView, onViewChange, isOpen }: AppSidebarProps) {
  const navItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'monitoring', label: 'Monitoring', icon: Monitor },
  ];

  const workloadItems = [
    { id: 'gpu', label: 'GPU Resources', icon: Activity },
    { id: 'vm', label: 'Virtual Machines', icon: Server },
    { id: 'custody', label: 'Chain of Custody', icon: FileText },
  ];

  const securityItems = [
    { id: 'confidential', label: 'Confidential Computing', icon: ShieldCheck },
    { id: 'sovereignty', label: 'Sovereignty Status', icon: Box },
  ];

  return (
    <aside
      className={`fixed left-0 top-14 bottom-0 z-40 bg-gray-50 border-r transition-all duration-300 ${
        isOpen ? 'w-52' : 'w-0'
      } overflow-hidden`}
    >
      <div className="flex flex-col h-full">
        {/* Tenant Selector */}
        <div className="p-3 border-b bg-white">
          <Button
            variant="outline"
            className="w-full justify-between h-9 text-sm font-normal"
          >
            <span>Tenant</span>
            <ChevronDown className="size-3.5" />
          </Button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-2">
          <div className="space-y-0.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onViewChange(item.id)}
                  className={`w-full flex items-center gap-2 px-3 py-2 text-sm rounded transition-colors ${
                    currentView === item.id
                      ? 'bg-white text-foreground font-medium shadow-sm'
                      : 'text-muted-foreground hover:bg-white/50 hover:text-foreground'
                  }`}
                >
                  <Icon className="size-4" />
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Workloads Section */}
          <div className="mt-6">
            <h3 className="px-3 mb-2 text-xs font-semibold text-foreground uppercase tracking-wider">
              Workloads
            </h3>
            <div className="space-y-0.5">
              {workloadItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => onViewChange(item.id)}
                    className={`w-full flex items-center gap-2 px-3 py-2 text-sm rounded transition-colors ${
                      currentView === item.id
                        ? 'bg-white text-foreground font-medium shadow-sm'
                        : 'text-muted-foreground hover:bg-white/50 hover:text-foreground'
                    }`}
                  >
                    <Icon className="size-4" />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Security Section */}
          <div className="mt-6">
            <h3 className="px-3 mb-2 text-xs font-semibold text-foreground uppercase tracking-wider">
              Security
            </h3>
            <div className="space-y-0.5">
              {securityItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => onViewChange(item.id)}
                    className={`w-full flex items-center gap-2 px-3 py-2 text-sm rounded transition-colors text-left ${
                      currentView === item.id
                        ? 'bg-white text-foreground font-medium shadow-sm'
                        : 'text-muted-foreground hover:bg-white/50 hover:text-foreground'
                    }`}
                  >
                    <Icon className="size-4" />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </nav>
      </div>
    </aside>
  );
}