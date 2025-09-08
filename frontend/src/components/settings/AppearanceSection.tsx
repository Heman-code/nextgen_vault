import { useState } from "react";
import { 
  Palette, 
  Monitor, 
  Sun, 
  Moon, 
  Grid3X3, 
  List, 
  Type,
  Eye
} from "lucide-react";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Switch } from "../ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Slider } from "../ui/slider";
import { Separator } from "../ui/separator";

interface AppearanceSectionProps {
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export function AppearanceSection({ isDarkMode, onToggleDarkMode }: AppearanceSectionProps) {
  const [themeMode, setThemeMode] = useState(isDarkMode ? "dark" : "light");
  const [defaultView, setDefaultView] = useState("grid");
  const [fontSize, setFontSize] = useState([16]);
  const [compactMode, setCompactMode] = useState(false);
  const [showPreview, setShowPreview] = useState(true);

  const handleThemeChange = (value: string) => {
    setThemeMode(value);
    if (value === "dark" && !isDarkMode) {
      onToggleDarkMode();
    } else if (value === "light" && isDarkMode) {
      onToggleDarkMode();
    }
    // System theme would need additional logic to detect system preference
  };

  return (
    <div className="space-y-6">
      {/* Theme Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette className="h-5 w-5" />
            Theme & Colors
          </CardTitle>
          <CardDescription>
            Customize the appearance of your vault interface
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <Label>Theme Mode</Label>
            <RadioGroup
              value={themeMode}
              onValueChange={handleThemeChange}
              className="grid grid-cols-3 gap-4"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="light" id="light" />
                <Label htmlFor="light" className="flex items-center gap-2 cursor-pointer">
                  <Sun className="h-4 w-4" />
                  Light
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="dark" id="dark" />
                <Label htmlFor="dark" className="flex items-center gap-2 cursor-pointer">
                  <Moon className="h-4 w-4" />
                  Dark
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="system" id="system" />
                <Label htmlFor="system" className="flex items-center gap-2 cursor-pointer">
                  <Monitor className="h-4 w-4" />
                  System
                </Label>
              </div>
            </RadioGroup>
          </div>

          <Separator />

          <div className="space-y-4">
            <Label>Accent Color</Label>
            <div className="grid grid-cols-8 gap-2">
              {[
                "bg-blue-500",
                "bg-purple-500", 
                "bg-green-500",
                "bg-orange-500",
                "bg-red-500",
                "bg-pink-500",
                "bg-teal-500",
                "bg-yellow-500"
              ].map((color, index) => (
                <button
                  key={index}
                  className={`w-8 h-8 rounded-md ${color} border-2 border-transparent hover:border-primary transition-colors`}
                  onClick={() => {/* Handle accent color change */}}
                />
              ))}
            </div>
          </div>

          {showPreview && (
            <div className="p-4 border rounded-md bg-card">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4>Preview</h4>
                  <Button size="sm" variant="outline">Sample Button</Button>
                </div>
                <p className="text-sm text-muted-foreground">
                  This is how your interface will look with the selected theme settings.
                </p>
                <div className="flex gap-2">
                  <div className="w-4 h-4 bg-primary rounded"></div>
                  <div className="w-4 h-4 bg-secondary rounded"></div>
                  <div className="w-4 h-4 bg-accent rounded"></div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Layout Options */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Grid3X3 className="h-5 w-5" />
            Layout Options
          </CardTitle>
          <CardDescription>
            Configure how files and content are displayed
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <Label>Default View Mode</Label>
            <RadioGroup
              value={defaultView}
              onValueChange={setDefaultView}
              className="grid grid-cols-2 gap-4"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="grid" id="grid" />
                <Label htmlFor="grid" className="flex items-center gap-2 cursor-pointer">
                  <Grid3X3 className="h-4 w-4" />
                  Grid View
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="list" id="list" />
                <Label htmlFor="list" className="flex items-center gap-2 cursor-pointer">
                  <List className="h-4 w-4" />
                  List View
                </Label>
              </div>
            </RadioGroup>
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Compact Mode</Label>
              <p className="text-sm text-muted-foreground">
                Reduce spacing and padding for more content
              </p>
            </div>
            <Switch
              checked={compactMode}
              onCheckedChange={setCompactMode}
            />
          </div>

          <div className="space-y-2">
            <Label>Items per Page</Label>
            <Select defaultValue="50">
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="25">25 items</SelectItem>
                <SelectItem value="50">50 items</SelectItem>
                <SelectItem value="100">100 items</SelectItem>
                <SelectItem value="200">200 items</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Show File Previews</Label>
              <p className="text-sm text-muted-foreground">
                Display thumbnail previews for images and documents
              </p>
            </div>
            <Switch defaultChecked />
          </div>
        </CardContent>
      </Card>

      {/* Typography */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Type className="h-5 w-5" />
            Typography
          </CardTitle>
          <CardDescription>
            Adjust text size and readability settings
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Font Size</Label>
              <div className="px-4">
                <Slider
                  value={fontSize}
                  onValueChange={setFontSize}
                  max={24}
                  min={12}
                  step={1}
                  className="w-full"
                />
                <div className="flex justify-between text-sm text-muted-foreground mt-1">
                  <span>12px</span>
                  <span>{fontSize[0]}px</span>
                  <span>24px</span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Font Family</Label>
              <Select defaultValue="system">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="system">System Default</SelectItem>
                  <SelectItem value="inter">Inter</SelectItem>
                  <SelectItem value="roboto">Roboto</SelectItem>
                  <SelectItem value="opensans">Open Sans</SelectItem>
                  <SelectItem value="source">Source Sans Pro</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>High Contrast Mode</Label>
                <p className="text-sm text-muted-foreground">
                  Increase contrast for better readability
                </p>
              </div>
              <Switch />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Reduce Motion</Label>
                <p className="text-sm text-muted-foreground">
                  Minimize animations and transitions
                </p>
              </div>
              <Switch />
            </div>
          </div>

          <Separator />

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>Show Preview</Label>
              <Switch
                checked={showPreview}
                onCheckedChange={setShowPreview}
              />
            </div>
            
            {showPreview && (
              <div className="p-4 border rounded-md bg-card" style={{ fontSize: `${fontSize[0]}px` }}>
                <div className="space-y-2">
                  <h4>Typography Preview</h4>
                  <p className="text-muted-foreground">
                    The quick brown fox jumps over the lazy dog. This text shows how your chosen font settings will appear in the interface.
                  </p>
                  <div className="flex items-center gap-2">
                    <Eye className="h-4 w-4" />
                    <span className="text-sm">Icons and text at {fontSize[0]}px</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}