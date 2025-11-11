import React, { useState } from "react";
import { Upload, File, X, CheckCircle, AlertCircle, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

type DocumentStatus = "none" | "uploaded" | "pending" | "verified" | "expired";

interface DocumentUploadCardProps {
  label: string;
  description?: string;
  accept?: string;
  required?: boolean;
  status?: DocumentStatus;
  fileName?: string;
  expiryDate?: string;
  onUpload?: (file: File) => void;
  onRemove?: () => void;
}

export const DocumentUploadCard: React.FC<DocumentUploadCardProps> = ({
  label,
  description,
  accept = ".pdf,.jpg,.jpeg,.png",
  required = false,
  status = "none",
  fileName,
  expiryDate,
  onUpload,
  onRemove,
}) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  const handleFileUpload = (file: File) => {
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      toast.error("File size must be less than 5MB");
      return;
    }

    onUpload?.(file);
    toast.success(`${file.name} uploaded successfully`);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  const getStatusBadge = () => {
    const statusConfig = {
      none: { icon: null, label: null, color: "" },
      uploaded: { icon: File, label: "Uploaded", color: "bg-blue-600 text-white" },
      pending: { icon: Clock, label: "Pending Review", color: "bg-yellow-600 text-white" },
      verified: { icon: CheckCircle, label: "Verified", color: "bg-green-600 text-white" },
      expired: { icon: AlertCircle, label: "Expired", color: "bg-red-600 text-white" },
    };

    const config = statusConfig[status];
    if (!config.icon || !config.label) return null;

    const Icon = config.icon;
    return (
      <Badge className={cn("text-xs", config.color)}>
        <Icon className="h-3 w-3 mr-1" />
        {config.label}
      </Badge>
    );
  };

  const checkExpiry = () => {
    if (!expiryDate) return null;
    
    const expiry = new Date(expiryDate);
    const today = new Date();
    const thirtyDaysLater = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000);

    if (expiry < today) {
      return <span className="text-xs text-red-600 font-medium">Expired</span>;
    } else if (expiry < thirtyDaysLater) {
      return <span className="text-xs text-orange-600 font-medium">Expires soon</span>;
    } else {
      return <span className="text-xs text-muted-foreground">Valid until {expiry.toLocaleDateString()}</span>;
    }
  };

  return (
    <Card>
      <CardContent className="p-4 space-y-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <Label className="font-semibold flex items-center gap-2">
              {label}
              {required && <span className="text-destructive">*</span>}
            </Label>
            {description && (
              <p className="text-xs text-muted-foreground mt-1">{description}</p>
            )}
          </div>
          {getStatusBadge()}
        </div>

        {status === "none" || !fileName ? (
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={cn(
              "border-2 border-dashed rounded-lg p-6 transition-colors cursor-pointer",
              isDragging
                ? "border-primary bg-primary/5"
                : "border-border hover:border-primary/50 hover:bg-accent/50"
            )}
          >
            <label className="flex flex-col items-center gap-2 cursor-pointer">
              <Upload className="h-8 w-8 text-muted-foreground" />
              <div className="text-center">
                <p className="text-sm font-medium">Drop your file here or click to browse</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Accepted formats: PDF, JPG, PNG (Max 5MB)
                </p>
              </div>
              <input
                type="file"
                accept={accept}
                onChange={handleInputChange}
                className="hidden"
              />
            </label>
          </div>
        ) : (
          <div className="border rounded-lg p-4 bg-muted/30">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <File className="h-8 w-8 text-primary flex-shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium truncate">{fileName}</p>
                  {checkExpiry()}
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 flex-shrink-0"
                onClick={onRemove}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
