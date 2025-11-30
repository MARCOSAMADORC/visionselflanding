import { useState } from "react";
import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LandingPage } from "@/pages/LandingPage";
import { DashboardPage } from "@/pages/DashboardPage";
import NotFound from "@/pages/not-found";

function Router() {
  // todo: remove mock functionality - replace with real auth state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [, setLocation] = useLocation();

  const handleLogin = () => {
    setIsLoggedIn(true);
    setLocation("/dashboard");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLocation("/");
  };

  return (
    <Switch>
      <Route path="/">
        {isLoggedIn ? (
          <DashboardPage onLogout={handleLogout} />
        ) : (
          <LandingPage onLogin={handleLogin} />
        )}
      </Route>
      <Route path="/dashboard">
        {isLoggedIn ? (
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
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
