import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Building2, Upload, Plus, X, Save } from "lucide-react";

const EmployerBranding = () => {
  const { toast } = useToast();
  const [saving, setSaving] = useState(false);
  const [perkInput, setPerkInput] = useState("");
  const [valueInput, setValueInput] = useState("");

  const [brandingData, setBrandingData] = useState({
    company_name: "",
    logo_url: "",
    banner_url: "",
    culture_video_url: "",
    about_company: "",
    company_size: "",
    industry: "",
    founded_year: "",
    website: "",
    perks: [] as string[],
    values: [] as string[],
    social_links: {
      linkedin: "",
      facebook: "",
      twitter: "",
      instagram: "",
    },
  });

  const handleAddPerk = () => {
    if (perkInput.trim() && !brandingData.perks.includes(perkInput.trim())) {
      setBrandingData({
        ...brandingData,
        perks: [...brandingData.perks, perkInput.trim()],
      });
      setPerkInput("");
    }
  };

  const handleRemovePerk = (perk: string) => {
    setBrandingData({
      ...brandingData,
      perks: brandingData.perks.filter((p) => p !== perk),
    });
  };

  const handleAddValue = () => {
    if (valueInput.trim() && !brandingData.values.includes(valueInput.trim())) {
      setBrandingData({
        ...brandingData,
        values: [...brandingData.values, valueInput.trim()],
      });
      setValueInput("");
    }
  };

  const handleRemoveValue = (value: string) => {
    setBrandingData({
      ...brandingData,
      values: brandingData.values.filter((v) => v !== value),
    });
  };

  const handleSave = async () => {
    setSaving(true);

    // Simulate save
    setTimeout(() => {
      toast({
        title: "Company Profile Saved",
        description: "Your employer branding page has been updated",
      });
      setSaving(false);
    }, 1000);

    // In real implementation, save to Supabase
  };

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <Building2 className="h-6 w-6" />
          <div>
            <h2 className="text-2xl font-bold">Company Branding</h2>
            <p className="text-muted-foreground">
              Create an attractive company profile to attract top talent
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Basic Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Basic Information</h3>
            
            <div className="space-y-2">
              <Label>Company Name *</Label>
              <Input
                value={brandingData.company_name}
                onChange={(e) =>
                  setBrandingData({ ...brandingData, company_name: e.target.value })
                }
                placeholder="Your Company Name"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Industry</Label>
                <Input
                  value={brandingData.industry}
                  onChange={(e) =>
                    setBrandingData({ ...brandingData, industry: e.target.value })
                  }
                  placeholder="e.g., Technology, Healthcare"
                />
              </div>

              <div className="space-y-2">
                <Label>Company Size</Label>
                <Input
                  value={brandingData.company_size}
                  onChange={(e) =>
                    setBrandingData({ ...brandingData, company_size: e.target.value })
                  }
                  placeholder="e.g., 50-200 employees"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Founded Year</Label>
                <Input
                  type="number"
                  value={brandingData.founded_year}
                  onChange={(e) =>
                    setBrandingData({ ...brandingData, founded_year: e.target.value })
                  }
                  placeholder="2020"
                />
              </div>

              <div className="space-y-2">
                <Label>Website</Label>
                <Input
                  value={brandingData.website}
                  onChange={(e) =>
                    setBrandingData({ ...brandingData, website: e.target.value })
                  }
                  placeholder="https://www.yourcompany.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>About Company</Label>
              <Textarea
                value={brandingData.about_company}
                onChange={(e) =>
                  setBrandingData({ ...brandingData, about_company: e.target.value })
                }
                placeholder="Tell candidates about your company, mission, and culture..."
                rows={5}
              />
            </div>
          </div>

          {/* Media */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Media & Branding</h3>
            
            <div className="space-y-2">
              <Label>Company Logo URL</Label>
              <div className="flex gap-2">
                <Input
                  value={brandingData.logo_url}
                  onChange={(e) =>
                    setBrandingData({ ...brandingData, logo_url: e.target.value })
                  }
                  placeholder="https://..."
                />
                <Button variant="outline">
                  <Upload className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Banner Image URL</Label>
              <div className="flex gap-2">
                <Input
                  value={brandingData.banner_url}
                  onChange={(e) =>
                    setBrandingData({ ...brandingData, banner_url: e.target.value })
                  }
                  placeholder="https://..."
                />
                <Button variant="outline">
                  <Upload className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Culture Video URL (YouTube, Vimeo, etc.)</Label>
              <Input
                value={brandingData.culture_video_url}
                onChange={(e) =>
                  setBrandingData({ ...brandingData, culture_video_url: e.target.value })
                }
                placeholder="https://youtube.com/..."
              />
            </div>
          </div>

          {/* Perks & Benefits */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Perks & Benefits</h3>
            
            <div className="space-y-2">
              <Label>Add Perk</Label>
              <div className="flex gap-2">
                <Input
                  value={perkInput}
                  onChange={(e) => setPerkInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleAddPerk()}
                  placeholder="e.g., Flexible working hours"
                />
                <Button type="button" onClick={handleAddPerk}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {brandingData.perks.map((perk) => (
                <Badge key={perk} variant="secondary" className="gap-1">
                  {perk}
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => handleRemovePerk(perk)}
                  />
                </Badge>
              ))}
            </div>
          </div>

          {/* Company Values */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Company Values</h3>
            
            <div className="space-y-2">
              <Label>Add Value</Label>
              <div className="flex gap-2">
                <Input
                  value={valueInput}
                  onChange={(e) => setValueInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleAddValue()}
                  placeholder="e.g., Innovation, Integrity"
                />
                <Button type="button" onClick={handleAddValue}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {brandingData.values.map((value) => (
                <Badge key={value} variant="secondary" className="gap-1">
                  {value}
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => handleRemoveValue(value)}
                  />
                </Badge>
              ))}
            </div>
          </div>

          {/* Social Media Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Social Media</h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>LinkedIn</Label>
                <Input
                  value={brandingData.social_links.linkedin}
                  onChange={(e) =>
                    setBrandingData({
                      ...brandingData,
                      social_links: {
                        ...brandingData.social_links,
                        linkedin: e.target.value,
                      },
                    })
                  }
                  placeholder="https://linkedin.com/company/..."
                />
              </div>

              <div className="space-y-2">
                <Label>Facebook</Label>
                <Input
                  value={brandingData.social_links.facebook}
                  onChange={(e) =>
                    setBrandingData({
                      ...brandingData,
                      social_links: {
                        ...brandingData.social_links,
                        facebook: e.target.value,
                      },
                    })
                  }
                  placeholder="https://facebook.com/..."
                />
              </div>

              <div className="space-y-2">
                <Label>Twitter</Label>
                <Input
                  value={brandingData.social_links.twitter}
                  onChange={(e) =>
                    setBrandingData({
                      ...brandingData,
                      social_links: {
                        ...brandingData.social_links,
                        twitter: e.target.value,
                      },
                    })
                  }
                  placeholder="https://twitter.com/..."
                />
              </div>

              <div className="space-y-2">
                <Label>Instagram</Label>
                <Input
                  value={brandingData.social_links.instagram}
                  onChange={(e) =>
                    setBrandingData({
                      ...brandingData,
                      social_links: {
                        ...brandingData.social_links,
                        instagram: e.target.value,
                      },
                    })
                  }
                  placeholder="https://instagram.com/..."
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t">
            <Button onClick={handleSave} disabled={saving}>
              <Save className="h-4 w-4 mr-2" />
              {saving ? "Saving..." : "Save Company Profile"}
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default EmployerBranding;
