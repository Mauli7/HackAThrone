import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import GlassCard from '@/components/layout/GlassCard';
import { 
  User, 
  FileText, 
  Briefcase, 
  Award, 
  Target, 
  Download, 
  Edit, 
  Eye, 
  CheckCircle, 
  AlertCircle,
  TrendingUp,
  Star,
  Clock,
  Building2
} from 'lucide-react';

const StudentDashboard = () => {
  const [activeTab, setActiveTab] = useState('profile');

  const mockDrives = [
    { 
      id: 1, 
      company: 'TechCorp', 
      role: 'Software Engineer', 
      salary: '8-12 LPA', 
      deadline: '2024-02-15',
      status: 'invited',
      matchScore: 85
    },
    { 
      id: 2, 
      company: 'DataSys', 
      role: 'Data Analyst', 
      salary: '6-10 LPA', 
      deadline: '2024-02-20',
      status: 'applied',
      matchScore: 92
    },
  ];

  const mockOffers = [
    {
      id: 1,
      company: 'InnovateTech',
      role: 'Frontend Developer',
      salary: '9 LPA',
      status: 'pending',
      receivedAt: '2024-01-25'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <GlassCard variant="elevated">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-primary/10 text-primary">
              <User className="h-6 w-6" />
            </div>
            <div>
              <p className="text-2xl font-bold">85%</p>
              <p className="text-sm text-muted-foreground">Profile Complete</p>
            </div>
          </div>
        </GlassCard>

        <GlassCard variant="elevated">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-success/10 text-success">
              <Briefcase className="h-6 w-6" />
            </div>
            <div>
              <p className="text-2xl font-bold">12</p>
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
              <p className="text-2xl font-bold">3</p>
              <p className="text-sm text-muted-foreground">Shortlisted</p>
            </div>
          </div>
        </GlassCard>

        <GlassCard variant="elevated">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-warning/10 text-warning">
              <Award className="h-6 w-6" />
            </div>
            <div>
              <p className="text-2xl font-bold">1</p>
              <p className="text-sm text-muted-foreground">Offers</p>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Main Content */}
      <GlassCard variant="default" className="min-h-[600px]">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:grid-cols-4 mb-6">
            <TabsTrigger value="profile">Profile & Resume</TabsTrigger>
            <TabsTrigger value="drives">Placement Drives</TabsTrigger>
            <TabsTrigger value="offers">Offers</TabsTrigger>
            <TabsTrigger value="ai-tools">AI Tools</TabsTrigger>
          </TabsList>

          {/* Profile & Resume */}
          <TabsContent value="profile" className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold">Profile & Resume Management</h3>
                <p className="text-muted-foreground">Manage your digital profile and build professional resumes</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button className="gradient-primary border-0">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Profile
                </Button>
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Download Resume
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Profile Completion */}
              <GlassCard title="Profile Completion" variant="subtle">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Overall Progress</span>
                    <span className="text-sm text-muted-foreground">85%</span>
                  </div>
                  <Progress value={85} className="h-2" />
                  
                  <div className="space-y-3">
                    {[
                      { section: 'Personal Info', completed: true, score: 100 },
                      { section: 'Education', completed: true, score: 90 },
                      { section: 'Skills', completed: true, score: 80 },
                      { section: 'Projects', completed: false, score: 60 },
                      { section: 'Certifications', completed: false, score: 40 },
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-background/30 border border-white/10">
                        <div className="flex items-center gap-3">
                          {item.completed ? (
                            <CheckCircle className="h-4 w-4 text-success" />
                          ) : (
                            <AlertCircle className="h-4 w-4 text-warning" />
                          )}
                          <span className="text-sm font-medium">{item.section}</span>
                        </div>
                        <Badge variant={item.completed ? 'default' : 'secondary'}>
                          {item.score}%
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </GlassCard>

              {/* Verification Status */}
              <GlassCard title="Verification Status" variant="subtle">
                <div className="space-y-3">
                  {[
                    { field: 'Academic Records', status: 'verified', comment: 'Marksheets verified' },
                    { field: 'Skills Assessment', status: 'pending', comment: 'Awaiting verification' },
                    { field: 'Project Details', status: 'rejected', comment: 'Please provide more details' },
                  ].map((item, idx) => (
                    <div key={idx} className="p-3 rounded-lg bg-background/30 border border-white/10">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">{item.field}</span>
                        <Badge 
                          variant={item.status === 'verified' ? 'default' : 
                                 item.status === 'pending' ? 'secondary' : 'destructive'}
                        >
                          {item.status}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">{item.comment}</p>
                    </div>
                  ))}
                </div>
              </GlassCard>

              {/* Resume Templates */}
              <GlassCard title="Resume Builder" variant="subtle" className="lg:col-span-2">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {['Modern', 'Classic', 'Technical'].map((template, idx) => (
                    <div key={idx} className="p-4 rounded-lg bg-background/30 border border-white/10 hover:border-primary/30 cursor-pointer transition-colors">
                      <div className="h-24 bg-gradient-to-br from-primary/20 to-ai-primary/20 rounded-lg mb-3 flex items-center justify-center">
                        <FileText className="h-8 w-8 text-primary" />
                      </div>
                      <h4 className="font-medium mb-1">{template} Template</h4>
                      <p className="text-xs text-muted-foreground mb-3">Perfect for {template.toLowerCase()} roles</p>
                      <Button size="sm" variant="outline" className="w-full">
                        Use Template
                      </Button>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>
          </TabsContent>

          {/* Placement Drives */}
          <TabsContent value="drives" className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold">Placement Drives</h3>
                <p className="text-muted-foreground">Available drives and application status</p>
              </div>
            </div>

            <div className="space-y-4">
              {mockDrives.map((drive) => (
                <div key={drive.id} className="rounded-lg border border-white/20 bg-background/30 backdrop-blur-sm p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Building2 className="h-5 w-5 text-muted-foreground" />
                        <h4 className="text-lg font-semibold">{drive.company}</h4>
                        <Badge variant={drive.status === 'invited' ? 'secondary' : 'default'}>
                          {drive.status}
                        </Badge>
                      </div>
                      <p className="text-muted-foreground mb-3">{drive.role} • {drive.salary}</p>
                      
                      <div className="flex flex-wrap gap-4 text-sm mb-3">
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          Deadline: {drive.deadline}
                        </span>
                        <span className="flex items-center gap-1 text-success">
                          <TrendingUp className="h-4 w-4" />
                          {drive.matchScore}% Match
                        </span>
                      </div>

                      {/* Match Score Bar */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span>AI Match Score</span>
                          <span>{drive.matchScore}%</span>
                        </div>
                        <Progress value={drive.matchScore} className="h-1" />
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                      {drive.status === 'invited' && (
                        <Button className="gradient-primary border-0" size="sm">
                          Apply Now
                        </Button>
                      )}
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
                    <FileText className="h-5 w-5" />
                    <div>
                      <p className="font-medium">Update Resume</p>
                      <p className="text-xs text-muted-foreground">Match more drives</p>
                    </div>
                  </div>
                </Button>
                
                <Button variant="outline" className="justify-start h-auto p-4">
                  <div className="flex flex-col items-start gap-2">
                    <Star className="h-5 w-5" />
                    <div>
                      <p className="font-medium">Skill Assessment</p>
                      <p className="text-xs text-muted-foreground">Improve match scores</p>
                    </div>
                  </div>
                </Button>
                
                <Button variant="outline" className="justify-start h-auto p-4">
                  <div className="flex flex-col items-start gap-2">
                    <Target className="h-5 w-5" />
                    <div>
                      <p className="font-medium">Mock Interview</p>
                      <p className="text-xs text-muted-foreground">Practice & prepare</p>
                    </div>
                  </div>
                </Button>
              </div>
            </GlassCard>
          </TabsContent>

          {/* Offers */}
          <TabsContent value="offers" className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold">Job Offers</h3>
                <p className="text-muted-foreground">Manage your job offers and negotiations</p>
              </div>
            </div>

            {mockOffers.length > 0 ? (
              <div className="space-y-4">
                {mockOffers.map((offer) => (
                  <div key={offer.id} className="rounded-lg border border-white/20 bg-background/30 backdrop-blur-sm p-6">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <Award className="h-5 w-5 text-warning" />
                          <h4 className="text-lg font-semibold">{offer.company}</h4>
                          <Badge variant={offer.status === 'pending' ? 'secondary' : 'default'}>
                            {offer.status}
                          </Badge>
                        </div>
                        <p className="text-muted-foreground mb-2">{offer.role} • ₹{offer.salary}</p>
                        <p className="text-sm text-muted-foreground">
                          Received on {offer.receivedAt}
                        </p>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-2" />
                          View Offer
                        </Button>
                        <Button variant="outline" size="sm" className="text-success border-success/20">
                          Accept
                        </Button>
                        <Button variant="outline" size="sm" className="text-destructive border-destructive/20">
                          Decline
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <GlassCard variant="subtle">
                <div className="text-center py-12">
                  <Award className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">No Offers Yet</h3>
                  <p className="text-muted-foreground mb-4">
                    Keep applying to placement drives to receive offers
                  </p>
                  <Button className="gradient-primary border-0">
                    Browse Drives
                  </Button>
                </div>
              </GlassCard>
            )}
          </TabsContent>

          {/* AI Tools */}
          <TabsContent value="ai-tools" className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-2">AI-Powered Tools</h3>
              <p className="text-muted-foreground">Enhance your profile with AI assistance</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Resume Analysis */}
              <GlassCard title="ATS Resume Analysis" variant="subtle">
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-ai-primary/10 border border-ai-primary/20">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">ATS Compatibility</span>
                      <Badge className="bg-ai-primary text-ai-primary-foreground">92%</Badge>
                    </div>
                    <Progress value={92} className="h-2 mb-3" />
                    <p className="text-xs text-muted-foreground">
                      Your resume is highly compatible with Applicant Tracking Systems
                    </p>
                  </div>
                  
                  <Button className="w-full gradient-ai border-0">
                    <FileText className="h-4 w-4 mr-2" />
                    Analyze Resume
                  </Button>
                </div>
              </GlassCard>

              {/* Skill Gap Analysis */}
              <GlassCard title="Skill Gap Analysis" variant="subtle">
                <div className="space-y-4">
                  <div className="space-y-3">
                    <div className="p-3 rounded-lg bg-background/30 border border-white/10">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">React.js</span>
                        <Badge variant="default">✓ Have</Badge>
                      </div>
                    </div>
                    <div className="p-3 rounded-lg bg-warning/10 border border-warning/20">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Node.js</span>
                        <Badge variant="secondary">Missing</Badge>
                      </div>
                    </div>
                    <div className="p-3 rounded-lg bg-background/30 border border-white/10">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Docker</span>
                        <Badge variant="outline">Suggested</Badge>
                      </div>
                    </div>
                  </div>
                  
                  <Button className="w-full gradient-ai border-0">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    Get Recommendations
                  </Button>
                </div>
              </GlassCard>

              {/* Resume Improvement */}
              <GlassCard title="Resume Improvement" variant="subtle" className="lg:col-span-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <h4 className="font-medium text-sm">AI Suggestions</h4>
                    <div className="space-y-2">
                      <div className="p-3 rounded-lg bg-success/10 border border-success/20">
                        <p className="text-sm font-medium text-success mb-1">Strengthen Project Descriptions</p>
                        <p className="text-xs text-muted-foreground">
                          Add quantifiable results to your project outcomes
                        </p>
                      </div>
                      <div className="p-3 rounded-lg bg-ai-primary/10 border border-ai-primary/20">
                        <p className="text-sm font-medium text-ai-primary mb-1">Update Skills Section</p>
                        <p className="text-xs text-muted-foreground">
                          Include trending technologies in your field
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <h4 className="font-medium text-sm">Quick Actions</h4>
                    <div className="space-y-2">
                      <Button variant="outline" size="sm" className="w-full justify-start">
                        <Star className="h-4 w-4 mr-2" />
                        Generate Achievement Points
                      </Button>
                      <Button variant="outline" size="sm" className="w-full justify-start">
                        <FileText className="h-4 w-4 mr-2" />
                        Rewrite Project Descriptions
                      </Button>
                      <Button variant="outline" size="sm" className="w-full justify-start">
                        <Target className="h-4 w-4 mr-2" />
                        Optimize for Keywords
                      </Button>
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

export default StudentDashboard;