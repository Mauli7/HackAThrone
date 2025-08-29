import { ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  BarChart3, 
  Users, 
  Building2, 
  Briefcase, 
  TrendingUp, 
  CheckCircle,
  Clock,
  AlertTriangle,
  Brain
} from "lucide-react";

interface DashboardLayoutProps {
  userRole: "university" | "student" | "company" | "admin";
  children?: ReactNode;
}

const DashboardLayout = ({ userRole }: DashboardLayoutProps) => {
  const getDashboardData = () => {
    switch (userRole) {
      case "university":
        return {
          title: "University Dashboard",
          subtitle: "Manage students, companies, and placement drives",
          stats: [
            { label: "Active Students", value: "2,547", icon: <Users className="h-4 w-4" />, trend: "+12%" },
            { label: "Active Drives", value: "24", icon: <Briefcase className="h-4 w-4" />, trend: "+5%" },
            { label: "Companies", value: "89", icon: <Building2 className="h-4 w-4" />, trend: "+8%" },
            { label: "Placement Rate", value: "78%", icon: <TrendingUp className="h-4 w-4" />, trend: "+3%" }
          ],
          quickActions: [
            "Add New Students",
            "Create Placement Drive", 
            "Review Applications",
            "Generate Reports"
          ]
        };
      case "student":
        return {
          title: "Student Dashboard",
          subtitle: "Track your placement journey and opportunities",
          stats: [
            { label: "Profile Score", value: "85%", icon: <CheckCircle className="h-4 w-4" />, trend: "+15%" },
            { label: "Drive Invites", value: "12", icon: <Briefcase className="h-4 w-4" />, trend: "+3" },
            { label: "Applications", value: "8", icon: <Clock className="h-4 w-4" />, trend: "+2" },
            { label: "Offers Received", value: "3", icon: <TrendingUp className="h-4 w-4" />, trend: "+1" }
          ],
          quickActions: [
            "Update Profile",
            "Browse Opportunities",
            "AI Resume Check", 
            "View Applications"
          ]
        };
      case "company":
        return {
          title: "Company Dashboard",
          subtitle: "Find and recruit top talent efficiently",
          stats: [
            { label: "Active Drives", value: "6", icon: <Briefcase className="h-4 w-4" />, trend: "+2" },
            { label: "Applications", value: "342", icon: <Users className="h-4 w-4" />, trend: "+45" },
            { label: "Shortlisted", value: "67", icon: <CheckCircle className="h-4 w-4" />, trend: "+12" },
            { label: "Offers Made", value: "23", icon: <TrendingUp className="h-4 w-4" />, trend: "+8" }
          ],
          quickActions: [
            "Create New Drive",
            "Review Candidates",
            "AI Screening",
            "Send Offers"
          ]
        };
      case "admin":
        return {
          title: "Admin Dashboard", 
          subtitle: "Monitor and manage the entire platform",
          stats: [
            { label: "Universities", value: "156", icon: <Building2 className="h-4 w-4" />, trend: "+5" },
            { label: "Total Students", value: "45.2K", icon: <Users className="h-4 w-4" />, trend: "+2.1K" },
            { label: "Companies", value: "1,234", icon: <Briefcase className="h-4 w-4" />, trend: "+89" },
            { label: "Success Rate", value: "82%", icon: <TrendingUp className="h-4 w-4" />, trend: "+4%" }
          ],
          quickActions: [
            "Platform Analytics",
            "User Management", 
            "System Health",
            "Generate Reports"
          ]
        };
    }
  };

  const data = getDashboardData();

  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Dashboard Header */}
      <div className="border-b bg-card/80 backdrop-blur-md">
        <div className="container px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">{data.title}</h1>
              <p className="text-muted-foreground mt-1">{data.subtitle}</p>
            </div>
            <div className="flex items-center gap-3">
              <Badge className="gradient-ai text-white border-0">
                <Brain className="h-3 w-3 mr-1" />
                AI Insights Active
              </Badge>
              <Button className="gradient-primary border-0 shadow-elegant">
                View Analytics
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container px-4 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {data.stats.map((stat, index) => (
            <Card key={index} className="p-6 shadow-card border-0 bg-card/80 backdrop-blur-sm transition-smooth hover:shadow-elegant">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold">{stat.value}</span>
                    <Badge variant="secondary" className="text-xs text-success">
                      {stat.trend}
                    </Badge>
                  </div>
                </div>
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  {stat.icon}
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Quick Actions */}
          <Card className="p-6 shadow-card border-0 bg-card/80 backdrop-blur-sm">
            <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
            <div className="space-y-3">
              {data.quickActions.map((action, index) => (
                <Button 
                  key={index} 
                  variant="ghost" 
                  className="w-full justify-start transition-smooth hover:bg-primary/10"
                >
                  {action}
                </Button>
              ))}
            </div>
          </Card>

          {/* AI Insights */}
          <Card className="p-6 shadow-card border-0 bg-gradient-ai/5 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-4">
              <Brain className="h-5 w-5 text-ai-primary" />
              <h3 className="text-lg font-semibold">AI Insights</h3>
            </div>
            <div className="space-y-4">
              <div className="p-3 rounded-lg bg-card/50">
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-success mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium">High Match Quality</p>
                    <p className="text-xs text-muted-foreground">
                      85% of recommended matches have high compatibility scores
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-3 rounded-lg bg-card/50">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-warning mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium">Attention Needed</p>
                    <p className="text-xs text-muted-foreground">
                      20% of students need profile optimization
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-3 rounded-lg bg-card/50">
                <div className="flex items-start gap-2">
                  <TrendingUp className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium">Trending Up</p>
                    <p className="text-xs text-muted-foreground">
                      Placement rates increased by 15% this quarter
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Recent Activity */}
          <Card className="p-6 shadow-card border-0 bg-card/80 backdrop-blur-sm">
            <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <Users className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium">New student registrations</p>
                  <p className="text-xs text-muted-foreground">12 students added today</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-success/10 flex items-center justify-center">
                  <CheckCircle className="h-4 w-4 text-success" />
                </div>
                <div>
                  <p className="text-sm font-medium">Applications approved</p>
                  <p className="text-xs text-muted-foreground">34 applications processed</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-ai-primary/10 flex items-center justify-center">
                  <Brain className="h-4 w-4 text-ai-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium">AI matches generated</p>
                  <p className="text-xs text-muted-foreground">156 new matches found</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;