import { Link, useLocation } from "react-router-dom";
import { Home, User, Calendar, MessageSquare, Wallet } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/contexts/AuthContext";

const Navigation = () => {
  const location = useLocation();
  const { isAuthenticated } = useAuth();
  
  const navItems = [
    { path: "/", icon: Home, label: "Home" },
    { path: "/calendar", icon: Calendar, label: "Jobs" },
    { path: "/chat", icon: MessageSquare, label: "Chat" },
    { path: "/wallet", icon: Wallet, label: "Wallet" },
    { path: isAuthenticated ? "/profile" : "/auth", icon: User, label: isAuthenticated ? "Profile" : "Sign In" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card/80 border-t border-border backdrop-blur-xl safe-area-inset-bottom">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-around h-16 px-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex flex-col items-center justify-center gap-1 px-4 py-2 rounded-2xl transition-all duration-300 comfortable-target relative",
                  isActive 
                    ? "bg-primary text-primary-foreground shadow-lg scale-105" 
                    : "text-muted-foreground hover:bg-accent/50 hover:text-accent-foreground active:scale-95"
                )}
              >
                <Icon className={cn("h-6 w-6 transition-transform", isActive && "scale-110")} />
                <span className={cn(
                  "text-[11px] font-medium transition-all",
                  isActive ? "font-semibold" : "font-normal"
                )}>{item.label}</span>
                {isActive && (
                  <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary-foreground" />
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
