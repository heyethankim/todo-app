import { X, AlertTriangle, CheckCircle, Server, Key } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface NotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NotificationDrawer({ isOpen, onClose }: NotificationDrawerProps) {
  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-40 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed right-0 top-0 bottom-0 w-96 bg-white border-l shadow-xl z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-semibold">Notifications</h2>
              <Badge className="h-5 px-2">5</Badge>
            </div>
            <Button variant="ghost" size="sm" onClick={onClose} className="h-8 w-8 p-0">
              <X className="size-4" />
            </Button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto">
            {/* Active Alerts Section */}
            <div className="border-b">
              <div className="px-6 py-4 bg-orange-50/50">
                <div className="flex items-center gap-2 mb-3">
                  <AlertTriangle className="size-4 text-orange-600" />
                  <h3 className="font-semibold text-sm">Active Alerts</h3>
                  <Badge variant="secondary" className="h-5 px-2 bg-orange-100 text-orange-700">
                    2
                  </Badge>
                </div>
                
                <div className="space-y-3">
                  <div className="bg-white rounded-lg p-3 border border-orange-200">
                    <div className="flex items-start gap-2 mb-2">
                      <div className="flex size-6 items-center justify-center rounded-full bg-orange-100 text-orange-700 text-xs flex-shrink-0 mt-0.5">
                        ⚠
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium">GPU Temperature Warning</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          NVIDIA H100 #2 running at 76°C
                        </p>
                        <p className="text-xs text-muted-foreground">
                          GPU-CLUSTER-CA-01
                        </p>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground">5 minutes ago</p>
                  </div>

                  <div className="bg-white rounded-lg p-3 border border-orange-200">
                    <div className="flex items-start gap-2 mb-2">
                      <div className="flex size-6 items-center justify-center rounded-full bg-orange-100 text-orange-700 text-xs flex-shrink-0 mt-0.5">
                        ⚠
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium">Encryption Key Expiring Soon</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Communication Key expires in 2 days
                        </p>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground">1 hour ago</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Activity Section */}
            <div className="px-6 py-4">
              <h3 className="font-semibold text-sm mb-3">Recent Activity</h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3 pb-4 border-b">
                  <div className="flex size-8 items-center justify-center rounded-full bg-green-100 text-green-700 flex-shrink-0">
                    <CheckCircle className="size-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">Model Training Checkpoint Saved</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      LLM-Canada-v2.1
                    </p>
                    <p className="text-xs text-muted-foreground">
                      GPU-CLUSTER-CA-01
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">2 hours ago</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pb-4 border-b">
                  <div className="flex size-8 items-center justify-center rounded-full bg-blue-100 text-blue-700 flex-shrink-0">
                    <Server className="size-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">Virtual Machine Provisioned</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Data Analysis Environment
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Toronto, Canada
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">5 hours ago</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex size-8 items-center justify-center rounded-full bg-purple-100 text-purple-700 flex-shrink-0">
                    <Key className="size-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">Encryption Key Rotated</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Master Encryption Key
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">1 day ago</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t">
            <Button variant="outline" className="w-full" size="sm">
              View All Notifications
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
