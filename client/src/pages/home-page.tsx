import { useState } from "react";
import { ScanForm } from "@/components/scan-form";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Shield, LogOut } from "lucide-react";
import { MatrixBackground } from "@/components/matrix-background";

export default function HomePage() {
  const { user, logoutMutation } = useAuth();
  const [activeScan, setActiveScan] = useState(false);

  return (
    <div className="min-h-screen bg-background relative">
      <MatrixBackground />
      <nav className="border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 lg:pl-64">
        <div className="max-w-screen-xl mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center space-x-2 lg:hidden">
              <Shield className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">WebShield Scanner</span>
            </div>
            <div className="flex items-center space-x-4 ml-auto">
              <span>Welcome, {user?.username}</span>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => logoutMutation.mutate()}
              >
                <LogOut className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-screen-xl mx-auto px-4 py-8 lg:pl-72">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">
            A Comprehensive Approach to Identifying Web Vulnerabilities
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Scan your web applications for security vulnerabilities using multiple
            scanning engines including Nmap, ZAP, and OpenVAS.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <ScanForm 
            onScanStart={() => setActiveScan(true)}
            onScanComplete={() => setActiveScan(false)}
          />
        </div>
      </main>
    </div>
  );
}