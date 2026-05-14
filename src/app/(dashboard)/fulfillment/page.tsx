import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export const metadata = {
  title: 'Fulfillment | GatiOMS',
};

export default function FulfillmentPage() {
  return (
    <div className="flex-1 space-y-4">
      <div className="flex items-center justify-between space-y-2 mb-6">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Fulfillment & Routing</h2>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Routing Algorithms & Carriers</CardTitle>
          <CardDescription>Coming in Slice 2</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-slate-500">
            Configure automated order routing rules, facility rankings, and carrier integrations.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
