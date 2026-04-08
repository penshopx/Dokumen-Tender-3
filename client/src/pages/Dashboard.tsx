import { useAuth } from "@/hooks/use-auth";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { NotificationCenter } from "@/components/NotificationCenter";
import { SmartSearch } from "@/components/SmartSearch";
import { ActivityTimeline } from "@/components/ActivityTimeline";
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
  Calendar,
  MessageSquare,
  Sparkles,
  ExternalLink,
  BarChart3,
  Award,
  GraduationCap,
  FolderOpen,
  ShieldCheck,
  UserCheck,
  Cpu,
  ClipboardList,
  BadgeCheck
} from "lucide-react";
import { Link, useLocation } from "wouter";
import type { Opportunity, Product, UserProfile } from "@shared/schema";

const moduleLinks: Record<string, string> = {
  "Legalitas": "/tender-generator",
  "Perizinan": "/tender-generator",
  "SBU": "/tender-generator",
  "SKK": "/tender-generator",
  "Tender": "/tender-generator",
  "Proyek": "/projects",
  "Dokumen Proyek": "/projects",
  "Laporan": "/projects",
  "AI Hub": "/agent-hub",
};

const coreServices = [
  { icon: Building2, label: "Legalitas Usaha", description: "PT, CV, NIB, NPWP", color: "bg-slate-600", link: "/tender-generator" },
  { icon: ShieldCheck, label: "Perizinan", description: "SIUJK, IUJK, OSS", color: "bg-blue-600", link: "/tender-generator" },
  { icon: Award, label: "Sertifikasi SBU", description: "SBU Kontraktor & Konsultan", color: "bg-amber-500", link: "/tender-generator" },
  { icon: GraduationCap, label: "Sertifikasi SKK", description: "SKA & SKT Tenaga Ahli", color: "bg-purple-600", link: "/tender-generator" },
  { icon: FileText, label: "Dokumen Tender", description: "Penawaran, BOQ, RAB", color: "bg-green-600", link: "/tender-generator" },
  { icon: FolderOpen, label: "Dokumen Proyek", description: "Kontrak, BA, Laporan", color: "bg-orange-600", link: "/projects" },
];

const modulesByStakeholder: Record<string, Array<{icon: any, label: string, description: string, color: string}>> = {
  kontraktor: [
    { icon: Building2, label: "Legalitas", description: "PT/CV & NIB usaha", color: "bg-slate-600" },
    { icon: ShieldCheck, label: "Perizinan", description: "SIUJK & izin operasional", color: "bg-blue-600" },
    { icon: Award, label: "SBU", description: "Sertifikasi badan usaha", color: "bg-amber-500" },
    { icon: FileText, label: "Tender", description: "Generate dok. penawaran", color: "bg-green-600" },
    { icon: FolderOpen, label: "Proyek", description: "Kontrak & berita acara", color: "bg-orange-600" },
    { icon: Cpu, label: "AI Hub", description: "OpenClaw multi-agent", color: "bg-indigo-600" },
  ],
  konsultan: [
    { icon: Building2, label: "Legalitas", description: "PT/CV & NIB usaha", color: "bg-slate-600" },
    { icon: Award, label: "SBU Konsultan", description: "SBU Perencana & Pengawas", color: "bg-amber-500" },
    { icon: GraduationCap, label: "SKK", description: "Sertifikat tenaga ahli", color: "bg-purple-600" },
    { icon: FileText, label: "Dok. Tender", description: "KAK & penawaran konsultan", color: "bg-green-600" },
    { icon: FolderOpen, label: "Dok. Proyek", description: "Laporan & berita acara", color: "bg-orange-600" },
    { icon: Cpu, label: "AI Hub", description: "OpenClaw multi-agent", color: "bg-indigo-600" },
  ],
  vendor: [
    { icon: Building2, label: "Legalitas", description: "Legalitas badan usaha", color: "bg-slate-600" },
    { icon: ShieldCheck, label: "Perizinan", description: "Izin usaha & operasional", color: "bg-blue-600" },
    { icon: FileText, label: "Dok. Penawaran", description: "Dokumen penawaran harga", color: "bg-green-600" },
    { icon: FolderOpen, label: "Dok. Kontrak", description: "Kontrak & perjanjian", color: "bg-orange-600" },
    { icon: Cpu, label: "AI Hub", description: "Bantuan AI untuk dokumen", color: "bg-indigo-600" },
    { icon: ClipboardList, label: "Riwayat Dokumen", description: "Semua dokumen Anda", color: "bg-teal-600" },
  ],
  supplier: [
    { icon: Building2, label: "Legalitas", description: "Legalitas badan usaha", color: "bg-slate-600" },
    { icon: ShieldCheck, label: "Perizinan", description: "Izin usaha & distribusi", color: "bg-blue-600" },
    { icon: FileText, label: "Dok. Penawaran", description: "Penawaran supply material", color: "bg-green-600" },
    { icon: FolderOpen, label: "Dok. Kontrak", description: "Perjanjian supply & MoU", color: "bg-orange-600" },
    { icon: Cpu, label: "AI Hub", description: "Bantuan AI untuk dokumen", color: "bg-indigo-600" },
    { icon: ClipboardList, label: "Riwayat Dokumen", description: "Semua dokumen Anda", color: "bg-teal-600" },
  ],
  tenaga_kerja: [
    { icon: GraduationCap, label: "Sertifikasi SKK", description: "SKA & SKT tenaga ahli", color: "bg-purple-600" },
    { icon: BadgeCheck, label: "Portofolio", description: "Sertifikat & pengalaman", color: "bg-blue-600" },
    { icon: FileText, label: "Dok. Kontrak", description: "Kontrak kerja & BAST", color: "bg-green-600" },
    { icon: Cpu, label: "AI Hub", description: "Bantuan AI & konsultasi", color: "bg-indigo-600" },
    { icon: ClipboardList, label: "Riwayat", description: "History proyek & dokumen", color: "bg-teal-600" },
    { icon: UserCheck, label: "Profil Ahli", description: "Update CV & keahlian", color: "bg-amber-500" },
  ],
  masyarakat: [
    { icon: Building2, label: "Cari Kontraktor", description: "BUJK terverifikasi", color: "bg-slate-600" },
    { icon: FileText, label: "Dok. Kontrak", description: "Kontrak konstruksi", color: "bg-green-600" },
    { icon: Award, label: "Verifikasi SBU", description: "Cek legalitas kontraktor", color: "bg-amber-500" },
    { icon: FolderOpen, label: "Dok. Proyek", description: "Pantau progress proyek", color: "bg-orange-600" },
    { icon: Cpu, label: "AI Hub", description: "Konsultasi via AI", color: "bg-indigo-600" },
    { icon: ShieldCheck, label: "Izin Bangunan", description: "Panduan perizinan", color: "bg-blue-600" },
  ],
};

const defaultModules = coreServices;

const welcomeMessages: Record<string, string> = {
  kontraktor: "Kelola dokumen legalitas, SBU, tender, dan proyek Anda dalam satu platform",
  konsultan: "Urus SBU konsultan, SKK tenaga ahli, dan dokumen pengawasan proyek Anda",
  vendor: "Kelola legalitas usaha dan dokumen penawaran Anda dengan mudah",
  supplier: "Siapkan dokumen legalitas dan kontrak supply material Anda",
  tenaga_kerja: "Urus SKK, portofolio, dan dokumen kerja profesional Anda",
  masyarakat: "Temukan kontraktor terverifikasi dan konsultasi dokumen proyek Anda",
};

const quickActionsByStakeholder: Record<string, Array<{icon: any, label: string, testId: string}>> = {
  kontraktor: [
    { icon: Award, label: "Urus SBU Baru", testId: "button-apply-sbu" },
    { icon: FileText, label: "Buat Dokumen Tender", testId: "button-create-tender-doc" },
    { icon: Building2, label: "Update Legalitas", testId: "button-update-legal" },
    { icon: Cpu, label: "Tanya OpenClaw AI", testId: "button-ask-ai" },
  ],
  konsultan: [
    { icon: Award, label: "Urus SBU Konsultan", testId: "button-apply-sbu-consultant" },
    { icon: GraduationCap, label: "Daftarkan SKK Ahli", testId: "button-apply-skk" },
    { icon: FileText, label: "Buat Dok. Penawaran", testId: "button-create-offer-doc" },
    { icon: Cpu, label: "Tanya OpenClaw AI", testId: "button-ask-ai" },
  ],
  vendor: [
    { icon: Building2, label: "Urus Legalitas Usaha", testId: "button-apply-legal" },
    { icon: FileText, label: "Buat Dok. Penawaran", testId: "button-create-offer-doc" },
    { icon: FolderOpen, label: "Siapkan Kontrak", testId: "button-create-contract" },
    { icon: Cpu, label: "Tanya OpenClaw AI", testId: "button-ask-ai" },
  ],
  supplier: [
    { icon: Building2, label: "Urus Legalitas Usaha", testId: "button-apply-legal" },
    { icon: FileText, label: "Buat Dok. Penawaran", testId: "button-create-offer-doc" },
    { icon: FolderOpen, label: "Siapkan MoU Supply", testId: "button-create-mou" },
    { icon: Cpu, label: "Tanya OpenClaw AI", testId: "button-ask-ai" },
  ],
  tenaga_kerja: [
    { icon: GraduationCap, label: "Daftar Uji SKK", testId: "button-apply-skk" },
    { icon: BadgeCheck, label: "Upload Sertifikat", testId: "button-upload-cert" },
    { icon: FileText, label: "Buat Dok. Kontrak", testId: "button-create-contract" },
    { icon: Cpu, label: "Tanya OpenClaw AI", testId: "button-ask-ai" },
  ],
  masyarakat: [
    { icon: Award, label: "Verifikasi Kontraktor", testId: "button-verify-contractor" },
    { icon: FileText, label: "Cek Dok. Tender", testId: "button-check-tender-doc" },
    { icon: ShieldCheck, label: "Info Perizinan", testId: "button-info-permit" },
    { icon: Cpu, label: "Tanya OpenClaw AI", testId: "button-ask-ai" },
  ],
};

const defaultQuickActions = [
  { icon: Award, label: "Urus SBU Konstruksi", testId: "button-apply-sbu" },
  { icon: FileText, label: "Generate Dok. Tender", testId: "button-create-tender-doc" },
  { icon: Building2, label: "Urus Legalitas Usaha", testId: "button-apply-legal" },
  { icon: Cpu, label: "Tanya OpenClaw AI", testId: "button-ask-ai" },
];

const stakeholderLabels: Record<string, string> = {
  kontraktor: "Kontraktor / BUJK",
  konsultan: "Konsultan & Perencana",
  vendor: "Vendor",
  supplier: "Supplier",
  tenaga_kerja: "Tenaga Ahli",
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
  const stakeholderType = profile?.stakeholderType || "";
  const quickAccessModules = modulesByStakeholder[stakeholderType] || defaultModules;
  const welcomeMessage = welcomeMessages[stakeholderType] || "Kelola bisnis konstruksi Anda dalam satu platform terintegrasi";
  const quickActions = quickActionsByStakeholder[stakeholderType] || defaultQuickActions;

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
            <SmartSearch />
            <div className="relative">
              <NotificationCenter />
            </div>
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
            {welcomeMessage}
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

        {/* OpenClaw Agent Hub Banner */}
        <Card className="mb-6 overflow-hidden border-0 bg-slate-900 relative">
          <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(#f59e0b 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl" />
          <CardContent className="p-6 relative z-10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-xl shadow-orange-900/30">
                  <BarChart3 className="w-7 h-7 text-white" />
                </div>
                <div className="text-white">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    OpenClaw Agent Hub
                    <Badge className="bg-amber-500 text-slate-900 border-0 text-xs">AI ENGINE</Badge>
                  </h3>
                  <p className="text-slate-400 text-sm mt-1">
                    Multi-Agent AI: Orchestrator + Agen Legalitas, Tender, Proyek & Keuangan
                  </p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/agent-hub">
                  <Button 
                    className="bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold px-6 shadow-lg shadow-amber-900/20"
                    data-testid="button-open-agent-hub"
                  >
                    <Sparkles className="w-4 h-4 mr-2" />
                    Buka Agent Hub
                  </Button>
                </Link>
                <Link href="/ai-chat">
                  <Button 
                    variant="outline"
                    className="border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white"
                    data-testid="button-open-chat"
                  >
                    <MessageSquare className="w-4 h-4 mr-2" />
                    AI Chat
                  </Button>
                </Link>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Agen Legalitas & Perizinan", "Agen Sertifikasi SBU & SKK", "Agen Dokumen Tender", "Agen Dokumen Proyek"].map((tag) => (
                <Badge key={tag} variant="secondary" className="bg-white/5 text-slate-400 border-slate-700/50 text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <Link href="/analytics">
            <Card className="hover-elevate cursor-pointer border-0 bg-gradient-to-r from-violet-500 to-purple-600">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
                    <BarChart3 className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-white">
                    <h3 className="text-lg font-bold">Dashboard Analytics</h3>
                    <p className="text-white/80 text-sm">Visualisasi data bisnis real-time dengan chart dan statistik</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
          <Link href="/verify">
            <Card className="hover-elevate cursor-pointer border-0 bg-gradient-to-r from-cyan-500 to-blue-600">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
                    <Shield className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-white">
                    <h3 className="text-lg font-bold">Verifikasi Dokumen</h3>
                    <p className="text-white/80 text-sm">QR Code untuk verifikasi keaslian dokumen tender</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
          {quickAccessModules.map((mod) => {
            const link = moduleLinks[mod.label];
            const cardContent = (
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
            );
            return link ? (
              <Link key={mod.label} href={link}>{cardContent}</Link>
            ) : (
              <div key={mod.label}>{cardContent}</div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between gap-4 pb-4">
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-primary" />
                  Permintaan Layanan Terbaru
                </CardTitle>
                <Link href="/tender-generator">
                  <Button variant="ghost" size="sm" data-testid="button-view-all-opportunities">
                    Buat Dokumen <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </CardHeader>
              <CardContent>
                {opportunities.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <FileText className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p className="font-medium mb-1">Belum ada dokumen dibuat</p>
                    <p className="text-sm mb-4">Mulai buat dokumen pertama Anda dengan bantuan AI</p>
                    <div className="flex flex-col sm:flex-row gap-2 justify-center">
                      <Link href="/tender-generator">
                        <Button variant="outline" className="gap-2" data-testid="button-add-opportunity">
                          <FileText className="w-4 h-4" /> Buat Dok. Tender
                        </Button>
                      </Link>
                      <Link href="/agent-hub">
                        <Button className="gap-2" data-testid="button-ask-ai-doc">
                          <Cpu className="w-4 h-4" /> Tanya OpenClaw AI
                        </Button>
                      </Link>
                    </div>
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
                  <FolderOpen className="w-5 h-5 text-primary" />
                  Riwayat Dokumen Saya
                </CardTitle>
                <Link href="/tender-generator">
                  <Button variant="ghost" size="sm" data-testid="button-view-all-products">
                    Buat Baru <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </CardHeader>
              <CardContent>
                {products.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <FolderOpen className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p className="font-medium mb-1">Belum ada dokumen tersimpan</p>
                    <p className="text-sm mb-4">Dokumen yang Anda buat akan muncul di sini</p>
                    <Link href="/tender-generator">
                      <Button variant="outline" className="gap-2" data-testid="button-add-product">
                        <Plus className="w-4 h-4" /> Buat Dokumen Baru
                      </Button>
                    </Link>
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
                  <Cpu className="w-5 h-5 text-primary" />
                  Aksi Cepat
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {quickActions.map((action) => {
                  const link = action.testId === "button-ask-ai" ? "/agent-hub" : "/tender-generator";
                  return (
                    <Link key={action.testId} href={link}>
                      <Button 
                        variant="outline" 
                        className="w-full justify-start" 
                        data-testid={action.testId}
                      >
                        <action.icon className="w-4 h-4 mr-2" /> {action.label}
                      </Button>
                    </Link>
                  );
                })}
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mt-6">
          <ActivityTimeline limit={5} />
        </div>
      </main>
    </div>
  );
}
