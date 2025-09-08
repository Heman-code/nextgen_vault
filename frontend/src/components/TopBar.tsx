import { Search, Bell, Wifi, WifiOff, Sun, Moon, Settings, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";

interface TopBarProps {
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  isOnline: boolean;
  syncStatus: 'synced' | 'syncing' | 'error';
  currentView?: 'home' | 'settings';
  onNavigate?: (view: 'home' | 'settings') => void;
  canGoBack?: boolean;
  canGoForward?: boolean;
  onBack?: () => void;
  onForward?: () => void;
  currentSection?: string;
}

export function TopBar({ 
  isDarkMode, 
  onToggleDarkMode, 
  isOnline, 
  syncStatus, 
  currentView = 'home', 
  onNavigate,
  canGoBack = false,
  canGoForward = false,
  onBack,
  onForward,
  currentSection
}: TopBarProps) {
  const getSyncStatusText = () => {
    switch (syncStatus) {
      case 'synced': return 'All files synced';
      case 'syncing': return 'Syncing...';
      case 'error': return 'Sync error';
    }
  };

  const getSyncStatusColor = () => {
    switch (syncStatus) {
      case 'synced': return 'bg-green-500';
      case 'syncing': return 'bg-yellow-500';
      case 'error': return 'bg-red-500';
    }
  };

  return (
    <TooltipProvider>
      <header className="h-14 px-4 border-b bg-background flex items-center justify-between">
        <div className="flex items-center gap-4 flex-1">
          {/* Navigation Controls */}
          <div className="flex items-center gap-1">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={onBack}
                  disabled={!canGoBack}
                  className="disabled:opacity-50"
                >
                  <ArrowLeft className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Go back (Alt + ←)</p>
              </TooltipContent>
            </Tooltip>
            
            <Tooltip>
              <TooltipTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={onForward}
                  disabled={!canGoForward}
                  className="disabled:opacity-50"
                >
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Go forward (Alt + →)</p>
              </TooltipContent>
            </Tooltip>
          </div>

        {/* Current Location */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span className="capitalize">{currentView}</span>
          {currentView === 'settings' && currentSection && (
            <>
              <span>/</span>
              <span className="capitalize">
                {currentSection.replace(/([A-Z])/g, ' $1').trim()}
              </span>
            </>
          )}
        </div>

        <div className="relative max-w-md flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search files..." 
            className="pl-10 bg-input-background border-0"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Sync Status */}
        <div className="flex items-center gap-2">
          {isOnline ? (
            <Wifi className="h-4 w-4 text-muted-foreground" />
          ) : (
            <WifiOff className="h-4 w-4 text-destructive" />
          )}
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${getSyncStatusColor()}`} />
            <span className="text-sm text-muted-foreground">{getSyncStatusText()}</span>
          </div>
        </div>

        {/* Notifications */}
        <Button variant="ghost" size="sm" className="relative">
          <Bell className="h-4 w-4" />
          <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs">
            3
          </Badge>
        </Button>

        {/* Settings */}
        <Button 
          variant={currentView === 'settings' ? 'default' : 'ghost'} 
          size="sm" 
          onClick={() => onNavigate?.(currentView === 'settings' ? 'home' : 'settings')}
        >
          <Settings className="h-4 w-4" />
        </Button>

        {/* Dark Mode Toggle */}
        <Button variant="ghost" size="sm" onClick={onToggleDarkMode}>
          {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>
      </div>
      </header>
    </TooltipProvider>
  );
}