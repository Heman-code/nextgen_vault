import { 
  User, 
  Shield, 
  RefreshCw, 
  Bell, 
  Users, 
  FileText, 
  Palette, 
  Settings,
  ChevronRight
} from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "./ui/utils";

interface SettingsSidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const settingSections = [
  {
    id: 'account',
    label: 'Account & Access',
    icon: User,
    description: 'Profile, password, MFA'
  },
  {
    id: 'security',
    label: 'Security & Encryption',
    icon: Shield,
    description: 'Encryption, keys, auto-lock'
  },
  {
    id: 'sync',
    label: 'Synchronization',
    icon: RefreshCw,
    description: 'Sync settings, conflicts'
  },
  {
    id: 'notifications',
    label: 'Notifications',
    icon: Bell,
    description: 'Alerts and events'
  },
  {
    id: 'access',
    label: 'Access Control & Sharing',
    icon: Users,
    description: 'Roles, groups, sharing'
  },
  {
    id: 'logs',
    label: 'Logs & Audits',
    icon: FileText,
    description: 'Activity logs, exports'
  },
  {
    id: 'appearance',
    label: 'Appearance & UI',
    icon: Palette,
    description: 'Themes, layout, fonts'
  },
  {
    id: 'system',
    label: 'System & Support',
    icon: Settings,
    description: 'Backup, updates, help'
  }
];

export function SettingsSidebar({ activeSection, onSectionChange }: SettingsSidebarProps) {
  return (
    <div className="w-80 bg-sidebar border-r flex flex-col">
      <div className="p-6 border-b">
        <h2>Vault Settings</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Manage your vault configuration and security settings
        </p>
      </div>

      <div className="flex-1 overflow-auto p-4">
        <nav className="space-y-2">
          {settingSections.map((section) => {
            const Icon = section.icon;
            const isActive = activeSection === section.id;
            
            return (
              <Button
                key={section.id}
                variant="ghost"
                className={cn(
                  "w-full justify-start p-3 h-auto hover:bg-sidebar-accent",
                  isActive && "bg-sidebar-accent text-sidebar-accent-foreground"
                )}
                onClick={() => onSectionChange(section.id)}
              >
                <div className="flex items-center gap-3 flex-1">
                  <Icon className="h-5 w-5 text-sidebar-primary" />
                  <div className="flex-1 text-left">
                    <div className="text-sm">{section.label}</div>
                    <div className="text-xs text-muted-foreground">
                      {section.description}
                    </div>
                  </div>
                  {isActive && <ChevronRight className="h-4 w-4" />}
                </div>
              </Button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}