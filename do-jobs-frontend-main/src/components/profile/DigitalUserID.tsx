import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Copy, Download, Share2, CheckCircle, Shield, User, Calendar } from "lucide-react";
import { toast } from "sonner";

interface DigitalUserIDProps {
  userId: string;
  userName: string;
  memberSince: string;
  verificationStatus: "verified" | "pending" | "unverified";
  profilePicture?: string | null;
}

export const DigitalUserID = ({
  userId,
  userName,
  memberSince,
  verificationStatus,
  profilePicture,
}: DigitalUserIDProps) => {
  const [copied, setCopied] = useState(false);
  
  const profileUrl = `https://doer.app/user/${userId}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(userId);
    setCopied(true);
    toast.success("User ID copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadQR = () => {
    const svg = document.getElementById("user-qr-code");
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();

    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx?.drawImage(img, 0, 0);
      const pngFile = canvas.toDataURL("image/png");

      const downloadLink = document.createElement("a");
      downloadLink.download = `DOER-ID-${userId}.png`;
      downloadLink.href = pngFile;
      downloadLink.click();
      
      toast.success("QR code downloaded!");
    };

    img.src = "data:image/svg+xml;base64," + btoa(svgData);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "My DOER Digital ID",
          text: `Check out my DOER profile: ${userName}`,
          url: profileUrl,
        });
      } catch (err) {
        if (err instanceof Error && err.name !== 'AbortError') {
          toast.error("Failed to share");
        }
      }
    } else {
      navigator.clipboard.writeText(profileUrl);
      toast.success("Profile link copied to clipboard");
    }
  };

  const getVerificationBadge = () => {
    switch (verificationStatus) {
      case "verified":
        return (
          <Badge className="bg-green-500/20 text-green-600 dark:text-green-400 border-green-500/30">
            <CheckCircle className="h-3 w-3 mr-1" />
            Verified
          </Badge>
        );
      case "pending":
        return (
          <Badge className="bg-amber-500/20 text-amber-600 dark:text-amber-400 border-amber-500/30">
            <Shield className="h-3 w-3 mr-1" />
            Pending
          </Badge>
        );
      default:
        return (
          <Badge variant="secondary">
            <Shield className="h-3 w-3 mr-1" />
            Unverified
          </Badge>
        );
    }
  };

  return (
    <Card className="border shadow-sm">
      <CardHeader className="border-b">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl font-semibold">Digital User ID</CardTitle>
            <CardDescription>Your unique DOER identification</CardDescription>
          </div>
          {getVerificationBadge()}
        </div>
      </CardHeader>
      <CardContent className="p-8">
        <div className="max-w-md mx-auto space-y-8">
          {/* Profile Info */}
          <div className="flex items-center gap-4 pb-6 border-b">
            <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center overflow-hidden">
              {profilePicture ? (
                <img src={profilePicture} alt="Profile" className="h-full w-full object-cover" />
              ) : (
                <User className="h-8 w-8 text-muted-foreground" />
              )}
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-lg">{userName}</h3>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Calendar className="h-3 w-3" />
                <span>Member since {memberSince}</span>
              </div>
            </div>
          </div>

          {/* QR Code */}
          <div className="flex flex-col items-center justify-center py-4">
            <div className="p-6 rounded-xl bg-background border">
              <QRCodeSVG
                id="user-qr-code"
                value={profileUrl}
                size={200}
                level="H"
                includeMargin={true}
                fgColor="hsl(var(--primary))"
              />
            </div>
            <p className="text-xs text-muted-foreground mt-3 text-center">
              Scan to view profile
            </p>
          </div>

          {/* User ID Display */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="flex-1 px-4 py-3 rounded-lg bg-muted border font-mono text-sm font-medium">
                {userId}
              </div>
              <Button
                onClick={handleCopy}
                variant="ghost"
                size="icon"
                className="h-10 w-10"
              >
                {copied ? (
                  <CheckCircle className="h-4 w-4 text-green-600" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 pt-2">
            <Button
              onClick={handleDownloadQR}
              variant="ghost"
              className="flex-1"
            >
              <Download className="h-4 w-4 mr-2" />
              Download QR
            </Button>
            <Button
              onClick={handleShare}
              variant="ghost"
              className="flex-1"
            >
              <Share2 className="h-4 w-4 mr-2" />
              Share Profile
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
