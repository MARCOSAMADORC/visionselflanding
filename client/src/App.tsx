import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/hooks/use-auth";
import { LandingPage } from "@/pages/LandingPage";
import { DashboardPage } from "@/pages/DashboardPage";
import NotFound from "@/pages/not-found";

function Router() {
  const { user, isLoading, logout } = useAuth();
  const [, setLocation] = useLocation();

  const handleLogin = () => {
    setLocation("/dashboard");
  };

  const handleLogout = async () => {
    await logout();
    setLocation("/");
  };

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <Switch>
      <Route path="/">
        {user ? (
          <DashboardPage onLogout={handleLogout} />
        ) : (
          <LandingPage onLogin={handleLogin} />
        )}
      </Route>
      <Route path="/dashboard">
        {user ? (
          <DashboardPage onLogout={handleLogout} />
        ) : (
          <LandingPage onLogin={handleLogin} />
        )}
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
