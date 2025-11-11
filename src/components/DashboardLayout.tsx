import { useState } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Bell, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import NotificationPanel from "@/components/NotificationPanel";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [notificationOpen, setNotificationOpen] = useState(false);
  const unreadCount = 5; // This would come from your notification state

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full" role="application">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <header 
            className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-4 border-b border-border bg-background px-4 sm:px-6"
            role="banner"
          >
            <SidebarTrigger className="shrink-0" aria-label="Toggle sidebar" />
            <div className="flex flex-1 items-center gap-4 min-w-0">
              <div className="relative w-full max-w-md">
                <Search 
                  className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground pointer-events-none" 
                  aria-hidden="true" 
                />
                <Input
                  placeholder="Search DOER, shifts, invoices..."
                  className="pl-9 w-full"
                  aria-label="Search DOER, shifts, or invoices"
                  role="searchbox"
                />
              </div>
            </div>
            <Button 
              variant="outline" 
              size="icon" 
              className="shrink-0 relative"
              onClick={() => setNotificationOpen(true)}
              aria-label={`Notifications${unreadCount > 0 ? ` (${unreadCount} unread)` : ''}`}
            >
              <Bell className="h-4 w-4" aria-hidden="true" />
              {unreadCount > 0 && (
                <Badge 
                  variant="destructive" 
                  className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-xs"
                  aria-label={`${unreadCount} unread notifications`}
                >
                  {unreadCount}
                </Badge>
              )}
            </Button>
          </header>
          <main className="flex-1 overflow-auto p-4 sm:p-6" role="main">
            {children}
          </main>
        </div>
      </div>
      <NotificationPanel open={notificationOpen} onOpenChange={setNotificationOpen} />
    </SidebarProvider>
  );
}
