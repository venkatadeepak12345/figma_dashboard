import { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Separator } from '../ui/separator';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { User, Bell, Lock, Globe, Palette, Upload, Check } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export function SettingsPage() {
  // Profile settings
  const [profileData, setProfileData] = useState({
    firstName: 'Admin',
    lastName: 'User',
    email: 'admin@ead.ae',
    phone: '+971 2 123 4567',
    department: 'environmental',
  });

  // Notification settings
  const [notifications, setNotifications] = useState({
    email: true,
    reports: true,
    compliance: true,
    weekly: false,
    system: true,
  });

  // Security settings
  const [passwordData, setPasswordData] = useState({
    current: '',
    new: '',
    confirm: '',
  });

  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  // Preferences
  const [preferences, setPreferences] = useState({
    language: 'en',
    timezone: 'uae',
    dateFormat: 'dd/mm/yyyy',
  });

  // Appearance
  const [appearance, setAppearance] = useState({
    theme: 'light',
    density: 'comfortable',
  });

  const handleSaveProfile = () => {
    if (!profileData.firstName || !profileData.lastName || !profileData.email) {
      toast.error('Please fill in all required fields');
      return;
    }
    toast.success('Profile updated successfully');
  };

  const handleSaveNotifications = () => {
    toast.success('Notification preferences saved');
  };

  const handleChangePassword = () => {
    if (!passwordData.current || !passwordData.new || !passwordData.confirm) {
      toast.error('Please fill in all password fields');
      return;
    }
    if (passwordData.new !== passwordData.confirm) {
      toast.error('New passwords do not match');
      return;
    }
    if (passwordData.new.length < 8) {
      toast.error('Password must be at least 8 characters');
      return;
    }
    setPasswordData({ current: '', new: '', confirm: '' });
    toast.success('Password changed successfully');
  };

  const handleToggle2FA = () => {
    const newState = !twoFactorEnabled;
    setTwoFactorEnabled(newState);
    if (newState) {
      toast.success('Two-factor authentication enabled');
    } else {
      toast.info('Two-factor authentication disabled');
    }
  };

  const handleSavePreferences = () => {
    toast.success('Preferences saved successfully');
  };

  const handleSaveAppearance = () => {
    toast.success('Appearance settings saved');
  };

  return (
    <>
      <div className="mb-6">
        <h1 className="text-3xl text-gray-900 mb-2">Settings</h1>
        <p className="text-gray-600">Manage your account settings and preferences.</p>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="grid w-full max-w-2xl grid-cols-5">
          <TabsTrigger value="profile">
            <User size={16} className="mr-2" />
            Profile
          </TabsTrigger>
          <TabsTrigger value="notifications">
            <Bell size={16} className="mr-2" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="security">
            <Lock size={16} className="mr-2" />
            Security
          </TabsTrigger>
          <TabsTrigger value="preferences">
            <Globe size={16} className="mr-2" />
            Preferences
          </TabsTrigger>
          <TabsTrigger value="appearance">
            <Palette size={16} className="mr-2" />
            Appearance
          </TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile">
          <Card className="p-6">
            <h2 className="text-xl text-gray-900 mb-6">Profile Information</h2>
            
            <div className="flex items-center gap-6 mb-8">
              <Avatar className="w-24 h-24">
                <AvatarFallback className="bg-[#00CED1] text-white text-2xl">
                  {profileData.firstName.charAt(0)}{profileData.lastName.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div>
                <Button 
                  variant="outline" 
                  className="mb-2"
                  onClick={() => toast.success('Photo upload feature coming soon')}
                >
                  <Upload size={16} className="mr-2" />
                  Change Photo
                </Button>
                <p className="text-sm text-gray-600">JPG, GIF or PNG. Max size 2MB.</p>
              </div>
            </div>

            <div className="space-y-6 max-w-2xl">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input 
                    id="firstName" 
                    value={profileData.firstName}
                    onChange={(e) => setProfileData({ ...profileData, firstName: e.target.value })}
                    className="mt-2" 
                  />
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input 
                    id="lastName" 
                    value={profileData.lastName}
                    onChange={(e) => setProfileData({ ...profileData, lastName: e.target.value })}
                    className="mt-2" 
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="email">Email Address *</Label>
                <Input 
                  id="email" 
                  type="email" 
                  value={profileData.email}
                  onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                  className="mt-2" 
                />
              </div>

              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input 
                  id="phone" 
                  type="tel" 
                  value={profileData.phone}
                  onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                  className="mt-2" 
                />
              </div>

              <div>
                <Label htmlFor="department">Department</Label>
                <Select 
                  value={profileData.department}
                  onValueChange={(value) => setProfileData({ ...profileData, department: value })}
                >
                  <SelectTrigger className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="environmental">Environmental Monitoring</SelectItem>
                    <SelectItem value="compliance">Compliance</SelectItem>
                    <SelectItem value="research">Research & Development</SelectItem>
                    <SelectItem value="admin">Administration</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Separator />

              <div className="flex justify-end gap-3">
                <Button 
                  variant="outline"
                  onClick={() => setProfileData({
                    firstName: 'Admin',
                    lastName: 'User',
                    email: 'admin@ead.ae',
                    phone: '+971 2 123 4567',
                    department: 'environmental',
                  })}
                >
                  Cancel
                </Button>
                <Button 
                  className="bg-[#00CED1] hover:bg-[#00B8B8]"
                  onClick={handleSaveProfile}
                >
                  <Check size={16} className="mr-2" />
                  Save Changes
                </Button>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications">
          <Card className="p-6">
            <h2 className="text-xl text-gray-900 mb-6">Notification Preferences</h2>
            
            <div className="space-y-6 max-w-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-gray-900 mb-1">Email Notifications</div>
                  <div className="text-sm text-gray-600">Receive email updates about your account activity</div>
                </div>
                <Switch 
                  checked={notifications.email}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, email: checked })}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div>
                  <div className="text-gray-900 mb-1">Report Alerts</div>
                  <div className="text-sm text-gray-600">Get notified when new reports are submitted</div>
                </div>
                <Switch 
                  checked={notifications.reports}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, reports: checked })}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div>
                  <div className="text-gray-900 mb-1">Compliance Alerts</div>
                  <div className="text-sm text-gray-600">Receive alerts for compliance issues</div>
                </div>
                <Switch 
                  checked={notifications.compliance}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, compliance: checked })}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div>
                  <div className="text-gray-900 mb-1">Weekly Summary</div>
                  <div className="text-sm text-gray-600">Get a weekly summary of environmental metrics</div>
                </div>
                <Switch 
                  checked={notifications.weekly}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, weekly: checked })}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div>
                  <div className="text-gray-900 mb-1">System Updates</div>
                  <div className="text-sm text-gray-600">Receive notifications about system updates</div>
                </div>
                <Switch 
                  checked={notifications.system}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, system: checked })}
                />
              </div>

              <Separator />

              <div className="flex justify-end gap-3">
                <Button variant="outline">Cancel</Button>
                <Button 
                  className="bg-[#00CED1] hover:bg-[#00B8B8]"
                  onClick={handleSaveNotifications}
                >
                  <Check size={16} className="mr-2" />
                  Save Preferences
                </Button>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security">
          <Card className="p-6">
            <h2 className="text-xl text-gray-900 mb-6">Security Settings</h2>
            
            <div className="space-y-6 max-w-2xl">
              <div>
                <h3 className="text-gray-900 mb-4">Change Password</h3>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="currentPassword">Current Password</Label>
                    <Input 
                      id="currentPassword" 
                      type="password"
                      value={passwordData.current}
                      onChange={(e) => setPasswordData({ ...passwordData, current: e.target.value })}
                      className="mt-2" 
                    />
                  </div>
                  <div>
                    <Label htmlFor="newPassword">New Password</Label>
                    <Input 
                      id="newPassword" 
                      type="password"
                      value={passwordData.new}
                      onChange={(e) => setPasswordData({ ...passwordData, new: e.target.value })}
                      className="mt-2" 
                    />
                  </div>
                  <div>
                    <Label htmlFor="confirmPassword">Confirm New Password</Label>
                    <Input 
                      id="confirmPassword" 
                      type="password"
                      value={passwordData.confirm}
                      onChange={(e) => setPasswordData({ ...passwordData, confirm: e.target.value })}
                      className="mt-2" 
                    />
                  </div>
                  <Button 
                    className="bg-[#00CED1] hover:bg-[#00B8B8]"
                    onClick={handleChangePassword}
                  >
                    Update Password
                  </Button>
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="text-gray-900 mb-4">Two-Factor Authentication</h3>
                <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div>
                    <div className="text-gray-900 mb-1">Enable 2FA</div>
                    <div className="text-sm text-gray-600">Add an extra layer of security to your account</div>
                  </div>
                  <Switch 
                    checked={twoFactorEnabled}
                    onCheckedChange={handleToggle2FA}
                  />
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="text-gray-900 mb-4">Active Sessions</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="text-gray-900">Current Session</div>
                      <div className="text-sm text-gray-600">Abu Dhabi, UAE • Chrome on Windows</div>
                      <div className="text-xs text-gray-500 mt-1">Last active: Just now</div>
                    </div>
                    <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Active</Badge>
                  </div>
                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <div className="text-gray-900">Mobile Device</div>
                      <div className="text-sm text-gray-600">iPhone • Safari</div>
                      <div className="text-xs text-gray-500 mt-1">Last active: 2 hours ago</div>
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => toast.success('Session terminated')}
                    >
                      Revoke
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Preferences Tab */}
        <TabsContent value="preferences">
          <Card className="p-6">
            <h2 className="text-xl text-gray-900 mb-6">General Preferences</h2>
            
            <div className="space-y-6 max-w-2xl">
              <div>
                <Label htmlFor="language">Language</Label>
                <Select 
                  value={preferences.language}
                  onValueChange={(value) => setPreferences({ ...preferences, language: value })}
                >
                  <SelectTrigger className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="ar">Arabic (العربية)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="timezone">Timezone</Label>
                <Select 
                  value={preferences.timezone}
                  onValueChange={(value) => setPreferences({ ...preferences, timezone: value })}
                >
                  <SelectTrigger className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="uae">UAE Time (GMT+4)</SelectItem>
                    <SelectItem value="gmt">GMT</SelectItem>
                    <SelectItem value="est">Eastern Time</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="dateFormat">Date Format</Label>
                <Select 
                  value={preferences.dateFormat}
                  onValueChange={(value) => setPreferences({ ...preferences, dateFormat: value })}
                >
                  <SelectTrigger className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dd/mm/yyyy">DD/MM/YYYY</SelectItem>
                    <SelectItem value="mm/dd/yyyy">MM/DD/YYYY</SelectItem>
                    <SelectItem value="yyyy-mm-dd">YYYY-MM-DD</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Separator />

              <div className="flex justify-end gap-3">
                <Button variant="outline">Cancel</Button>
                <Button 
                  className="bg-[#00CED1] hover:bg-[#00B8B8]"
                  onClick={handleSavePreferences}
                >
                  <Check size={16} className="mr-2" />
                  Save Preferences
                </Button>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Appearance Tab */}
        <TabsContent value="appearance">
          <Card className="p-6">
            <h2 className="text-xl text-gray-900 mb-6">Appearance Settings</h2>
            
            <div className="space-y-6 max-w-2xl">
              <div>
                <Label htmlFor="theme">Theme</Label>
                <Select 
                  value={appearance.theme}
                  onValueChange={(value) => setAppearance({ ...appearance, theme: value })}
                >
                  <SelectTrigger className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">Light</SelectItem>
                    <SelectItem value="dark">Dark</SelectItem>
                    <SelectItem value="auto">Auto (System)</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-sm text-gray-600 mt-2">Choose your preferred color theme</p>
              </div>

              <div>
                <Label htmlFor="density">Display Density</Label>
                <Select 
                  value={appearance.density}
                  onValueChange={(value) => setAppearance({ ...appearance, density: value })}
                >
                  <SelectTrigger className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="compact">Compact</SelectItem>
                    <SelectItem value="comfortable">Comfortable</SelectItem>
                    <SelectItem value="spacious">Spacious</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-sm text-gray-600 mt-2">Adjust the spacing and size of interface elements</p>
              </div>

              <Separator />

              <div className="flex justify-end gap-3">
                <Button variant="outline">Cancel</Button>
                <Button 
                  className="bg-[#00CED1] hover:bg-[#00B8B8]"
                  onClick={handleSaveAppearance}
                >
                  <Check size={16} className="mr-2" />
                  Save Appearance
                </Button>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </>
  );
}
