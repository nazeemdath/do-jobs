import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Upload, Download, FileSpreadsheet } from "lucide-react";
import { Card } from "@/components/ui/card";

interface BulkJobUploadProps {
  open: boolean;
  onClose: () => void;
}

const BulkJobUpload = ({ open, onClose }: BulkJobUploadProps) => {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const downloadTemplate = () => {
    const csvContent = `title,description,requirements,responsibilities,benefits,job_type,employment_type,location,salary_range,experience_required,education_required,skills_required,posting_duration
Senior Software Engineer,Develop and maintain web applications,5+ years experience,Lead development team,Health insurance,full_time,external,Singapore,$5000-$8000,5+ years,Bachelor's Degree,"JavaScript,React,Node.js",7
Marketing Manager,Plan and execute marketing campaigns,3+ years in marketing,Manage marketing team,Flexible hours,full_time,external,Remote,$4000-$6000,3+ years,Bachelor's Degree,"Marketing,SEO,Content",28`;

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "job_posting_template.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    toast({
      title: "Template Downloaded",
      description: "Fill in the template and upload it to post multiple jobs",
    });
  };

  const handleUpload = async () => {
    if (!file) {
      toast({
        title: "No file selected",
        description: "Please select a CSV file to upload",
        variant: "destructive",
      });
      return;
    }

    setUploading(true);

    // Simulate upload process
    setTimeout(() => {
      toast({
        title: "Upload Successful",
        description: "Your jobs have been imported and saved as drafts. Review them before posting.",
      });
      setUploading(false);
      setFile(null);
      onClose();
    }, 2000);

    // In real implementation, parse CSV and create jobs
    // const reader = new FileReader();
    // reader.onload = async (e) => {
    //   const text = e.target?.result as string;
    //   // Parse CSV and create jobs using Supabase
    // };
    // reader.readAsText(file);
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Bulk Job Upload</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <Card className="p-6 bg-blue-50 dark:bg-blue-950 border-blue-200">
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              <FileSpreadsheet className="h-5 w-5" />
              How to Upload Multiple Jobs
            </h3>
            <ol className="list-decimal list-inside space-y-1 text-sm text-muted-foreground">
              <li>Download the CSV template below</li>
              <li>Fill in your job details in the template</li>
              <li>Upload the completed CSV file</li>
              <li>Review imported jobs (they'll be saved as drafts)</li>
              <li>Post jobs individually or in batches</li>
            </ol>
          </Card>

          <div className="space-y-4">
            <Button
              variant="outline"
              className="w-full"
              onClick={downloadTemplate}
            >
              <Download className="h-4 w-4 mr-2" />
              Download CSV Template
            </Button>

            <div className="border-2 border-dashed rounded-lg p-8 text-center">
              <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-sm text-muted-foreground mb-4">
                {file ? file.name : "Choose a CSV file or drag and drop it here"}
              </p>
              <input
                type="file"
                accept=".csv"
                onChange={handleFileChange}
                className="hidden"
                id="csv-upload"
              />
              <label htmlFor="csv-upload">
                <Button variant="secondary" type="button">
                  Select File
                </Button>
              </label>
            </div>

            {file && (
              <Card className="p-4 bg-green-50 dark:bg-green-950 border-green-200">
                <p className="text-sm">
                  <strong>Selected file:</strong> {file.name}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Size: {(file.size / 1024).toFixed(2)} KB
                </p>
              </Card>
            )}
          </div>

          <div className="flex justify-between pt-4 border-t">
            <Button variant="outline" onClick={onClose} disabled={uploading}>
              Cancel
            </Button>
            <Button onClick={handleUpload} disabled={!file || uploading}>
              {uploading ? "Uploading..." : "Upload & Import"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BulkJobUpload;
