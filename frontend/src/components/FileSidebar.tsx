import { 
  Folder, 
  FolderOpen, 
  Plus, 
  Settings, 
  Users, 
  Star, 
  Clock, 
  Trash2,
  ChevronRight,
  ChevronDown
} from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { useState } from "react";

interface FolderItem {
  id: string;
  name: string;
  expanded?: boolean;
  children?: FolderItem[];
  fileCount?: number;
}

interface TeamMember {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'owner' | 'editor' | 'viewer';
  online: boolean;
}

const mockFolders: FolderItem[] = [
  {
    id: '1',
    name: 'My Files',
    expanded: true,
    fileCount: 12,
    children: [
      { id: '1-1', name: 'Documents', fileCount: 8 },
      { id: '1-2', name: 'Images', fileCount: 15 },
      { id: '1-3', name: 'Videos', fileCount: 3 }
    ]
  },
  {
    id: '2',
    name: 'Shared Projects',
    expanded: false,
    fileCount: 24,
    children: [
      { id: '2-1', name: 'Website Redesign', fileCount: 12 },
      { id: '2-2', name: 'Mobile App', fileCount: 8 },
      { id: '2-3', name: 'Brand Guidelines', fileCount: 4 }
    ]
  },
  {
    id: '3',
    name: 'Team Resources',
    expanded: false,
    fileCount: 7
  }
];

const mockTeamMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    email: 'alice@company.com',
    role: 'owner',
    online: true
  },
  {
    id: '2',
    name: 'Bob Smith',
    email: 'bob@company.com',
    role: 'editor',
    online: true
  },
  {
    id: '3',
    name: 'Carol Davis',
    email: 'carol@company.com',
    role: 'viewer',
    online: false
  }
];

export function FileSidebar() {
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set(['1']));

  const toggleFolder = (folderId: string) => {
    const newExpanded = new Set(expandedFolders);
    if (newExpanded.has(folderId)) {
      newExpanded.delete(folderId);
    } else {
      newExpanded.add(folderId);
    }
    setExpandedFolders(newExpanded);
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'owner': return 'bg-purple-500';
      case 'editor': return 'bg-blue-500';
      case 'viewer': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  const FolderTree = ({ folders, level = 0 }: { folders: FolderItem[]; level?: number }) => (
    <div className="space-y-1">
      {folders.map((folder) => (
        <div key={folder.id}>
          <Collapsible
            open={expandedFolders.has(folder.id)}
            onOpenChange={() => toggleFolder(folder.id)}
          >
            <CollapsibleTrigger asChild>
              <Button 
                variant="ghost" 
                className="w-full justify-start p-2 h-auto hover:bg-sidebar-accent"
                style={{ paddingLeft: `${(level * 16) + 8}px` }}
              >
                <div className="flex items-center gap-2 flex-1">
                  {folder.children && (
                    expandedFolders.has(folder.id) ? 
                      <ChevronDown className="h-4 w-4" /> : 
                      <ChevronRight className="h-4 w-4" />
                  )}
                  {expandedFolders.has(folder.id) ? 
                    <FolderOpen className="h-4 w-4 text-blue-500" /> : 
                    <Folder className="h-4 w-4 text-blue-500" />
                  }
                  <span className="text-sm flex-1 text-left">{folder.name}</span>
                  {folder.fileCount && (
                    <Badge variant="secondary" className="text-xs">
                      {folder.fileCount}
                    </Badge>
                  )}
                </div>
              </Button>
            </CollapsibleTrigger>
            {folder.children && (
              <CollapsibleContent>
                <FolderTree folders={folder.children} level={level + 1} />
              </CollapsibleContent>
            )}
          </Collapsible>
        </div>
      ))}
    </div>
  );

  return (
    <div className="w-80 bg-sidebar border-r flex flex-col">
      {/* Quick Access */}
      <div className="p-4">
        <div className="space-y-2">
          <Button variant="ghost" className="w-full justify-start">
            <Star className="h-4 w-4 mr-3" />
            Starred
          </Button>
          <Button variant="ghost" className="w-full justify-start">
            <Clock className="h-4 w-4 mr-3" />
            Recent
          </Button>
          <Button variant="ghost" className="w-full justify-start">
            <Trash2 className="h-4 w-4 mr-3" />
            Trash
          </Button>
        </div>
      </div>

      <Separator />

      {/* Folder Hierarchy */}
      <div className="flex-1 overflow-auto">
        <div className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h3>Folders</h3>
            <Button variant="ghost" size="sm">
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          <FolderTree folders={mockFolders} />
        </div>

        <Separator />

        {/* Team Access */}
        <div className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h3>Team Access</h3>
            <Button variant="ghost" size="sm">
              <Users className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="space-y-3">
            {mockTeamMembers.map((member) => (
              <div key={member.id} className="flex items-center gap-3">
                <div className="relative">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={member.avatar} alt={member.name} />
                    <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  {member.online && (
                    <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 bg-green-500 border-2 border-background rounded-full" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm truncate">{member.name}</p>
                  <p className="text-xs text-muted-foreground">{member.role}</p>
                </div>
                <div className={`w-2 h-2 rounded-full ${getRoleColor(member.role)}`} />
              </div>
            ))}
          </div>

          <Button variant="outline" className="w-full mt-4" size="sm">
            Invite Members
          </Button>
        </div>
      </div>

      <Separator />

      {/* Settings */}
      <div className="p-4">
        <Button variant="ghost" className="w-full justify-start">
          <Settings className="h-4 w-4 mr-3" />
          Settings
        </Button>
      </div>
    </div>
  );
}