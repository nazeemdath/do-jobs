import React from "react";
import { Link } from "react-router-dom";
import { Briefcase } from "lucide-react";

interface AuthLayoutProps {
  children: React.ReactNode;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex flex-col">
      {/* Header */}
      <header className="p-4 sm:p-6">
        <Link to="/" className="flex items-center gap-2 w-fit">
          <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center">
            <Briefcase className="h-6 w-6 text-primary-foreground" />
          </div>
          <span className="text-2xl font-bold">DO Jobs</span>
        </Link>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-md">{children}</div>
      </main>

      {/* Footer */}
      <footer className="p-4 sm:p-6 text-center text-sm text-muted-foreground">
        <p>
          © 2024 DO Jobs. All rights reserved.{" "}
          <Link to="/terms" className="text-primary hover:underline">
            Terms
          </Link>{" "}
          ·{" "}
          <Link to="/privacy" className="text-primary hover:underline">
            Privacy
          </Link>
        </p>
      </footer>
    </div>
  );
};
