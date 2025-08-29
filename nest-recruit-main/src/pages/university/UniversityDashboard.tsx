import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import GlassCard from '@/components/layout/GlassCard';
import { Users, Building2, GraduationCap, Plus, Search, Filter, Download, Eye, Check, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const UniversityDashboard = () => {
  const [activeTab, setActiveTab] = useState('students');

  const mockStudents = [
    { id: 1, name: 'Alice Johnson', prn: 'PRN001', cgpa: 8.5, dept: 'Computer Science', batch: 2024, status: 'pending' },
    { id: 2, name: 'Bob Smith', prn: 'PRN002', cgpa: 7.8, dept: 'Mechanical', batch: 2024, status: 'verified' },
    { id: 3, name: 'Carol Davis', prn: 'PRN003', cgpa: 9.1, dept: 'Computer Science', batch: 2024, status: 'rejected' },
  ];

  const mockDrives = [
    { id: 1, company: 'TechCorp', role: 'Software Engineer', salary: '8-12 LPA', applied: 45, shortlisted: 12, status: 'active' },
    { id: 2, company: 'DataSys', role: 'Data Analyst', salary: '6-10 LPA', applied: 23, shortlisted: 8, status: 'closed' },
  ];

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <GlassCard variant="elevated">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-primary/10 text-primary">
              <Users className="h-6 w-6" />
            </div>
            <div>
              <p className="text-2xl font-bold">1,247</p>
              <p className="text-sm text-muted-foreground">Total Students</p>
            </div>
          </div>
        </GlassCard>

        <GlassCard variant="elevated">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-success/10 text-success">
              <Building2 className="h-6 w-6" />
            </div>
            <div>
              <p className="text-2xl font-bold">23</p>
              <p className="text-sm text-muted-foreground">Active Drives</p>
            </div>
          </div>
        </GlassCard>

        <GlassCard variant="elevated">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-ai-primary/10 text-ai-primary">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <p className="text-2xl font-bold">89%</p>
              <p className="text-sm text-muted-foreground">Placement Rate</p>
            </div>
          </div>
        </GlassCard>

        <GlassCard variant="elevated">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-warning/10 text-warning">
              <Users className="h-6 w-6" />
            </div>
            <div>
              <p className="text-2xl font-bold">156</p>
              <p className="text-sm text-muted-foreground">Pending Reviews</p>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Main Content */}
      <GlassCard variant="default" className="min-h-[600px]">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:grid-cols-4 mb-6">
            <TabsTrigger value="students">Student Management</TabsTrigger>
            <TabsTrigger value="departments">Departments</TabsTrigger>
            <TabsTrigger value="drives">Drive Management</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Student Management */}
          <TabsContent value="students" className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold">Student Management</h3>
                <p className="text-muted-foreground">Manage student onboarding, verification, and profiles</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button className="gradient-primary border-0">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Student
                </Button>
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Bulk Upload
                </Button>
              </div>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-4 items-center">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search students..." className="pl-9 bg-background/50" />
              </div>
              <Select>
                <SelectTrigger className="w-[180px] bg-background/50">
                  <SelectValue placeholder="Department" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cs">Computer Science</SelectItem>
                  <SelectItem value="me">Mechanical</SelectItem>
                  <SelectItem value="ee">Electrical</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="w-[140px] bg-background/50">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="verified">Verified</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Students Table */}
            <div className="rounded-lg border border-white/20 bg-background/30 backdrop-blur-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/20 bg-muted/50">
                      <th className="text-left p-4 font-medium">Student</th>
                      <th className="text-left p-4 font-medium">PRN</th>
                      <th className="text-left p-4 font-medium">Department</th>
                      <th className="text-left p-4 font-medium">CGPA</th>
                      <th className="text-left p-4 font-medium">Status</th>
                      <th className="text-left p-4 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockStudents.map((student) => (
                      <tr key={student.id} className="border-b border-white/10 hover:bg-white/5">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                              <span className="text-sm font-medium text-primary">
                                {student.name.split(' ').map(n => n[0]).join('')}
                              </span>
                            </div>
                            <div>
                              <p className="font-medium">{student.name}</p>
                              <p className="text-sm text-muted-foreground">Batch {student.batch}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4 font-mono text-sm">{student.prn}</td>
                        <td className="p-4">{student.dept}</td>
                        <td className="p-4">
                          <Badge variant={student.cgpa >= 8 ? 'default' : student.cgpa >= 7 ? 'secondary' : 'outline'}>
                            {student.cgpa}
                          </Badge>
                        </td>
                        <td className="p-4">
                          <Badge 
                            variant={student.status === 'verified' ? 'default' : 
                                   student.status === 'pending' ? 'secondary' : 'destructive'}
                          >
                            {student.status}
                          </Badge>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <Button size="sm" variant="ghost">
                              <Eye className="h-4 w-4" />
                            </Button>
                            {student.status === 'pending' && (
                              <>
                                <Button size="sm" variant="ghost" className="text-success">
                                  <Check className="h-4 w-4" />
                                </Button>
                                <Button size="sm" variant="ghost" className="text-destructive">
                                  <X className="h-4 w-4" />
                                </Button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </TabsContent>

          {/* Department Management */}
          <TabsContent value="departments" className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold">Department Management</h3>
                <p className="text-muted-foreground">Manage departments, sub-departments, and classes</p>
              </div>
              <Button className="gradient-primary border-0">
                <Plus className="h-4 w-4 mr-2" />
                Add Department
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <GlassCard title="Departments" variant="subtle">
                <div className="space-y-3">
                  {['Computer Science', 'Mechanical Engineering', 'Electrical Engineering', 'Civil Engineering'].map((dept, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-background/30 border border-white/10">
                      <div>
                        <p className="font-medium">{dept}</p>
                        <p className="text-sm text-muted-foreground">{Math.floor(Math.random() * 300) + 100} students</p>
                      </div>
                      <Button size="sm" variant="ghost">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </GlassCard>

              <GlassCard title="Recent Activities" variant="subtle">
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-background/30 border border-white/10">
                    <div className="h-2 w-2 rounded-full bg-primary"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">New class added: CS-2024-A</p>
                      <p className="text-xs text-muted-foreground">2 hours ago</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-background/30 border border-white/10">
                    <div className="h-2 w-2 rounded-full bg-success"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Faculty assigned to ME dept</p>
                      <p className="text-xs text-muted-foreground">5 hours ago</p>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </div>
          </TabsContent>

          {/* Drive Management */}
          <TabsContent value="drives" className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold">Placement Drive Management</h3>
                <p className="text-muted-foreground">Create and manage placement drives</p>
              </div>
              <Button className="gradient-primary border-0">
                <Plus className="h-4 w-4 mr-2" />
                Create Drive
              </Button>
            </div>

            <div className="space-y-4">
              {mockDrives.map((drive) => (
                <div key={drive.id} className="rounded-lg border border-white/20 bg-background/30 backdrop-blur-sm p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="text-lg font-semibold">{drive.company}</h4>
                        <Badge variant={drive.status === 'active' ? 'default' : 'secondary'}>
                          {drive.status}
                        </Badge>
                      </div>
                      <p className="text-muted-foreground mb-3">{drive.role} • {drive.salary}</p>
                      <div className="flex flex-wrap gap-4 text-sm">
                        <span className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          {drive.applied} Applied
                        </span>
                        <span className="flex items-center gap-1 text-success">
                          <Check className="h-4 w-4" />
                          {drive.shortlisted} Shortlisted
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                      <Button variant="outline" size="sm">
                        <Filter className="h-4 w-4 mr-2" />
                        Manage Students
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Analytics */}
          <TabsContent value="analytics" className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-2">Placement Analytics</h3>
              <p className="text-muted-foreground">Real-time insights and AI-driven analytics</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <GlassCard title="Department-wise Placement" variant="subtle">
                <div className="space-y-4">
                  {[
                    { dept: 'Computer Science', placed: 89, total: 120 },
                    { dept: 'Mechanical', placed: 76, total: 95 },
                    { dept: 'Electrical', placed: 67, total: 88 },
                  ].map((item, idx) => (
                    <div key={idx} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>{item.dept}</span>
                        <span>{Math.round((item.placed / item.total) * 100)}%</span>
                      </div>
                      <div className="h-2 bg-background/50 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-primary rounded-full"
                          style={{ width: `${(item.placed / item.total) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>

              <GlassCard title="AI Insights" variant="subtle">
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-ai-primary/10 border border-ai-primary/20">
                    <p className="text-sm font-medium text-ai-primary mb-1">🎯 Placement Prediction</p>
                    <p className="text-sm text-muted-foreground">
                      CS students with CGPA {'>'} 8.5 have 94% placement probability this season
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-warning/10 border border-warning/20">
                    <p className="text-sm font-medium text-warning mb-1">⚠️ Action Required</p>
                    <p className="text-sm text-muted-foreground">
                      20% of Mechanical students haven't been invited to any drives
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-success/10 border border-success/20">
                    <p className="text-sm font-medium text-success mb-1">✅ Recommendation</p>
                    <p className="text-sm text-muted-foreground">
                      Consider skill development programs for students with CGPA {'<'} 7.0
                      
                    </p>
                  </div>
                </div>
              </GlassCard>
            </div>
          </TabsContent>
        </Tabs>
      </GlassCard>
    </div>
  );
};

export default UniversityDashboard;