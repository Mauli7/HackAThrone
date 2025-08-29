import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Brain, Users, Building2, Settings } from "lucide-react";

interface HeaderProps {
  userRole?: "university" | "student" | "company" | "admin";
  userName?: string;
}

const Header = ({ userRole, userName }: HeaderProps) => {
  const getRoleIcon = () => {
    switch (userRole) {
      case "university": return <Building2 className="h-4 w-4" />;
      case "student": return <Users className="h-4 w-4" />;
      case "company": return <Building2 className="h-4 w-4" />;
      case "admin": return <Settings className="h-4 w-4" />;
      default: return null;
    }
  };

  const getRoleBadgeVariant = () => {
    switch (userRole) {
      case "university": return "default";
      case "student": return "secondary";
      case "company": return "outline";
      case "admin": return "destructive";
      default: return "default";
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/80 backdrop-blur-md shadow-card">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-ai">
              <Brain className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                NestRecruit
              </h1>
              <p className="text-xs text-muted-foreground">AI-Powered Recruiting</p>
            </div>
          </div>
          
          {userRole && (
            <Badge variant={getRoleBadgeVariant() as "default" | "secondary" | "outline" | "destructive"} className="flex items-center gap-1">
              {getRoleIcon()}
              {userRole.charAt(0).toUpperCase() + userRole.slice(1)}
            </Badge>
          )}
        </div>

        <nav className="flex items-center gap-4">
          {!userRole ? (
            <>
              <Button variant="ghost" size="sm">Features</Button>
              <Button variant="ghost" size="sm">Pricing</Button>
              <Button variant="ghost" size="sm">About</Button>
              <Button variant="outline" size="sm">Sign In</Button>
              <Button className="gradient-primary border-0 shadow-elegant">Get Started</Button>
            </>
          ) : (
            <>
              <Button variant="hero" size="sm">Dashboard</Button>
              <Button variant="ghost" size="sm">Analytics</Button>
              <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-secondary/50">
                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-sm font-medium text-primary">
                    {userName ? userName.charAt(0).toUpperCase() : "U"}
                  </span>
                </div>
                <span className="text-sm font-medium">{userName || "User"}</span>
              </div>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;