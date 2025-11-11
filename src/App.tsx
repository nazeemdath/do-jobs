import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import IntroSlides from "./pages/IntroSlides";
import Login from "./pages/EnhancedLogin";
import DemoRequest from "./pages/DemoRequest";
import SignUp from "./pages/SignUp";
import ForgotPassword from "./pages/ForgotPassword";
import Dashboard from "./pages/EnhancedDashboard";
import DOAssist from "./pages/DOAssist";
import Slots from "./pages/Slots";
import StaffStatus from "./pages/StaffStatus";
import Attendance from "./pages/AttendanceNew";
import TransportDetails from "./pages/TransportDetails";
import Invoices from "./pages/NewInvoices";
import GroupsUsers from "./pages/NewGroupsUsers";
import Manage from "./pages/NewManage";
import Profile from "./pages/EnhancedProfile";
import FullTimeJobs from "./pages/FullTimeJobs";
import AIChat from "./pages/AIChat";

import DashboardLayout from "./components/DashboardLayout";
import NotFound from "./pages/NotFound";
import { ErrorBoundary } from "./components/ErrorBoundary";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
});

const App = () => (
  <ErrorBoundary>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<IntroSlides />} />
          <Route path="/login" element={<Login />} />
          <Route path="/demo-request" element={<DemoRequest />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route
              path="/dashboard"
              element={
                <DashboardLayout>
                  <ErrorBoundary>
                    <Dashboard />
                  </ErrorBoundary>
                </DashboardLayout>
              }
            />
            <Route
              path="/do-assist"
              element={
                <DashboardLayout>
                  <ErrorBoundary>
                    <DOAssist />
                  </ErrorBoundary>
                </DashboardLayout>
              }
            />
            <Route
              path="/slots"
              element={
                <DashboardLayout>
                  <ErrorBoundary>
                    <Slots />
                  </ErrorBoundary>
                </DashboardLayout>
              }
            />
            <Route
              path="/staff-status"
              element={
                <DashboardLayout>
                  <ErrorBoundary>
                    <StaffStatus />
                  </ErrorBoundary>
                </DashboardLayout>
              }
            />
            <Route
              path="/attendance"
              element={
                <DashboardLayout>
                  <ErrorBoundary>
                    <Attendance />
                  </ErrorBoundary>
                </DashboardLayout>
              }
            />
            <Route
              path="/transport-details"
              element={
                <DashboardLayout>
                  <ErrorBoundary>
                    <TransportDetails />
                  </ErrorBoundary>
                </DashboardLayout>
              }
            />
            <Route
              path="/invoices"
              element={
                <DashboardLayout>
                  <ErrorBoundary>
                    <Invoices />
                  </ErrorBoundary>
                </DashboardLayout>
              }
            />
            <Route
              path="/groups"
              element={
                <DashboardLayout>
                  <ErrorBoundary>
                    <GroupsUsers />
                  </ErrorBoundary>
                </DashboardLayout>
              }
            />
            <Route
              path="/assignments"
              element={
                <DashboardLayout>
                  <ErrorBoundary>
                    <Manage />
                  </ErrorBoundary>
                </DashboardLayout>
              }
            />
            <Route
              path="/profile"
              element={
                <DashboardLayout>
                  <ErrorBoundary>
                    <Profile />
                  </ErrorBoundary>
                </DashboardLayout>
              }
            />
            <Route
              path="/full-time-jobs"
              element={
                <DashboardLayout>
                  <ErrorBoundary>
                    <FullTimeJobs />
                  </ErrorBoundary>
                </DashboardLayout>
              }
            />
            <Route
              path="/chat"
              element={
                <DashboardLayout>
                  <ErrorBoundary>
                    <AIChat />
                  </ErrorBoundary>
                </DashboardLayout>
              }
            />
            
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </ErrorBoundary>
);

export default App;
