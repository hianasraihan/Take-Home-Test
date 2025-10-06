import { Package } from "lucide-react";

export const ProductEmptyState = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="relative">
        <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center">
          <Package className="w-12 h-12 text-primary" strokeWidth={1.5} />
        </div>
        <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-background border-2 border-primary flex items-center justify-center">
          <span className="text-primary text-xl">+</span>
        </div>
      </div>
      <h3 className="mt-6 text-lg font-semibold text-foreground">
        Barang belum tersedia
      </h3>
      <p className="mt-2 text-sm text-muted-foreground">
        Tambahkan barang baru sekarang
      </p>
    </div>
  );
};
