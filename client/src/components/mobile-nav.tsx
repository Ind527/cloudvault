import { Button } from "@/components/ui/button";
import { 
  Home, 
  Search, 
  Plus, 
  Folder 
} from "lucide-react";

const navItems = [
  { icon: Home, label: "Beranda", active: true },
  { icon: Search, label: "Cari" },
  { icon: Plus, label: "Upload" },
  { icon: Folder, label: "Folder" },
];

export default function MobileNav() {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4 z-40">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Button
              key={item.label}
              variant="ghost"
              className={`
                flex flex-col items-center gap-1 h-auto p-2
                ${item.active ? 'text-primary' : 'text-muted-foreground'}
              `}
              data-testid={`mobile-nav-${item.label.toLowerCase()}`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs">{item.label}</span>
            </Button>
          );
        })}
      </div>
    </div>
  );
}
