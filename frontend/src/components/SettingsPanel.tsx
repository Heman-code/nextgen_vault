import { AccountSection } from "./settings/AccountSection";
import { SecuritySection } from "./settings/SecuritySection";
import { AppearanceSection } from "./settings/AppearanceSection";

// Placeholder components for other sections
const SyncSection = () => (
  <div className="space-y-6">
    <div className="space-y-2">
      <h2>Synchronization Settings</h2>
      <p className="text-muted-foreground">Configure sync preferences, conflict resolution, and offline mode settings.</p>
    </div>
    <div className="h-64 border-2 border-dashed border-muted rounded-lg flex items-center justify-center">
      <p className="text-muted-foreground">Sync settings coming soon...</p>
    </div>
  </div>
);

const NotificationsSection = () => (
  <div className="space-y-6">
    <div className="space-y-2">
      <h2>Notification Settings</h2>
      <p className="text-muted-foreground">Manage in-app and email alerts, choose which events to notify you about.</p>
    </div>
    <div className="h-64 border-2 border-dashed border-muted rounded-lg flex items-center justify-center">
      <p className="text-muted-foreground">Notification settings coming soon...</p>
    </div>
  </div>
);

const AccessControlSection = () => (
  <div className="space-y-6">
    <div className="space-y-2">
      <h2>Access Control & Sharing</h2>
      <p className="text-muted-foreground">Manage user roles, groups, and shared folders/files permissions.</p>
    </div>
    <div className="h-64 border-2 border-dashed border-muted rounded-lg flex items-center justify-center">
      <p className="text-muted-foreground">Access control settings coming soon...</p>
    </div>
  </div>
);

const LogsSection = () => (
  <div className="space-y-6">
    <div className="space-y-2">
      <h2>Logs & Audits</h2>
      <p className="text-muted-foreground">View activity logs, security events, and export audit reports.</p>
    </div>
    <div className="h-64 border-2 border-dashed border-muted rounded-lg flex items-center justify-center">
      <p className="text-muted-foreground">Logs and audit settings coming soon...</p>
    </div>
  </div>
);

const SystemSection = () => (
  <div className="space-y-6">
    <div className="space-y-2">
      <h2>System & Support</h2>
      <p className="text-muted-foreground">Backup and restore options, update settings, help and support resources.</p>
    </div>
    <div className="h-64 border-2 border-dashed border-muted rounded-lg flex items-center justify-center">
      <p className="text-muted-foreground">System settings coming soon...</p>
    </div>
  </div>
);

interface SettingsPanelProps {
  activeSection: string;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export function SettingsPanel({ activeSection, isDarkMode, onToggleDarkMode }: SettingsPanelProps) {
  const renderSection = () => {
    switch (activeSection) {
      case 'account':
        return <AccountSection />;
      case 'security':
        return <SecuritySection />;
      case 'sync':
        return <SyncSection />;
      case 'notifications':
        return <NotificationsSection />;
      case 'access':
        return <AccessControlSection />;
      case 'logs':
        return <LogsSection />;
      case 'appearance':
        return <AppearanceSection isDarkMode={isDarkMode} onToggleDarkMode={onToggleDarkMode} />;
      case 'system':
        return <SystemSection />;
      default:
        return <AccountSection />;
    }
  };

  return (
    <div className="flex-1 overflow-auto">
      <div className="max-w-4xl mx-auto p-6">
        {renderSection()}
      </div>
    </div>
  );
}