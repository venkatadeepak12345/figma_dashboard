import { useState } from 'react';
import { Card } from '../ui/card';
import { FileText, BarChart3, Users, Bell, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { Badge } from '../ui/badge';
import { toast } from 'sonner@2.0.3';

export function DashboardPage() {
  const [selectedMetric, setSelectedMetric] = useState<string | null>(null);

  const stats = [
    { 
      id: 'reports',
      icon: FileText, 
      value: '1,234', 
      label: 'Total Reports', 
      change: '+12%', 
      color: 'blue',
      bgColor: 'bg-blue-100',
      iconColor: 'text-blue-600',
      changeColor: 'text-green-600'
    },
    { 
      id: 'compliance',
      icon: BarChart3, 
      value: '89%', 
      label: 'Compliance Rate', 
      change: '+8%', 
      color: 'green',
      bgColor: 'bg-green-100',
      iconColor: 'text-green-600',
      changeColor: 'text-green-600'
    },
    { 
      id: 'users',
      icon: Users, 
      value: '456', 
      label: 'Active Users', 
      change: '+23%', 
      color: 'purple',
      bgColor: 'bg-purple-100',
      iconColor: 'text-purple-600',
      changeColor: 'text-green-600'
    },
    { 
      id: 'alerts',
      icon: Bell, 
      value: '23', 
      label: 'Pending Alerts', 
      change: '+5', 
      color: 'orange',
      bgColor: 'bg-orange-100',
      iconColor: 'text-orange-600',
      changeColor: 'text-red-600'
    },
  ];

  const activities = [
    { 
      id: 1,
      title: 'Air Quality Report Submitted', 
      time: '2 hours ago', 
      type: 'success',
      user: 'Ahmed Al Mansoori'
    },
    { 
      id: 2,
      title: 'Water Monitoring Alert', 
      time: '5 hours ago', 
      type: 'warning',
      user: 'Fatima Hassan'
    },
    { 
      id: 3,
      title: 'New User Registration', 
      time: '1 day ago', 
      type: 'info',
      user: 'Mohammed Ali'
    },
    { 
      id: 4,
      title: 'Compliance Report Approved', 
      time: '2 days ago', 
      type: 'success',
      user: 'Sara Abdullah'
    },
  ];

  const quickActions = [
    { label: 'Create Report', action: () => toast.info('Navigating to create report...') },
    { label: 'View Analytics', action: () => toast.info('Opening analytics...') },
    { label: 'Manage Users', action: () => toast.info('Opening user management...') },
    { label: 'System Settings', action: () => toast.info('Opening settings...') },
  ];

  const handleStatClick = (stat: typeof stats[0]) => {
    setSelectedMetric(selectedMetric === stat.id ? null : stat.id);
    toast.info(`Viewing ${stat.label} details`);
  };

  const handleActivityClick = (activity: typeof activities[0]) => {
    toast.info(`Opening: ${activity.title}`);
  };

  return (
    <>
      <div className="mb-6">
        <h1 className="text-3xl text-gray-900 mb-2">Welcome Back!</h1>
        <p className="text-gray-600">Here's what's happening with your environmental monitoring today.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card 
              key={stat.id}
              className={`p-6 cursor-pointer transition-all hover:shadow-lg ${
                selectedMetric === stat.id ? 'ring-2 ring-[#00CED1]' : ''
              }`}
              onClick={() => handleStatClick(stat)}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 ${stat.bgColor} rounded-lg`}>
                  <Icon className={stat.iconColor} size={24} />
                </div>
                <span className={`text-sm ${stat.changeColor}`}>{stat.change}</span>
              </div>
              <div className="text-2xl text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
              {selectedMetric === stat.id && (
                <div className="mt-3 pt-3 border-t">
                  <Button variant="ghost" size="sm" className="w-full">
                    View Details
                  </Button>
                </div>
              )}
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      <Card className="p-6 mb-8">
        <h2 className="text-lg text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {quickActions.map((action, index) => (
            <Button 
              key={index}
              variant="outline" 
              className="h-20 flex flex-col items-center justify-center gap-2 hover:bg-[#00CED1] hover:text-white hover:border-[#00CED1] transition-all"
              onClick={action.action}
            >
              {action.label}
            </Button>
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Environmental Health Score */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg text-gray-900">Environmental Health Score</h2>
            <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Excellent</Badge>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Air Quality</span>
                <span className="text-sm text-gray-900">92%</span>
              </div>
              <Progress value={92} className="h-2" />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Water Quality</span>
                <span className="text-sm text-gray-900">88%</span>
              </div>
              <Progress value={88} className="h-2" />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Waste Management</span>
                <span className="text-sm text-gray-900">85%</span>
              </div>
              <Progress value={85} className="h-2" />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Biodiversity</span>
                <span className="text-sm text-gray-900">78%</span>
              </div>
              <Progress value={78} className="h-2" />
            </div>
          </div>
        </Card>

        {/* Critical Alerts */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg text-gray-900">Critical Alerts</h2>
            <Button variant="ghost" size="sm" onClick={() => toast.info('Viewing all alerts')}>
              View All
            </Button>
          </div>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-red-50 rounded-lg border border-red-200 cursor-pointer hover:bg-red-100 transition-colors" onClick={() => toast.error('High pollution levels detected')}>
              <AlertTriangle className="text-red-600 mt-0.5" size={20} />
              <div className="flex-1">
                <div className="text-sm text-gray-900">High Pollution Levels</div>
                <div className="text-xs text-gray-600">Industrial Zone A - Immediate action required</div>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg border border-yellow-200 cursor-pointer hover:bg-yellow-100 transition-colors" onClick={() => toast.warning('Water quality threshold exceeded')}>
              <AlertTriangle className="text-yellow-600 mt-0.5" size={20} />
              <div className="flex-1">
                <div className="text-sm text-gray-900">Water Quality Threshold Exceeded</div>
                <div className="text-xs text-gray-600">Coastal Area B - Monitor closely</div>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg border border-green-200 cursor-pointer hover:bg-green-100 transition-colors" onClick={() => toast.success('Compliance check completed')}>
              <CheckCircle className="text-green-600 mt-0.5" size={20} />
              <div className="flex-1">
                <div className="text-sm text-gray-900">Compliance Check Passed</div>
                <div className="text-xs text-gray-600">All facilities - Certification renewed</div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg text-gray-900">Recent Activity</h2>
          <Button variant="ghost" size="sm" onClick={() => toast.info('Viewing activity log')}>
            View All
          </Button>
        </div>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div 
              key={activity.id}
              className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0 hover:bg-gray-50 px-3 rounded-lg cursor-pointer transition-colors"
              onClick={() => handleActivityClick(activity)}
            >
              <div className="flex items-center gap-4">
                <div className={`w-2 h-2 rounded-full ${
                  activity.type === 'success' ? 'bg-green-500' :
                  activity.type === 'warning' ? 'bg-orange-500' :
                  'bg-blue-500'
                }`}></div>
                <div>
                  <div className="text-gray-900">{activity.title}</div>
                  <div className="text-sm text-gray-500">
                    {activity.user} • {activity.time}
                  </div>
                </div>
              </div>
              <Button variant="ghost" size="sm">
                View
              </Button>
            </div>
          ))}
        </div>
      </Card>

      {/* System Status */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-600">System Status</span>
          </div>
          <div className="text-xl text-gray-900">All Systems Operational</div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-3">
            <TrendingUp className="text-green-600" size={20} />
            <span className="text-sm text-gray-600">Performance</span>
          </div>
          <div className="text-xl text-gray-900">98.7% Uptime</div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3 mb-3">
            <CheckCircle className="text-green-600" size={20} />
            <span className="text-sm text-gray-600">Data Sync</span>
          </div>
          <div className="text-xl text-gray-900">Last synced: 2 min ago</div>
        </Card>
      </div>
    </>
  );
}
