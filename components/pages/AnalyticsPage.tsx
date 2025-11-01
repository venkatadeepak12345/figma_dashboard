import { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { Calendar, Download, TrendingUp, TrendingDown, RefreshCw } from 'lucide-react';
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';
import { toast } from 'sonner@2.0.3';

export function AnalyticsPage() {
  const [period, setPeriod] = useState('30days');
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Data changes based on selected period
  const getAirQualityData = () => {
    switch (period) {
      case '7days':
        return [
          { month: 'Mon', value: 52 },
          { month: 'Tue', value: 48 },
          { month: 'Wed', value: 55 },
          { month: 'Thu', value: 50 },
          { month: 'Fri', value: 58 },
          { month: 'Sat', value: 54 },
          { month: 'Sun', value: 52 },
        ];
      case '90days':
        return [
          { month: 'Aug', value: 62 },
          { month: 'Sep', value: 58 },
          { month: 'Oct', value: 52 },
        ];
      case 'year':
        return [
          { month: 'Jan', value: 45 },
          { month: 'Feb', value: 52 },
          { month: 'Mar', value: 48 },
          { month: 'Apr', value: 61 },
          { month: 'May', value: 55 },
          { month: 'Jun', value: 67 },
          { month: 'Jul', value: 70 },
          { month: 'Aug', value: 65 },
          { month: 'Sep', value: 58 },
          { month: 'Oct', value: 52 },
          { month: 'Nov', value: 48 },
          { month: 'Dec', value: 50 },
        ];
      default: // 30days
        return [
          { month: 'Week 1', value: 55 },
          { month: 'Week 2', value: 52 },
          { month: 'Week 3', value: 58 },
          { month: 'Week 4', value: 52 },
        ];
    }
  };

  const emissionsData = [
    { category: 'CO2', value: 45 },
    { category: 'NOx', value: 25 },
    { category: 'SO2', value: 15 },
    { category: 'PM2.5', value: 10 },
    { category: 'Others', value: 5 },
  ];

  const COLORS = ['#00CED1', '#20B2AA', '#1E90FF', '#87CEEB', '#B0E0E6'];

  const complianceData = [
    { month: 'Jan', compliant: 85, nonCompliant: 15 },
    { month: 'Feb', compliant: 88, nonCompliant: 12 },
    { month: 'Mar', compliant: 82, nonCompliant: 18 },
    { month: 'Apr', compliant: 90, nonCompliant: 10 },
    { month: 'May', compliant: 87, nonCompliant: 13 },
    { month: 'Jun', compliant: 92, nonCompliant: 8 },
  ];

  const handleExport = () => {
    toast.success('Exporting analytics data...');
    setTimeout(() => {
      toast.success('Analytics report exported successfully');
    }, 2000);
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    toast.info('Refreshing analytics data...');
    setTimeout(() => {
      setIsRefreshing(false);
      toast.success('Analytics data updated');
    }, 2000);
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-md">
          <p className="text-sm text-gray-900">{payload[0].payload.month}</p>
          <p className="text-sm text-[#00CED1]">
            Value: {payload[0].value}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl text-gray-900 mb-2">Analytics</h1>
          <p className="text-gray-600">Environmental monitoring data insights and trends.</p>
        </div>
        <div className="flex items-center gap-3">
          <Select value={period} onValueChange={setPeriod}>
            <SelectTrigger className="w-[180px]">
              <Calendar size={16} className="mr-2" />
              <SelectValue placeholder="Select period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7days">Last 7 days</SelectItem>
              <SelectItem value="30days">Last 30 days</SelectItem>
              <SelectItem value="90days">Last 90 days</SelectItem>
              <SelectItem value="year">This year</SelectItem>
            </SelectContent>
          </Select>
          <Button 
            variant="outline"
            onClick={handleRefresh}
            disabled={isRefreshing}
          >
            <RefreshCw size={16} className={`mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button variant="outline" onClick={handleExport}>
            <Download size={16} className="mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="p-6 cursor-pointer hover:shadow-md transition-shadow" onClick={() => toast.info('View detailed AQI report')}>
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-gray-600">Average AQI</span>
            <div className="flex items-center gap-1 text-green-600">
              <TrendingDown size={16} />
              <span className="text-sm">-5.2%</span>
            </div>
          </div>
          <div className="text-3xl text-gray-900 mb-1">58.3</div>
          <div className="text-sm text-gray-600">Good air quality</div>
          <div className="mt-4 h-1 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-green-500" style={{ width: '58%' }}></div>
          </div>
        </Card>

        <Card className="p-6 cursor-pointer hover:shadow-md transition-shadow" onClick={() => toast.info('View compliance details')}>
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-gray-600">Compliance Rate</span>
            <div className="flex items-center gap-1 text-green-600">
              <TrendingUp size={16} />
              <span className="text-sm">+3.1%</span>
            </div>
          </div>
          <div className="text-3xl text-gray-900 mb-1">89.5%</div>
          <div className="text-sm text-gray-600">Above target</div>
          <div className="mt-4 h-1 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-green-500" style={{ width: '89.5%' }}></div>
          </div>
        </Card>

        <Card className="p-6 cursor-pointer hover:shadow-md transition-shadow" onClick={() => toast.info('View emissions breakdown')}>
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-gray-600">Total Emissions</span>
            <div className="flex items-center gap-1 text-green-600">
              <TrendingDown size={16} />
              <span className="text-sm">-8.4%</span>
            </div>
          </div>
          <div className="text-3xl text-gray-900 mb-1">2,345</div>
          <div className="text-sm text-gray-600">Metric tons CO2e</div>
          <div className="mt-4 h-1 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-[#00CED1]" style={{ width: '65%' }}></div>
          </div>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Air Quality Trend */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg text-gray-900">Air Quality Index Trend</h2>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => toast.success('Downloading chart...')}
            >
              <Download size={16} />
            </Button>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={getAirQualityData()}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="#00CED1" 
                strokeWidth={3}
                dot={{ fill: '#00CED1', r: 5, cursor: 'pointer' }}
                activeDot={{ r: 7, onClick: (e, payload) => toast.info(`AQI: ${payload.value} on ${payload.payload.month}`) }}
              />
            </LineChart>
          </ResponsiveContainer>
          <div className="mt-4 flex items-center justify-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="text-gray-600">Good (0-50)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <span className="text-gray-600">Moderate (51-100)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span className="text-gray-600">Unhealthy (101+)</span>
            </div>
          </div>
        </Card>

        {/* Emissions Distribution */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg text-gray-900">Emissions by Category</h2>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => toast.success('Downloading chart...')}
            >
              <Download size={16} />
            </Button>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={emissionsData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ category, percent }) => `${category} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                cursor="pointer"
                onClick={(data) => toast.info(`${data.category}: ${data.value}% of total emissions`)}
              >
                {emissionsData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {emissionsData.map((item, index) => (
              <div key={item.category} className="flex items-center gap-2 text-sm">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: COLORS[index % COLORS.length] }}
                ></div>
                <span className="text-gray-600">{item.category}: {item.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Compliance Chart */}
      <Card className="p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg text-gray-900">Compliance vs Non-Compliance</h2>
            <p className="text-sm text-gray-600 mt-1">Monthly compliance tracking</p>
          </div>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => toast.success('Downloading chart...')}
          >
            <Download size={16} />
          </Button>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={complianceData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#fff', 
                border: '1px solid #e5e7eb',
                borderRadius: '8px'
              }}
              cursor={{ fill: 'rgba(0, 206, 209, 0.1)' }}
            />
            <Legend />
            <Bar 
              dataKey="compliant" 
              fill="#10b981" 
              name="Compliant"
              cursor="pointer"
              onClick={(data) => toast.info(`${data.month}: ${data.compliant}% compliant`)}
            />
            <Bar 
              dataKey="nonCompliant" 
              fill="#ef4444" 
              name="Non-Compliant"
              cursor="pointer"
              onClick={(data) => toast.info(`${data.month}: ${data.nonCompliant}% non-compliant`)}
            />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg text-gray-900 mb-4">Top Performing Areas</h3>
          <div className="space-y-3">
            {[
              { area: 'Water Quality', score: 95, trend: 'up' },
              { area: 'Air Quality', score: 89, trend: 'up' },
              { area: 'Waste Management', score: 87, trend: 'down' },
              { area: 'Emissions Control', score: 85, trend: 'up' },
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer" onClick={() => toast.info(`View ${item.area} details`)}>
                <span className="text-gray-900">{item.area}</span>
                <div className="flex items-center gap-3">
                  <span className="text-gray-900">{item.score}%</span>
                  {item.trend === 'up' ? (
                    <TrendingUp size={16} className="text-green-600" />
                  ) : (
                    <TrendingDown size={16} className="text-red-600" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg text-gray-900 mb-4">Areas Needing Attention</h3>
          <div className="space-y-3">
            {[
              { area: 'Noise Pollution', score: 68, severity: 'high' },
              { area: 'Soil Contamination', score: 72, severity: 'medium' },
              { area: 'Biodiversity', score: 75, severity: 'medium' },
              { area: 'Energy Consumption', score: 78, severity: 'low' },
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer" onClick={() => toast.warning(`Review ${item.area}`)}>
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${
                    item.severity === 'high' ? 'bg-red-500' :
                    item.severity === 'medium' ? 'bg-orange-500' :
                    'bg-yellow-500'
                  }`}></div>
                  <span className="text-gray-900">{item.area}</span>
                </div>
                <span className="text-gray-900">{item.score}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}
