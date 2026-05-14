import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export const metadata = {
  title: 'Inventory | GatiOMS',
};

export default function InventoryPage() {
  return (
    <div className="flex-1 space-y-4">
      <div className="flex items-center justify-between space-y-2 mb-6">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Inventory & Facilities</h2>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Facility Allocation & Transfers</CardTitle>
          <CardDescription>Coming in Slice 2</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-slate-500">
            Monitor real-time stock across warehouses and store locations (BOPIS allocation).
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
