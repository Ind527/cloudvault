import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { 
  X, 
  Download, 
  Share, 
  FileText 
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { File } from "@shared/schema";

interface FileViewerProps {
  file: any;
  onClose: () => void;
}

export default function FileViewer({ file, onClose }: FileViewerProps) {
  const { toast } = useToast();

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = file.url || '';
    link.download = file.name;
    link.click();
  };

  const handleShare = () => {
    navigator.clipboard.writeText(file.url || '');
    toast({
      title: "Link disalin",
      description: "Link file telah disalin ke clipboard",
    });
  };

  const isImage = file.mimeType.startsWith('image/');
  const isVideo = file.mimeType.startsWith('video/');

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] p-0 bg-card" data-testid="file-viewer-modal">
        {/* Close Button */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-black/70 text-white"
          onClick={onClose}
          data-testid="button-close-viewer"
        >
          <X className="w-4 h-4" />
        </Button>

        {/* File Content */}
        <div className="flex flex-col max-h-full">
          <div className="flex-1 flex items-center justify-center p-4 bg-black/5">
            {isImage ? (
              <img
                src={file.url}
                alt={file.name}
                className="max-w-full max-h-[70vh] object-contain rounded-lg"
                data-testid="image-viewer"
              />
            ) : isVideo ? (
              <video
                controls
                className="max-w-full max-h-[70vh] rounded-lg"
                data-testid="video-viewer"
              >
                <source src={file.url} type={file.mimeType} />
                Browser Anda tidak mendukung video HTML5.
              </video>
            ) : (
              <div className="text-center p-12">
                <FileText className="w-20 h-20 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Preview tidak tersedia</h3>
                <p className="text-muted-foreground mb-4">File ini tidak dapat ditampilkan</p>
                <Button onClick={handleDownload} data-testid="button-download-preview">
                  <Download className="w-4 h-4 mr-2" />
                  Download untuk melihat
                </Button>
              </div>
            )}
          </div>

          {/* File Info */}
          <div className="p-6 border-t border-border bg-card">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold mb-1" data-testid="viewer-file-name">
                  {file.name}
                </h3>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span data-testid="viewer-file-size">{formatFileSize(file.size)}</span>
                  <span data-testid="viewer-file-date">
                    Diupload {formatDate(file.createdAt ? file.createdAt.toString() : '')}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  onClick={handleDownload}
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                  data-testid="button-download-main"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
                <Button
                  variant="outline"
                  onClick={handleShare}
                  data-testid="button-share-main"
                >
                  <Share className="w-4 h-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
