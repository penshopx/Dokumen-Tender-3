import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider, useQuery } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/use-auth";
import LandingPage from "@/pages/LandingPage";
import Dashboard from "@/pages/Dashboard";
import ProfileSetup from "@/pages/ProfileSetup";
import Opportunities from "@/pages/Opportunities";
import Marketplace from "@/pages/Marketplace";
import TenderGenerator from "@/pages/TenderGenerator";
import ProjectDashboard from "@/pages/ProjectDashboard";
import FinancialModule from "@/pages/FinancialModule";
import EquipmentRental from "@/pages/EquipmentRental";
import AIChat from "@/pages/AIChat";
import Analytics from "@/pages/Analytics";
import DocumentVerification from "@/pages/DocumentVerification";
import AgentHub from "@/pages/AgentHub";
import OSSRBAPage from "@/pages/OSSRBAPage";
import SBUPage from "@/pages/SBUPage";
import SKKPage from "@/pages/SKKPage";
import ISOSMKPage from "@/pages/ISOSMKPage";
import LegalitasPage from "@/pages/LegalitasPage";
import ProyekPage from "@/pages/ProyekPage";
import MiniAppsPage from "@/pages/MiniAppsPage";
import DocGeneratorPage from "@/pages/DocGeneratorPage";
import NotFound from "@/pages/not-found";
import { FloatingChatButton } from "@/components/FloatingChatButton";
import { Chatbot } from "@/components/Chatbot";
import { ServiceNav } from "@/components/ServiceNav";
import { PWAInstallPrompt } from "@/components/PWAInstallPrompt";
import type { UserProfile } from "@shared/schema";

function AuthenticatedRouter() {
  const { user, isLoading: authLoading } = useAuth();
  
  const { data: profile, isLoading: profileLoading } = useQuery<UserProfile | null>({
    queryKey: ["/api/profile"],
    enabled: !!user,
  });

  if (authLoading || (user && profileLoading)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (user) {
    if (!profile) {
      return (
        <Switch>
          <Route path="/" component={ProfileSetup} />
          <Route path="/setup" component={ProfileSetup} />
          <Route path="/ai-chat" component={AIChat} />
          <Route component={ProfileSetup} />
        </Switch>
      );
    }
    
    return (
      <Switch>
        <Route path="/" component={Dashboard} />
        <Route path="/setup" component={ProfileSetup} />
        <Route path="/opportunities" component={Opportunities} />
        <Route path="/marketplace" component={Marketplace} />
        <Route path="/tender-generator" component={TenderGenerator} />
        <Route path="/projects" component={ProjectDashboard} />
        <Route path="/financial" component={FinancialModule} />
        <Route path="/equipment" component={EquipmentRental} />
        <Route path="/ai-chat" component={AIChat} />
        <Route path="/agent-hub" component={AgentHub} />
        <Route path="/oss-rba" component={OSSRBAPage} />
        <Route path="/sbu" component={SBUPage} />
        <Route path="/skk" component={SKKPage} />
        <Route path="/iso-smk3" component={ISOSMKPage} />
        <Route path="/legalitas" component={LegalitasPage} />
        <Route path="/proyek" component={ProyekPage} />
        <Route path="/mini-apps" component={MiniAppsPage} />
        <Route path="/doc-generator" component={DocGeneratorPage} />
        <Route path="/analytics" component={Analytics} />
        <Route path="/verify" component={DocumentVerification} />
        <Route component={NotFound} />
      </Switch>
    );
  }

  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route path="/ai-chat" component={AIChat} />
      <Route path="/agent-hub" component={AgentHub} />
      <Route path="/oss-rba" component={OSSRBAPage} />
      <Route path="/sbu" component={SBUPage} />
      <Route path="/skk" component={SKKPage} />
      <Route path="/iso-smk3" component={ISOSMKPage} />
      <Route path="/legalitas" component={LegalitasPage} />
      <Route path="/proyek" component={ProyekPage} />
      <Route path="/mini-apps" component={MiniAppsPage} />
      <Route path="/doc-generator" component={DocGeneratorPage} />
      <Route path="/verify" component={DocumentVerification} />
      <Route component={NotFound} />
    </Switch>
  );
}

function AppInner() {
  const { user } = useAuth();
  return (
    <>
      <Toaster />
      <AuthenticatedRouter />
      {user && <ServiceNav />}
      <FloatingChatButton />
      <Chatbot />
      <PWAInstallPrompt />
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AppInner />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
