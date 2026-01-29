import { useAuth } from "@/hooks/use-auth";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { 
  FileText, 
  Shield, 
  LayoutDashboard, 
  HardHat, 
  DollarSign, 
  Recycle,
  Briefcase,
  ShoppingCart,
  Truck,
  Users,
  TrendingUp,
  Bell,
  Settings,
  LogOut,
  Plus,
  ChevronRight,
  Building2,
  MapPin,
  Calendar
} from "lucide-react";
import type { Opportunity, Product, UserProfile } from "@shared/schema";

const quickAccessModules = [
  { icon: FileText, label: "Tender", description: "Cari peluang tender", color: "bg-amber-500" },
  { icon: Shield, label: "Perizinan", description: "Kelola legalitas", color: "bg-blue-500" },
  { icon: LayoutDashboard, label: "Proyek", description: "Pantau proyek", color: "bg-green-500" },
  { icon: ShoppingCart, label: "Marketplace", description: "Beli & jual material", color: "bg-purple-500" },
  { icon: Truck, label: "Alat", description: "Sewa peralatan", color: "bg-orange-500" },
  { icon: DollarSign, label: "Financial", description: "Keuangan & modal", color: "bg-emerald-500" },
  { icon: HardHat, label: "Safety", description: "K3 & keselamatan", color: "bg-red-500" },
  { icon: Recycle, label: "Sirkular", description: "Ekonomi sirkular", color: "bg-teal-500" },
];

const stakeholderLabels: Record<string, string> = {
  kontraktor: "Kontraktor",
  konsultan: "Konsultan",
  vendor: "Vendor",
  supplier: "Supplier",
  tenaga_kerja: "Tenaga Kerja",
  masyarakat: "Pengguna Jasa",
};

export default function Dashboard() {
  const { user, logout, isLoading: authLoading } = useAuth();

  const { data: profile } = useQuery<UserProfile | null>({
    queryKey: ["/api/profile"],
    enabled: !!user,
  });

  const { data: opportunities = [] } = useQuery<Opportunity[]>({
    queryKey: ["/api/opportunities"],
  });

  const { data: products = [] } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  if (authLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const displayName = user?.firstName || user?.email?.split("@")[0] || "Pengguna";
  const initials = displayName.substring(0, 2).toUpperCase();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <header className="sticky top-0 z-50 bg-white dark:bg-slate-800 border-b shadow-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-lg hidden sm:block">DokumenTender</span>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" data-testid="button-notifications">
              <Bell className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" data-testid="button-settings">
              <Settings className="w-5 h-5" />
            </Button>
            <div className="flex items-center gap-2 pl-3 border-l">
              <Avatar className="h-9 w-9">
                <AvatarImage src={user?.profileImageUrl || undefined} />
                <AvatarFallback className="bg-primary text-primary-foreground text-sm">{initials}</AvatarFallback>
              </Avatar>
              <div className="hidden md:block">
                <p className="text-sm font-medium">{displayName}</p>
                {profile?.stakeholderType && (
                  <p className="text-xs text-muted-foreground">
                    {stakeholderLabels[profile.stakeholderType] || profile.stakeholderType}
                  </p>
                )}
              </div>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => logout()}
                data-testid="button-logout"
              >
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-2">
            Selamat datang, {displayName}!
          </h1>
          <p className="text-muted-foreground">
            Kelola bisnis konstruksi Anda dalam satu platform terintegrasi
          </p>
        </div>

        {!profile && (
          <Card className="mb-8 border-amber-200 bg-amber-50 dark:bg-amber-900/20">
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-semibold text-amber-800 dark:text-amber-200">Lengkapi Profil Anda</h3>
                  <p className="text-sm text-amber-700 dark:text-amber-300">
                    Isi profil untuk mendapatkan peluang yang sesuai dengan bisnis Anda
                  </p>
                </div>
                <Button className="bg-amber-600 hover:bg-amber-700" data-testid="button-complete-profile">
                  Lengkapi Profil
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
          {quickAccessModules.map((mod) => (
            <Card 
              key={mod.label} 
              className="hover-elevate cursor-pointer group"
              data-testid={`card-module-${mod.label.toLowerCase()}`}
            >
              <CardContent className="p-4 flex flex-col items-center text-center">
                <div className={`w-12 h-12 rounded-xl ${mod.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                  <mod.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-sm mb-1">{mod.label}</h3>
                <p className="text-xs text-muted-foreground">{mod.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between gap-4 pb-4">
                <CardTitle className="flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-primary" />
                  Peluang Terbaru
                </CardTitle>
                <Button variant="ghost" size="sm" data-testid="button-view-all-opportunities">
                  Lihat Semua <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </CardHeader>
              <CardContent>
                {opportunities.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <Briefcase className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>Belum ada peluang tersedia</p>
                    <Button variant="outline" className="mt-4" data-testid="button-add-opportunity">
                      <Plus className="w-4 h-4 mr-2" /> Tambah Peluang
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {opportunities.slice(0, 5).map((opp) => (
                      <div 
                        key={opp.id} 
                        className="p-4 rounded-lg border hover-elevate cursor-pointer"
                        data-testid={`card-opportunity-${opp.id}`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1 min-w-0">
                            <h4 className="font-semibold truncate">{opp.title}</h4>
                            <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                              {opp.description}
                            </p>
                            <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                              {opp.location && (
                                <span className="flex items-center gap-1">
                                  <MapPin className="w-3 h-3" /> {opp.location}
                                </span>
                              )}
                              {opp.deadline && (
                                <span className="flex items-center gap-1">
                                  <Calendar className="w-3 h-3" /> 
                                  {new Date(opp.deadline).toLocaleDateString('id-ID')}
                                </span>
                              )}
                            </div>
                          </div>
                          <Badge variant="secondary">{opp.category}</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between gap-4 pb-4">
                <CardTitle className="flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5 text-primary" />
                  Marketplace
                </CardTitle>
                <Button variant="ghost" size="sm" data-testid="button-view-all-products">
                  Lihat Semua <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </CardHeader>
              <CardContent>
                {products.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <ShoppingCart className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p>Belum ada produk di marketplace</p>
                    <Button variant="outline" className="mt-4" data-testid="button-add-product">
                      <Plus className="w-4 h-4 mr-2" /> Jual Produk
                    </Button>
                  </div>
                ) : (
                  <div className="grid sm:grid-cols-2 gap-4">
                    {products.slice(0, 4).map((prod) => (
                      <div 
                        key={prod.id} 
                        className="p-4 rounded-lg border hover-elevate cursor-pointer"
                        data-testid={`card-product-${prod.id}`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-16 h-16 rounded-lg bg-slate-100 flex items-center justify-center">
                            <ShoppingCart className="w-6 h-6 text-slate-400" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-semibold text-sm truncate">{prod.name}</h4>
                            <p className="text-xs text-muted-foreground">{prod.category}</p>
                            {prod.price && (
                              <p className="text-sm font-semibold text-primary mt-1">
                                Rp {prod.price} {prod.unit && `/ ${prod.unit}`}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  Statistik
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20">
                  <span className="text-sm">Peluang Aktif</span>
                  <span className="text-xl font-bold text-blue-600">{opportunities.length}</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-green-50 dark:bg-green-900/20">
                  <span className="text-sm">Produk Marketplace</span>
                  <span className="text-xl font-bold text-green-600">{products.length}</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-purple-50 dark:bg-purple-900/20">
                  <span className="text-sm">Status Profil</span>
                  <Badge variant={profile ? "default" : "secondary"}>
                    {profile ? "Lengkap" : "Belum Lengkap"}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Users className="w-5 h-5 text-primary" />
                  Aksi Cepat
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start" data-testid="button-post-tender">
                  <FileText className="w-4 h-4 mr-2" /> Post Peluang Tender
                </Button>
                <Button variant="outline" className="w-full justify-start" data-testid="button-sell-product">
                  <ShoppingCart className="w-4 h-4 mr-2" /> Jual di Marketplace
                </Button>
                <Button variant="outline" className="w-full justify-start" data-testid="button-rent-equipment">
                  <Truck className="w-4 h-4 mr-2" /> Sewakan Alat
                </Button>
                <Button variant="outline" className="w-full justify-start" data-testid="button-find-labor">
                  <Users className="w-4 h-4 mr-2" /> Cari Tenaga Kerja
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
