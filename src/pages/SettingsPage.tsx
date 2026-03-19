import { Settings } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="space-y-6 max-w-[800px]">
      <div>
        <h1 className="page-title">Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage your store preferences</p>
      </div>

      <div className="card-base p-8 flex flex-col items-center justify-center text-center">
        <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
          <Settings className="h-6 w-6" />
        </div>
        <h3 className="text-sm font-semibold text-foreground">Settings coming soon</h3>
        <p className="text-xs text-muted-foreground mt-1 max-w-sm">
          Store configuration, user management, barcode scanning settings, export preferences, and dark mode toggle will be available here.
        </p>
      </div>
    </div>
  );
}
