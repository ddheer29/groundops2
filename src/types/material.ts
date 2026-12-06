export interface SparePart {
  id: string;
  name: string;
  partNumber: string;
  category: string;
  inStock: number;
  unit: string;
  unitCost: number;
  description: string;
  compatibleEquipment: string[];
}
