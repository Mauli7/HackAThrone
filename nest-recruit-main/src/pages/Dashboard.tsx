import { useState } from "react";
import Header from "@/components/Header";
import DashboardLayout from "@/components/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const Dashboard = () => {
  const [userRole, setUserRole] = useState<"university" | "student" | "company" | "admin">("university");

  return (
    <div className="min-h-screen">
      <Header userRole={userRole} userName="Demo User" />
      
      {/* Role Switcher for Demo */}
      <div className="border-b bg-muted/30 p-4">
        <div className="container">
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium">Demo Mode - Switch Role:</span>
            <div className="flex gap-2">
              {(["university", "student", "company", "admin"] as const).map((role) => (
                <Button
                  key={role}
                  variant={userRole === role ? "default" : "outline"}
                  size="sm"
                  onClick={() => setUserRole(role)}
                >
                  {role.charAt(0).toUpperCase() + role.slice(1)}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <DashboardLayout userRole={userRole} />
    </div>
  );
};

export default Dashboard;