export interface InventoryProps {
    id: number;
    name: string;
    quantity: number | null;
    createdAt: Date;
    updatedAt: Date;
}