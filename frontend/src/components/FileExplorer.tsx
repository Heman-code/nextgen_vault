import { useState, useRef, useEffect } from "react";
import { 
  File, 
  Folder, 
  MoreHorizontal, 
  Download, 
  Share2, 
  Trash2, 
  Upload,
  Grid3X3,
  List,
  Image,
  FileText,
  Play
} from "lucide-react";
import { invoke } from "@tauri-apps/api/core"
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { cn } from "./ui/utils";
import "jsx-runtime";

interface VaultFileInfo {
  name: string;
  original_name: string;
  size: number;
  path: string;
  modified: number;
}

interface FileExplorerProps {
  currentPath: string[];
}

export function FileExplorer({ currentPath }: FileExplorerProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState<VaultFileInfo[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchVaultFiles = async () => {
    try {
      // Call Rust backend to list files
      const appDataDir: string = await invoke("get_app_data_dir"); // create this Tauri command to return app_data_dir/nextgen_vault_files
      const vaultFiles: VaultFileInfo[] = await invoke("list_vault_files", { vault_path: appDataDir });
      setFiles(vaultFiles);
    } catch (err) {
      console.error("Failed to fetch files:", err);
    }
  };

  useEffect(() => {
    fetchVaultFiles();
  }, []);

  const getFileIcon = (item: VaultFileInfo) => {
    const ext = item.original_name.split('.').pop()?.toLowerCase();
    if (ext === "jpg" || ext === "png" || ext === "jpeg") return <Image className="h-5 w-5 text-green-500" />;
    if (ext === "mp4" || ext === "mov") return <Play className="h-5 w-5 text-purple-500" />;
    if (ext === "txt" || ext === "pptx" || ext === "docx") return <FileText className="h-5 w-5 text-blue-500" />;
    return <File className="h-5 w-5 text-gray-500" />;
  };

  const formatSize = (size: number) => {
    if (size > 1024*1024) return `${(size / (1024*1024)).toFixed(2)} MB`;
    if (size > 1024) return `${(size / 1024).toFixed(2)} KB`;
    return `${size} B`;
  };

  const formatModified = (secs: number) => {
    const d = new Date(secs * 1000);
    return d.toLocaleString();
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent | any) => {
    e.preventDefault();
    setIsDragging(false);

    const filesArray = Array.from(e.dataTransfer?.files || e.target?.files || []);
    for (const file of filesArray as File[]) {
      const arrayBuffer = await file.arrayBuffer();
      const fileData = new Uint8Array(arrayBuffer);

      const password = "supersecret123"; // replace with user input later

      try {
        await invoke("save_file", {
          file_name: file.name,
          file_data: Array.from(fileData),
          password,
        });
      } catch (err) {
        console.error("Encryption failed:", err);
      }
    }

    // Refresh file list after upload
    fetchVaultFiles();
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="flex-1 flex flex-col">
      {/* Header */}
      <div className="h-14 px-6 border-b bg-background flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground">Files</span>
          {currentPath.map((path, index) => (
            <span key={index} className="flex items-center gap-2">
              <span>/</span>
              <span>{path}</span>
            </span>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleUploadClick}>
            <Upload className="h-4 w-4 mr-2" />
            Upload
          </Button>
          <div className="flex border rounded-md">
            <Button variant={viewMode === 'grid' ? 'default' : 'ghost'} size="sm" onClick={() => setViewMode('grid')} className="rounded-r-none">
              <Grid3X3 className="h-4 w-4" />
            </Button>
            <Button variant={viewMode === 'list' ? 'default' : 'ghost'} size="sm" onClick={() => setViewMode('list')} className="rounded-l-none">
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* File Area */}
      <div
        className={cn(
          "flex-1 p-6 relative",
          isDragging && "bg-accent/50 border-2 border-dashed border-primary"
        )}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {isDragging && (
          <div className="absolute inset-0 flex items-center justify-center bg-accent/80 z-10">
            <div className="text-center">
              <Upload className="h-12 w-12 mx-auto mb-4 text-primary" />
              <p className="text-lg">Drop files here to upload</p>
            </div>
          </div>
        )}

        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {files.map((item) => (
              <Card key={item.path} className="p-4 hover:shadow-md transition-shadow cursor-pointer">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    {getFileIcon(item)}
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Share2 className="h-4 w-4 mr-2" />
                          Share
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm truncate">{item.original_name}</p>
                    <span className="text-xs text-muted-foreground">{formatSize(item.size)}</span>
                    <p className="text-xs text-muted-foreground">{formatModified(item.modified)}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="space-y-1">
            {files.map((item) => (
              <div key={item.path} className="flex items-center gap-4 p-3 hover:bg-accent rounded-md cursor-pointer">
                {getFileIcon(item)}
                <div className="flex-1 min-w-0">
                  <p className="text-sm truncate">{item.original_name}</p>
                </div>
                <div className="flex flex-col text-xs text-muted-foreground">
                  <span>{formatSize(item.size)}</span>
                  <span>{formatModified(item.modified)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        multiple
        className="hidden"
        onChange={handleDrop}
      />
    </div>
  );
}
