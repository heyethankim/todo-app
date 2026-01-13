import { Menu, Grid3x3, Bell, HelpCircle, ChevronDown } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface AppHeaderProps {
  onToggleSidebar: () => void;
  onToggleNotifications: () => void;
}

export function AppHeader({ onToggleSidebar, onToggleNotifications }: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b bg-white">
      <div className="flex items-center justify-between px-4 h-14">
        {/* Left Section */}
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggleSidebar}
            className="h-8 w-8 p-0"
          >
            <Menu className="size-5" />
          </Button>
          
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded bg-gradient-to-br from-red-600 to-red-700 text-white font-bold">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L4 7V12C4 16.5 7 20.5 12 22C17 20.5 20 16.5 20 12V7L12 2Z" fill="currentColor" opacity="0.9"/>
                <circle cx="12" cy="11" r="3" fill="white"/>
              </svg>
            </div>
            <div>
              <span className="text-base font-normal">Open Sovereign <span className="font-semibold">AI Cloud</span></span>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
            <Grid3x3 className="size-4" />
          </Button>
          
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onToggleNotifications}
            className="relative h-9 w-9 p-0"
          >
            <Bell className="size-5" />
            <span className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-red-600 text-[10px] font-medium text-white">
              5
            </span>
          </Button>
          
          <Button variant="ghost" size="sm" className="h-8 px-2 gap-1 text-sm">
            <span className="font-medium">EN</span>
          </Button>
          
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
            <HelpCircle className="size-4" />
          </Button>

          <div className="h-6 w-px bg-border mx-1" />
          
          <Button variant="ghost" size="sm" className="h-8 px-3 gap-1 text-sm">
            <span className="text-muted-foreground">(client)</span>
            <ChevronDown className="size-3" />
          </Button>
        </div>
      </div>
    </header>
  );
}