import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Plus, Edit, Trash2, Printer, ChefHat } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface FoodTag {
  id: string;
  mainItem: string;
  description: string;
  remark: string;
}

const initialTags: FoodTag[] = [
  { id: "1", mainItem: "Caesar Salad", description: "Fresh romaine with parmesan cheese", remark: "Contains dairy, gluten" },
  { id: "2", mainItem: "Grilled Salmon", description: "Atlantic salmon with herbs", remark: "Gluten-free" },
  { id: "3", mainItem: "Chocolate Mousse", description: "Rich Belgian chocolate", remark: "Contains dairy, eggs" },
];

export default function FoodTagManager() {
  const { toast } = useToast();
  const [foodTags, setFoodTags] = useState<FoodTag[]>(initialTags);
  const [isAddTagOpen, setIsAddTagOpen] = useState(false);
  const [editingTag, setEditingTag] = useState<FoodTag | null>(null);
  const [isPrintPreview, setIsPrintPreview] = useState(false);

  // Form states
  const [mainItem, setMainItem] = useState("");
  const [description, setDescription] = useState("");
  const [remark, setRemark] = useState("");

  const resetForm = () => {
    setMainItem("");
    setDescription("");
    setRemark("");
    setEditingTag(null);
  };

  const handleAddTag = () => {
    if (!mainItem) {
      toast({
        title: "Missing Information",
        description: "Please enter the main item name",
        variant: "destructive",
      });
      return;
    }

    const newTag: FoodTag = {
      id: Date.now().toString(),
      mainItem,
      description,
      remark,
    };

    setFoodTags([...foodTags, newTag]);
    resetForm();
    setIsAddTagOpen(false);
    toast({
      title: "Food Tag Added",
      description: `${mainItem} has been added`,
    });
  };

  const handleUpdateTag = () => {
    if (!editingTag) return;

    const updatedTags = foodTags.map(tag =>
      tag.id === editingTag.id
        ? { ...tag, mainItem, description, remark }
        : tag
    );

    setFoodTags(updatedTags);
    resetForm();
    setIsAddTagOpen(false);
    toast({
      title: "Food Tag Updated",
      description: `${mainItem} has been updated`,
    });
  };

  const handleEditTag = (tag: FoodTag) => {
    setEditingTag(tag);
    setMainItem(tag.mainItem);
    setDescription(tag.description);
    setRemark(tag.remark);
    setIsAddTagOpen(true);
  };

  const handleDeleteTag = (id: string) => {
    setFoodTags(foodTags.filter(tag => tag.id !== id));
    toast({
      title: "Food Tag Deleted",
      description: "Food tag has been removed",
    });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between print:hidden">
        <div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <ChefHat className="h-6 w-6" />
            Food Tag Manager
          </h2>
          <p className="text-muted-foreground">Create and print food name tags</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setIsPrintPreview(!isPrintPreview)}>
            {isPrintPreview ? "Edit Mode" : "Print Preview"}
          </Button>
          <Button variant="outline" onClick={handlePrint}>
            <Printer className="h-4 w-4 mr-2" />
            Print Tags
          </Button>
          <Dialog open={isAddTagOpen} onOpenChange={(open) => {
            setIsAddTagOpen(open);
            if (!open) resetForm();
          }}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Food Tag
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>{editingTag ? "Edit Food Tag" : "Add New Food Tag"}</DialogTitle>
                <DialogDescription>
                  {editingTag ? "Update the food tag details" : "Create a new food tag for printing"}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="main-item">Title Line (Main Item) *</Label>
                  <Input
                    id="main-item"
                    value={mainItem}
                    onChange={(e) => setMainItem(e.target.value)}
                    placeholder="e.g., Caesar Salad"
                  />
                </div>
                <div>
                  <Label htmlFor="description">Subtitle Line (Description)</Label>
                  <Textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="e.g., Fresh romaine with parmesan cheese"
                    rows={2}
                  />
                </div>
                <div>
                  <Label htmlFor="remark">Remark</Label>
                  <Input
                    id="remark"
                    value={remark}
                    onChange={(e) => setRemark(e.target.value)}
                    placeholder="e.g., Contains dairy, gluten"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => {
                  setIsAddTagOpen(false);
                  resetForm();
                }}>
                  Cancel
                </Button>
                <Button onClick={editingTag ? handleUpdateTag : handleAddTag}>
                  {editingTag ? "Update Tag" : "Add Tag"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Edit Mode - List View */}
      {!isPrintPreview && (
        <Card>
          <CardHeader>
            <CardTitle>Food Tags List</CardTitle>
            <CardDescription>Manage your food tags before printing</CardDescription>
          </CardHeader>
          <CardContent>
            {foodTags.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">No food tags yet. Add one to get started!</p>
            ) : (
              <div className="space-y-3">
                {foodTags.map((tag) => (
                  <div
                    key={tag.id}
                    className="flex items-start justify-between p-4 rounded-lg border border-border hover:bg-accent/50 transition-colors"
                  >
                    <div className="flex-1">
                      <h4 className="font-bold text-lg mb-1">{tag.mainItem}</h4>
                      <p className="text-sm text-muted-foreground mb-1">{tag.description}</p>
                      {tag.remark && (
                        <p className="text-xs italic text-muted-foreground">{tag.remark}</p>
                      )}
                    </div>
                    <div className="flex gap-2 ml-4">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleEditTag(tag)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDeleteTag(tag.id)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Print Preview Mode - Printable Tags */}
      {isPrintPreview && (
        <div className="print:p-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 print:grid-cols-3 print:gap-4">
            {foodTags.map((tag) => (
              <div
                key={tag.id}
                className="food-tag-card bg-background border-2 border-border rounded-lg p-8 flex flex-col items-center justify-center text-center min-h-[250px] print:min-h-[200px] print:break-inside-avoid print:border-2 print:border-gray-800"
              >
                <h2 className="text-2xl font-bold mb-2 print:text-3xl">{tag.mainItem}</h2>
                {tag.description && (
                  <p className="text-base text-muted-foreground mb-2 print:text-lg">{tag.description}</p>
                )}
                {tag.remark && (
                  <p className="text-sm italic text-muted-foreground print:text-base">{tag.remark}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Print Styles */}
      <style>{`
        @media print {
          @page {
            size: A4;
            margin: 1cm;
          }
          
          body * {
            visibility: hidden;
          }
          
          .food-tag-card, .food-tag-card * {
            visibility: visible;
          }
          
          .food-tag-card {
            position: relative;
            page-break-inside: avoid;
            background: white !important;
            border: 2px solid #000 !important;
          }
        }
      `}</style>
    </div>
  );
}
