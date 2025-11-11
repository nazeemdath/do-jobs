import { MapPin, DollarSign, Calendar, Bookmark, Briefcase, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Assignment } from "@/types/assignment";
import { ServiceCategoryIcon } from "./ServiceCategoryIcon";
import { ContractStatusBadge } from "./ContractStatusBadge";
import { toast } from "sonner";

interface AssignmentCardProps {
  assignment: Assignment;
  onClick: () => void;
  viewMode?: 'grid' | 'list';
  isSaved?: boolean;
  onToggleSave?: () => void;
}

const AssignmentCard = ({ assignment, onClick, viewMode = 'grid', isSaved, onToggleSave }: AssignmentCardProps) => {
  const handleSaveClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleSave?.();
    toast.success(isSaved ? "Removed from saved" : "Saved successfully");
  };

  const vacancyWarning = assignment.vacancies <= 1;

  if (viewMode === 'list') {
    return (
      <Card 
        className="cursor-pointer hover:shadow-lg transition-all duration-300 border-border overflow-hidden group"
        onClick={onClick}
      >
        <CardContent className="p-0">
          <div className="flex gap-4">
            <div className="w-48 h-32 relative overflow-hidden flex-shrink-0">
              <img 
                src={assignment.imageUrl} 
                alt={assignment.clientName}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
            </div>
            <div className="flex-1 p-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-semibold text-lg text-card-foreground group-hover:text-primary transition-colors">
                    {assignment.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">{assignment.clientName}</p>
                </div>
                <ContractStatusBadge status={assignment.status} />
              </div>
              
              <div className="grid grid-cols-4 gap-3 text-sm">
                <div className="flex items-center gap-1 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{assignment.location.split(',')[0]}</span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <DollarSign className="h-4 w-4" />
                  <span className="font-semibold text-primary">
                    ${assignment.contractValue.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>{new Date(assignment.startDate).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>{assignment.duration}</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card 
      className="cursor-pointer hover:shadow-lg transition-all duration-300 border-border overflow-hidden group active:scale-[0.98] rounded-2xl"
      onClick={onClick}
      style={{ boxShadow: 'var(--shadow-card)' }}
    >
      <div className="relative h-36 overflow-hidden">
        <img 
          src={assignment.imageUrl} 
          alt={assignment.clientName}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        
        {assignment.urgent && (
          <Badge className="absolute top-3 left-3 bg-red-600 hover:bg-red-700 text-white">
            Urgent
          </Badge>
        )}
        
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-3 right-3 h-9 w-9 bg-background/90 backdrop-blur-md hover:bg-background touch-target rounded-full shadow-md"
          onClick={handleSaveClick}
        >
          <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-primary text-primary' : 'text-foreground'}`} />
        </Button>
      </div>
      
      <CardContent className="p-4 space-y-2">
        <div className="space-y-1">
          <div className="flex items-start gap-2">
            <div className="mt-0.5">
              <ServiceCategoryIcon category={assignment.category} className="h-4 w-4 text-primary" />
            </div>
            <h3 className="font-bold text-sm leading-tight text-card-foreground group-hover:text-primary transition-colors line-clamp-2 flex-1">
              {assignment.title}
            </h3>
          </div>
          <p className="text-muted-foreground text-xs font-medium">{assignment.clientName}</p>
          <p className="text-muted-foreground text-xs line-clamp-1">{assignment.location.split(',')[0]}</p>
        </div>
        
        <div className="space-y-2 pt-1">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <MapPin className="h-3.5 w-3.5 flex-shrink-0" />
            <span className="line-clamp-1">{assignment.location}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs">
            <DollarSign className="h-3.5 w-3.5 text-primary flex-shrink-0" />
            <span className="font-bold text-primary text-sm">
              ${assignment.payAmount.toLocaleString()}
              {assignment.payType === 'hourly' ? '/hr' : ''}
            </span>
            <span className="text-muted-foreground">• ${assignment.contractValue.toLocaleString()} total</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Calendar className="h-3.5 w-3.5 flex-shrink-0" />
            <span>{new Date(assignment.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Briefcase className="h-3.5 w-3.5 flex-shrink-0" />
            <span>{assignment.duration}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-border">
          <span className="font-bold text-base text-foreground">${assignment.contractValue.toLocaleString()}</span>
          <Badge
            variant={vacancyWarning ? "destructive" : "secondary"}
            className="h-6 text-xs px-2.5 font-semibold"
          >
            {vacancyWarning ? "Last" : assignment.vacancies} spot{assignment.vacancies !== 1 ? 's' : ''}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
};

export default AssignmentCard;
