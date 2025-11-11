import { Bell, Search, LayoutGrid, List, HelpCircle, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedInput } from "@/components/ui/animated-input";
import { placeholderTexts } from "@/data/placeholderTexts";
import { useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { calculateTier } from "@/lib/rewardsUtils";

interface HeaderProps {
  userName: string;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  viewMode: 'grid' | 'list';
  onViewModeChange: (mode: 'grid' | 'list') => void;
}

const Header = ({ userName, searchQuery, onSearchChange, viewMode, onViewModeChange }: HeaderProps) => {
  const navigate = useNavigate();
  
  // Mock points - in real app, fetch from user data
  const doRewardPoints = 3450;
  const currentTier = calculateTier(doRewardPoints);
  
  return (
    <div className="bg-gradient-to-r from-primary to-accent text-primary-foreground p-6 rounded-2xl shadow-lg mb-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold mb-1">Hello, {userName}! 👋</h1>
          <p className="text-primary-foreground/80">Find your next opportunity</p>
        </div>
        <div className="flex gap-2 items-center">
          <Button 
            variant="ghost" 
            size="icon" 
            className="text-primary-foreground hover:bg-primary-foreground/20"
            onClick={() => navigate("/intro")}
            title="View Tutorial"
          >
            <HelpCircle className="h-6 w-6" />
          </Button>
          
          {/* Tier Status Badge */}
          <Button
            variant="ghost"
            className="text-primary-foreground hover:bg-primary-foreground/20 h-10 px-3 gap-2"
            onClick={() => navigate("/wallet")}
            title={`${currentTier.name} Tier - ${doRewardPoints.toLocaleString()} points`}
          >
            <div className="relative">
              <Trophy className="h-5 w-5" />
              <div 
                className="absolute -top-1 -right-1 h-3 w-3 rounded-full border-2 border-primary"
                style={{ 
                  background: `linear-gradient(135deg, ${currentTier.color}80, ${currentTier.color})`
                }}
              />
            </div>
            <div className="flex flex-col items-start">
              <span className="text-xs font-bold leading-none">{currentTier.name}</span>
              <span className="text-[10px] opacity-80 leading-none">{doRewardPoints.toLocaleString()} pts</span>
            </div>
          </Button>
          
          <Button variant="ghost" size="icon" className="relative text-primary-foreground hover:bg-primary-foreground/20">
            <Bell className="h-6 w-6" />
            <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
          </Button>
        </div>
      </div>
      
      <div className="flex gap-2 items-center">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <AnimatedInput
            type="text"
            placeholderTexts={placeholderTexts.general}
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-8 pr-3 py-2 h-9 bg-background border-border text-sm"
          />
        </div>
        
        <div className="flex gap-1 bg-background/90 rounded-lg p-1">
          <Button
            variant={viewMode === 'grid' ? 'default' : 'ghost'}
            size="icon"
            onClick={() => onViewModeChange('grid')}
          >
            <LayoutGrid className="h-5 w-5" />
          </Button>
          <Button
            variant={viewMode === 'list' ? 'default' : 'ghost'}
            size="icon"
            onClick={() => onViewModeChange('list')}
          >
            <List className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Header;
