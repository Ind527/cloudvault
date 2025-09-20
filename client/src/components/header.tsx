import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search, Plus, Menu } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";

export default function Header() {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");

  const getInitials = (firstName?: string, lastName?: string) => {
    if (!firstName && !lastName) return "U";
    return `${firstName?.[0] || ""}${lastName?.[0] || ""}`.toUpperCase();
  };

  return (
    <header className="bg-card border-b border-border p-4 lg:p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            data-testid="button-menu"
          >
            <Menu className="w-5 h-5" />
          </Button>
          <h2 className="text-xl lg:text-2xl font-semibold" data-testid="page-title">
            File Saya
          </h2>
        </div>

        <div className="flex items-center gap-4">
          {/* Search Bar */}
          <div className="hidden sm:flex items-center gap-2 bg-input border border-border rounded-xl px-4 py-2 min-w-[300px]">
            <Search className="w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Cari file..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent border-0 p-0 h-auto focus-visible:ring-0 focus-visible:ring-offset-0"
              data-testid="input-search"
            />
          </div>

          {/* Upload Button */}
          <Button
            className="bg-primary text-primary-foreground hover:bg-primary/90 flex items-center gap-2"
            data-testid="button-upload"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Upload</span>
          </Button>

          {/* User Menu */}
          <div className="flex items-center gap-3">
            <Avatar data-testid="avatar-user">
              <AvatarImage src={(user as any)?.profileImageUrl || ""} />
              <AvatarFallback className="bg-primary text-primary-foreground font-medium">
                {getInitials((user as any)?.firstName, (user as any)?.lastName)}
              </AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>
    </header>
  );
}
