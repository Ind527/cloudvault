import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Download, 
  Share, 
  Trash2, 
  Eye, 
  FileText, 
  Play 
} from "lucide-react";
import FileViewer from "./file-viewer";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import type { File } from "@shared/schema";

export default function FileGrid() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: files = [], isLoading } = useQuery({
    queryKey: ['/api/files'],
  });

  const deleteMutation = useMutation({
    mutationFn: async (fileId: string) => {
      await apiRequest('DELETE', `/api/files/${fileId}`);
    },
    onSuccess: () => {
      toast({
        title: "File dihapus",
        description: "File berhasil dihapus",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/files'] });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Gagal menghapus",
        description: error.message || "Terjadi kesalahan saat menghapus file",
        variant: "destructive",
      });
    },
  });

  const handleDelete = async (e: React.MouseEvent, fileId: string) => {
    e.stopPropagation();
    if (confirm('Yakin ingin menghapus file ini?')) {
      deleteMutation.mutate(fileId);
    }
  };

  const handleDownload = (e: React.MouseEvent, file: any) => {
    e.stopPropagation();
    const link = document.createElement('a');
    link.href = file.url || '';
    link.download = file.name;
    link.click();
  };

  const handleShare = (e: React.MouseEvent, file: any) => {
    e.stopPropagation();
    navigator.clipboard.writeText(file.url || '');
    toast({
      title: "Link disalin",
      description: "Link file telah disalin ke clipboard",
    });
  };

  const getFileIcon = (mimeType: string) => {
    if (mimeType.startsWith('image/')) {
      return <Eye className="w-5 h-5" />;
    } else if (mimeType.startsWith('video/')) {
      return <Play className="w-5 h-5" />;
    } else {
      return <FileText className="w-5 h-5" />;
    }
  };

  const getFileTypeColor = (mimeType: string) => {
    if (mimeType.startsWith('image/')) return 'bg-chart-1 text-white';
    if (mimeType.startsWith('video/')) return 'bg-chart-2 text-white';
    if (mimeType.includes('pdf')) return 'bg-chart-3 text-white';
    return 'bg-muted text-muted-foreground';
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return '1 hari lalu';
    if (diffDays < 7) return `${diffDays} hari lalu`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} minggu lalu`;
    return date.toLocaleDateString('id-ID');
  };

  if (isLoading) {
    return (
      <div className="text-center py-12">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-muted-foreground">Memuat file...</p>
      </div>
    );
  }

  return (
    <>
      {/* Filter Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Filter:</span>
          <div className="flex gap-2">
            {[
              { key: 'all', label: 'Semua' },
              { key: 'image', label: 'Foto' },
              { key: 'video', label: 'Video' },
              { key: 'document', label: 'Dokumen' },
            ].map((item) => (
              <Button
                key={item.key}
                variant={filter === item.key ? "default" : "secondary"}
                size="sm"
                onClick={() => setFilter(item.key)}
                data-testid={`filter-${item.key}`}
              >
                {item.label}
              </Button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Urutkan:</span>
          <select 
            className="bg-input border border-border rounded-lg px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            data-testid="sort-select"
          >
            <option value="newest">Terbaru</option>
            <option value="name">Nama A-Z</option>
            <option value="size">Ukuran</option>
          </select>
        </div>
      </div>

      {/* File Grid */}
      {(files as any[]).length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center mx-auto mb-4">
            <FileText className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold mb-2">Belum ada file</h3>
          <p className="text-muted-foreground">Upload file pertama Anda untuk memulai</p>
        </div>
      ) : (
        <div className="file-grid" data-testid="file-grid">
          {(files as any[]).map((file: any) => (
            <div
              key={file.id}
              className="bg-card border border-border rounded-2xl p-4 hover:shadow-lg transition-all duration-300 group cursor-pointer"
              onClick={() => setSelectedFile(file)}
              data-testid={`file-card-${file.id}`}
            >
              {/* Thumbnail */}
              <div className="file-thumbnail rounded-xl mb-3 relative overflow-hidden">
                {file.thumbnailUrl ? (
                  <div
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${file.thumbnailUrl})` }}
                  >
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                      {getFileIcon(file.mimeType)}
                    </div>
                  </div>
                ) : (
                  <div className="w-full h-full bg-muted flex items-center justify-center">
                    <FileText className="w-12 h-12 text-muted-foreground" />
                  </div>
                )}
                
                <div className="absolute top-2 right-2">
                  <Badge className={getFileTypeColor(file.mimeType)}>
                    {file.mimeType.split('/')[1]?.toUpperCase() || 'FILE'}
                  </Badge>
                </div>
              </div>

              {/* File Info */}
              <div className="space-y-2">
                <h4 className="font-medium truncate" title={file.name} data-testid={`file-name-${file.id}`}>
                  {file.name}
                </h4>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span data-testid={`file-size-${file.id}`}>{formatFileSize(file.size)}</span>
                  <span data-testid={`file-date-${file.id}`}>{formatDate(file.createdAt || '')}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={(e) => handleDownload(e, file)}
                  data-testid={`button-download-${file.id}`}
                >
                  <Download className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={(e) => handleShare(e, file)}
                  data-testid={`button-share-${file.id}`}
                >
                  <Share className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={(e) => handleDelete(e, file.id)}
                  data-testid={`button-delete-${file.id}`}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* File Viewer Modal */}
      {selectedFile && (
        <FileViewer
          file={selectedFile}
          onClose={() => setSelectedFile(null)}
        />
      )}
    </>
  );
}
