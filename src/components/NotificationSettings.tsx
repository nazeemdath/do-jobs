import { useState } from "react";
import { Settings, BellOff, Mail, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

interface NotificationPreferences {
  invoice: {
    muted: boolean;
    pushEmail: boolean;
    pushWhatsApp: boolean;
  };
  job: {
    muted: boolean;
    pushEmail: boolean;
    pushWhatsApp: boolean;
  };
  status: {
    muted: boolean;
    pushEmail: boolean;
    pushWhatsApp: boolean;
  };
  slot: {
    muted: boolean;
    pushEmail: boolean;
    pushWhatsApp: boolean;
  };
}

const defaultPreferences: NotificationPreferences = {
  invoice: { muted: false, pushEmail: true, pushWhatsApp: false },
  job: { muted: false, pushEmail: true, pushWhatsApp: true },
  status: { muted: false, pushEmail: false, pushWhatsApp: true },
  slot: { muted: false, pushEmail: true, pushWhatsApp: true },
};

const typeLabels = {
  invoice: "Invoice Notifications",
  job: "Full-Time Job Notifications",
  status: "DOER Status Updates",
  slot: "Slot & Assignment Notifications",
};

export default function NotificationSettings() {
  const [preferences, setPreferences] = useState<NotificationPreferences>(defaultPreferences);
  const [open, setOpen] = useState(false);

  const updatePreference = (
    type: keyof NotificationPreferences,
    setting: keyof NotificationPreferences["invoice"],
    value: boolean
  ) => {
    setPreferences(prev => ({
      ...prev,
      [type]: {
        ...prev[type],
        [setting]: value,
      },
    }));
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm">
          <Settings className="h-4 w-4 mr-1" />
          Settings
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Notification Preferences</DialogTitle>
          <DialogDescription>
            Manage how you receive notifications for different categories
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {(Object.keys(preferences) as Array<keyof NotificationPreferences>).map((type) => (
            <div key={type} className="space-y-4">
              <h3 className="font-semibold text-base">{typeLabels[type]}</h3>
              
              <div className="grid gap-4 pl-4">
                <div className="flex items-center justify-between space-x-4">
                  <div className="flex items-center space-x-2">
                    <BellOff className="h-4 w-4 text-muted-foreground" />
                    <Label htmlFor={`${type}-mute`} className="cursor-pointer">
                      Mute all {type} notifications
                    </Label>
                  </div>
                  <Switch
                    id={`${type}-mute`}
                    checked={preferences[type].muted}
                    onCheckedChange={(checked) => updatePreference(type, "muted", checked)}
                  />
                </div>

                <div className="flex items-center justify-between space-x-4">
                  <div className="flex items-center space-x-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <Label htmlFor={`${type}-email`} className="cursor-pointer">
                      Send to Email
                    </Label>
                  </div>
                  <Switch
                    id={`${type}-email`}
                    checked={preferences[type].pushEmail}
                    onCheckedChange={(checked) => updatePreference(type, "pushEmail", checked)}
                    disabled={preferences[type].muted}
                  />
                </div>

                <div className="flex items-center justify-between space-x-4">
                  <div className="flex items-center space-x-2">
                    <MessageSquare className="h-4 w-4 text-muted-foreground" />
                    <Label htmlFor={`${type}-whatsapp`} className="cursor-pointer">
                      Send to WhatsApp
                    </Label>
                  </div>
                  <Switch
                    id={`${type}-whatsapp`}
                    checked={preferences[type].pushWhatsApp}
                    onCheckedChange={(checked) => updatePreference(type, "pushWhatsApp", checked)}
                    disabled={preferences[type].muted}
                  />
                </div>
              </div>

              <Separator />
            </div>
          ))}
        </div>

        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={() => setOpen(false)}>
            Save Preferences
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
