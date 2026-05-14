import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export const metadata = {
  title: 'Settings | GatiOMS',
};

export default function SettingsPage() {
  return (
    <div className="flex-1 space-y-4">
      <div className="flex items-center justify-between space-y-2 mb-6">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">System Settings</h2>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Global Configurations</CardTitle>
          <CardDescription>System Administration</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-slate-500">
            Manage webhook subscriptions, API keys, user roles, and environment toggles.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
