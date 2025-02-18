import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Shield, Home, Search, Info, Mail, Menu, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();
  const { logoutMutation } = useAuth();

  const menuItems = [
    { icon: Home, label: "Home", path: "/" },
    { icon: Search, label: "Scans", path: "/scans" },
    { icon: Info, label: "About", path: "/about" },
    { icon: Mail, label: "Contact", path: "/contact" },
  ];

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-4 right-4 z-50 lg:hidden"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Menu className="h-6 w-6" />
      </Button>

      <div
        className={cn(
          "fixed top-0 right-0 h-full bg-sidebar/95 backdrop-blur w-72 transform transition-transform duration-200 ease-in-out z-40 border-l border-border/40",
          isOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"
        )}
      >
        <div className="flex items-center gap-2 p-6 border-b border-border/40">
          <Shield className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg">WebShield Scanner</span>
        </div>

        <nav className="p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.path} href={item.path}>
                <a
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-md transition-colors",
                    "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                    location === item.path
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground"
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  <Icon className="h-5 w-5" />
                  {item.label}
                </a>
              </Link>
            );
          })}

          <Button
            variant="ghost"
            className="w-full justify-start px-4 py-2"
            onClick={() => {
              logoutMutation.mutate();
              setIsOpen(false);
            }}
          >
            <LogOut className="h-5 w-5 mr-2" />
            Logout
          </Button>
        </nav>
      </div>
    </>
  );
}