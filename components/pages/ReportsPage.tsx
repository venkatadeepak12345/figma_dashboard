import { useState } from 'react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { FileText, Download, Filter, Plus, Search, Eye, Trash2, Edit } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface Report {
  id: string;
  title: string;
  date: string;
  status: 'Completed' | 'In Progress' | 'Draft';
  type: string;
}

export function ReportsPage() {
  const [reports, setReports] = useState<Report[]>([
    { id: 'RPT-001', title: 'Air Quality Assessment - Q4 2024', date: '2024-10-25', status: 'Completed', type: 'Air Quality' },
    { id: 'RPT-002', title: 'Water Monitoring Report - October', date: '2024-10-20', status: 'Completed', type: 'Water Quality' },
    { id: 'RPT-003', title: 'Soil Analysis - Industrial Zone', date: '2024-10-15', status: 'In Progress', type: 'Soil Analysis' },
    { id: 'RPT-004', title: 'Biodiversity Survey - Mangrove Areas', date: '2024-10-10', status: 'Completed', type: 'Biodiversity' },
    { id: 'RPT-005', title: 'Emissions Monitoring - Facility A', date: '2024-10-05', status: 'In Progress', type: 'Emissions' },
    { id: 'RPT-006', title: 'Waste Management Audit', date: '2024-09-28', status: 'Completed', type: 'Waste Management' },
    { id: 'RPT-007', title: 'Noise Level Assessment', date: '2024-09-22', status: 'Draft', type: 'Noise Pollution' },
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterType, setFilterType] = useState<string>('all');
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  // New report form state
  const [newReport, setNewReport] = useState({
    title: '',
    type: '',
    status: 'Draft' as Report['status'],
    description: '',
  });

  // Filter reports based on search and filters
  const filteredReports = reports.filter(report => {
    const matchesSearch = report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         report.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'all' || report.status === filterStatus;
    const matchesType = filterType === 'all' || report.type === filterType;
    return matchesSearch && matchesStatus && matchesType;
  });

  // Calculate stats
  const stats = {
    total: reports.length,
    completed: reports.filter(r => r.status === 'Completed').length,
    inProgress: reports.filter(r => r.status === 'In Progress').length,
    draft: reports.filter(r => r.status === 'Draft').length,
  };

  const handleCreateReport = () => {
    if (!newReport.title || !newReport.type) {
      toast.error('Please fill in all required fields');
      return;
    }

    const report: Report = {
      id: `RPT-${String(reports.length + 1).padStart(3, '0')}`,
      title: newReport.title,
      type: newReport.type,
      status: newReport.status,
      date: new Date().toISOString().split('T')[0],
    };

    setReports([report, ...reports]);
    setIsCreateDialogOpen(false);
    setNewReport({ title: '', type: '', status: 'Draft', description: '' });
    toast.success('Report created successfully');
  };

  const handleDeleteReport = () => {
    if (selectedReport) {
      setReports(reports.filter(r => r.id !== selectedReport.id));
      setIsDeleteDialogOpen(false);
      setSelectedReport(null);
      toast.success('Report deleted successfully');
    }
  };

  const handleDownload = (report: Report) => {
    toast.success(`Downloading ${report.id}...`);
  };

  const handleView = (report: Report) => {
    toast.info(`Opening ${report.title}...`);
  };

  const resetFilters = () => {
    setFilterStatus('all');
    setFilterType('all');
    setSearchQuery('');
    toast.info('Filters reset');
  };

  const reportTypes = ['Air Quality', 'Water Quality', 'Soil Analysis', 'Biodiversity', 'Emissions', 'Waste Management', 'Noise Pollution'];

  return (
    <>
      <div className="mb-6">
        <h1 className="text-3xl text-gray-900 mb-2">Reports</h1>
        <p className="text-gray-600">View and manage all environmental monitoring reports.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card className="p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-100 rounded-lg">
              <FileText className="text-blue-600" size={20} />
            </div>
          </div>
          <div className="text-2xl text-gray-900 mb-1">{stats.total}</div>
          <div className="text-sm text-gray-600">Total Reports</div>
        </Card>

        <Card className="p-6 cursor-pointer hover:shadow-md transition-shadow" onClick={() => setFilterStatus('Completed')}>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-green-100 rounded-lg">
              <FileText className="text-green-600" size={20} />
            </div>
          </div>
          <div className="text-2xl text-gray-900 mb-1">{stats.completed}</div>
          <div className="text-sm text-gray-600">Completed</div>
        </Card>

        <Card className="p-6 cursor-pointer hover:shadow-md transition-shadow" onClick={() => setFilterStatus('In Progress')}>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-orange-100 rounded-lg">
              <FileText className="text-orange-600" size={20} />
            </div>
          </div>
          <div className="text-2xl text-gray-900 mb-1">{stats.inProgress}</div>
          <div className="text-sm text-gray-600">In Progress</div>
        </Card>

        <Card className="p-6 cursor-pointer hover:shadow-md transition-shadow" onClick={() => setFilterStatus('Draft')}>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-gray-100 rounded-lg">
              <FileText className="text-gray-600" size={20} />
            </div>
          </div>
          <div className="text-2xl text-gray-900 mb-1">{stats.draft}</div>
          <div className="text-sm text-gray-600">Draft</div>
        </Card>
      </div>

      {/* Actions and Filters */}
      <Card className="p-6 mb-6">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <Input
                type="text"
                placeholder="Search reports..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button 
              variant="outline" 
              className="border-gray-300"
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter size={18} className="mr-2" />
              Filter
            </Button>
            {(filterStatus !== 'all' || filterType !== 'all') && (
              <Button variant="outline" onClick={resetFilters}>
                Reset Filters
              </Button>
            )}
          </div>
          <Button 
            className="bg-[#00CED1] hover:bg-[#00B8B8]"
            onClick={() => setIsCreateDialogOpen(true)}
          >
            <Plus size={18} className="mr-2" />
            New Report
          </Button>
        </div>

        {/* Filter Options */}
        {showFilters && (
          <div className="grid grid-cols-2 gap-4 pt-4 border-t">
            <div>
              <Label className="mb-2 block">Status</Label>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="Completed">Completed</SelectItem>
                  <SelectItem value="In Progress">In Progress</SelectItem>
                  <SelectItem value="Draft">Draft</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="mb-2 block">Type</Label>
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  {reportTypes.map(type => (
                    <SelectItem key={type} value={type}>{type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        )}
      </Card>

      {/* Reports Table */}
      <Card className="p-6">
        <div className="mb-4 flex items-center justify-between">
          <div className="text-sm text-gray-600">
            Showing {filteredReports.length} of {reports.length} reports
          </div>
          <Button variant="outline" size="sm" onClick={() => toast.success('Exporting all reports...')}>
            <Download size={16} className="mr-2" />
            Export All
          </Button>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Report ID</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredReports.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-gray-500">
                  No reports found matching your criteria
                </TableCell>
              </TableRow>
            ) : (
              filteredReports.map((report) => (
                <TableRow key={report.id}>
                  <TableCell className="text-gray-900">{report.id}</TableCell>
                  <TableCell className="text-gray-900">{report.title}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="border-gray-300">
                      {report.type}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-gray-600">{report.date}</TableCell>
                  <TableCell>
                    <Badge
                      variant={report.status === 'Completed' ? 'default' : 'outline'}
                      className={
                        report.status === 'Completed'
                          ? 'bg-green-100 text-green-800 hover:bg-green-100'
                          : report.status === 'In Progress'
                          ? 'bg-orange-100 text-orange-800 border-orange-300'
                          : 'bg-gray-100 text-gray-800 border-gray-300'
                      }
                    >
                      {report.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm" onClick={() => handleView(report)}>
                        <Eye size={16} className="mr-1" />
                        View
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleDownload(report)}>
                        <Download size={16} />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => {
                          setSelectedReport(report);
                          setIsDeleteDialogOpen(true);
                        }}
                      >
                        <Trash2 size={16} className="text-red-600" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>

      {/* Create Report Dialog */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Create New Report</DialogTitle>
            <DialogDescription>
              Add a new environmental monitoring report to the system.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="title">Report Title *</Label>
              <Input
                id="title"
                value={newReport.title}
                onChange={(e) => setNewReport({ ...newReport, title: e.target.value })}
                placeholder="e.g., Air Quality Assessment - Q4 2024"
                className="mt-2"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="type">Report Type *</Label>
                <Select value={newReport.type} onValueChange={(value) => setNewReport({ ...newReport, type: value })}>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    {reportTypes.map(type => (
                      <SelectItem key={type} value={type}>{type}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="status">Status</Label>
                <Select value={newReport.status} onValueChange={(value: Report['status']) => setNewReport({ ...newReport, status: value })}>
                  <SelectTrigger className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Draft">Draft</SelectItem>
                    <SelectItem value="In Progress">In Progress</SelectItem>
                    <SelectItem value="Completed">Completed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={newReport.description}
                onChange={(e) => setNewReport({ ...newReport, description: e.target.value })}
                placeholder="Enter report description..."
                className="mt-2"
                rows={4}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
              Cancel
            </Button>
            <Button className="bg-[#00CED1] hover:bg-[#00B8B8]" onClick={handleCreateReport}>
              Create Report
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Report</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete "{selectedReport?.title}"? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDeleteReport}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
