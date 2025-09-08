import { useState, useEffect } from "react";
import { SettingsSidebar } from "./SettingsSidebar";
import { SettingsPanel } from "./SettingsPanel";

interface SettingsPageProps {
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  onSectionChange?: (section: string) => void;
  initialSection?: string;
}

export function SettingsPage({ isDarkMode, onToggleDarkMode, onSectionChange, initialSection = 'account' }: SettingsPageProps) {
  const [activeSection, setActiveSection] = useState(initialSection);

  // Update active section when initialSection changes (from navigation)
  useEffect(() => {
    if (initialSection !== activeSection) {
      setActiveSection(initialSection);
    }
  }, [initialSection]);

  const handleSectionChange = (section: string) => {
    setActiveSection(section);
    onSectionChange?.(section);
  };

  useEffect(() => {
    // Notify parent when section changes
    onSectionChange?.(activeSection);
  }, [activeSection, onSectionChange]);

  return (
    <div className="flex-1 flex overflow-hidden">
      <SettingsSidebar 
        activeSection={activeSection}
        onSectionChange={handleSectionChange}
      />
      
      <SettingsPanel 
        activeSection={activeSection}
        isDarkMode={isDarkMode}
        onToggleDarkMode={onToggleDarkMode}
      />
    </div>
  );
}