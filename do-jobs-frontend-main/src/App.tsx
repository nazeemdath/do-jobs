import { useState, useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { AuthGuard } from "./components/auth/AuthGuard";
import Navigation from "./components/Navigation";
import IntroSlides from "./components/intro/IntroSlides";
import { storage } from "./lib/storage";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import Onboarding from "./pages/Onboarding";
import ProfileRouter from "./pages/ProfileRouter";
import Calendar from "./pages/Calendar";
import Chat from "./pages/Chat";
import Wallet from "./pages/Wallet";
import Withdraw from "./pages/Withdraw";
import NotFound from "./pages/NotFound";
import FoodBeverage from "./pages/FoodBeverage";
import Retail from "./pages/Retail";
import Logistics from "./pages/Logistics";
import Cleaning from "./pages/Cleaning";
import FullTime from "./pages/FullTime";
import HotShifts from "./pages/HotShifts";
import AiSuggested from "./pages/AiSuggested";
import LocationJobs from "./pages/LocationJobs";
import EmployerJobs from "./pages/EmployerJobs";
import PersonalJobs from "./pages/PersonalJobs";
import SavedJobs from "./pages/SavedJobs";
import SubscribedJobs from "./pages/SubscribedJobs";
import RegularShifts from "./pages/RegularShifts";
import Blogs from "./pages/Blogs";
import BlogDetail from "./pages/BlogDetail";

const queryClient = new QueryClient();

const App = () => {
  const [showIntro, setShowIntro] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const hasSeenIntro = storage.hasSeenIntro();
    setShowIntro(!hasSeenIntro);
    setLoading(false);
  }, []);

  if (loading) {
    return null; // Or a loading spinner
  }

  if (showIntro) {
    return (
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <BrowserRouter>
            <IntroSlides />
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AuthProvider>
            <AppContent />
          </AuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

const AppContent = () => {
  const location = useLocation();
  const hideNavigation = location.pathname === "/intro";

  return (
    <>
      <div className={hideNavigation ? "" : "pb-16"}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/intro" element={<IntroSlides />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/onboarding" element={<AuthGuard><Onboarding /></AuthGuard>} />
          <Route path="/profile" element={<AuthGuard><ProfileRouter /></AuthGuard>} />
          <Route path="/calendar" element={<AuthGuard><Calendar /></AuthGuard>} />
          <Route path="/chat" element={<AuthGuard><Chat /></AuthGuard>} />
          <Route path="/wallet" element={<AuthGuard><Wallet /></AuthGuard>} />
          <Route path="/wallet/withdraw" element={<AuthGuard><Withdraw /></AuthGuard>} />
          <Route path="/food-beverage" element={<FoodBeverage />} />
          <Route path="/retail" element={<Retail />} />
          <Route path="/logistics" element={<Logistics />} />
          <Route path="/cleaning" element={<Cleaning />} />
          <Route path="/full-time" element={<FullTime />} />
          <Route path="/hot-shifts" element={<HotShifts />} />
          <Route path="/ai-suggested" element={<AiSuggested />} />
          <Route path="/location" element={<LocationJobs />} />
          <Route path="/employer" element={<EmployerJobs />} />
          <Route path="/personal" element={<PersonalJobs />} />
          <Route path="/saved" element={<SavedJobs />} />
          <Route path="/subscribed" element={<SubscribedJobs />} />
          <Route path="/regular" element={<RegularShifts />} />
          <Route path="/blogs" element={<Blogs />} />
          <Route path="/blog/:slug" element={<BlogDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      {!hideNavigation && <Navigation />}
    </>
  );
};

export default App;
