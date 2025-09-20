import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { CloudUpload, Upload } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";

export default function UploadZone() {
  const [isUploading, setIsUploading] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const uploadMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append('file', file);
      
      const response = await apiRequest('POST', '/api/files/upload', formData);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Upload berhasil",
        description: "File telah berhasil diupload",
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
        title: "Upload gagal",
        description: error.message || "Terjadi kesalahan saat upload file",
        variant: "destructive",
      });
    },
  });

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    setIsUploading(true);
    
    try {
      for (const file of acceptedFiles) {
        await uploadMutation.mutateAsync(file);
      }
    } finally {
      setIsUploading(false);
    }
  }, [uploadMutation]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpg', '.jpeg', '.png', '.gif', '.webp'],
      'video/*': ['.mp4', '.mov', '.avi', '.mkv'],
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
    },
    disabled: isUploading,
  });

  return (
    <div
      {...getRootProps()}
      className={`
        upload-zone border-2 border-dashed border-border rounded-2xl p-8 mb-8 text-center 
        transition-all duration-300 hover:border-primary/50 cursor-pointer
        ${isDragActive ? 'dragover border-primary bg-primary/10' : ''}
        ${isUploading ? 'opacity-50 cursor-not-allowed' : ''}
      `}
      data-testid="upload-zone"
    >
      <input {...getInputProps()} data-testid="file-input" />
      
      <div className="space-y-4">
        <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto">
          {isUploading ? (
            <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          ) : (
            <CloudUpload className="w-8 h-8 text-primary" />
          )}
        </div>
        
        <div>
          <h3 className="text-lg font-semibold mb-2">
            {isDragActive 
              ? "Lepaskan file di sini..." 
              : isUploading 
                ? "Mengupload file..." 
                : "Seret dan lepas file di sini"
            }
          </h3>
          <p className="text-muted-foreground mb-4">atau klik untuk memilih file</p>
          {!isUploading && (
            <Button className="bg-primary text-primary-foreground px-6 py-2 rounded-xl hover:bg-primary/90 transition-colors font-medium">
              <Upload className="w-4 h-4 mr-2" />
              Pilih File
            </Button>
          )}
        </div>
        
        <p className="text-sm text-muted-foreground">
          Mendukung JPG, PNG, MP4, MOV, PDF, DOC, dan lainnya
        </p>
      </div>
    </div>
  );
}
