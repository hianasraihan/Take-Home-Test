import { useState } from "react";
import { Product, AddOn } from "@/types/product";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { X, Upload, Trash2 } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface ProductFormProps {
  product?: Product | null;
  onSave: (product: Omit<Product, "id" | "dateAdded">) => void;
  onDelete?: (id: string) => void;
  onCancel: () => void;
}

export const ProductForm = ({
  product,
  onSave,
  onDelete,
  onCancel,
}: ProductFormProps) => {
  const [formData, setFormData] = useState({
    itemName: product?.itemName || "",
    category: product?.category || "",
    stock: product?.stock || 0,
    organization: product?.organization || "",
    imageUrl: product?.imageUrl || "",
    price: product?.price || 0,
    details: product?.details || "",
    isActive: product?.isActive ?? true,
    addOns: product?.addOns || [],
  });

  const [newAddOn, setNewAddOn] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleAddAddOn = () => {
    if (newAddOn.trim()) {
      const addOn: AddOn = {
        id: Date.now().toString(),
        name: newAddOn,
        isActive: true,
      };
      setFormData({
        ...formData,
        addOns: [...formData.addOns, addOn],
      });
      setNewAddOn("");
    }
  };

  const handleToggleAddOn = (addOnId: string) => {
    setFormData({
      ...formData,
      addOns: formData.addOns.map((addOn) =>
        addOn.id === addOnId ? { ...addOn, isActive: !addOn.isActive } : addOn
      ),
    });
  };

  const handleRemoveAddOn = (addOnId: string) => {
    setFormData({
      ...formData,
      addOns: formData.addOns.filter((addOn) => addOn.id !== addOnId),
    });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, imageUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-card rounded-lg shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-card border-b border-border px-6 py-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-card-foreground">
            {product ? "Detail Barang" : "Tambah Barang Baru"}
          </h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onCancel}
            className="h-8 w-8"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Info Barang */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-card-foreground">Info Barang</h3>
            
            <div className="space-y-2">
              <Label htmlFor="itemName">Nama Barang</Label>
              <Input
                id="itemName"
                value={formData.itemName}
                onChange={(e) =>
                  setFormData({ ...formData, itemName: e.target.value })
                }
                placeholder="Masukkan nama barang"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Kategori</Label>
              <Input
                id="category"
                value={formData.category}
                onChange={(e) =>
                  setFormData({ ...formData, category: e.target.value })
                }
                placeholder="Masukkan kategori"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="stock">Stok Barang</Label>
              <Input
                id="stock"
                type="number"
                value={formData.stock}
                onChange={(e) =>
                  setFormData({ ...formData, stock: Number(e.target.value) })
                }
                placeholder="0"
                required
              />
            </div>
          </div>

          {/* Organisasi Barang */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-card-foreground">
              Organisasi Barang
            </h3>
            
            <div className="space-y-2">
              <Input
                id="organization"
                value={formData.organization}
                onChange={(e) =>
                  setFormData({ ...formData, organization: e.target.value })
                }
                placeholder="Masukkan organisasi"
                required
              />
            </div>
          </div>

          {/* Foto Barang */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-card-foreground">Foto Barang</h3>
            
            <div className="flex items-center gap-4">
              {formData.imageUrl ? (
                <Avatar className="h-16 w-16">
                  <AvatarImage src={formData.imageUrl} />
                  <AvatarFallback className="bg-accent text-accent-foreground">
                    {formData.itemName.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              ) : (
                <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center">
                  <Upload className="h-6 w-6 text-muted-foreground" />
                </div>
              )}
              
              <div>
                <Label htmlFor="image" className="cursor-pointer">
                  <div className="text-sm text-primary hover:underline">
                    Upload Foto
                  </div>
                  <Input
                    id="image"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageUpload}
                  />
                </Label>
                <p className="text-xs text-muted-foreground mt-1">
                  Maksimal 5MB, format JPG/PNG
                </p>
              </div>
            </div>
          </div>

          {/* Harga */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-card-foreground">Harga</h3>
            
            <div className="space-y-2">
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  Rp
                </span>
                <Input
                  id="price"
                  type="number"
                  value={formData.price}
                  onChange={(e) =>
                    setFormData({ ...formData, price: Number(e.target.value) })
                  }
                  className="pl-10"
                  placeholder="0"
                />
              </div>
            </div>
          </div>

          {/* Detail Barang */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-card-foreground">
              Detail Barang
            </h3>
            
            <div className="space-y-2">
              <Textarea
                id="details"
                value={formData.details}
                onChange={(e) =>
                  setFormData({ ...formData, details: e.target.value })
                }
                placeholder="Tuliskan detail barang"
                rows={4}
              />
            </div>
          </div>

          {/* Add On */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-card-foreground">Add On</h3>
            
            <div className="flex gap-2">
              <Input
                value={newAddOn}
                onChange={(e) => setNewAddOn(e.target.value)}
                placeholder="Tambah add-on"
                onKeyPress={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddAddOn();
                  }
                }}
              />
              <Button
                type="button"
                onClick={handleAddAddOn}
                variant="outline"
              >
                Tambah
              </Button>
            </div>

            {formData.addOns.length > 0 && (
              <div className="space-y-2">
                {formData.addOns.map((addOn) => (
                  <div
                    key={addOn.id}
                    className="flex items-center justify-between p-3 bg-muted rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-foreground">{addOn.name}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">
                          {addOn.isActive ? "Aktif" : "Nonaktif"}
                        </span>
                        <Switch
                          checked={addOn.isActive}
                          onCheckedChange={() => handleToggleAddOn(addOn.id)}
                        />
                      </div>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => handleRemoveAddOn(addOn.id)}
                      className="h-8 w-8 text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between pt-4 border-t border-border">
            {product && onDelete ? (
              <Button
                type="button"
                variant="destructive"
                onClick={() => onDelete(product.id)}
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Hapus Barang
              </Button>
            ) : (
              <div />
            )}
            
            <div className="flex gap-2">
              <Button type="button" variant="outline" onClick={onCancel}>
                Batal
              </Button>
              <Button type="submit">
                {product ? "Simpan Perubahan" : "Tambah Barang"}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
