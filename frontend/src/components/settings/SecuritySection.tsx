import { useState } from "react";
import { 
  Shield, 
  Key, 
  Lock, 
  AlertTriangle, 
  Clock, 
  Download, 
  Upload,
  Eye,
  EyeOff,
  RefreshCw
} from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Switch } from "../ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Separator } from "../ui/separator";

export function SecuritySection() {
  const [autoLockEnabled, setAutoLockEnabled] = useState(true);
  const [ransomwareProtection, setRansomwareProtection] = useState(true);
  const [biometricUnlock, setBiometricUnlock] = useState(false);
  const [showMasterKey, setShowMasterKey] = useState(false);
  const [encryptionStrength, setEncryptionStrength] = useState("AES-256");

  return (
    <div className="space-y-6">
      {/* Encryption Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Encryption Settings
          </CardTitle>
          <CardDescription>
            Configure encryption algorithms and security protocols
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Encryption Algorithm</Label>
              <Select value={encryptionStrength} onValueChange={setEncryptionStrength}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="AES-256">AES-256 (Recommended)</SelectItem>
                  <SelectItem value="AES-192">AES-192</SelectItem>
                  <SelectItem value="AES-128">AES-128</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-sm text-muted-foreground">
                AES-256 provides the highest level of security for your data
              </p>
            </div>

            <div className="space-y-2">
              <Label>Encryption Status</Label>
              <div className="flex items-center gap-3 p-3 border rounded-md bg-green-50 dark:bg-green-900/20">
                <Shield className="h-5 w-5 text-green-600" />
                <div className="flex-1">
                  <p className="text-sm">All data encrypted</p>
                  <p className="text-xs text-muted-foreground">Last verified: 2 minutes ago</p>
                </div>
                <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                  Active
                </Badge>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Encryption Performance</Label>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>CPU Usage</span>
                  <span>12%</span>
                </div>
                <Progress value={12} className="h-2" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Key Management */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Key className="h-5 w-5" />
            Key Management
          </CardTitle>
          <CardDescription>
            Manage encryption keys and recovery options
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Master Encryption Key</Label>
              <div className="flex items-center gap-2">
                <Input
                  type={showMasterKey ? "text" : "password"}
                  value="•••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••"
                  readOnly
                  className="font-mono text-xs"
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowMasterKey(!showMasterKey)}
                >
                  {showMasterKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">
                Your master key is used to encrypt all vault data
              </p>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <RefreshCw className="h-4 w-4 mr-2" />
                Rotate Key
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export Key
              </Button>
              <Button variant="outline" size="sm">
                <Upload className="h-4 w-4 mr-2" />
                Import Key
              </Button>
            </div>

            <Separator />

            <div className="space-y-4">
              <h4>Recovery Keys</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 border rounded-md">
                  <div>
                    <p className="text-sm">Recovery Key #1</p>
                    <p className="text-xs text-muted-foreground">Created: March 15, 2024</p>
                  </div>
                  <Badge variant="secondary">Active</Badge>
                </div>
                <div className="flex items-center justify-between p-3 border rounded-md">
                  <div>
                    <p className="text-sm">Recovery Key #2</p>
                    <p className="text-xs text-muted-foreground">Created: January 10, 2024</p>
                  </div>
                  <Badge variant="outline">Backup</Badge>
                </div>
              </div>
              <Button variant="outline" size="sm">
                Generate New Recovery Key
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Auto-Lock Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lock className="h-5 w-5" />
            Auto-Lock Settings
          </CardTitle>
          <CardDescription>
            Automatically lock your vault for security
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Enable Auto-Lock</Label>
              <p className="text-sm text-muted-foreground">
                Automatically lock vault after period of inactivity
              </p>
            </div>
            <Switch
              checked={autoLockEnabled}
              onCheckedChange={setAutoLockEnabled}
            />
          </div>

          {autoLockEnabled && (
            <div className="space-y-4 pl-4 border-l-2 border-primary/20">
              <div className="space-y-2">
                <Label>Lock Timeout</Label>
                <Select defaultValue="15">
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5">5 minutes</SelectItem>
                    <SelectItem value="15">15 minutes</SelectItem>
                    <SelectItem value="30">30 minutes</SelectItem>
                    <SelectItem value="60">1 hour</SelectItem>
                    <SelectItem value="120">2 hours</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Lock on System Sleep</Label>
                  <p className="text-sm text-muted-foreground">
                    Lock vault when computer goes to sleep
                  </p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Biometric Unlock</Label>
                  <p className="text-sm text-muted-foreground">
                    Use fingerprint or face recognition to unlock
                  </p>
                </div>
                <Switch
                  checked={biometricUnlock}
                  onCheckedChange={setBiometricUnlock}
                />
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Ransomware Protection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Ransomware Protection
          </CardTitle>
          <CardDescription>
            Advanced protection against ransomware attacks
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Real-time Protection</Label>
              <p className="text-sm text-muted-foreground">
                Monitor for suspicious file activity and block threats
              </p>
            </div>
            <Switch
              checked={ransomwareProtection}
              onCheckedChange={setRansomwareProtection}
            />
          </div>

          {ransomwareProtection && (
            <div className="space-y-4 pl-4 border-l-2 border-primary/20">
              <div className="space-y-2">
                <Label>Protection Level</Label>
                <Select defaultValue="high">
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High (Recommended)</SelectItem>
                    <SelectItem value="maximum">Maximum</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Quarantine Suspicious Files</Label>
                  <p className="text-sm text-muted-foreground">
                    Automatically isolate potentially malicious files
                  </p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Create Recovery Snapshots</Label>
                  <p className="text-sm text-muted-foreground">
                    Automatically backup files before changes
                  </p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="space-y-2">
                <Label>Last Scan</Label>
                <div className="flex items-center gap-3 p-3 border rounded-md">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <div className="flex-1">
                    <p className="text-sm">March 20, 2024 at 2:30 PM</p>
                    <p className="text-xs text-muted-foreground">No threats detected</p>
                  </div>
                  <Button variant="outline" size="sm">
                    Scan Now
                  </Button>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}