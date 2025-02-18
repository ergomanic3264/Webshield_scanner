import { useState } from "react";
import { Shield } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { MatrixBackground } from "@/components/matrix-background";

export default function HomePage() {
  const { user } = useAuth();
  const [_, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <MatrixBackground />

      <nav className="border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-screen-xl mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center space-x-2">
              <Shield className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">WebShield Scanner</span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-muted-foreground">Welcome, {user?.username}</span>
            </div>
          </div>
        </div>
      </nav>

      <main className="relative z-10 max-w-screen-xl mx-auto px-4 py-16">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/70">
            WebShield Scanner
          </h1>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            A Comprehensive Approach to Identifying Web Vulnerabilities
          </p>

          <Button 
            size="lg" 
            onClick={() => setLocation("/scans")}
            className="px-8 py-6 text-lg hover:scale-105 transition-transform"
          >
            Start New Scan
          </Button>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-lg bg-card/50 backdrop-blur">
              <h3 className="text-lg font-semibold mb-2">Multiple Engines</h3>
              <p className="text-sm text-muted-foreground">
                Integrated scanning with Nmap, ZAP, and OpenVAS
              </p>
            </div>
            <div className="p-6 rounded-lg bg-card/50 backdrop-blur">
              <h3 className="text-lg font-semibold mb-2">Detailed Reports</h3>
              <p className="text-sm text-muted-foreground">
                Comprehensive vulnerability analysis and recommendations
              </p>
            </div>
            <div className="p-6 rounded-lg bg-card/50 backdrop-blur">
              <h3 className="text-lg font-semibold mb-2">Real-time Results</h3>
              <p className="text-sm text-muted-foreground">
                Instant feedback on security findings and risks
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}