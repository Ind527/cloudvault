import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CloudUpload, Lock, Zap, Shield } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-chart-1 bg-clip-text text-transparent">
            CloudStore
          </h1>
          <Button 
            onClick={() => window.location.href = '/api/login'}
            className="bg-primary text-primary-foreground hover:bg-primary/90"
            data-testid="button-login"
          >
            Masuk
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <div className="mb-8">
            <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
              <CloudUpload className="w-10 h-10 text-primary" />
            </div>
            <h2 className="text-4xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
              Penyimpanan File
              <br />
              <span className="bg-gradient-to-r from-primary to-chart-1 bg-clip-text text-transparent">
                Masa Depan
              </span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              Upload, kelola, dan akses file Anda dengan mudah. Thumbnail otomatis, viewer built-in, dan keamanan tingkat enterprise.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              size="lg" 
              onClick={() => window.location.href = '/api/login'}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg rounded-2xl"
              data-testid="button-get-started"
            >
              Mulai Sekarang
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="px-8 py-6 text-lg rounded-2xl"
              data-testid="button-learn-more"
            >
              Pelajari Lebih Lanjut
            </Button>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-6 mt-16">
            <Card className="border-border bg-card/50 backdrop-blur-sm">
              <CardContent className="p-8 text-center">
                <div className="w-12 h-12 bg-chart-1/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-6 h-6 text-chart-1" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Upload Instan</h3>
                <p className="text-muted-foreground">
                  Drag & drop file untuk upload instant dengan preview otomatis untuk foto dan video.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card/50 backdrop-blur-sm">
              <CardContent className="p-8 text-center">
                <div className="w-12 h-12 bg-chart-2/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Lock className="w-6 h-6 text-chart-2" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Aman & Privat</h3>
                <p className="text-muted-foreground">
                  File Anda dienkripsi dan hanya bisa diakses oleh Anda. Autentikasi aman dengan Google/GitHub.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card/50 backdrop-blur-sm">
              <CardContent className="p-8 text-center">
                <div className="w-12 h-12 bg-chart-3/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-6 h-6 text-chart-3" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Backup Otomatis</h3>
                <p className="text-muted-foreground">
                  File Anda secara otomatis di-backup dan tersinkronisasi di semua device.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h3 className="text-3xl lg:text-4xl font-bold mb-4">
              Semua yang Anda Butuhkan
            </h3>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Platform lengkap untuk mengelola file digital Anda dengan fitur-fitur canggih.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <CloudUpload className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-2">Upload Multi-Format</h4>
                  <p className="text-muted-foreground">
                    Dukung semua format file populer: JPG, PNG, MP4, MOV, PDF, DOC, dan banyak lagi.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 bg-chart-1/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <Zap className="w-4 h-4 text-chart-1" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-2">Thumbnail Otomatis</h4>
                  <p className="text-muted-foreground">
                    Preview instan untuk semua file dengan thumbnail yang dioptimasi secara otomatis.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 bg-chart-2/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                  <Shield className="w-4 h-4 text-chart-2" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-2">Organisasi Cerdas</h4>
                  <p className="text-muted-foreground">
                    Buat folder, tag file, dan filter berdasarkan tipe untuk organisasi yang mudah.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary/5 to-chart-1/5 rounded-3xl p-8 lg:p-12">
              <div className="space-y-6">
                <div className="grid grid-cols-3 gap-4">
                  <div className="aspect-square bg-gradient-to-br from-chart-1/20 to-chart-2/20 rounded-2xl"></div>
                  <div className="aspect-square bg-gradient-to-br from-chart-2/20 to-chart-3/20 rounded-2xl"></div>
                  <div className="aspect-square bg-gradient-to-br from-chart-3/20 to-primary/20 rounded-2xl"></div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground mb-2">100GB+</div>
                  <div className="text-muted-foreground">Ruang penyimpanan tersedia</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-3xl">
          <h3 className="text-3xl lg:text-4xl font-bold mb-4">
            Siap untuk Memulai?
          </h3>
          <p className="text-xl text-muted-foreground mb-8">
            Bergabung dengan ribuan pengguna yang sudah mempercayai CloudStore untuk kebutuhan penyimpanan mereka.
          </p>
          <Button 
            size="lg" 
            onClick={() => window.location.href = '/api/login'}
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-12 py-6 text-lg rounded-2xl"
            data-testid="button-cta"
          >
            Mulai Gratis Sekarang
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-4">
        <div className="container mx-auto text-center">
          <p className="text-muted-foreground">
            © 2024 CloudStore. Semua hak dilindungi.
          </p>
        </div>
      </footer>
    </div>
  );
}
