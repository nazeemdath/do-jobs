import { NavLink, useLocation } from "react-router-dom";
import {
  // asdfghjjjjjjjjjjjjjjj
  LayoutDashboard,
  Users,
  Calendar,
  // aaaaaaaaaaaaaaaaaaaaaagit 
  FileText,
  UsersRound,
  ClipboardList,
  User,
  Briefcase,
  MessageSquare,
  CalendarClock,
  Car,
  Sparkles,
  UserCheck,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  useSidebar,
} from "@/components/ui/sidebar";

const navItems = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Slots", url: "/slots", icon: CalendarClock },
  { title: "Status", url: "/staff-status", icon: Users },
  { title: "Attendance", url: "/attendance", icon: Calendar },
  { title: "Transport Details", url: "/transport-details", icon: Car },
  { title: "Invoices", url: "/invoices", icon: FileText },
  { title: "Groups & Users", url: "/groups", icon: UsersRound },
  { title: "Manage", url: "/assignments", icon: ClipboardList },
  { title: "Profile", url: "/profile", icon: User },
  { title: "Full Time Jobs", url: "/full-time-jobs", icon: Briefcase },
  { title: "AI Chat", url: "/chat", icon: MessageSquare },
  { title: "DO Assist AI", url: "/do-assist", icon: Sparkles },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const location = useLocation();
  const currentPath = location.pathname;

  const isActive = (path: string) => currentPath === path;

  return (
    <Sidebar collapsible="icon" className="border-r border-border bg-sidebar" role="navigation" aria-label="Main navigation">
      <SidebarHeader className="border-b border-sidebar-border p-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary" aria-hidden="true">
            <span className="text-lg font-bold text-primary-foreground">D</span>
          </div>
          {state !== "collapsed" && (
            <div className="flex flex-col">
              <span className="text-sm font-bold text-sidebar-foreground">Do Connect</span>
              <span className="text-xs text-muted-foreground">Employer Portal</span>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu role="list">
              {navItems.map((item) => (
                <SidebarMenuItem key={item.title} role="listitem">
                  <SidebarMenuButton
                    asChild
                    isActive={isActive(item.url)}
                    tooltip={item.title}
                  >
                    <NavLink 
                      to={item.url}
                      aria-label={item.title}
                      aria-current={isActive(item.url) ? "page" : undefined}
                    >
                      <item.icon className="h-4 w-4" aria-hidden="true" />
                      <span>{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
