import { useState } from "react";
import { Product } from "@/types/product";
import { ProductEmptyState } from "@/components/ProductEmptyState";
import { ProductTable } from "@/components/ProductTable";
import { ProductForm } from "@/components/ProductForm";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Plus } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const Index = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeFilter, setActiveFilter] = useState<"all" | "active" | "inactive">("all");
  const [itemsPerPage, setItemsPerPage] = useState(5);

  const filteredProducts = products
    .filter((product) => {
      // Filter by search query
      const matchesSearch = 
        product.itemName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.organization.toLowerCase().includes(searchQuery.toLowerCase());
      
      // Filter by active status
      const matchesFilter = 
        activeFilter === "all" || 
        (activeFilter === "active" && product.isActive) ||
        (activeFilter === "inactive" && !product.isActive);
      
      return matchesSearch && matchesFilter;
    })
    .slice(0, itemsPerPage);

  const handleToggleActive = (id: string) => {
    setProducts(
      products.map((product) =>
        product.id === id
          ? { ...product, isActive: !product.isActive }
          : product
      )
    );
    const product = products.find((p) => p.id === id);
    toast({
      title: "Status diperbarui",
      description: `${product?.itemName} sekarang ${
        !product?.isActive ? "aktif" : "nonaktif"
      }`,
    });
  };

  const handleSaveProduct = (
    productData: Omit<Product, "id" | "dateAdded">
  ) => {
    if (selectedProduct) {
      // Update existing product
      setProducts(
        products.map((product) =>
          product.id === selectedProduct.id
            ? {
                ...productData,
                id: selectedProduct.id,
                dateAdded: selectedProduct.dateAdded,
              }
            : product
        )
      );
      toast({
        title: "Berhasil diperbarui",
        description: `${productData.itemName} telah diperbarui`,
      });
    } else {
      // Add new product
      const newProduct: Product = {
        ...productData,
        id: Date.now().toString(),
        dateAdded: new Date().toISOString(),
      };
      setProducts([...products, newProduct]);
      toast({
        title: "Berhasil ditambahkan",
        description: `${productData.itemName} telah ditambahkan`,
      });
    }
    setShowForm(false);
    setSelectedProduct(null);
  };

  const handleDeleteProduct = (id: string) => {
    const product = products.find((p) => p.id === id);
    setProducts(products.filter((product) => product.id !== id));
    toast({
      title: "Berhasil dihapus",
      description: `${product?.itemName} telah dihapus`,
      variant: "destructive",
    });
    setShowForm(false);
    setSelectedProduct(null);
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setShowForm(true);
  };

  const handleAddNew = () => {
    setSelectedProduct(null);
    setShowForm(true);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-xl font-semibold text-foreground">
                Manajemen Produk
              </h1>
              <p className="text-sm text-muted-foreground mt-1">
                Produk / Barang
              </p>
            </div>
            <Button onClick={handleAddNew} className="w-full sm:w-auto">
              <Plus className="h-4 w-4 mr-2" />
              Tambah Barang
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        <div className="bg-card rounded-lg shadow-sm border border-border">
          {/* Filter Tabs and Controls */}
          {products.length > 0 && (
            <div className="p-4 border-b border-border">
              <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                {/* Filter Tabs */}
                <div className="flex items-center gap-2 flex-wrap">
                  <Button
                    variant={activeFilter === "all" ? "default" : "outline"}
                    onClick={() => setActiveFilter("all")}
                    size="sm"
                  >
                    Semua Barang
                  </Button>
                  <Button
                    variant={activeFilter === "active" ? "default" : "outline"}
                    onClick={() => setActiveFilter("active")}
                    size="sm"
                  >
                    Aktif
                  </Button>
                  <Button
                    variant={activeFilter === "inactive" ? "default" : "outline"}
                    onClick={() => setActiveFilter("inactive")}
                    size="sm"
                  >
                    Nonaktif
                  </Button>
                </div>

                {/* Items per page and Search */}
                <div className="flex items-center gap-4 lg:ml-auto flex-wrap">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground whitespace-nowrap">Tampilkan</span>
                    <select
                      value={itemsPerPage}
                      onChange={(e) => setItemsPerPage(Number(e.target.value))}
                      className="h-9 rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    >
                      <option value={5}>5</option>
                      <option value={10}>10</option>
                      <option value={20}>20</option>
                    </select>
                  </div>
                  
                  <div className="relative w-full sm:w-auto sm:min-w-[250px]">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Cari barang..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Content */}
          {products.length === 0 ? (
            <ProductEmptyState />
          ) : (
            <ProductTable
              products={filteredProducts}
              onToggleActive={handleToggleActive}
              onSelectProduct={handleSelectProduct}
            />
          )}
        </div>
      </main>

      {/* Product Form Modal */}
      {showForm && (
        <ProductForm
          product={selectedProduct}
          onSave={handleSaveProduct}
          onDelete={selectedProduct ? handleDeleteProduct : undefined}
          onCancel={() => {
            setShowForm(false);
            setSelectedProduct(null);
          }}
        />
      )}
    </div>
  );
};

export default Index;
