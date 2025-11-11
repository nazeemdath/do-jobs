import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Search, Plus, Edit, Trash2, Package, Download, PlusCircle, MinusCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface InventoryItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  location: string;
  lastUpdated: string;
}

interface InventoryTransaction {
  id: string;
  itemId: string;
  type: "added" | "used";
  quantity: number;
  date: string;
  notes: string;
}

const mockInventoryData: InventoryItem[] = [
  {
    id: "1",
    name: "Safety Vests",
    category: "Safety Equipment",
    quantity: 45,
    unit: "pieces",
    location: "Warehouse A",
    lastUpdated: "2025-01-15",
  },
  {
    id: "2",
    name: "Hard Hats",
    category: "Safety Equipment",
    quantity: 12,
    unit: "pieces",
    location: "Warehouse A",
    lastUpdated: "2025-01-18",
  },
  {
    id: "3",
    name: "First Aid Kits",
    category: "Medical Supplies",
    quantity: 8,
    unit: "kits",
    location: "Office Storage",
    lastUpdated: "2025-01-10",
  },
  {
    id: "4",
    name: "Communication Radios",
    category: "Electronics",
    quantity: 25,
    unit: "units",
    location: "Equipment Room",
    lastUpdated: "2025-01-20",
  },
  {
    id: "5",
    name: "Flashlights",
    category: "Electronics",
    quantity: 32,
    unit: "pieces",
    location: "Equipment Room",
    lastUpdated: "2025-01-19",
  },
  {
    id: "6",
    name: "Batteries (AA)",
    category: "Supplies",
    quantity: 150,
    unit: "pieces",
    location: "Office Storage",
    lastUpdated: "2025-01-21",
  },
  {
    id: "7",
    name: "Hand Sanitizer",
    category: "Medical Supplies",
    quantity: 5,
    unit: "bottles",
    location: "Office Storage",
    lastUpdated: "2025-01-12",
  },
  {
    id: "8",
    name: "Gloves (Pairs)",
    category: "Safety Equipment",
    quantity: 60,
    unit: "pairs",
    location: "Warehouse A",
    lastUpdated: "2025-01-22",
  },
];

const categories = ["Safety Equipment", "Medical Supplies", "Electronics", "Supplies", "Other"];
const locations = ["Warehouse A", "Warehouse B", "Office Storage", "Equipment Room"];

export default function InventoryManagement() {
  const [inventory, setInventory] = useState<InventoryItem[]>(mockInventoryData);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);
  const [transactionItem, setTransactionItem] = useState<InventoryItem | null>(null);
  const [transactionType, setTransactionType] = useState<"added" | "used">("added");
  const { toast } = useToast();

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    quantity: "",
    unit: "",
    location: "",
  });

  const [transactionData, setTransactionData] = useState({
    quantity: "",
    notes: "",
  });

  const filteredInventory = inventory.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === "all" || item.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const totalItems = inventory.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddItem = () => {
    if (!formData.name || !formData.category || !formData.quantity) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    const newItem: InventoryItem = {
      id: Date.now().toString(),
      name: formData.name,
      category: formData.category,
      quantity: parseInt(formData.quantity),
      unit: formData.unit || "pieces",
      location: formData.location || "Warehouse A",
      lastUpdated: new Date().toISOString().split('T')[0],
    };

    setInventory([...inventory, newItem]);
    setIsAddDialogOpen(false);
    resetForm();
    toast({
      title: "Item Added",
      description: `${newItem.name} has been added to inventory`,
    });
  };

  const handleEditItem = () => {
    if (!editingItem || !formData.name) return;

    const updatedInventory = inventory.map(item =>
      item.id === editingItem.id
        ? {
            ...item,
            name: formData.name,
            category: formData.category,
            quantity: parseInt(formData.quantity),
            unit: formData.unit,
            location: formData.location,
            lastUpdated: new Date().toISOString().split('T')[0],
          }
        : item
    );

    setInventory(updatedInventory);
    setEditingItem(null);
    resetForm();
    toast({
      title: "Item Updated",
      description: `${formData.name} has been updated`,
    });
  };

  const handleDeleteItem = (id: string, name: string) => {
    setInventory(inventory.filter(item => item.id !== id));
    toast({
      title: "Item Deleted",
      description: `${name} has been removed from inventory`,
    });
  };

  const openEditDialog = (item: InventoryItem) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      category: item.category,
      quantity: item.quantity.toString(),
      unit: item.unit,
      location: item.location,
    });
  };

  const resetForm = () => {
    setFormData({
      name: "",
      category: "",
      quantity: "",
      unit: "",
      location: "",
    });
  };

  const handleTransaction = () => {
    if (!transactionItem || !transactionData.quantity) {
      toast({
        title: "Missing Information",
        description: "Please enter a quantity",
        variant: "destructive",
      });
      return;
    }

    const qty = parseInt(transactionData.quantity);
    const updatedInventory = inventory.map(item => {
      if (item.id === transactionItem.id) {
        const newQuantity = transactionType === "added" 
          ? item.quantity + qty 
          : Math.max(0, item.quantity - qty);
        return {
          ...item,
          quantity: newQuantity,
          lastUpdated: new Date().toISOString().split('T')[0],
        };
      }
      return item;
    });

    setInventory(updatedInventory);
    setTransactionItem(null);
    setTransactionData({ quantity: "", notes: "" });
    toast({
      title: `Item ${transactionType === "added" ? "Added" : "Used"}`,
      description: `${qty} ${transactionItem.unit} ${transactionType === "added" ? "added to" : "removed from"} ${transactionItem.name}`,
    });
  };

  const downloadInventory = () => {
    const headers = ["Item Name", "Category", "Quantity", "Unit", "Location", "Last Updated"];
    const csvContent = [
      headers.join(","),
      ...inventory.map(item => [
        `"${item.name}"`,
        `"${item.category}"`,
        item.quantity,
        `"${item.unit}"`,
        `"${item.location}"`,
        item.lastUpdated,
      ].join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `inventory-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    toast({
      title: "Download Started",
      description: "Your inventory list is being downloaded",
    });
  };

  const getStockStatus = (item: InventoryItem) => {
    if (item.quantity === 0) return { label: "Out of Stock", color: "bg-destructive/10 text-destructive" };
    return { label: "In Stock", color: "bg-green-500/10 text-green-700 dark:text-green-400" };
  };

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Unique Items</p>
              <p className="text-2xl font-bold">{inventory.length}</p>
            </div>
            <Package className="h-8 w-8 text-primary" />
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Quantity</p>
              <p className="text-2xl font-bold">{totalItems}</p>
            </div>
            <Package className="h-8 w-8 text-primary" />
          </div>
        </Card>
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Categories</p>
              <p className="text-2xl font-bold">{categories.length}</p>
            </div>
            <Package className="h-8 w-8 text-primary" />
          </div>
        </Card>
      </div>

      {/* Filters and Actions */}
      <Card className="p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search inventory..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-full sm:w-[200px]">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>{cat}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="flex gap-2">
            <Button variant="outline" onClick={downloadInventory}>
              <Download className="h-4 w-4 mr-2" />
              Download List
            </Button>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button onClick={resetForm}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Item
                </Button>
              </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Add New Item</DialogTitle>
                <DialogDescription>Add a new item to your inventory</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Item Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="category">Category *</Label>
                  <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="quantity">Quantity *</Label>
                    <Input
                      id="quantity"
                      type="number"
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="unit">Unit</Label>
                    <Input
                      id="unit"
                      value={formData.unit}
                      onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                      placeholder="pieces, kits, etc."
                    />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="location">Location</Label>
                  <Select value={formData.location} onValueChange={(value) => setFormData({ ...formData, location: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select location" />
                    </SelectTrigger>
                    <SelectContent>
                      {locations.map((loc) => (
                        <SelectItem key={loc} value={loc}>{loc}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleAddItem}>Add Item</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          </div>
        </div>
      </Card>

      {/* Inventory Table */}
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Item Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Quantity</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Last Updated</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredInventory.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                  No items found
                </TableCell>
              </TableRow>
            ) : (
              filteredInventory.map((item) => {
                const status = getStockStatus(item);
                return (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{item.category}</Badge>
                    </TableCell>
                    <TableCell>
                      {item.quantity} {item.unit}
                    </TableCell>
                    <TableCell>{item.location}</TableCell>
                    <TableCell>
                      <Badge className={status.color}>{status.label}</Badge>
                    </TableCell>
                    <TableCell>{item.lastUpdated}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => {
                            setTransactionItem(item);
                            setTransactionType("added");
                            setTransactionData({ quantity: "", notes: "" });
                          }}
                          title="Add items"
                        >
                          <PlusCircle className="h-4 w-4 text-green-600" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => {
                            setTransactionItem(item);
                            setTransactionType("used");
                            setTransactionData({ quantity: "", notes: "" });
                          }}
                          title="Use items"
                        >
                          <MinusCircle className="h-4 w-4 text-orange-600" />
                        </Button>
                        <Dialog open={editingItem?.id === item.id} onOpenChange={(open) => !open && setEditingItem(null)}>
                          <DialogTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => openEditDialog(item)}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-md">
                            <DialogHeader>
                              <DialogTitle>Edit Item</DialogTitle>
                              <DialogDescription>Update item details</DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                              <div className="grid gap-2">
                                <Label htmlFor="edit-name">Item Name</Label>
                                <Input
                                  id="edit-name"
                                  value={formData.name}
                                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                              </div>
                              <div className="grid gap-2">
                                <Label htmlFor="edit-category">Category</Label>
                                <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                                  <SelectTrigger>
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {categories.map((cat) => (
                                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                  <Label htmlFor="edit-quantity">Quantity</Label>
                                  <Input
                                    id="edit-quantity"
                                    type="number"
                                    value={formData.quantity}
                                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                                  />
                                </div>
                                <div className="grid gap-2">
                                  <Label htmlFor="edit-unit">Unit</Label>
                                  <Input
                                    id="edit-unit"
                                    value={formData.unit}
                                    onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                                  />
                                </div>
                              </div>
                              <div className="grid gap-2">
                                <Label htmlFor="edit-location">Location</Label>
                                <Select value={formData.location} onValueChange={(value) => setFormData({ ...formData, location: value })}>
                                  <SelectTrigger>
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {locations.map((loc) => (
                                      <SelectItem key={loc} value={loc}>{loc}</SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>
                            <DialogFooter>
                              <Button variant="outline" onClick={() => setEditingItem(null)}>Cancel</Button>
                              <Button onClick={handleEditItem}>Save Changes</Button>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDeleteItem(item.id, item.name)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </Card>

      {/* Transaction Dialog */}
      <Dialog open={transactionItem !== null} onOpenChange={(open) => !open && setTransactionItem(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              {transactionType === "added" ? "Add Items" : "Use Items"}
            </DialogTitle>
            <DialogDescription>
              {transactionType === "added" ? "Record new items added to" : "Record items used from"} {transactionItem?.name}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label>Current Quantity</Label>
              <div className="text-2xl font-bold">
                {transactionItem?.quantity} {transactionItem?.unit}
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="transaction-quantity">
                Quantity to {transactionType === "added" ? "Add" : "Use"} *
              </Label>
              <Input
                id="transaction-quantity"
                type="number"
                min="1"
                value={transactionData.quantity}
                onChange={(e) => setTransactionData({ ...transactionData, quantity: e.target.value })}
                placeholder={`Enter quantity in ${transactionItem?.unit}`}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="transaction-notes">Notes (Optional)</Label>
              <Input
                id="transaction-notes"
                value={transactionData.notes}
                onChange={(e) => setTransactionData({ ...transactionData, notes: e.target.value })}
                placeholder="Add notes about this transaction"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setTransactionItem(null)}>Cancel</Button>
            <Button onClick={handleTransaction}>
              {transactionType === "added" ? "Add Items" : "Use Items"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
