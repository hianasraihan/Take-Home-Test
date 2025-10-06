export interface Product {
  id: string;
  itemName: string;
  category: string;
  stock: number;
  organization: string;
  dateAdded: string;
  isActive: boolean;
  imageUrl?: string;
  price?: number;
  details?: string;
  addOns?: AddOn[];
}

export interface AddOn {
  id: string;
  name: string;
  isActive: boolean;
}
