import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import GlassCard from '@/components/layout/GlassCard';
import { 
  Building2, 
  Users, 
  Briefcase, 
  Search, 
  Filter, 
  Download, 
  Plus,
  Eye,
  Star,
  Clock,
  Target,
  FileText,
  CheckCircle,
  TrendingUp
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const CompanyDashboard = () => {
  const [activeTab, setActiveTab] = useState('drives');

  const mockDrives = [
    { 
      id: 1, 
      title: 'Software Engineer - Frontend', 
      applications: 67, 
      shortlisted: 12, 
      interviewed: 5,
      status: 'active',
      deadline: '2024-02-15'
    },
    { 
      id: 2, 
      title: 'Data Scientist', 
      applications: 34, 
      shortlisted: 8, 
      interviewed: 3,
      status: 'closed',
      deadline: '2024-01-30'
    },
  ];

  const mockStudents = [
    { 
      id: 1, 
      name: 'Alice Johnson', 
      university: 'Tech University',
      cgpa: 8.5, 
      skills: ['React', 'Node.js', 'Python'],
      matchScore: 92,
      status: 'shortlisted'
    },
    { 
      id: 2, 
      name: 'Bob Smith', 
      university: 'Engineering College',
      cgpa: 7.8, 
      skills: ['Java', 'Spring Boot', 'AWS'],
      matchScore: 87,
      status: 'applied'
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <GlassCard variant="elevated">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-primary/10 text-primary">
              <Briefcase className="h-6 w-6" />
            </div>
            <div>
              <p className="text-2xl font-bold">8</p>
              <p className="text-sm text-muted-foreground">Active Drives</p>
            </div>
          </div>
        </GlassCard>

        <GlassCard variant="elevated">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-success/10 text-success">
              <Users className="h-6 w-6" />
            </div>
            <div>
              <p className="text-2xl font-bold">287</p>
              <p className="text-sm text-muted-foreground">Applications</p>
            </div>
          </div>
        </GlassCard>

        <GlassCard variant="elevated">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-ai-primary/10 text-ai-primary">
              <Target className="h-6 w-6" />
            </div>
            <div>
              <p className="text-2xl font-bold">45</p>
              <p className="text-sm text-muted-foreground">Shortlisted</p>
            </div>
          </div>
        </GlassCard>

        <GlassCard variant="elevated">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-warning/10 text-warning">
              <CheckCircle className="h-6 w-6" />
            </div>
            <div>
              <p className="text-2xl font-bold">12</p>
              <p className="text-sm text-muted-foreground">Hired</p>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Main Content */}
      <GlassCard variant="default" className="min-h-[600px]">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:grid-cols-4 mb-6">
            <TabsTrigger value="drives">Drive Management</TabsTrigger>
            <TabsTrigger value="students">Student Screening</TabsTrigger>
            <TabsTrigger value="offers">Offers</TabsTrigger>
            <TabsTrigger value="profile">Company Profile</TabsTrigger>
          </TabsList>

          {/* Drive Management */}
          <TabsContent value="drives" className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold">Drive Management</h3>
                <p className="text-muted-foreground">Create and manage placement drives</p>
              </div>
              <Button className="gradient-primary border-0">
                <Plus className="h-4 w-4 mr-2" />
                Create New Drive
              </Button>
            </div>

            <div className="space-y-4">
              {mockDrives.map((drive) => (
                <div key={drive.id} className="rounded-lg border border-white/20 bg-background/30 backdrop-blur-sm p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="text-lg font-semibold">{drive.title}</h4>
                        <Badge variant={drive.status === 'active' ? 'default' : 'secondary'}>
                          {drive.status}
                        </Badge>
                      </div>
                      
                      <div className="flex flex-wrap gap-4 text-sm mb-3">
                        <span className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          {drive.applications} Applications
                        </span>
                        <span className="flex items-center gap-1 text-success">
                          <Target className="h-4 w-4" />
                          {drive.shortlisted} Shortlisted
                        </span>
                        <span className="flex items-center gap-1 text-ai-primary">
                          <CheckCircle className="h-4 w-4" />
                          {drive.interviewed} Interviewed
                        </span>
                        <span className="flex items-center gap-1 text-muted-foreground">
                          <Clock className="h-4 w-4" />
                          Deadline: {drive.deadline}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-2" />
                        View Applications
                      </Button>
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Download Resumes
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Actions */}
            <GlassCard title="Quick Actions" variant="subtle">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button variant="outline" className="justify-start h-auto p-4">
                  <div className="flex flex-col items-start gap-2">
                    <Plus className="h-5 w-5" />
                    <div>
                      <p className="font-medium">Create Drive</p>
                      <p className="text-xs text-muted-foreground">Start new recruitment</p>
                    </div>
                  </div>
                </Button>
                
                <Button variant="outline" className="justify-start h-auto p-4">
                  <div className="flex flex-col items-start gap-2">
                    <Building2 className="h-5 w-5" />
                    <div>
                      <p className="font-medium">Invite University</p>
                      <p className="text-xs text-muted-foreground">Partner with new colleges</p>
                    </div>
                  </div>
                </Button>
                
                <Button variant="outline" className="justify-start h-auto p-4">
                  <div className="flex flex-col items-start gap-2">
                    <FileText className="h-5 w-5" />
                    <div>
                      <p className="font-medium">Generate Report</p>
                      <p className="text-xs text-muted-foreground">Download analytics</p>
                    </div>
                  </div>
                </Button>
              </div>
            </GlassCard>
          </TabsContent>

          {/* Student Screening */}
          <TabsContent value="students" className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold">Student Screening</h3>
                <p className="text-muted-foreground">AI-powered candidate screening and selection</p>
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
                  <SelectValue placeholder="University" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tech">Tech University</SelectItem>
                  <SelectItem value="eng">Engineering College</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="w-[140px] bg-background/50">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="applied">Applied</SelectItem>
                  <SelectItem value="shortlisted">Shortlisted</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Students List */}
            <div className="space-y-4">
              {mockStudents.map((student) => (
                <div key={student.id} className="rounded-lg border border-white/20 bg-background/30 backdrop-blur-sm p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-3">
                        <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                          <span className="text-lg font-medium text-primary">
                            {student.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold">{student.name}</h4>
                          <p className="text-muted-foreground">{student.university}</p>
                        </div>
                        <Badge variant={student.status === 'shortlisted' ? 'default' : 'secondary'}>
                          {student.status}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">CGPA</p>
                          <p className="font-medium">{student.cgpa}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">AI Match Score</p>
                          <div className="flex items-center gap-2">
                            <p className="font-medium text-success">{student.matchScore}%</p>
                            <Star className="h-4 w-4 text-success" />
                          </div>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Key Skills</p>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {student.skills.slice(0, 2).map((skill, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                            {student.skills.length > 2 && (
                              <Badge variant="outline" className="text-xs">
                                +{student.skills.length - 2}
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-2" />
                        View Profile
                      </Button>
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Resume
                      </Button>
                      {student.status === 'applied' && (
                        <Button className="gradient-primary border-0" size="sm">
                          Shortlist
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* AI Insights */}
            <GlassCard title="AI Screening Insights" variant="subtle">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-ai-primary/10 border border-ai-primary/20">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="h-5 w-5 text-ai-primary" />
                    <p className="font-medium text-ai-primary">Top Matches</p>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    5 candidates have 90%+ compatibility with your job requirements
                  </p>
                </div>
                
                <div className="p-4 rounded-lg bg-success/10 border border-success/20">
                  <div className="flex items-center gap-2 mb-2">
                    <Star className="h-5 w-5 text-success" />
                    <p className="font-medium text-success">Skill Analysis</p>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    React.js and Node.js are the most common skills in applications
                  </p>
                </div>
              </div>
            </GlassCard>
          </TabsContent>

          {/* Offers */}
          <TabsContent value="offers" className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold">Offer Management</h3>
                <p className="text-muted-foreground">Track and manage job offers</p>
              </div>
              <Button className="gradient-primary border-0">
                <Plus className="h-4 w-4 mr-2" />
                Create Offer
              </Button>
            </div>

            <GlassCard variant="subtle">
              <div className="text-center py-12">
                <Briefcase className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">No Offers Created</h3>
                <p className="text-muted-foreground mb-4">
                  Start by creating offers for your shortlisted candidates
                </p>
                <Button className="gradient-primary border-0">
                  Create First Offer
                </Button>
              </div>
            </GlassCard>
          </TabsContent>

          {/* Company Profile */}
          <TabsContent value="profile" className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold">Company Profile</h3>
                <p className="text-muted-foreground">Manage your company information and branding</p>
              </div>
              <Button variant="outline">
                <Eye className="h-4 w-4 mr-2" />
                Preview Profile
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Company Info */}
              <GlassCard title="Company Information" variant="subtle">
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="h-16 w-16 rounded-xl bg-primary/10 flex items-center justify-center">
                      <Building2 className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold">TechCorp Solutions</h4>
                      <p className="text-muted-foreground">Technology & Software</p>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="p-3 rounded-lg bg-background/30 border border-white/10">
                      <p className="text-sm text-muted-foreground">Registration ID</p>
                      <p className="font-medium">TC2024001</p>
                    </div>
                    <div className="p-3 rounded-lg bg-background/30 border border-white/10">
                      <p className="text-sm text-muted-foreground">Website</p>
                      <p className="font-medium">www.techcorp.com</p>
                    </div>
                    <div className="p-3 rounded-lg bg-background/30 border border-white/10">
                      <p className="text-sm text-muted-foreground">Contact Person</p>
                      <p className="font-medium">John Doe, HR Manager</p>
                    </div>
                  </div>
                  
                  <Button variant="outline" className="w-full">
                    Edit Profile
                  </Button>
                </div>
              </GlassCard>

              {/* Recruitment Stats */}
              <GlassCard title="Recruitment Statistics" variant="subtle">
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 rounded-lg bg-background/30 border border-white/10 text-center">
                      <p className="text-2xl font-bold text-primary">23</p>
                      <p className="text-sm text-muted-foreground">Total Drives</p>
                    </div>
                    <div className="p-3 rounded-lg bg-background/30 border border-white/10 text-center">
                      <p className="text-2xl font-bold text-success">156</p>
                      <p className="text-sm text-muted-foreground">Students Hired</p>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Application Success Rate</span>
                        <span>23%</span>
                      </div>
                      <div className="h-2 bg-background/50 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-primary rounded-full w-[23%]" />
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Interview to Hire Ratio</span>
                        <span>67%</span>
                      </div>
                      <div className="h-2 bg-background/50 rounded-full overflow-hidden">
                        <div className="h-full bg-success rounded-full w-[67%]" />
                      </div>
                    </div>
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

export default CompanyDashboard;