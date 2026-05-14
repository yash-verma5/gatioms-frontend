import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Command Center | GatiOMS',
};

export default function DashboardPage() {
  return (
    <div className="flex-1 space-y-4">
      <div className="flex items-center justify-between space-y-2 mb-6">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Command Center</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Link href="/integrations/shopify" className="group">
          <Card className="hover:border-slate-400 dark:hover:border-slate-600 transition-colors">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-lg font-medium">Shopify Integrations</CardTitle>
              <ArrowRight className="h-4 w-4 text-slate-500 group-hover:text-slate-900 dark:group-hover:text-white transition-colors" />
            </CardHeader>
            <CardContent>
              <CardDescription>
                Monitor sync health, force manual imports, and view API execution logs.
              </CardDescription>
            </CardContent>
          </Card>
        </Link>
        
        <Card className="opacity-50 cursor-not-allowed">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-lg font-medium">Order Routing</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              (Coming in Slice 2) Manage fulfillment rules and routing algorithms.
            </CardDescription>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
