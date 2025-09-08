import { useState } from "react";
import { FileSidebar } from "./FileSidebar";
import { FileExplorer } from "./FileExplorer";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { FileText, RotateCcw } from "lucide-react";

export function HomePage() {
  const [currentPath, setCurrentPath] = useState<string[]>([]);
  const [showLogs, setShowLogs] = useState(false);

  // Mock logs data
  const mockLogs = [
    { id: '1', action: 'File uploaded', file: 'presentation.pptx', time: '2 minutes ago', status: 'success' },
    { id: '2', action: 'Folder created', file: 'New Project', time: '5 minutes ago', status: 'success' },
    { id: '3', action: 'File shared', file: 'hero-image.jpg', time: '10 minutes ago', status: 'success' },
    { id: '4', action: 'Sync failed', file: 'large-video.mp4', time: '15 minutes ago', status: 'error' },
  ];

  const clearLogs = () => {
    console.log('Logs cleared');
    // In a real app, this would clear the logs from state/storage
  };

  return (
    <div className="flex-1 flex overflow-hidden">
      <FileSidebar />
      
      <div className="flex-1 flex flex-col">
        <FileExplorer currentPath={currentPath} />
        
        {/* Action Bar */}
        <div className="h-16 px-6 border-t bg-background flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowLogs(!showLogs)}
            >
              <FileText className="h-4 w-4 mr-2" />
              {showLogs ? 'Hide' : 'Show'} Logs
            </Button>
            
            {showLogs && (
              <Button variant="ghost" size="sm" onClick={clearLogs}>
                <RotateCcw className="h-4 w-4 mr-2" />
                Clear Logs
              </Button>
            )}
          </div>
          
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>12 files</span>
            <span>•</span>
            <span>2.4 GB used</span>
          </div>
        </div>

        {/* Activity Logs Panel */}
        {showLogs && (
          <div className="h-48 border-t bg-card">
            <div className="h-full flex flex-col">
              <div className="px-6 py-3 border-b">
                <h3>Activity Logs</h3>
              </div>
              <div className="flex-1 overflow-auto p-4">
                <div className="space-y-2">
                  {mockLogs.map((log) => (
                    <Card key={log.id} className="p-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-2 h-2 rounded-full ${
                            log.status === 'success' ? 'bg-green-500' : 'bg-red-500'
                          }`} />
                          <span className="text-sm">{log.action}</span>
                          <span className="text-sm text-muted-foreground">"{log.file}"</span>
                        </div>
                        <span className="text-xs text-muted-foreground">{log.time}</span>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}