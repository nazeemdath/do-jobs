import { useState } from "react";
import { Briefcase, MessageSquare, Calendar, Wallet as WalletIcon, User } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import JobMarketplace from "@/components/do-jobs/JobMarketplace";
import JobAIChat from "@/components/do-jobs/JobAIChat";
import JobsCalendar from "@/components/do-jobs/JobsCalendar";
import Wallet from "@/components/do-jobs/Wallet";
import UserProfile from "@/components/do-jobs/UserProfile";

export default function DOJobs() {
  const [activeTab, setActiveTab] = useState("jobs");

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-background to-purple-50/30">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-gradient-to-r from-purple-600 via-purple-500 to-purple-600 text-white shadow-xl">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-1">Hello Dev</h1>
              <p className="text-sm text-purple-100">Find your perfect job today</p>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                className="h-12 w-12 rounded-2xl bg-white/20 hover:bg-white/30 text-white"
              >
                <Badge className="h-2 w-2 rounded-full bg-red-500 absolute top-2 right-2" />
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-6 w-6"
                >
                  <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                  <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
                </svg>
              </Button>
              <Card className="bg-white/20 backdrop-blur-sm border-white/30 rounded-2xl">
                <CardContent className="p-3 flex items-center gap-3">
                  <WalletIcon className="h-5 w-5 text-white" />
                  <div>
                    <p className="text-xs text-purple-100">Balance</p>
                    <p className="text-lg font-bold text-white">$560.00</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8 bg-gradient-to-br from-purple-50/50 via-white to-purple-50/30 min-h-screen">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-8 h-auto p-2 bg-white rounded-3xl shadow-lg border-0">
            <TabsTrigger
              value="jobs"
              className="flex flex-col items-center gap-2 py-4 rounded-2xl data-[state=active]:bg-gradient-to-br data-[state=active]:from-purple-600 data-[state=active]:to-purple-700 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all"
            >
              <Briefcase className="h-5 w-5" />
              <span className="text-xs font-semibold">Browse Jobs</span>
            </TabsTrigger>
            <TabsTrigger
              value="chat"
              className="flex flex-col items-center gap-2 py-4 rounded-2xl data-[state=active]:bg-gradient-to-br data-[state=active]:from-purple-600 data-[state=active]:to-purple-700 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all"
            >
              <MessageSquare className="h-5 w-5" />
              <span className="text-xs font-semibold">AI Assistant</span>
            </TabsTrigger>
            <TabsTrigger
              value="my-jobs"
              className="flex flex-col items-center gap-2 py-4 rounded-2xl data-[state=active]:bg-gradient-to-br data-[state=active]:from-purple-600 data-[state=active]:to-purple-700 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all"
            >
              <Calendar className="h-5 w-5" />
              <span className="text-xs font-semibold">Jobs</span>
            </TabsTrigger>
            <TabsTrigger
              value="wallet"
              className="flex flex-col items-center gap-2 py-4 rounded-2xl data-[state=active]:bg-gradient-to-br data-[state=active]:from-purple-600 data-[state=active]:to-purple-700 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all"
            >
              <WalletIcon className="h-5 w-5" />
              <span className="text-xs font-semibold">Wallet</span>
            </TabsTrigger>
            <TabsTrigger
              value="profile"
              className="flex flex-col items-center gap-2 py-4 rounded-2xl data-[state=active]:bg-gradient-to-br data-[state=active]:from-purple-600 data-[state=active]:to-purple-700 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all"
            >
              <User className="h-5 w-5" />
              <span className="text-xs font-semibold">Profile</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="jobs" className="mt-0">
            <JobMarketplace />
          </TabsContent>

          <TabsContent value="chat" className="mt-0">
            <JobAIChat />
          </TabsContent>

          <TabsContent value="my-jobs" className="mt-0">
            <JobsCalendar />
          </TabsContent>

          <TabsContent value="wallet" className="mt-0">
            <Wallet />
          </TabsContent>

          <TabsContent value="profile" className="mt-0">
            <UserProfile />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
