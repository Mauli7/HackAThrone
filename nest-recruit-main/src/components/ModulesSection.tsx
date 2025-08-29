import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Building2, 
  Users, 
  Briefcase, 
  Settings, 
  Brain,
  CheckCircle,
  BarChart3,
  FileText,
  Shield,
  Zap
} from "lucide-react";

const ModulesSection = () => {
  const modules = [
    {
      title: "University Module",
      description: "Complete placement management and control system",
      icon: <Building2 className="h-6 w-6" />,
      color: "primary",
      features: [
        "Student onboarding & bulk upload",
        "Department & class management", 
        "Company & drive management",
        "Resume verification system",
        "Analytics & insights dashboard"
      ]
    },
    {
      title: "Student Module", 
      description: "Digital identity and career management platform",
      icon: <Users className="h-6 w-6" />,
      color: "ai-primary",
      features: [
        "Digital profile & resume builder",
        "AI resume-JD matching",
        "Placement drive participation",
        "Offer management system",
        "Verification & transparency"
      ]
    },
    {
      title: "Company Module",
      description: "Recruitment and candidate screening tools",
      icon: <Briefcase className="h-6 w-6" />,
      color: "success",
      features: [
        "Company profile management",
        "Drive creation & requests",
        "AI-powered student screening",
        "Bulk resume downloads",
        "Offers workflow management"
      ]
    },
    {
      title: "Admin Module",
      description: "Centralized control and oversight system", 
      icon: <Settings className="h-6 w-6" />,
      color: "warning",
      features: [
        "University & company management",
        "Global student oversight",
        "Drive monitoring",
        "AI placement forecasting",
        "Fraud detection system"
      ]
    }
  ];

  const aiFeatures = [
    {
      title: "Smart Matching Engine",
      description: "AI algorithms match students to perfect job opportunities",
      icon: <Brain className="h-5 w-5" />
    },
    {
      title: "Resume Optimization",
      description: "Automated suggestions to improve resume quality and ATS scores",
      icon: <FileText className="h-5 w-5" />
    },
    {
      title: "Predictive Analytics",
      description: "Forecast placement probability and identify success patterns",
      icon: <BarChart3 className="h-5 w-5" />
    },
    {
      title: "Fraud Detection",
      description: "Advanced AI detects duplicate resumes and inconsistent data",
      icon: <Shield className="h-5 w-5" />
    }
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="container px-4 mx-auto">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <Badge className="gradient-ai text-white border-0">
            <Brain className="h-3 w-3 mr-1" />
            Platform Modules
          </Badge>
          <h2 className="text-4xl font-bold">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Comprehensive Solution
            </span>
            <br />
            for Every Stakeholder
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our platform provides specialized modules for universities, students, companies, and admins, 
            each designed with role-specific features and AI-powered capabilities.
          </p>
        </div>

        {/* Modules Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {modules.map((module, index) => (
            <Card key={index} className="p-6 shadow-card border-0 bg-card/80 backdrop-blur-sm transition-smooth hover:shadow-elegant group">
              <div className="space-y-4">
                <div className={`h-12 w-12 rounded-xl bg-${module.color}/10 flex items-center justify-center text-${module.color} group-hover:scale-110 transition-smooth`}>
                  {module.icon}
                </div>
                
                <div>
                  <h3 className="text-lg font-semibold mb-2">{module.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{module.description}</p>
                </div>

                <div className="space-y-2">
                  {module.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button variant="outline" className="w-full mt-4 transition-smooth hover:bg-primary hover:text-primary-foreground">
                  Learn More
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* AI Features Section */}
        <div className="space-y-12">
          <div className="text-center space-y-4">
            <Badge className="gradient-ai text-white border-0">
              <Zap className="h-3 w-3 mr-1" />
              AI-Powered Features
            </Badge>
            <h3 className="text-3xl font-bold">
              Intelligence That Drives Results
            </h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {aiFeatures.map((feature, index) => (
              <Card key={index} className="p-6 shadow-card border-0 bg-gradient-ai/5 backdrop-blur-sm transition-smooth hover:shadow-ai group">
                <div className="space-y-3">
                  <div className="h-10 w-10 rounded-lg bg-ai-primary/10 flex items-center justify-center text-ai-primary group-hover:scale-110 transition-smooth">
                    {feature.icon}
                  </div>
                  <h4 className="font-semibold">{feature.title}</h4>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ModulesSection;