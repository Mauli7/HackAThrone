import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ModulesSection from "@/components/ModulesSection";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, CheckCircle, Star, Quote } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <ModulesSection />

      {/* CTA Section */}
      <section className="py-24 bg-blue-900 text-white relative overflow-hidden">
        <div className="container px-4 mx-auto relative z-10">
          <div className="text-center space-y-8 max-w-4xl mx-auto">
            <Badge className="bg-blue-800 text-white border-white/30">
              <Star className="h-3 w-3 mr-1" />
              Trusted by 500+ Universities
            </Badge>

            <h2 className="text-4xl lg:text-5xl font-bold">
              Ready to Transform Your
              <br />
              Recruitment Process?
            </h2>

            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Join thousands of universities, students, and companies already using
              NestRecruit to streamline placements and boost success rates.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="xl"
                variant="outline"
                className="bg-white text-primary hover:bg-white/90 border-white/30"
              >
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="xl"
                variant="ghost"
                className="text-white border-white/30 hover:bg-white/10"
              >
                Schedule Demo
              </Button>
            </div>

            {/* Testimonials */}
            <div className="grid md:grid-cols-3 gap-6 mt-16">
              {[
                {
                  quote:
                    "NestRecruit transformed our placement process. 90% improvement in matching accuracy.",
                  author: "Dr. Sarah Johnson",
                  role: "Placement Director, Tech University",
                },
                {
                  quote:
                    "The AI-powered insights helped us find perfect candidates 3x faster than before.",
                  author: "Michael Chen",
                  role: "HR Director, Global Corp",
                },
                {
                  quote:
                    "Finally got my dream job through their smart matching system. Incredible platform!",
                  author: "Priya Sharma",
                  role: "Software Engineer, Student",
                },
              ].map((testimonial, index) => (
                <Card
                  key={index}
                  className="p-6 bg-white/10 backdrop-blur-sm border-white/20 text-white"
                >
                  <Quote className="h-8 w-8 opacity-50 mb-4" />
                  <p className="text-sm mb-4 italic">"{testimonial.quote}"</p>
                  <div>
                    <p className="font-semibold text-sm">{testimonial.author}</p>
                    <p className="text-xs opacity-75">{testimonial.role}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t bg-card/50">
        <div className="container px-4 mx-auto">
          <div className="text-center space-y-4">
            <h3 className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              NestRecruit
            </h3>
            <p className="text-muted-foreground">
              Revolutionizing campus recruiting with AI-powered intelligence
            </p>
            <div className="flex justify-center gap-8 text-sm text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Contact Us
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Support
              </a>
            </div>
            <p className="text-xs text-muted-foreground">
              © 2024 NestRecruit. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;