import { Product } from "@/types/product";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { formatDistanceToNow } from "date-fns";
import { id as localeId } from "date-fns/locale";

interface ProductTableProps {
  products: Product[];
  onToggleActive: (id: string) => void;
  onSelectProduct: (product: Product) => void;
}

export const ProductTable = ({ 
  products, 
  onToggleActive,
  onSelectProduct 
}: ProductTableProps) => {
  return (
    <div className="w-full overflow-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border">
            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
              Nama Barang
            </th>
            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
              Kategori
            </th>
            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
              Stok
            </th>
            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
              Organisasi Barang
            </th>
            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
              Tanggal Ditambahkan
            </th>
            <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
              Status
            </th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr
              key={product.id}
              className="border-b border-border hover:bg-muted/50 cursor-pointer transition-colors"
              onClick={() => onSelectProduct(product)}
            >
              <td className="py-3 px-4">
                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={product.imageUrl} />
                    <AvatarFallback className="bg-accent text-accent-foreground">
                      {product.itemName.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-sm font-medium text-[#0b4a68]"> {/* Menggunakan warna #0b4a68 */}
                    {product.itemName}
                  </span>
                </div>
              </td>
              <td className="py-3 px-4">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-secondary text-secondary-foreground">
                  {product.category}
                </span>
              </td>
              <td className="py-3 px-4 text-sm text-foreground">
                {product.stock}
              </td>
              <td className="py-3 px-4 text-sm text-foreground">
                {product.organization}
              </td>
              <td className="py-3 px-4 text-sm text-muted-foreground">
                {formatDistanceToNow(new Date(product.dateAdded), {
                  addSuffix: true,
                  locale: localeId,
                })}
              </td>
              <td className="py-3 px-4">
                <Switch
                  checked={product.isActive}
                  onCheckedChange={(checked) => {
                    onToggleActive(product.id);
                  }}
                  onClick={(e) => e.stopPropagation()}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
