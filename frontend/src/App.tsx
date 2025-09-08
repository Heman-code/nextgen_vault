import { useState, useEffect } from "react";
import { TopBar } from "./components/TopBar";
import { HomePage } from "./components/HomePage";
import { SettingsPage } from "./components/SettingsPage";

type ViewType = 'home' | 'settings';

interface NavigationHistory {
  view: ViewType;
  settingsSection?: string;
  timestamp: number;
}

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [syncStatus, setSyncStatus] = useState<'synced' | 'syncing' | 'error'>('synced');
  const [currentView, setCurrentView] = useState<ViewType>('home');
  
  // Navigation history
  const [navigationHistory, setNavigationHistory] = useState<NavigationHistory[]>([
    { view: 'home', timestamp: Date.now() }
  ]);
  const [currentHistoryIndex, setCurrentHistoryIndex] = useState(0);
  const [currentSettingsSection, setCurrentSettingsSection] = useState('account');

  const handleToggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleNavigate = (view: ViewType) => {
    if (view !== currentView) {
      setCurrentView(view);
      
      // Add new view to history, removing any forward history
      const newHistory = navigationHistory.slice(0, currentHistoryIndex + 1);
      const newEntry: NavigationHistory = { 
        view, 
        settingsSection: view === 'settings' ? currentSettingsSection : undefined,
        timestamp: Date.now() 
      };
      newHistory.push(newEntry);
      
      setNavigationHistory(newHistory);
      setCurrentHistoryIndex(newHistory.length - 1);
    }
  };

  const handleSettingsSectionChange = (section: string) => {
    if (section !== currentSettingsSection) {
      setCurrentSettingsSection(section);
      
      // Add settings section change to history
      const newHistory = navigationHistory.slice(0, currentHistoryIndex + 1);
      const newEntry: NavigationHistory = { 
        view: 'settings', 
        settingsSection: section,
        timestamp: Date.now() 
      };
      newHistory.push(newEntry);
      
      setNavigationHistory(newHistory);
      setCurrentHistoryIndex(newHistory.length - 1);
    }
  };

  const handleBack = () => {
    if (currentHistoryIndex > 0) {
      const newIndex = currentHistoryIndex - 1;
      const previousEntry = navigationHistory[newIndex];
      
      setCurrentHistoryIndex(newIndex);
      setCurrentView(previousEntry.view);
      
      if (previousEntry.view === 'settings' && previousEntry.settingsSection) {
        setCurrentSettingsSection(previousEntry.settingsSection);
      }
    }
  };

  const handleForward = () => {
    if (currentHistoryIndex < navigationHistory.length - 1) {
      const newIndex = currentHistoryIndex + 1;
      const nextEntry = navigationHistory[newIndex];
      
      setCurrentHistoryIndex(newIndex);
      setCurrentView(nextEntry.view);
      
      if (nextEntry.view === 'settings' && nextEntry.settingsSection) {
        setCurrentSettingsSection(nextEntry.settingsSection);
      }
    }
  };

  const canGoBack = currentHistoryIndex > 0;
  const canGoForward = currentHistoryIndex < navigationHistory.length - 1;

  useEffect(() => {
    // Apply dark mode class to document
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Simulate sync status changes
  useEffect(() => {
    const interval = setInterval(() => {
      const statuses: ('synced' | 'syncing' | 'error')[] = ['synced', 'syncing', 'error'];
      const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
      setSyncStatus(randomStatus);
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  // Keyboard shortcuts for navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Handle Alt + Left Arrow for back navigation
      if (event.altKey && event.key === 'ArrowLeft' && canGoBack) {
        event.preventDefault();
        handleBack();
      }
      // Handle Alt + Right Arrow for forward navigation
      if (event.altKey && event.key === 'ArrowRight' && canGoForward) {
        event.preventDefault();
        handleForward();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [canGoBack, canGoForward, handleBack, handleForward]);

  return (
    <div className="h-screen flex flex-col bg-background text-foreground">
      <TopBar
        isDarkMode={isDarkMode}
        onToggleDarkMode={handleToggleDarkMode}
        isOnline={isOnline}
        syncStatus={syncStatus}
        currentView={currentView}
        onNavigate={handleNavigate}
        canGoBack={canGoBack}
        canGoForward={canGoForward}
        onBack={handleBack}
        onForward={handleForward}
        currentSection={currentView === 'settings' ? currentSettingsSection : undefined}
      />
      
      {currentView === 'home' ? (
        <HomePage />
      ) : (
        <SettingsPage 
          isDarkMode={isDarkMode}
          onToggleDarkMode={handleToggleDarkMode}
          onSectionChange={handleSettingsSectionChange}
          initialSection={currentSettingsSection}
        />
      )}
    </div>
  );
}