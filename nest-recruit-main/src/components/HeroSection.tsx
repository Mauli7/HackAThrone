import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, Users, Building2, BarChart3, Zap, Shield, ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-recruiting.jpg";

const HeroSection = () => {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-subtle -z-10" />
      
      <div className="container px-4 mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge className="gradient-ai text-white border-0 shadow-ai">
                <Brain className="h-3 w-3 mr-1" />
                AI-Powered Recruiting Platform
              </Badge>
              
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                <span className="bg-gradient-primary bg-clip-text text-transparent">
                  Revolutionize
                </span>
                <br />
                Campus Recruiting
              </h1>
              
              <p className="text-xl text-muted-foreground leading-relaxed max-w-lg">
                Connect universities, students, and companies through our intelligent AI platform. 
                Streamline placements, enhance matching, and boost success rates with data-driven insights.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="gradient-primary border-0 shadow-elegant text-lg px-8 transition-smooth hover:shadow-ai">
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 transition-smooth">
                Watch Demo
              </Button>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">500+</div>
                <div className="text-sm text-muted-foreground">Universities</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">50K+</div>
                <div className="text-sm text-muted-foreground">Students Placed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">1000+</div>
                <div className="text-sm text-muted-foreground">Companies</div>
              </div>
            </div>
          </div>

          {/* Right side - Hero Image & Features */}
          <div className="space-y-6">
            <div className="relative">
              <img 
                src={heroImage} 
                alt="AI Recruiting Platform" 
                className="w-full rounded-2xl shadow-elegant"
              />
              <div className="absolute inset-0 bg-gradient-primary/10 rounded-2xl" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Card className="p-4 shadow-card border-0 bg-card/50 backdrop-blur-sm transition-smooth hover:shadow-elegant">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Smart Matching</h3>
                    <p className="text-sm text-muted-foreground">AI-driven student-job matching</p>
                  </div>
                </div>
              </Card>

              <Card className="p-4 shadow-card border-0 bg-card/50 backdrop-blur-sm transition-smooth hover:shadow-elegant">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-ai-primary/10 flex items-center justify-center">
                    <BarChart3 className="h-5 w-5 text-ai-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Analytics</h3>
                    <p className="text-sm text-muted-foreground">Real-time insights & forecasting</p>
                  </div>
                </div>
              </Card>

              <Card className="p-4 shadow-card border-0 bg-card/50 backdrop-blur-sm transition-smooth hover:shadow-elegant">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-success/10 flex items-center justify-center">
                    <Zap className="h-5 w-5 text-success" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Automated</h3>
                    <p className="text-sm text-muted-foreground">Streamlined workflows</p>
                  </div>
                </div>
              </Card>

              <Card className="p-4 shadow-card border-0 bg-card/50 backdrop-blur-sm transition-smooth hover:shadow-elegant">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-warning/10 flex items-center justify-center">
                    <Shield className="h-5 w-5 text-warning" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Verified</h3>
                    <p className="text-sm text-muted-foreground">Profile verification system</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;