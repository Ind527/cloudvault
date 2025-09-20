import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Home, 
  Image, 
  Video, 
  FileText, 
  Folder, 
  Trash2,
  LogOut
} from "lucide-react";
import { useState } from "react";

const menuItems = [
  { icon: Home, label: "Beranda", active: true },
  { icon: Image, label: "Foto" },
  { icon: Video, label: "Video" },
  { icon: FileText, label: "Dokumen" },
  { icon: Folder, label: "Folder" },
  { icon: Trash2, label: "Sampah" },
];

export default function Sidebar() {
  const [storageUsed] = useState(65); // Mock storage percentage

  const handleLogout = () => {
    window.location.href = "/api/logout";
  };

  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border p-6 hidden lg:block">
      <div className="mb-8">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-chart-1 bg-clip-text text-transparent">
          CloudStore
        </h1>
      </div>

      <nav className="space-y-2 mb-8">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors text-left
                ${item.active 
                  ? 'bg-sidebar-accent text-sidebar-accent-foreground' 
                  : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                }
              `}
              data-testid={`nav-${item.label.toLowerCase()}`}
            >
              <Icon className="w-5 h-5" />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto space-y-4">
        <div className="p-4 bg-muted rounded-xl">
          <div className="text-sm text-muted-foreground mb-2">Penyimpanan</div>
          <Progress value={storageUsed} className="mb-2" />
          <div className="text-xs text-muted-foreground">
            <span data-testid="storage-used">6.5 GB</span> dari <span data-testid="storage-total">10 GB</span>
          </div>
        </div>

        <Button
          variant="outline"
          className="w-full justify-start"
          onClick={handleLogout}
          data-testid="button-logout"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Keluar
        </Button>
      </div>
    </aside>
  );
}
