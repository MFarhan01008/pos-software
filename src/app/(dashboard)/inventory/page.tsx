import { InventoryTable } from "@/components/inventory/inventory-table";

export default function InventoryPage() {
  return (
    <div className="flex h-full flex-col overflow-hidden">
      <header className="border-b bg-white px-6 py-4">
        <h1 className="text-xl font-bold">Inventory Management</h1>
        <p className="text-sm text-muted-foreground">
          Add, edit, or delete products — اسٹاک کا انتظام
        </p>
      </header>

      <div className="flex-1 overflow-y-auto p-6">
        <InventoryTable />
      </div>
    </div>
  );
}
