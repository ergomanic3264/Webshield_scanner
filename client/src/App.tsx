import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "@/hooks/use-auth";
import { ProtectedRoute } from "@/lib/protected-route";
import { Sidebar } from "@/components/sidebar";
import HomePage from "@/pages/home-page";
import AuthPage from "@/pages/auth-page";
import ScanResults from "@/pages/scan-results";
import AboutPage from "@/pages/about-page";
import ContactPage from "@/pages/contact-page";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <ProtectedRoute path="/" component={HomePage} />
      <ProtectedRoute path="/scans" component={HomePage} />
      <ProtectedRoute path="/results" component={ScanResults} />
      <ProtectedRoute path="/about" component={AboutPage} />
      <ProtectedRoute path="/contact" component={ContactPage} />
      <Route path="/auth" component={AuthPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Sidebar />
        <Router />
        <Toaster />
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;