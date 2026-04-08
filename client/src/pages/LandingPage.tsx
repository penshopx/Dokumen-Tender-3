import { 
  FileText, Shield, LayoutDashboard, HardHat, DollarSign, Recycle,
  BookOpen, Users, Building, Building2, ShoppingBasket, ShieldCheck, PieChart,
  UserCheck, Truck, Wallet, Leaf, CheckCircle, Mail, Phone, MapPin,
  ChevronRight, ArrowRight, LucideIcon, Cpu, Network, Bot, Sparkles, Zap,
  Award, GraduationCap, FolderOpen, Landmark, Briefcase,
  AlertTriangle, Clock, Search, ClipboardList, Bell, BarChart3,
  XCircle, RefreshCw, BookMarked, Star, TrendingUp
} from "lucide-react";
import { Link as ScrollLink } from "react-scroll";
import { Link } from "wouter";
import { Navbar } from "@/components/Navbar";
import { FeatureCard } from "@/components/FeatureCard";
import { ContactForm } from "@/components/ContactForm";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import type { Module, UserRole, Benefit, HeroContent, CtaContent } from "@shared/schema";

const iconMap: Record<string, LucideIcon> = {
  FileText, Shield, LayoutDashboard, HardHat, DollarSign, Recycle,
  BookOpen, Users, Building, Building2, ShoppingBasket, ShieldCheck, PieChart,
  UserCheck, Truck, Wallet, Leaf, CheckCircle, Mail, Phone, MapPin,
  Award, GraduationCap, FolderOpen, Landmark, Briefcase
};

function getIcon(iconName: string, className: string = "w-6 h-6") {
  const IconComponent = iconMap[iconName];
  if (IconComponent) {
    return <IconComponent className={className} />;
  }
  return <FileText className={className} />;
}

interface LandingContentData {
  hero: HeroContent | null;
  modules: Module[];
  userRoles: UserRole[];
  benefits: Benefit[];
  cta: CtaContent | null;
}

export default function LandingPage() {
  const { data, isLoading } = useQuery<LandingContentData>({
    queryKey: ['/api/landing-content'],
  });

  const quickAccessItems = [
    { icon: <Building2 className="w-6 h-6" />, label: "Legalitas", to: "mod-legalitas" },
    { icon: <ShieldCheck className="w-6 h-6" />, label: "Perizinan", to: "mod-perizinan" },
    { icon: <Award className="w-6 h-6" />, label: "SBU", to: "mod-sbu" },
    { icon: <GraduationCap className="w-6 h-6" />, label: "SKK", to: "mod-skk" },
    { icon: <FileText className="w-6 h-6" />, label: "Tender", to: "mod-tender" },
    { icon: <FolderOpen className="w-6 h-6" />, label: "Proyek", to: "mod-proyek" },
  ];

  const hero = data?.hero;
  const modules = data?.modules || [];
  const userRoles = data?.userRoles || [];
  const benefits = data?.benefits || [];
  const cta = data?.cta;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar />

      {/* ─── HERO ─── */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={hero?.backgroundImage || "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=2070&auto=format&fit=crop"}
            alt="Document Services"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/96 via-slate-900/82 to-slate-900/60" />
        </div>

        <div className="container relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white space-y-6"
          >
            {isLoading ? (
              <div className="space-y-4">
                <Skeleton className="h-8 w-64 bg-white/20" />
                <Skeleton className="h-16 w-full bg-white/20" />
                <Skeleton className="h-24 w-full bg-white/20" />
              </div>
            ) : (
              <>
                <div className="flex flex-wrap gap-2">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 border border-accent/30 text-accent font-semibold text-sm backdrop-blur-sm">
                    <span className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
                    </span>
                    {hero?.badge || "Platform Layanan Dokumen & Konsultasi Usaha #1"}
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-300 font-semibold text-xs backdrop-blur-sm">
                    <Cpu className="w-3 h-3" />
                    Powered by OpenClaw AI
                  </div>
                </div>
                
                <h1 className="font-extrabold leading-tight text-white drop-shadow-sm">
                  Urus <span className="text-accent">Legalitas, Perizinan, Sertifikasi, Tender,</span> dan Dokumen Proyek Dalam Satu Platform
                </h1>
                
                <p className="text-lg text-slate-300 leading-relaxed max-w-xl">
                  Dari pengecekan kelayakan, pengumpulan dokumen, review compliance, sampai tracking progress dan hasil akhir — semua terintegrasi, cepat, dan profesional.
                </p>
                
                <div className="flex flex-wrap gap-4 pt-4">
                  <ScrollLink to="eligibility" smooth={true} offset={-80}>
                    <Button size="lg" className="bg-accent hover:bg-accent/90 text-slate-900 font-bold px-8 h-12">
                      Cek Kelayakan Sekarang <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </ScrollLink>
                  <Link href="/agent-hub">
                    <Button variant="outline" size="lg" className="border-amber-400/50 hover:bg-amber-500/10 text-amber-300 hover:text-amber-200 h-12 gap-2">
                      <Cpu className="w-4 h-4" />
                      Coba OpenClaw AI
                    </Button>
                  </Link>
                  <ScrollLink to="ekosistem" smooth={true} offset={-80}>
                    <Button variant="ghost" size="lg" className="text-white/80 hover:text-white hover:bg-white/10 h-12">
                      Lihat Layanan
                    </Button>
                  </ScrollLink>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10">
                  {[
                    { value: "1.200+", label: "Klien Aktif" },
                    { value: "4.800+", label: "Case Selesai" },
                    { value: "Rp 2,4T+", label: "Tender Didampingi" },
                  ].map((stat, i) => (
                    <div key={i} className="text-center">
                      <p className="text-xl font-extrabold text-accent">{stat.value}</p>
                      <p className="text-xs text-slate-400">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </>
            )}
          </motion.div>

          {/* Quick Access Grid Floating Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 shadow-2xl"
          >
            <h3 className="text-white font-semibold mb-6 text-center border-b border-white/10 pb-4">Akses Cepat Layanan</h3>
            <div className="grid grid-cols-2 gap-4">
              {quickAccessItems.map((item, idx) => (
                <ScrollLink 
                  key={idx} 
                  to={item.to} 
                  smooth={true} 
                  offset={-120}
                  className="group flex items-center gap-3 p-4 bg-white/5 hover:bg-white/15 rounded-xl cursor-pointer transition-all border border-transparent hover:border-accent/30"
                >
                  <div className="p-2 bg-accent/20 rounded-lg text-accent group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <span className="text-white font-medium group-hover:text-accent transition-colors">{item.label}</span>
                </ScrollLink>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-white/10">
              <Link href="/agent-hub">
                <div className="flex items-center gap-3 p-3 bg-amber-500/10 hover:bg-amber-500/20 rounded-xl cursor-pointer transition-all border border-amber-500/20">
                  <div className="p-2 bg-amber-500/20 rounded-lg">
                    <Cpu className="w-5 h-5 text-amber-400" />
                  </div>
                  <div>
                    <p className="text-amber-300 font-semibold text-sm">OpenClaw AI Hub</p>
                    <p className="text-slate-400 text-xs">Tanya multi-agent AI kami</p>
                  </div>
                </div>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Mobile Quick Access Bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-slate-200 py-4 lg:hidden z-20 overflow-x-auto">
          <div className="container flex gap-6 min-w-max px-6">
            {quickAccessItems.map((item, idx) => (
              <ScrollLink 
                key={idx}
                to={item.to}
                smooth={true}
                offset={-100}
                className="flex flex-col items-center gap-2 min-w-[70px] cursor-pointer opacity-80 hover:opacity-100"
              >
                <div className="p-3 bg-slate-100 rounded-full text-slate-700 shadow-sm">
                  {item.icon}
                </div>
                <span className="text-xs font-medium text-slate-600 whitespace-nowrap">{item.label}</span>
              </ScrollLink>
            ))}
          </div>
        </div>
      </section>

      {/* ─── MASALAH PASAR ─── */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-red-500 font-bold tracking-wide uppercase text-sm">Masalah yang Sering Terjadi</span>
            <h2 className="mt-2 mb-4">Kenapa Bisnis Gagal di Urusan Dokumen?</h2>
            <p className="text-muted-foreground">Jutaan pelaku usaha dan kontraktor mengalami masalah ini setiap hari. Kami hadir untuk mengakhirinya.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: AlertTriangle, color: "text-red-500 bg-red-50", title: "Dokumen Tersebar", desc: "Dokumen penting tersebar di WhatsApp, email, dan folder pribadi tanpa sistem yang jelas." },
              { icon: Search, color: "text-orange-500 bg-orange-50", title: "Tidak Tahu Progress", desc: "Klien tidak mengetahui status pengurusan dan harus menunggu kabar tanpa kepastian." },
              { icon: Clock, color: "text-amber-500 bg-amber-50", title: "Deadline Terlewat", desc: "Banyak sertifikat dan izin usaha kedaluwarsa karena tidak ada sistem reminder yang baik." },
              { icon: XCircle, color: "text-red-600 bg-red-50", title: "Tender Gagal", desc: "Penawaran ditolak administrasi karena dokumen tidak siap, tidak lengkap, atau tidak sesuai format." },
              { icon: FolderOpen, color: "text-slate-500 bg-slate-50", title: "Proyek Tanpa Kontrol", desc: "Proyek berjalan tanpa dokumen pelaksanaan yang rapi sehingga sulit untuk audit dan klaim." },
              { icon: Users, color: "text-blue-500 bg-blue-50", title: "Koordinasi Tidak Efisien", desc: "Koordinasi antara klien, konsultan, dan tim pengurusan berjalan manual dan lambat." },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.07 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-4 p-6 rounded-2xl border border-slate-100 hover:shadow-md transition-shadow"
                >
                  <div className={`p-3 rounded-xl flex-shrink-0 ${item.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 mb-1">{item.title}</h4>
                    <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── SOLUSI ─── */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-accent font-bold tracking-wide uppercase text-sm">Solusi Terintegrasi</span>
            <h2 className="mt-2 mb-4">Satu Platform, Semua Kebutuhan Dokumen Usaha</h2>
            <p className="text-muted-foreground">Kami menggabungkan jasa konsultansi profesional dengan teknologi AI untuk memberikan pengalaman pengurusan dokumen terbaik.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Building2,
                color: "from-blue-500 to-blue-700",
                title: "Legalitas & Perizinan",
                desc: "NIB, akta perusahaan, KBLI, NPWP, izin sektoral, dan semua dokumen legalitas usaha.",
                items: ["Pendirian PT/CV/Firma", "Perizinan OSS & NIB", "SIUJK / IUJK Konstruksi", "Izin Lingkungan & AMDAL"],
              },
              {
                icon: Award,
                color: "from-amber-500 to-orange-600",
                title: "Sertifikasi & Compliance",
                desc: "SBU, SKK, ISO 9001/14001/45001, SMK3, dan sertifikasi profesi & sistem manajemen.",
                items: ["SBU Kontraktor & Konsultan", "SKK Tenaga Ahli & Terampil", "ISO & SMK3 Readiness", "Gap Analysis & Renewal"],
              },
              {
                icon: FileText,
                color: "from-green-500 to-emerald-700",
                title: "Tender Desk",
                desc: "Dari eligibility check, compliance matrix, hingga pendampingan submit penawaran.",
                items: ["Go / No-Go Scoring", "Review Administrasi & Teknis", "Compliance Matrix Builder", "Post-Mortem Analisis"],
              },
              {
                icon: ClipboardList,
                color: "from-purple-500 to-violet-700",
                title: "Project Document Control",
                desc: "Administrasi proyek dari kontrak, pelaksanaan, hingga serah terima dan arsip akhir.",
                items: ["Kontrak & Addendum", "Berita Acara & Laporan", "Submittal Register", "Close-Out & Arsip"],
              },
            ].map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                >
                  <div className={`bg-gradient-to-br ${card.color} p-6`}>
                    <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-white font-bold text-lg">{card.title}</h3>
                    <p className="text-white/80 text-sm mt-1 leading-relaxed">{card.desc}</p>
                  </div>
                  <div className="p-5">
                    <ul className="space-y-2">
                      {card.items.map((item, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-slate-600">
                          <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── CARA KERJA ─── */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-accent font-bold tracking-wide uppercase text-sm">Cara Kerja</span>
            <h2 className="mt-2 mb-4">6 Langkah Mudah Menuju Dokumen Selesai</h2>
            <p className="text-muted-foreground">Proses yang biasanya rumit dan tidak transparan kini menjadi jelas, terstruktur, dan bisa dipantau secara real-time.</p>
          </div>
          <div className="relative">
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-slate-200 -translate-y-1/2 mx-32" />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {[
                { step: "01", icon: Search, title: "Pilih Layanan", desc: "Tentukan jenis dokumen yang dibutuhkan", color: "bg-blue-500" },
                { step: "02", icon: FolderOpen, title: "Upload Dokumen", desc: "Unggah dokumen awal via drag-and-drop", color: "bg-indigo-500" },
                { step: "03", icon: ClipboardList, title: "Checklist & Gap", desc: "Sistem auto-analisis kekurangan dokumen", color: "bg-violet-500" },
                { step: "04", icon: Users, title: "Tim Mendampingi", desc: "Konsultan kami proses & dampingi Anda", color: "bg-purple-500" },
                { step: "05", icon: BarChart3, title: "Pantau Progress", desc: "Tracking status real-time di portal Anda", color: "bg-amber-500" },
                { step: "06", icon: Bell, title: "Terima & Reminder", desc: "Hasil dikirim + reminder renewal otomatis", color: "bg-green-500" },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    viewport={{ once: true }}
                    className="relative flex flex-col items-center text-center"
                  >
                    <div className={`w-14 h-14 rounded-full ${item.color} flex items-center justify-center mb-4 shadow-lg z-10`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-xs font-bold text-slate-400 mb-1">{item.step}</span>
                    <h4 className="font-bold text-slate-800 text-sm mb-1">{item.title}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ─── SERVICES ─── */}
      <section id="ekosistem" className="section bg-slate-50">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-accent font-bold tracking-wide uppercase text-sm">6 Layanan Inti</span>
            <h2 className="mt-2 mb-6">Jasa & Konsultasi Dokumen Usaha Konstruksi</h2>
            <p className="text-lg text-muted-foreground">
              Kami melayani seluruh kebutuhan dokumen badan usaha — dari legalitas perusahaan, perizinan, sertifikasi SBU & SKK, hingga dokumen tender dan proyek.
            </p>
          </div>

          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, idx) => (
                <Skeleton key={idx} className="h-64 rounded-xl" />
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {modules.map((mod) => (
                <div key={mod.id} id={mod.anchorId || undefined}>
                  <FeatureCard 
                    featured={mod.type === "featured"}
                    type={mod.type === "safety" ? "safety" : mod.type === "circular" ? "circular" : "default"}
                    featuredLabel={mod.featuredLabel || undefined}
                    icon={getIcon(mod.icon)}
                    title={mod.title}
                    description={mod.description}
                    features={mod.features}
                  />
                </div>
              ))}
            </div>
          )}

          {/* Additional Certification Services */}
          <div className="mt-12 bg-gradient-to-r from-slate-800 to-slate-900 rounded-2xl p-8">
            <div className="text-center mb-8">
              <Badge className="bg-amber-500 text-slate-900 mb-3">Sertifikasi Tambahan</Badge>
              <h3 className="text-white text-xl font-bold">Sistem Manajemen & Sertifikasi Lanjutan</h3>
              <p className="text-slate-400 text-sm mt-2">Tingkatkan kredibilitas dan daya saing perusahaan Anda di tender pemerintah & swasta</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { icon: Shield, label: "ISO 9001", desc: "Sistem Manajemen Mutu" },
                { icon: Leaf, label: "ISO 14001", desc: "Sistem Manajemen Lingkungan" },
                { icon: HardHat, label: "ISO 45001 / SMK3", desc: "Sistem Manajemen K3" },
                { icon: ShieldCheck, label: "ISO 37001", desc: "Sistem Manajemen Anti Penyuapan" },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-start gap-3 hover:bg-white/10 transition-colors">
                    <div className="p-2 bg-amber-500/20 rounded-lg flex-shrink-0">
                      <Icon className="w-5 h-5 text-amber-400" />
                    </div>
                    <div>
                      <p className="text-white font-bold text-sm">{item.label}</p>
                      <p className="text-slate-400 text-xs">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ─── FITUR UNGGULAN ─── */}
      <section id="eligibility" className="py-20 bg-white">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-accent font-bold tracking-wide uppercase text-sm">Fitur Unggulan</span>
            <h2 className="mt-2 mb-4">Teknologi yang Membuat Kami Berbeda</h2>
            <p className="text-muted-foreground">Lebih dari sekadar jasa pengurusan dokumen — kami adalah sistem operasi untuk compliance dan dokumen usaha Anda.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Search,
                color: "bg-blue-600",
                title: "Smart Eligibility Checker",
                desc: "Jawab beberapa pertanyaan, sistem langsung memberi rekomendasi layanan, dokumen kurang, estimasi biaya, dan tingkat kesiapan Anda.",
                badge: "Coba Gratis",
              },
              {
                icon: ClipboardList,
                color: "bg-indigo-600",
                title: "Dynamic Checklist Engine",
                desc: "Checklist otomatis berubah sesuai jenis badan usaha, bidang usaha KBLI, klasifikasi SBU, tipe tender, dan nilai proyek.",
                badge: "AI-Powered",
              },
              {
                icon: Cpu,
                color: "bg-amber-500",
                title: "AI Document Review",
                desc: "Upload dokumen — sistem mendeteksi file kurang, masa berlaku habis, data tidak sinkron antar dokumen, dan potensi red flag tender.",
                badge: "OpenClaw",
              },
              {
                icon: BarChart3,
                color: "bg-green-600",
                title: "Case Tracker Real-Time",
                desc: "Status rinci per case dari lead masuk, verifikasi, proses lembaga, hingga serah terima. Klien selalu tahu posisi dokumennya.",
                badge: "Live Status",
              },
              {
                icon: Bell,
                color: "bg-orange-500",
                title: "Deadline & Renewal Radar",
                desc: "Reminder otomatis SBU habis masa berlaku, SKK tenaga ahli, ISO surveillance, dan semua dokumen legal perusahaan.",
                badge: "Auto-Remind",
              },
              {
                icon: FileText,
                color: "bg-purple-600",
                title: "Tender Intelligence Center",
                desc: "Go/No-Go scoring, compliance matrix builder, risk register tender, final submission checklist, dan evaluasi kekuatan penawaran.",
                badge: "Premium",
              },
            ].map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  viewport={{ once: true }}
                  className="bg-slate-50 rounded-2xl p-6 border border-slate-100 hover:shadow-lg transition-all hover:-translate-y-1"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl ${feat.color} flex items-center justify-center`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <Badge variant="secondary" className="text-xs">{feat.badge}</Badge>
                  </div>
                  <h4 className="font-bold text-slate-800 mb-2">{feat.title}</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">{feat.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── OPENCLAW AI ENGINE ─── */}
      <section className="py-20 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(#f59e0b 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        
        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold">
                <Cpu className="w-3.5 h-3.5" />
                AI Execution Engine
              </div>
              <h2 className="text-white text-3xl md:text-4xl font-extrabold leading-tight">
                Ditenagai oleh <span className="text-amber-400">OpenClaw</span> —<br/>
                Arsitektur Multi-Agent AI
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed">
                OpenClaw adalah execution engine berbasis OpenAI Agents SDK. Setiap permintaan dianalisis oleh <strong className="text-white">Orchestrator</strong>, lalu didelegasikan ke <strong className="text-white">8 agen spesialis</strong> yang tepat — tersembunyi di balik layar, terasa seperti asisten yang cerdas.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: Network, title: "Orchestrator", desc: "Koordinasi & routing tugas" },
                  { icon: Building2, title: "Agen Legalitas", desc: "NIB, OSS, KBLI, AHU" },
                  { icon: Award, title: "Agen Sertifikasi", desc: "SBU, SKK, ISO, SMK3" },
                  { icon: FileText, title: "Agen Tender", desc: "Go/No-Go, compliance matrix" },
                  { icon: FolderOpen, title: "Agen Proyek", desc: "Kontrak, laporan, close-out" },
                  { icon: Search, title: "Agen Doc Review", desc: "OCR, gap analysis, expiry" },
                  { icon: BookMarked, title: "Agen Knowledge", desc: "Regulasi, FAQ, drafting" },
                  { icon: Users, title: "Agen Sales", desc: "Intake & rekomendasi layanan" },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="flex items-start gap-3 bg-slate-800/50 border border-slate-700/50 rounded-xl p-3">
                      <div className="p-1.5 bg-amber-500/10 rounded-lg flex-shrink-0">
                        <Icon className="w-4 h-4 text-amber-400" />
                      </div>
                      <div>
                        <p className="text-white text-sm font-semibold">{item.title}</p>
                        <p className="text-slate-500 text-xs">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
              <Link href="/agent-hub">
                <Button className="bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold px-6 h-11 shadow-lg shadow-amber-900/30" data-testid="button-open-agent-hub">
                  <Cpu className="w-4 h-4 mr-2" />
                  Buka Agent Hub OpenClaw
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-slate-800/80 border border-slate-700 rounded-2xl p-6 backdrop-blur-sm">
                <div className="flex items-center gap-3 mb-5 pb-4 border-b border-slate-700">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg">
                    <Cpu className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm">OpenClaw Agent Hub</p>
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-xs text-emerald-400">8 Agen Aktif</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-lg bg-slate-600 flex items-center justify-center flex-shrink-0">
                      <Network className="w-3.5 h-3.5 text-slate-300" />
                    </div>
                    <div className="bg-slate-700 rounded-xl rounded-tl-sm px-3 py-2 text-slate-300 text-xs max-w-xs">
                      Permintaan diterima: "Kami ingin mengurus SBU Konstruksi Gred B dan ISO 9001"
                    </div>
                  </div>
                  <div className="flex items-start gap-3 ml-4">
                    <div className="w-6 h-6 rounded-lg bg-blue-900 border border-blue-700 flex items-center justify-center flex-shrink-0">
                      <Award className="w-3 h-3 text-blue-400" />
                    </div>
                    <div className="bg-blue-900/50 border border-blue-800 rounded-xl rounded-tl-sm px-3 py-2 text-blue-300 text-xs max-w-xs">
                      <p className="font-semibold text-blue-200 mb-1">Agen Sertifikasi SBU</p>
                      Akta PT, NPWP, SKK Tenaga Ahli (min. 3 orang), Laporan Keuangan 2 tahun...
                    </div>
                  </div>
                  <div className="flex items-start gap-3 ml-4">
                    <div className="w-6 h-6 rounded-lg bg-green-900 border border-green-700 flex items-center justify-center flex-shrink-0">
                      <Shield className="w-3 h-3 text-green-400" />
                    </div>
                    <div className="bg-green-900/30 border border-green-800/50 rounded-xl rounded-tl-sm px-3 py-2 text-green-300 text-xs max-w-xs">
                      <p className="font-semibold text-green-200 mb-1">Agen ISO & SMK3</p>
                      Gap analysis ISO 9001: 14 klausul perlu perhatian. Estimasi 3-4 bulan implementasi...
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 pl-2 pt-1">
                    <Zap className="w-3 h-3 text-amber-500" />
                    Powered by OpenAI Agents SDK • gpt-4o-mini
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── EKOSISTEM KOMPETENSI COLLABORATION ─── */}
      <section className="py-20 bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle, #a78bfa 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-violet-500/10 rounded-full blur-3xl" />
        
        <div className="container relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/20 border border-violet-400/30 text-violet-300 text-sm font-semibold mb-4">
              <Sparkles className="w-4 h-4" />
              Kolaborasi Strategis
            </div>
            <h2 className="text-white text-3xl md:text-4xl font-extrabold mb-4">
              Sinergi dengan <span className="text-violet-400">Ekosistem Kompetensi</span>
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed">
              Bisnis jasa pengurusan dokumen dan ekosistem edukasi kompetensi berkolaborasi secara positif. Klien yang lebih kompeten = dokumen yang lebih mudah diurus. Perusahaan yang terurus dokumennya = lebih mudah naik kelas.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            {/* Left: Dokumen Services */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white/5 border border-white/10 rounded-2xl p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">DokumenTender.com</h3>
                  <p className="text-slate-400 text-sm">Jasa Dokumen & Konsultansi</p>
                </div>
              </div>
              <ul className="space-y-3">
                {[
                  "Pengurusan legalitas & perizinan usaha",
                  "Sertifikasi SBU, SKK, ISO, SMK3",
                  "Pendampingan dokumen tender & proyek",
                  "Case tracking & deadline management",
                  "AI-powered document review & drafting",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-300 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Right: Ekosistem Kompetensi */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-white/5 border border-white/10 rounded-2xl p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">Ekosistem Kompetensi</h3>
                  <p className="text-slate-400 text-sm">Produk Digital Edukasi</p>
                </div>
              </div>
              <ul className="space-y-3">
                {[
                  "eBook & panduan praktis legalitas & sertifikasi",
                  "eCourse terstruktur persiapan SBU & SKK",
                  "Chatbot AI pendamping belajar & konsultasi",
                  "Mini Apps: kalkulator, simulator, self-assessment",
                  "Template SOP, checklist, & dokumen implementasi",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-violet-400 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-300 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Collaboration Points */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: RefreshCw,
                title: "Klien Lebih Siap",
                desc: "Klien yang belajar via Ekosistem Kompetensi datang dengan dokumen lebih lengkap — proses pengurusan lebih cepat.",
              },
              {
                icon: TrendingUp,
                title: "Upsell Natural",
                desc: "Setelah mengurus SBU, klien butuh belajar cara mempertahankannya. Ekosistem Kompetensi adalah jawabannya.",
              },
              {
                icon: Bell,
                title: "Renewal & Edukasi",
                desc: "Reminder perpanjangan SBU/SKK diiringi rekomendasi modul update kompetensi yang relevan.",
              },
              {
                icon: Star,
                title: "Retensi Lebih Tinggi",
                desc: "Klien yang teredukasi lebih loyal, lebih patuh compliance, dan lebih banyak repeat order layanan.",
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-violet-500/20 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-violet-300" />
                  </div>
                  <h4 className="text-white font-bold mb-2">{item.title}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── USERS / SEGMEN ─── */}
      <section id="pengguna" className="section bg-white border-y border-slate-100">
        <div className="container">
          <h2 className="text-center mb-4">Siapa yang Kami Layani?</h2>
          <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12">Dari BUJK baru hingga kontraktor besar, dari tenaga ahli perorangan hingga instansi pemerintah — kami melayani semua.</p>
          
          {isLoading ? (
            <div className="flex flex-wrap justify-center gap-6">
              {[...Array(5)].map((_, idx) => (
                <Skeleton key={idx} className="h-40 w-48 rounded-2xl" />
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap justify-center gap-6">
              {userRoles.map((role) => (
                <div key={role.id} className="group bg-slate-50 p-6 rounded-2xl w-48 text-center hover:bg-white hover:shadow-xl hover:scale-105 transition-all duration-300 border border-slate-100 hover:border-accent/20">
                  <div className="w-16 h-16 mx-auto mb-4 bg-white rounded-full flex items-center justify-center text-accent shadow-sm group-hover:bg-accent group-hover:text-white transition-colors">
                    {getIcon(role.icon, "w-8 h-8")}
                  </div>
                  <h3 className="text-lg font-bold mb-1">{role.title}</h3>
                  <p className="text-sm text-muted-foreground">{role.subtitle}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ─── WHY US ─── */}
      <section id="tentang" className="section bg-slate-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl -z-0 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -z-0 pointer-events-none" />

        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="mb-6">Kenapa Percayakan Dokumen Usaha ke <br/><span className="text-accent">DokumenTender.com</span>?</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Kami memahami kompleksitas regulasi jasa konstruksi Indonesia. Layanan kami memastikan setiap dokumen yang kami proses legal, tepat, dan sesuai regulasi terbaru.
              </p>
              
              {isLoading ? (
                <div className="space-y-4">
                  {[...Array(5)].map((_, idx) => (
                    <Skeleton key={idx} className="h-8 w-full" />
                  ))}
                </div>
              ) : (
                <ul className="space-y-4">
                  {benefits.map((benefit) => (
                    <li key={benefit.id} className="flex items-start gap-3">
                      <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-slate-700 font-medium">{benefit.text}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-8 border-l-4 border-l-amber-500 shadow-lg hover:shadow-xl transition-shadow flex gap-6 items-start">
                <div className="bg-amber-100 p-4 rounded-xl text-amber-600">
                  <Cpu className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-amber-600 mb-2">AI-Powered dengan OpenClaw</h3>
                  <p className="text-slate-600">
                    Engine multi-agent kami (OpenClaw) dengan 8 agen spesialis mempercepat penyusunan draft dokumen tender, legalitas, dan proyek — akurat, cepat, dan sesuai regulasi.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-8 border-l-4 border-l-blue-500 shadow-lg hover:shadow-xl transition-shadow flex gap-6 items-start">
                <div className="bg-blue-100 p-4 rounded-xl text-blue-600">
                  <Award className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-blue-600 mb-2">Sesuai Regulasi Terkini</h3>
                  <p className="text-slate-600">
                    Semua dokumen yang kami proses mengacu pada UUJK No.2/2017, Perpres 16/2018, dan Permen PUPR terbaru — termasuk standar LPJK, BNSP, dan lembaga sertifikasi terkait.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-8 border-l-4 border-l-green-500 shadow-lg hover:shadow-xl transition-shadow flex gap-6 items-start">
                <div className="bg-green-100 p-4 rounded-xl text-green-600">
                  <Users className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-green-600 mb-2">Model Pusat + Fasilitator</h3>
                  <p className="text-slate-600">
                    Pusat mengendalikan mutu dan compliance, fasilitator lapangan mendampingi klien lokal. Jangkauan nasional dengan standar pelayanan yang seragam.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
        
        <div className="container relative z-10 text-center">
          <Badge className="bg-white/20 text-white border-0 mb-6 text-sm">
            Konsultasi Awal Gratis
          </Badge>
          <h2 className="text-white text-3xl md:text-5xl mb-6">
            {cta?.title || "Butuh Bantuan Dokumen Usaha Konstruksi?"}
          </h2>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-10">
            {cta?.subtitle || "Kami siap membantu dari legalitas, perizinan, SBU, SKK, hingga dokumen tender dan proyek. Konsultasi awal gratis."}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-accent text-slate-900 hover:bg-accent/90 text-lg px-8 py-6 h-auto shadow-xl shadow-accent/20"
              onClick={() => window.location.href = "/api/login"}
              data-testid="button-cta-register"
            >
              {cta?.primaryButtonText || "Mulai Konsultasi Gratis"}
            </Button>
            <Link href="/agent-hub">
              <Button 
                variant="outline" 
                size="lg" 
                className="border-white text-white hover:bg-white hover:text-primary text-lg px-8 py-6 h-auto bg-transparent gap-2"
                data-testid="button-cta-ai"
              >
                <Cpu className="w-5 h-5" />
                Coba OpenClaw AI
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer id="footer" className="bg-slate-900 text-slate-300 py-16 border-t border-slate-800">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="bg-accent p-1.5 rounded text-white">
                  <Building2 className="h-5 w-5" />
                </div>
                <span className="text-xl font-bold text-white">
                  DokumenTender<span className="text-accent">.com</span>
                </span>
              </div>
              <p className="text-sm leading-relaxed text-slate-400">
                Platform digital terpadu untuk layanan legalitas, perizinan, sertifikasi, tender, dan proyek — ditenagai OpenClaw AI.
              </p>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-accent hover:text-slate-900 transition-colors cursor-pointer">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-accent hover:text-slate-900 transition-colors cursor-pointer">
                  <Phone className="w-5 h-5" />
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Layanan Dokumen</h4>
              <ul className="space-y-3 text-sm">
                <li><ScrollLink to="mod-legalitas" smooth={true} offset={-100} className="hover:text-accent transition-colors cursor-pointer">Legalitas Usaha</ScrollLink></li>
                <li><ScrollLink to="mod-perizinan" smooth={true} offset={-100} className="hover:text-accent transition-colors cursor-pointer">Perizinan Usaha</ScrollLink></li>
                <li><ScrollLink to="mod-sbu" smooth={true} offset={-100} className="hover:text-accent transition-colors cursor-pointer">Sertifikasi SBU</ScrollLink></li>
                <li><ScrollLink to="mod-skk" smooth={true} offset={-100} className="hover:text-accent transition-colors cursor-pointer">Sertifikasi SKK</ScrollLink></li>
                <li><ScrollLink to="ekosistem" smooth={true} offset={-100} className="hover:text-accent transition-colors cursor-pointer">ISO & SMK3</ScrollLink></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Layanan Lainnya</h4>
              <ul className="space-y-3 text-sm">
                <li><ScrollLink to="mod-tender" smooth={true} offset={-100} className="hover:text-accent transition-colors cursor-pointer">Dokumen Tender</ScrollLink></li>
                <li><ScrollLink to="mod-proyek" smooth={true} offset={-100} className="hover:text-accent transition-colors cursor-pointer">Dokumen Proyek</ScrollLink></li>
                <li><Link href="/agent-hub" className="hover:text-accent transition-colors">OpenClaw AI Hub</Link></li>
                <li><Link href="/verify" className="hover:text-accent transition-colors">Verifikasi Dokumen</Link></li>
                <li><ScrollLink to="eligibility" smooth={true} offset={-100} className="hover:text-accent transition-colors cursor-pointer">Eligibility Checker</ScrollLink></li>
              </ul>
            </div>

            <div className="lg:col-span-1">
              <h4 className="text-white font-bold mb-6">Kontak Cepat</h4>
              <div className="space-y-4 text-sm mb-6">
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-accent" />
                  <span>hello@dokumentender.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-accent" />
                  <span>+62 21 5555 8888</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-accent" />
                  <span>Jakarta, Indonesia</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-slate-800 pt-12">
             <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                  <h3 className="text-white text-2xl font-bold mb-3">Kirim Pesan ke Kami</h3>
                  <p className="text-slate-400 mb-6">Konsultasi gratis, tim kami akan merespons dalam 1x24 jam.</p>
                </div>
                <div>
                  <ContactForm />
                </div>
             </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-slate-500">
            <p>© 2025 DokumenTender.com. Hak cipta dilindungi.</p>
            <div className="flex items-center gap-2">
              <Cpu className="w-3.5 h-3.5 text-amber-500" />
              <span>Powered by OpenClaw AI (OpenAI Agents SDK)</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
