import { 
  FileText, Shield, LayoutDashboard, HardHat, DollarSign, Recycle,
  BookOpen, Users, Building, Building2, ShoppingBasket, ShieldCheck, PieChart,
  UserCheck, Truck, Wallet, Leaf, CheckCircle, Mail, Phone, MapPin,
  ChevronRight, ArrowRight, LucideIcon, Cpu, Network, Bot, Sparkles, Zap,
  Award, GraduationCap, FolderOpen, Landmark, Briefcase,
  AlertTriangle, Clock, Search, ClipboardList, Bell, BarChart3,
  XCircle, RefreshCw, BookMarked, Star, TrendingUp, Lock, Globe,
  Activity, Brain, Database, Layers, GitBranch, CheckSquare, Timer,
  BarChart, LineChart, PieChart as PieChartIcon, Workflow, Scan, FileCheck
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
  if (IconComponent) return <IconComponent className={className} />;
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
      <section className="relative min-h-[92vh] flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={hero?.backgroundImage || "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=2070&auto=format&fit=crop"}
            alt="Platform Dokumen Konstruksi Indonesia"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/97 via-slate-900/88 to-slate-800/65" />
        </div>

        <div className="container relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white space-y-7"
          >
            {isLoading ? (
              <div className="space-y-4">
                <Skeleton className="h-8 w-64 bg-white/20" />
                <Skeleton className="h-16 w-full bg-white/20" />
              </div>
            ) : (
              <>
                <div className="flex flex-wrap gap-2">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 border border-accent/30 text-accent font-semibold text-sm backdrop-blur-sm">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent"></span>
                    </span>
                    Platform Dokumen Usaha Konstruksi #1 Indonesia
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-300 font-semibold text-xs backdrop-blur-sm">
                    <Cpu className="w-3 h-3" />
                    Ditenagai OpenClaw AI • 8 Agen Spesialis
                  </div>
                </div>
                
                <h1 className="font-extrabold leading-tight text-white drop-shadow-sm text-4xl md:text-5xl">
                  Urus <span className="text-accent">Legalitas, Perizinan, Sertifikasi</span> & Dokumen Tender — Lebih Cepat, Lebih Aman
                </h1>
                
                <p className="text-lg text-slate-300 leading-relaxed max-w-xl">
                  Ribuan BUJK, kontraktor, dan tenaga ahli se-Indonesia mempercayakan pengurusan SBU, SKK, ISO, SIUJK, NIB OSS, dan dokumen tender kepada kami. Proses transparan, tim berpengalaman, dan didukung AI terdepan.
                </p>

                {/* Key facts bar */}
                <div className="bg-white/5 border border-white/10 rounded-xl px-5 py-3 backdrop-blur-sm">
                  <p className="text-xs text-slate-500 mb-2 uppercase tracking-wider font-semibold">Fakta Regulasi 2024–2025</p>
                  <div className="grid grid-cols-3 gap-3 text-center">
                    {[
                      { value: "2,1 Juta+", label: "BUJK Aktif LPJK" },
                      { value: "68%", label: "Penolakan Dok. Tender" },
                      { value: "Rp 45 Jt", label: "Avg. Kerugian Gagal Tender" },
                    ].map((f, i) => (
                      <div key={i}>
                        <p className="text-sm font-extrabold text-red-400">{f.value}</p>
                        <p className="text-[10px] text-slate-500 leading-tight">{f.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-3 pt-2">
                  <ScrollLink to="eligibility" smooth={true} offset={-80}>
                    <Button size="lg" className="bg-accent hover:bg-accent/90 text-slate-900 font-bold px-7 h-12">
                      Cek Kelayakan Gratis <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </ScrollLink>
                  <Link href="/agent-hub">
                    <Button variant="outline" size="lg" className="border-amber-400/50 hover:bg-amber-500/10 text-amber-300 hover:text-amber-200 h-12 gap-2">
                      <Cpu className="w-4 h-4" />
                      Konsultasi dengan AI
                    </Button>
                  </Link>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-2 border-t border-white/10">
                  {[
                    { value: "1.400+", label: "Klien Aktif" },
                    { value: "5.200+", label: "Case Selesai" },
                    { value: "Rp 3,2T+", label: "Nilai Tender Didampingi" },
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

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block"
          >
            <div className="bg-white/8 backdrop-blur-md rounded-2xl p-7 border border-white/15 shadow-2xl space-y-4">
              <h3 className="text-white font-bold text-base border-b border-white/10 pb-3 flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-400" />
                Akses Cepat Layanan
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {quickAccessItems.map((item, idx) => (
                  <ScrollLink 
                    key={idx} 
                    to={item.to} 
                    smooth={true} 
                    offset={-120}
                    className="group flex items-center gap-3 p-3.5 bg-white/5 hover:bg-white/15 rounded-xl cursor-pointer transition-all border border-transparent hover:border-accent/30"
                  >
                    <div className="p-2 bg-accent/20 rounded-lg text-accent group-hover:scale-110 transition-transform">
                      {item.icon}
                    </div>
                    <span className="text-white font-medium group-hover:text-accent transition-colors text-sm">{item.label}</span>
                  </ScrollLink>
                ))}
              </div>
              <Link href="/agent-hub">
                <div className="flex items-center gap-3 p-3.5 bg-amber-500/10 hover:bg-amber-500/20 rounded-xl cursor-pointer transition-all border border-amber-500/20 group">
                  <div className="p-2 bg-amber-500/20 rounded-lg group-hover:scale-110 transition-transform">
                    <Cpu className="w-5 h-5 text-amber-400" />
                  </div>
                  <div>
                    <p className="text-amber-300 font-bold text-sm">OpenClaw AI Hub</p>
                    <p className="text-slate-400 text-xs">8 Agen Spesialis • Jawaban Instan</p>
                  </div>
                </div>
              </Link>
              {/* Live ticker */}
              <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-3 flex items-center gap-3">
                <span className="relative flex h-2 w-2 flex-shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <p className="text-emerald-300 text-xs"><strong>3 klien</strong> sedang proses SBU hari ini</p>
              </div>
            </div>
          </motion.div>
        </div>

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
                <div className="p-3 bg-slate-100 rounded-full text-slate-700 shadow-sm">{item.icon}</div>
                <span className="text-xs font-medium text-slate-600 whitespace-nowrap">{item.label}</span>
              </ScrollLink>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAKTA PASAR ─── */}
      <section className="py-14 bg-slate-900 border-y border-slate-800">
        <div className="container">
          <p className="text-center text-xs text-slate-500 uppercase tracking-widest font-semibold mb-8">
            Kondisi Nyata Industri Konstruksi Indonesia 2024–2025
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {[
              { value: "Rp 515T", label: "Anggaran Infrastruktur APBN 2024", src: "Kemenkeu 2024" },
              { value: "2,1 Jt", label: "BUJK terdaftar di LPJK", src: "LPJK 2024" },
              { value: "68%", label: "Penolakan dok. administrasi tender", src: "LKPP 2023" },
              { value: "4 Jt+", label: "Tenaga kerja butuh SKK", src: "BNSP 2024" },
              { value: "57%", label: "SBU belum diperpanjang tepat waktu", src: "Survey DT.com" },
              { value: "60-90hr", label: "Rata-rata proses SBU manual", src: "Data Lapangan" },
              { value: "Top 3", label: "Sektor GDP — Konstruksi", src: "BPS 2024" },
            ].map((item, idx) => (
              <div key={idx} className="text-center p-4 bg-slate-800/50 rounded-xl border border-slate-700/50">
                <p className="text-lg font-extrabold text-accent leading-tight">{item.value}</p>
                <p className="text-[10px] text-slate-400 leading-tight mt-1">{item.label}</p>
                <p className="text-[9px] text-slate-600 mt-1">({item.src})</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── MASALAH PASAR ─── */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-red-500 font-bold tracking-wide uppercase text-sm">Masalah yang Terjadi di Lapangan</span>
            <h2 className="mt-2 mb-4">Mengapa Ribuan BUJK Gagal di Urusan Dokumen?</h2>
            <p className="text-muted-foreground leading-relaxed">Bukan karena tidak kompeten — tetapi karena regulasi yang terus berubah, proses yang tidak transparan, dan keterbatasan sumber daya manusia untuk urusan administrasi legal. Kami hadir untuk mengubah ini.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { 
                icon: AlertTriangle, color: "text-red-500 bg-red-50 border-red-100",
                title: "Gugur Administrasi di Tender",
                stat: "68% penolakan",
                desc: "Data LKPP 2023: 68% kegagalan tender berasal dari kekurangan dokumen administrasi — bukan kalah teknis atau harga. SBU tidak sesuai subklasifikasi, SKK tenaga ahli masa berlaku habis, atau format surat penawaran tidak tepat.",
                tags: ["SBU Expired", "SKK Tidak Sesuai", "Format Salah"]
              },
              { 
                icon: Clock, color: "text-orange-500 bg-orange-50 border-orange-100",
                title: "Proses SBU Memakan Waktu 60–90 Hari",
                stat: "Rata-rata 73 hari",
                desc: "Pengurusan SBU secara manual — bolak-balik ke asosiasi, upload berkali-kali ke SIKI, menunggu verifikasi tanpa kepastian waktu — rata-rata memakan 2–3 bulan. Padahal tender menunggu.",
                tags: ["SIKI LPJK", "Asosiasi", "Verifikasi Lambat"]
              },
              { 
                icon: XCircle, color: "text-red-600 bg-red-50 border-red-100",
                title: "Sertifikat Kedaluwarsa Tanpa Disadari",
                stat: "57% tidak tepat waktu",
                desc: "Survey internal kami: 57% SBU dan 43% SKK tidak diperbarui tepat waktu karena tidak ada sistem reminder. Perusahaan baru sadar ketika sudah ikut tender atau saat audit klien.",
                tags: ["SBU Habis", "SKK Expired", "ISO Lapse"]
              },
              { 
                icon: Search, color: "text-amber-500 bg-amber-50 border-amber-100",
                title: "Tidak Paham Regulasi yang Terus Berubah",
                stat: "5+ regulasi baru/tahun",
                desc: "Sejak UUJK No.2/2017, telah terbit Perpres 12/2021, Permen PUPR 8/2022 (SBU), dan berbagai SE LPJK. Banyak perusahaan masih menggunakan panduan lama yang sudah tidak berlaku.",
                tags: ["UUJK 2017", "Perpres 12/2021", "Permen PUPR 8/2022"]
              },
              { 
                icon: FolderOpen, color: "text-slate-500 bg-slate-50 border-slate-100",
                title: "Proyek Berjalan Tanpa Dokumen Kontrol",
                stat: "Risiko sengketa tinggi",
                desc: "Banyak proyek tidak punya submittal register, RFI log, atau NCR yang rapi. Saat ada klaim, addendum, atau dispute — tidak ada dokumentasi yang kuat. Ini menjadi risiko hukum serius.",
                tags: ["Klaim Tanpa Bukti", "Sengketa Kontrak", "Close-Out Gagal"]
              },
              { 
                icon: Users, color: "text-blue-500 bg-blue-50 border-blue-100",
                title: "Koordinasi Klien–Konsultan Tidak Efisien",
                stat: "Avg. 14 hari bolak-balik",
                desc: "Tanpa sistem digital terintegrasi, koordinasi terjadi via WhatsApp dan email yang tidak terstruktur. Dokumen hilang, revisi tidak terlacak, dan timeline molor rata-rata 2 minggu dari target awal.",
                tags: ["WhatsApp Chaos", "Revisi Tidak Terlacak", "Molor Timeline"]
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.07 }}
                  viewport={{ once: true }}
                  className={`p-6 rounded-2xl border ${item.color.split(' ').slice(2).join(' ')} hover:shadow-lg transition-shadow`}
                >
                  <div className="flex items-start gap-4 mb-3">
                    <div className={`p-3 rounded-xl flex-shrink-0 ${item.color.split(' ').slice(0, 2).join(' ')}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-slate-800 leading-snug">{item.title}</h4>
                      <span className="text-xs font-bold text-red-500">{item.stat}</span>
                    </div>
                  </div>
                  <p className="text-sm text-slate-500 leading-relaxed mb-3">{item.desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((t, ti) => (
                      <span key={ti} className="text-[10px] bg-white/80 border border-slate-200 text-slate-500 px-2 py-0.5 rounded-full">{t}</span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── SOLUSI ─── */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50/40">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-accent font-bold tracking-wide uppercase text-sm">Solusi Terintegrasi</span>
            <h2 className="mt-2 mb-4">Satu Platform, Semua Kebutuhan Dokumen Usaha Konstruksi</h2>
            <p className="text-muted-foreground leading-relaxed">Kami menggabungkan tim konsultan berpengalaman, teknologi AI generatif, dan sistem otomasi berbasis regulasi Indonesia — bukan sekadar jasa pengurusan biasa.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Building2,
                color: "from-blue-600 to-indigo-700",
                tag: "Fondasi Usaha",
                title: "Legalitas & Perizinan",
                desc: "Pendirian badan usaha hingga izin operasional sektoral. Kami kenali KBLI yang tepat, alur OSS-RBA, dan persyaratan SIUJK — sehingga proses lebih cepat dan tidak bolak-balik.",
                items: [
                  "Pendirian PT/CV/Firma via Notaris & AHU",
                  "NIB OSS-RBA + KBLI Konstruksi yang Tepat",
                  "NPWP Badan Usaha & Rekening Perusahaan",
                  "SIUJK/IUJK Konstruksi via Dinas PU",
                  "Izin Lingkungan, AMDAL, & Dokumen K3",
                ],
                highlight: "Rata-rata 5–14 hari kerja"
              },
              {
                icon: Award,
                color: "from-amber-500 to-orange-600",
                tag: "Sertifikasi Wajib",
                title: "SBU, SKK & ISO",
                desc: "Sertifikasi yang menentukan perusahaan Anda bisa ikut tender mana dan di nilai berapa. Kami handle dari pengumpulan dokumen, upload SIKI, verifikasi asosiasi, hingga terbit.",
                items: [
                  "SBU Kontraktor & Konsultan (semua sub)",
                  "SKK Tenaga Ahli (SKA) & Terampil (SKT)",
                  "Uji Kompetensi LSP/BNSP & Pendampingan",
                  "ISO 9001 / 14001 / 45001 / 37001 & SMK3",
                  "Upgrade, perpanjangan & surveillance audit",
                ],
                highlight: "SBU selesai 3–4 minggu"
              },
              {
                icon: FileText,
                color: "from-green-500 to-emerald-700",
                tag: "Tender Intelligence",
                title: "Tender Desk",
                desc: "Lebih dari sekadar menyiapkan dokumen — kami bantu evaluasi kelayakan, identifikasi risiko, dan pastikan penawaran Anda punya nilai kompetitif yang kuat di mata panitia.",
                items: [
                  "Go/No-Go Scoring berdasarkan data perusahaan",
                  "Compliance Matrix per paket tender",
                  "Review Dok. Adm, Teknis, & Harga (BOQ/RAB)",
                  "Estimasi Harga Satuan & Analisa Harga",
                  "Post-Mortem analisis tender yang gagal",
                ],
                highlight: "Tingkat lolos admin 94%"
              },
              {
                icon: ClipboardList,
                color: "from-purple-500 to-violet-700",
                tag: "Dokumen Proyek",
                title: "Project Doc Control",
                desc: "Administrasi proyek yang rapi sejak kontrak hingga serah terima akhir adalah fondasi klaim yang kuat. Kami bantu dari kick-off sampai close-out.",
                items: [
                  "Kontrak Kerja, Addendum & Perubahan Lingkup",
                  "Berita Acara Kemajuan & Laporan Berkala",
                  "Submittal Register, RFI & NCR Management",
                  "Dokumentasi Klaim & Dispute Resolution",
                  "As-Built Drawing & Arsip Final Proyek",
                ],
                highlight: "Risiko dispute 70% lebih rendah"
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
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1"
                >
                  <div className={`bg-gradient-to-br ${card.color} p-6`}>
                    <Badge className="bg-white/20 text-white border-0 text-xs mb-4">{card.tag}</Badge>
                    <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center mb-3">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-white font-bold text-lg leading-tight">{card.title}</h3>
                    <p className="text-white/80 text-sm mt-1.5 leading-relaxed">{card.desc}</p>
                  </div>
                  <div className="p-5">
                    <ul className="space-y-2 mb-4">
                      {card.items.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                          <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="pt-3 border-t border-slate-100">
                      <p className="text-xs font-bold text-accent">{card.highlight}</p>
                    </div>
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
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-accent font-bold tracking-wide uppercase text-sm">Cara Kerja</span>
            <h2 className="mt-2 mb-4">7 Langkah — Dari Konsultasi ke Dokumen Selesai</h2>
            <p className="text-muted-foreground">Proses yang biasanya tidak transparan dan penuh ketidakpastian kini dapat dipantau real-time oleh Anda.</p>
          </div>
          <div className="relative">
            <div className="hidden lg:block absolute top-[52px] left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent mx-24" />
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
              {[
                { step: "01", icon: Search, title: "Konsultasi & Intent", desc: "AI mendeteksi kebutuhan Anda via chat atau form — tanpa perlu mengisi banyak formulir manual", color: "bg-blue-500", ai: true },
                { step: "02", icon: Scan, title: "Smart Eligibility", desc: "Sistem scoring otomatis menilai kesiapan dokumen & menentukan layanan yang relevan", color: "bg-indigo-500", ai: true },
                { step: "03", icon: FolderOpen, title: "Upload Dokumen", desc: "Upload via drag-and-drop atau WhatsApp. AI ekstrak data dan deteksi dokumen yang kurang", color: "bg-violet-500", ai: true },
                { step: "04", icon: Brain, title: "AI Review & Gap", desc: "OCR + analisis AI mendeteksi data tidak sinkron, masa berlaku habis, dan potensi red flag", color: "bg-purple-600", ai: true },
                { step: "05", icon: Users, title: "Tim Mendampingi", desc: "Konsultan spesialis kami proses dokumen, koordinasi dengan lembaga, dan update Anda secara proaktif", color: "bg-amber-500", ai: false },
                { step: "06", icon: Activity, title: "Track Real-Time", desc: "Portal client — pantau status, download draft, dan tanda tangani persetujuan secara digital", color: "bg-orange-500", ai: false },
                { step: "07", icon: Bell, title: "Terima + Radar", desc: "Dokumen terbit. Sistem Deadline Radar aktif — reminder renewal otomatis sebelum kedaluwarsa", color: "bg-green-500", ai: true },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.07 }}
                    viewport={{ once: true }}
                    className="relative flex flex-col items-center text-center group"
                  >
                    <div className={`w-[52px] h-[52px] rounded-full ${item.color} flex items-center justify-center mb-3 shadow-lg z-10 group-hover:scale-110 transition-transform`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex items-center gap-1 mb-1">
                      <span className="text-[10px] font-bold text-slate-400">{item.step}</span>
                      {item.ai && <Badge className="bg-amber-100 text-amber-700 border-0 text-[9px] px-1 py-0 h-3.5">AI</Badge>}
                    </div>
                    <h4 className="font-bold text-slate-800 text-sm mb-1 leading-tight">{item.title}</h4>
                    <p className="text-[11px] text-slate-500 leading-relaxed">{item.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
          <div className="mt-10 flex justify-center">
            <div className="inline-flex items-center gap-2 text-xs text-slate-400 bg-slate-50 border border-slate-200 rounded-full px-4 py-2">
              <Cpu className="w-3.5 h-3.5 text-amber-500" />
              Langkah ber-label <Badge className="bg-amber-100 text-amber-700 border-0 text-[9px] px-1 py-0 h-3.5 mx-1">AI</Badge> dijalankan otomatis oleh OpenClaw — tidak perlu menunggu staf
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
            <p className="text-lg text-muted-foreground leading-relaxed">
              End-to-end dari legalitas pendirian perusahaan, perizinan sektoral, sertifikasi kompetensi, sistem manajemen, hingga dokumen tender dan proyek — semuanya dalam satu ekosistem.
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

          {/* Sertifikasi Sistem Manajemen */}
          <div className="mt-12 bg-gradient-to-r from-slate-800 to-slate-900 rounded-2xl p-8 md:p-10">
            <div className="text-center mb-8">
              <Badge className="bg-amber-500 text-slate-900 mb-3">Sertifikasi Sistem Manajemen</Badge>
              <h3 className="text-white text-xl font-bold">ISO & SMK3 — Meningkatkan Nilai Tender dan Kredibilitas</h3>
              <p className="text-slate-400 text-sm mt-2 max-w-2xl mx-auto">
                Semakin banyak BUMN, BHMN, dan swasta besar yang mensyaratkan ISO dalam kualifikasi tender. SMK3 wajib per PP 50/2012 bagi perusahaan dengan risiko tinggi. Kami bantu dari gap analysis hingga sertifikat terbit.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { 
                  icon: Shield, label: "ISO 9001:2015", desc: "Sistem Manajemen Mutu",
                  detail: "Paling banyak disyaratkan tender BUMN & swasta. Meningkatkan nilai evaluasi teknis hingga 15 poin.",
                  tag: "Paling Diminati"
                },
                { 
                  icon: Leaf, label: "ISO 14001:2015", desc: "Sistem Manajemen Lingkungan",
                  detail: "Wajib untuk proyek yang membutuhkan izin lingkungan atau AMDAL. Dipersyaratkan proyek hijau & EPC.",
                  tag: "Proyek Hijau"
                },
                { 
                  icon: HardHat, label: "ISO 45001 / SMK3", desc: "Sistem Manajemen K3",
                  detail: "SMK3 wajib PP 50/2012 untuk usaha berisiko tinggi. ISO 45001 menggantikan OHSAS 18001 secara internasional.",
                  tag: "Wajib Risiko Tinggi"
                },
                { 
                  icon: ShieldCheck, label: "ISO 37001:2016", desc: "Anti-Penyuapan (SMAP)",
                  detail: "Makin disyaratkan oleh BUMN dan lembaga internasional. Meningkatkan kepercayaan & akses pembiayaan.",
                  tag: "Good Governance"
                },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="bg-white/5 border border-white/10 rounded-xl p-5 flex flex-col gap-3 hover:bg-white/10 transition-colors">
                    <div className="flex items-start justify-between gap-2">
                      <div className="p-2 bg-amber-500/20 rounded-lg flex-shrink-0">
                        <Icon className="w-5 h-5 text-amber-400" />
                      </div>
                      <Badge className="bg-white/10 text-slate-300 border-0 text-[10px]">{item.tag}</Badge>
                    </div>
                    <div>
                      <p className="text-white font-bold">{item.label}</p>
                      <p className="text-amber-400/80 text-xs">{item.desc}</p>
                    </div>
                    <p className="text-slate-400 text-xs leading-relaxed border-t border-white/10 pt-3">{item.detail}</p>
                  </div>
                );
              })}
            </div>
            <div className="mt-6 grid sm:grid-cols-3 gap-4 text-center">
              {[
                { v: "4–6 Bulan", l: "Rata-rata proses sertifikasi ISO" },
                { v: "94%", l: "Klien lulus audit pertama" },
                { v: "15–20 Poin", l: "Tambahan skor evaluasi teknis" },
              ].map((s, i) => (
                <div key={i} className="bg-white/5 rounded-lg p-3">
                  <p className="text-amber-400 font-extrabold">{s.v}</p>
                  <p className="text-slate-400 text-xs">{s.l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── FITUR UNGGULAN ─── */}
      <section id="eligibility" className="py-20 bg-white">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-accent font-bold tracking-wide uppercase text-sm">Fitur Unggulan Platform</span>
            <h2 className="mt-2 mb-4">Teknologi yang Membuat Kami Berbeda</h2>
            <p className="text-muted-foreground leading-relaxed">DokumenTender.com bukan sekadar jasa pengurusan — kami adalah sistem operasi compliance dan dokumen usaha Anda, ditenagai AI generatif terdepan.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {[
              {
                icon: Search,
                color: "bg-blue-600",
                title: "Smart Eligibility Checker",
                badge: "Coba Gratis",
                badgeColor: "bg-blue-100 text-blue-700",
                desc: "Jawab 8–12 pertanyaan singkat tentang profil perusahaan Anda. Sistem AI kami akan menilai kesiapan dokumen (scoring 0–100), merekomendasikan layanan yang relevan, memperkirakan biaya dan waktu proses, serta mengidentifikasi dokumen yang kurang.",
                highlights: [
                  "Scoring kesiapan dokumen 0–100",
                  "Rekomendasi layanan otomatis",
                  "Estimasi biaya & timeline",
                  "Identifikasi gap dokumen"
                ]
              },
              {
                icon: ClipboardList,
                color: "bg-indigo-600",
                title: "Dynamic Checklist Engine",
                badge: "AI-Powered",
                badgeColor: "bg-indigo-100 text-indigo-700",
                desc: "Checklist bukan lagi dokumen statis. Sistem kami membangun checklist dinamis berdasarkan: jenis badan usaha (PT/CV/perseorangan), KBLI, klasifikasi & kualifikasi SBU, nilai tender (Kecil/Menengah/Besar), dan lokasi proyek. Regulasi berubah — checklist ikut berubah otomatis.",
                highlights: [
                  "Adaptif per KBLI & klasifikasi",
                  "Update otomatis saat regulasi berubah",
                  "Checklist tender spesifik per paket",
                  "Export ke PDF & Excel"
                ]
              },
              {
                icon: Brain,
                color: "bg-amber-500",
                title: "AI Document Review",
                badge: "OpenClaw OCR",
                badgeColor: "bg-amber-100 text-amber-700",
                desc: "Upload dokumen dalam format apapun — PDF, foto KTP, scan akta. AI kami melakukan: (1) OCR ekstraksi teks, (2) validasi cross-check antar dokumen, (3) deteksi masa berlaku habis, (4) identifikasi ketidaksesuaian data, dan (5) red flag compliance tender. Tidak perlu cek manual satu per satu.",
                highlights: [
                  "OCR multi-format (PDF, JPG, PNG)",
                  "Cross-validation antar dokumen",
                  "Deteksi expiry date otomatis",
                  "Red flag compliance tender"
                ]
              },
              {
                icon: Activity,
                color: "bg-green-600",
                title: "Case Tracker Real-Time",
                badge: "Live Status",
                badgeColor: "bg-green-100 text-green-700",
                desc: "Setiap case punya timeline visual yang jelas — dari lead masuk, pengumpulan dokumen, verifikasi tim, proses di lembaga (LPJK/BNSP/BSN), hingga serah terima. Klien menerima notifikasi otomatis di setiap milestone. Tidak ada lagi tanya 'Sudah sampai mana?'",
                highlights: [
                  "Timeline visual per milestone",
                  "Notifikasi WhatsApp & email",
                  "Upload & approve dokumen digital",
                  "Riwayat komunikasi tersimpan"
                ]
              },
              {
                icon: Bell,
                color: "bg-orange-500",
                title: "Deadline & Renewal Radar",
                badge: "Auto-Remind",
                badgeColor: "bg-orange-100 text-orange-700",
                desc: "Sistem secara aktif memantau masa berlaku SBU, SKK, ISO, SIUJK, NPWP, dan dokumen legal lainnya. Reminder dikirim via email dan WhatsApp pada H-90, H-60, dan H-30. Perpanjangan bisa langsung diinisiasi dari notifikasi — satu klik, proses dimulai.",
                highlights: [
                  "Monitoring semua dokumen & sertifikat",
                  "Reminder H-90, H-60, H-30",
                  "Inisiasi perpanjangan dari notifikasi",
                  "Dashboard kalender compliance"
                ]
              },
              {
                icon: FileCheck,
                color: "bg-purple-600",
                title: "Tender Intelligence Center",
                badge: "Premium",
                badgeColor: "bg-purple-100 text-purple-700",
                desc: "Analisis komprehensif sebelum Anda memutuskan ikut tender. Meliputi: Go/No-Go scoring (7 dimensi), compliance matrix builder per dokumen pemilihan, analisis kekuatan penawaran vs. estimasi pesaing, risk register tender, dan checklist final submission berbasis Perpres 12/2021.",
                highlights: [
                  "Go/No-Go scoring 7 dimensi",
                  "Compliance matrix builder otomatis",
                  "Risk register & mitigasi tender",
                  "Post-mortem analisis tender gagal"
                ]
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
                  className="bg-slate-50 rounded-2xl p-6 border border-slate-100 hover:shadow-xl transition-all hover:-translate-y-1 group"
                >
                  <div className="flex items-start justify-between mb-5">
                    <div className={`w-12 h-12 rounded-xl ${feat.color} flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <Badge className={`text-xs ${feat.badgeColor} border-0`}>{feat.badge}</Badge>
                  </div>
                  <h4 className="font-bold text-slate-800 text-base mb-2">{feat.title}</h4>
                  <p className="text-sm text-slate-500 leading-relaxed mb-4">{feat.desc}</p>
                  <ul className="space-y-1.5">
                    {feat.highlights.map((h, hi) => (
                      <li key={hi} className="flex items-center gap-2 text-xs text-slate-600">
                        <CheckSquare className="w-3.5 h-3.5 text-accent flex-shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── OPENCLAW AI ENGINE ─── */}
      <section className="py-24 bg-slate-950 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "radial-gradient(#f59e0b 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-amber-500/8 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-500/8 rounded-full blur-3xl pointer-events-none" />
        
        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="space-y-7"
            >
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold">
                  <Cpu className="w-3.5 h-3.5" />
                  OpenClaw Agentic AI — Built on OpenAI Agents SDK
                </div>
                <h2 className="text-white text-3xl md:text-4xl font-extrabold leading-tight">
                  Bukan Chatbot Biasa — Ini <span className="text-amber-400">Sistem Agentic AI</span> untuk Dokumen Usaha
                </h2>
              </div>
              <p className="text-slate-400 text-base leading-relaxed">
                OpenClaw dibangun di atas <strong className="text-white">OpenAI Agents SDK</strong> dengan model <strong className="text-white">GPT-4o</strong>. Setiap permintaan Anda dianalisis oleh <strong className="text-amber-400">Orchestrator</strong> menggunakan intent classification, lalu tugas dipecah dan didelegasikan ke agen spesialis yang tepat melalui <strong className="text-white">tool calling & handoff</strong>. Hasilnya dikompilasi dan dikembalikan dalam format yang terstruktur.
              </p>
              
              <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5">
                <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-3">Teknologi Inti</p>
                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    { icon: Brain, title: "GPT-4o Model", desc: "Model terbaru OpenAI untuk reasoning kompleks" },
                    { icon: Network, title: "Agents SDK", desc: "Orchestrator + tool calling + handoff natively" },
                    { icon: Database, title: "RAG Pipeline", desc: "Knowledge base regulasi Indonesia ter-update" },
                    { icon: Scan, title: "Document OCR", desc: "Ekstraksi & validasi data dari dokumen scan" },
                    { icon: Layers, title: "Context Memory", desc: "Agen mengingat konteks percakapan & data klien" },
                    { icon: GitBranch, title: "Parallel Execution", desc: "Beberapa agen bekerja bersamaan, lebih cepat" },
                  ].map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <div key={idx} className="flex items-start gap-2.5 bg-slate-800/50 rounded-lg p-2.5">
                        <Icon className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-white text-xs font-semibold">{item.title}</p>
                          <p className="text-slate-500 text-[10px] leading-tight">{item.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: Network, title: "Orchestrator", desc: "Routing & task decomposition" },
                  { icon: Building2, title: "Agen Legalitas", desc: "NIB, OSS, KBLI, AHU, PT/CV" },
                  { icon: ShieldCheck, title: "Agen Perizinan", desc: "SIUJK, IUJK, izin sektoral" },
                  { icon: Award, title: "Agen SBU", desc: "SBU LPJK, grading, renewal" },
                  { icon: GraduationCap, title: "Agen SKK", desc: "SKA, SKT, LSP, BNSP" },
                  { icon: Shield, title: "Agen ISO/SMK3", desc: "Gap analysis, implementasi" },
                  { icon: FileText, title: "Agen Tender", desc: "Go/No-Go, compliance matrix" },
                  { icon: FolderOpen, title: "Agen Proyek", desc: "Kontrak, laporan, close-out" },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="flex items-start gap-2.5 bg-slate-800/40 border border-slate-700/40 rounded-xl p-2.5 hover:bg-slate-800/70 transition-colors">
                      <div className="p-1.5 bg-amber-500/10 rounded-lg flex-shrink-0">
                        <Icon className="w-3.5 h-3.5 text-amber-400" />
                      </div>
                      <div>
                        <p className="text-white text-xs font-semibold">{item.title}</p>
                        <p className="text-slate-500 text-[10px]">{item.desc}</p>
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
            >
              <div className="bg-slate-900 border border-slate-700 rounded-2xl overflow-hidden shadow-2xl">
                {/* Terminal header */}
                <div className="flex items-center gap-2 px-4 py-3 bg-slate-800 border-b border-slate-700">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/70" />
                    <div className="w-3 h-3 rounded-full bg-amber-500/70" />
                    <div className="w-3 h-3 rounded-full bg-green-500/70" />
                  </div>
                  <div className="flex-1 text-center">
                    <span className="text-xs text-slate-400 font-mono">OpenClaw Agent Hub — Live Demo</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[10px] text-emerald-400">8 Active</span>
                  </div>
                </div>
                
                <div className="p-5 space-y-4 text-sm font-mono">
                  {/* User */}
                  <div className="flex justify-end">
                    <div className="bg-blue-600 text-white rounded-xl rounded-tr-sm px-4 py-2.5 max-w-[80%] text-xs leading-relaxed">
                      Kami kontraktor Gred Kecil, mau naik ke Gred Menengah dan tambah ISO 9001. Bisa bantu?
                    </div>
                  </div>
                  
                  {/* Orchestrator */}
                  <div className="flex items-start gap-2.5">
                    <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-slate-600 to-slate-800 flex items-center justify-center flex-shrink-0">
                      <Network className="w-3.5 h-3.5 text-slate-300" />
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 mb-1">Orchestrator</p>
                      <div className="bg-slate-800 border border-slate-700 rounded-xl rounded-tl-sm px-3 py-2 max-w-[85%] text-slate-300 text-xs leading-relaxed">
                        Terdeteksi: upgrade SBU + sertifikasi ISO 9001. Mendelegasikan ke Agen SBU dan Agen ISO&SMK3 secara paralel...
                      </div>
                    </div>
                  </div>
                  
                  {/* SBU Agent */}
                  <div className="flex items-start gap-2.5 ml-5">
                    <div className="w-6 h-6 rounded-lg bg-amber-900 border border-amber-700 flex items-center justify-center flex-shrink-0">
                      <Award className="w-3 h-3 text-amber-400" />
                    </div>
                    <div>
                      <p className="text-[10px] text-amber-500 mb-1">Agen SBU</p>
                      <div className="bg-amber-900/30 border border-amber-800/50 rounded-xl rounded-tl-sm px-3 py-2.5 max-w-[85%] text-xs text-amber-200 leading-relaxed">
                        <p className="font-bold mb-1">Upgrade SBU Kontraktor → Gred Menengah (M1):</p>
                        ✓ Modal disetor min. Rp 750 juta<br/>
                        ✓ Laporan keuangan 2 tahun (diaudit KAP)<br/>
                        ✓ Min. 3 tenaga ahli ber-SKK Madya<br/>
                        ✓ Pengalaman proyek min. Rp 500 juta<br/>
                        ✓ Rekening koran 3 bulan terakhir<br/>
                        <span className="text-amber-400 font-semibold">Estimasi: 3–4 minggu, mulai Rp 3,5 juta</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* ISO Agent */}
                  <div className="flex items-start gap-2.5 ml-5">
                    <div className="w-6 h-6 rounded-lg bg-green-900 border border-green-700 flex items-center justify-center flex-shrink-0">
                      <Shield className="w-3 h-3 text-green-400" />
                    </div>
                    <div>
                      <p className="text-[10px] text-green-500 mb-1">Agen ISO & SMK3</p>
                      <div className="bg-green-900/25 border border-green-800/40 rounded-xl rounded-tl-sm px-3 py-2.5 max-w-[85%] text-xs text-green-200 leading-relaxed">
                        <p className="font-bold mb-1">Gap Analysis ISO 9001 — Estimasi Awal:</p>
                        📋 14 klausul perlu diverifikasi<br/>
                        ⚠️ Klausul 8 (Operasi) butuh perhatian khusus<br/>
                        🗓️ Timeline: Gap Analysis 2-3 mgg → Penyusunan Dok 4-6 mgg → Implementasi 6-8 mgg<br/>
                        <span className="text-green-400 font-semibold">Total estimasi: 4–6 bulan, mulai dari gap analysis</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 text-[10px] text-slate-600 pl-2 border-t border-slate-800 pt-3">
                    <Zap className="w-3 h-3 text-amber-500" />
                    OpenAI Agents SDK • GPT-4o • Parallel Tool Calling • RAG Regulasi Indonesia
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── TREN AI & INDUSTRI ─── */}
      <section className="py-16 bg-gradient-to-br from-slate-800 to-slate-900">
        <div className="container">
          <div className="text-center mb-10">
            <span className="text-amber-400 font-bold tracking-wide uppercase text-xs">Tren Industri 2024–2025</span>
            <h3 className="text-white text-2xl font-extrabold mt-2">Mengapa Digitalisasi Dokumen Konstruksi Tidak Bisa Ditunda</h3>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: Globe,
                title: "OSS-RBA & Digitalisasi Wajib",
                desc: "Sejak 2022, semua perizinan usaha wajib melalui OSS-RBA. Perusahaan yang tidak adaptif secara digital tertinggal dalam proses perizinan dan mengalami lebih banyak penolakan.",
                stat: "100% izin online"
              },
              {
                icon: TrendingUp,
                title: "Anggaran Infrastruktur Terus Naik",
                desc: "APBN 2024 mengalokasikan Rp 515T untuk infrastruktur, naik dari Rp 456T di 2023. PSN (Proyek Strategis Nasional) terus bertambah — peluang tender semakin besar bagi BUJK yang siap.",
                stat: "+13% YoY"
              },
              {
                icon: Brain,
                title: "AI Generatif Mengubah Legal Tech",
                desc: "GPT-4o dan model multimodal terbaru mampu menganalisis dokumen hukum, mendeteksi ketidaksesuaian, dan men-draft kontrak dengan akurasi mendekati profesional. Platform yang tidak mengadopsi AI akan kalah efisien.",
                stat: "10x lebih cepat"
              },
              {
                icon: CheckSquare,
                title: "Seleksi Tender Makin Ketat",
                desc: "Permen PUPR dan peraturan LKPP terus diperbarui — persyaratan dokumen makin detail, SBU harus sesuai subklasifikasi yang spesifik, dan e-tendering mensyaratkan format digital yang tepat.",
                stat: "68% gugur adm."
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  viewport={{ once: true }}
                  className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors"
                >
                  <div className="flex items-start gap-3 mb-3">
                    <div className="p-2 bg-amber-500/15 rounded-lg">
                      <Icon className="w-5 h-5 text-amber-400" />
                    </div>
                    <Badge className="bg-white/10 text-slate-300 border-0 text-xs">{item.stat}</Badge>
                  </div>
                  <h4 className="text-white font-bold text-sm mb-2">{item.title}</h4>
                  <p className="text-slate-400 text-xs leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── EKOSISTEM KOMPETENSI COLLABORATION ─── */}
      <section className="py-20 bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "radial-gradient(circle, #a78bfa 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-violet-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="container relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/20 border border-violet-400/30 text-violet-300 text-sm font-semibold mb-4">
              <Sparkles className="w-4 h-4" />
              Kolaborasi Strategis — Ekosistem Digital
            </div>
            <h2 className="text-white text-3xl md:text-4xl font-extrabold mb-4">
              Sinergi dengan <span className="text-violet-400">Ekosistem Kompetensi</span>
            </h2>
            <p className="text-slate-400 text-base leading-relaxed">
              Di Indonesia, gap antara standar kompetensi dan kemampuan praktis masih lebar. Bisnis jasa dokumen dan ekosistem edukasi kompetensi saling melengkapi: klien yang teredukasi lebih siap — dokumen lebih cepat diurus. Perusahaan yang dokumennya terurus — lebih mudah naik kelas dan ekspansi.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-6 mb-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white/5 border border-blue-500/20 rounded-2xl p-7"
            >
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">DokumenTender.com</h3>
                  <p className="text-blue-400 text-sm">Jasa Dokumen & Konsultansi Legal</p>
                </div>
              </div>
              <div className="space-y-3 mb-5">
                {[
                  { t: "Legalitas & Perizinan", d: "PT/CV, NIB OSS, SIUJK, izin sektoral" },
                  { t: "Sertifikasi SBU & SKK", d: "LPJK, BNSP, semua klasifikasi" },
                  { t: "ISO & SMK3", d: "9001, 14001, 45001, 37001, PP 50/2012" },
                  { t: "Tender & Proyek", d: "Go/No-Go, compliance, dokumen pelaksanaan" },
                  { t: "AI Case Tracker & Renewal Radar", d: "Status real-time + reminder otomatis" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="text-slate-200 text-sm font-semibold">{item.t}</span>
                      <span className="text-slate-500 text-xs ml-2">— {item.d}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-3">
                <p className="text-blue-300 text-xs font-semibold">Nilai proposisi utama:</p>
                <p className="text-slate-400 text-xs mt-1">Pengurusan dokumen resmi yang lebih cepat, transparan, dan sesuai regulasi — dengan kecanggihan AI sebagai diferensiator kompetitif.</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-white/5 border border-violet-500/20 rounded-2xl p-7"
            >
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center shadow-lg">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">Ekosistem Kompetensi</h3>
                  <p className="text-violet-400 text-sm">Produk Digital Edukasi Konstruksi</p>
                </div>
              </div>
              <div className="space-y-3 mb-5">
                {[
                  { t: "eBook & Panduan Regulasi", d: "UUJK, LPJK, BNSP, Perpres — edisi terbaru" },
                  { t: "eCourse Persiapan SBU & SKK", d: "Modul terstruktur per klasifikasi & jenjang" },
                  { t: "AI Tutor & Chatbot Belajar", d: "Tanya jawab regulasi & uji kompetensi mandiri" },
                  { t: "Mini Apps & Kalkulator", d: "Simulator SKK, kalkulator biaya SBU, self-assessment" },
                  { t: "Template & SOP Siap Pakai", d: "Dokumen ISO, checklist K3, SOP operasional" },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-violet-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="text-slate-200 text-sm font-semibold">{item.t}</span>
                      <span className="text-slate-500 text-xs ml-2">— {item.d}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-violet-500/10 border border-violet-500/20 rounded-xl p-3">
                <p className="text-violet-300 text-xs font-semibold">Nilai proposisi utama:</p>
                <p className="text-slate-400 text-xs mt-1">Edukasi berbasis digital yang membuat profesional konstruksi lebih siap — mulai dari persiapan SKK, pemahaman regulasi, hingga manajemen compliance jangka panjang.</p>
              </div>
            </motion.div>
          </div>

          {/* Synergy flywheel */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 mb-10">
            <h4 className="text-white font-bold text-center mb-6">Siklus Sinergi — Flywheel Growth</h4>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                {
                  icon: GraduationCap,
                  step: "01",
                  title: "Klien Datang Lebih Siap",
                  desc: "Klien yang belajar via Ekosistem Kompetensi memahami persyaratan lebih baik — dokumen lebih lengkap di submission pertama, proses lebih cepat rata-rata 30%.",
                  color: "text-blue-400"
                },
                {
                  icon: TrendingUp,
                  step: "02",
                  title: "Upsell Natural & Relevan",
                  desc: "Setelah SBU terbit, klien butuh mempertahankan kompetensi. Ekosistem Kompetensi adalah upsell yang 100% relevan — bukan jualan paksa, melainkan kebutuhan nyata.",
                  color: "text-amber-400"
                },
                {
                  icon: RefreshCw,
                  step: "03",
                  title: "Renewal Terintegrasi Edukasi",
                  desc: "Reminder perpanjangan SBU/SKK diiringi rekomendasi modul update kompetensi. Regulasi berubah → notifikasi → klien belajar → perpanjangan dengan data terbaru.",
                  color: "text-green-400"
                },
                {
                  icon: Star,
                  step: "04",
                  title: "Retensi & Lifetime Value",
                  desc: "Klien yang teredukasi lebih loyal, lebih patuh compliance, lebih sedikit kesalahan dokumen, dan menghasilkan lebih banyak repeat order layanan jasa maupun produk edukasi.",
                  color: "text-violet-400"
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
                    className="relative"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <div className={`w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center ${item.color}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-bold text-slate-500">{item.step}</span>
                    </div>
                    <h5 className="text-white font-bold text-sm mb-2">{item.title}</h5>
                    <p className="text-slate-400 text-xs leading-relaxed">{item.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ─── USERS / SEGMEN ─── */}
      <section id="pengguna" className="section bg-white border-y border-slate-100">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="mb-3">Siapa yang Kami Layani?</h2>
            <p className="text-muted-foreground">Dari BUJK yang baru berdiri hingga kontraktor skala nasional, dari tenaga ahli mandiri hingga instansi pemerintah — ekosistem kami melayani semua segmen industri konstruksi Indonesia.</p>
          </div>
          
          {isLoading ? (
            <div className="flex flex-wrap justify-center gap-6">
              {[...Array(5)].map((_, idx) => (
                <Skeleton key={idx} className="h-40 w-48 rounded-2xl" />
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap justify-center gap-5">
              {userRoles.map((role) => (
                <div key={role.id} className="group bg-slate-50 p-6 rounded-2xl w-48 text-center hover:bg-white hover:shadow-xl hover:scale-105 transition-all duration-300 border border-slate-100 hover:border-accent/20 cursor-pointer">
                  <div className="w-16 h-16 mx-auto mb-4 bg-white rounded-full flex items-center justify-center text-accent shadow-sm group-hover:bg-accent group-hover:text-white transition-colors">
                    {getIcon(role.icon, "w-8 h-8")}
                  </div>
                  <h3 className="text-base font-bold mb-1">{role.title}</h3>
                  <p className="text-xs text-muted-foreground">{role.subtitle}</p>
                </div>
              ))}
            </div>
          )}

          {/* Segmen detail */}
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {[
              {
                title: "BUJK & Kontraktor",
                desc: "Badan Usaha Jasa Konstruksi yang membutuhkan SBU, SIUJK, dan dokumen tender untuk bisa mengikuti lelang pemerintah maupun swasta. Target utama layanan kami.",
                needs: ["SBU Kontraktor (semua gred)", "SIUJK & perizinan operasional", "Dokumen tender Perpres 12/2021", "Upgrade & perpanjangan sertifikat"],
                count: "1.200+ klien"
              },
              {
                title: "Tenaga Ahli & Profesional",
                desc: "Insinyur, arsitek, dan profesional konstruksi yang membutuhkan SKK/SKA untuk syarat SBU perusahaan atau untuk meningkatkan nilai jual diri di pasar kerja.",
                needs: ["SKK Tenaga Ahli (Muda/Madya/Utama)", "SKK Tenaga Terampil (Kelas I/II/III)", "Uji kompetensi LSP/BNSP", "Perpanjangan & upgrade SKK"],
                count: "800+ individu"
              },
              {
                title: "Konsultan & Developer",
                desc: "Konsultan perencana/pengawas dan developer swasta yang butuh SBU Konsultan, ISO untuk syarat kualifikasi, dan dokumen proyek yang rapi untuk klien mereka.",
                needs: ["SBU Konsultan (Perencana & Pengawas)", "ISO 9001 & sistem manajemen", "KAK & dokumen penawaran konsultan", "Laporan proyek & berita acara"],
                count: "400+ perusahaan"
              },
            ].map((seg, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="bg-slate-50 border border-slate-100 rounded-2xl p-6"
              >
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-bold text-slate-800">{seg.title}</h4>
                  <Badge variant="secondary" className="text-xs">{seg.count}</Badge>
                </div>
                <p className="text-sm text-slate-500 mb-4 leading-relaxed">{seg.desc}</p>
                <ul className="space-y-2">
                  {seg.needs.map((n, ni) => (
                    <li key={ni} className="flex items-center gap-2 text-xs text-slate-600">
                      <ChevronRight className="w-3.5 h-3.5 text-accent flex-shrink-0" />
                      {n}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHY US ─── */}
      <section id="tentang" className="section bg-slate-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl -z-0 pointer-events-none" />
        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge className="mb-4">Mengapa Pilih Kami?</Badge>
              <h2 className="mb-5">Kenapa Percayakan Dokumen Usaha ke <span className="text-accent">DokumenTender.com</span>?</h2>
              <p className="text-base text-muted-foreground mb-8 leading-relaxed">
                Kami bukan biro jasa biasa. Kami adalah platform terintegrasi yang memahami kompleksitas regulasi jasa konstruksi Indonesia — mulai dari UUJK No.2/2017, Perpres 12/2021, Permen PUPR 8/2022, PP 50/2012 K3, hingga standar LPJK dan BNSP terbaru.
              </p>
              
              {isLoading ? (
                <div className="space-y-4">
                  {[...Array(5)].map((_, idx) => <Skeleton key={idx} className="h-8 w-full" />)}
                </div>
              ) : (
                <ul className="space-y-4">
                  {benefits.map((benefit) => (
                    <li key={benefit.id} className="flex items-start gap-3 group">
                      <div className="w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-accent group-hover:text-white transition-colors">
                        <CheckCircle className="w-3.5 h-3.5 text-accent group-hover:text-white" />
                      </div>
                      <span className="text-slate-700 font-medium text-sm leading-relaxed">{benefit.text}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Regulatory refs */}
              <div className="mt-8 p-4 bg-white border border-slate-200 rounded-xl">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Regulasi Acuan Utama</p>
                <div className="flex flex-wrap gap-2">
                  {["UU No.2/2017 Jaskon", "Perpres 12/2021", "Permen PUPR 8/2022", "PP 50/2012 K3", "PerBNSP 2023", "SE LPJK 2024"].map((reg, i) => (
                    <span key={i} className="text-[10px] bg-slate-100 text-slate-600 border border-slate-200 px-2 py-1 rounded-md font-mono">{reg}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-5">
              {[
                {
                  icon: Cpu, color: "border-l-amber-500", iconBg: "bg-amber-100", iconColor: "text-amber-600",
                  title: "AI-Powered dengan OpenClaw",
                  desc: "Engine multi-agent kami (OpenClaw) menggunakan GPT-4o dengan RAG (Retrieval-Augmented Generation) dari knowledge base regulasi Indonesia. Draft dokumen, review compliance, dan gap analysis yang biasanya butuh berhari-hari kini bisa dalam menit."
                },
                {
                  icon: Shield, color: "border-l-blue-500", iconBg: "bg-blue-100", iconColor: "text-blue-600",
                  title: "Sesuai Regulasi Terkini & Terverifikasi",
                  desc: "Tim hukum kami memperbarui knowledge base setiap ada perubahan regulasi. Checklist dan template dokumen kami dikalibrasi ulang mengikuti SE LPJK terbaru, Permen PUPR terbaru, dan perubahan OSS-RBA."
                },
                {
                  icon: Users, color: "border-l-green-500", iconBg: "bg-green-100", iconColor: "text-green-600",
                  title: "Hub & Spoke — Jangkauan Nasional",
                  desc: "Pusat operasi mengendalikan mutu, teknologi, dan standar. Fasilitator lapangan mendampingi klien di kota-kota seluruh Indonesia. Klien di Aceh atau Papua mendapatkan standar pelayanan yang sama dengan klien di Jakarta."
                },
              ].map((card, idx) => {
                const Icon = card.icon;
                return (
                  <div key={idx} className={`bg-white rounded-2xl p-6 border-l-4 ${card.color} shadow-md hover:shadow-lg transition-shadow flex gap-5 items-start`}>
                    <div className={`${card.iconBg} p-3.5 rounded-xl flex-shrink-0 ${card.iconColor}`}>
                      <Icon className="w-7 h-7" />
                    </div>
                    <div>
                      <h4 className={`text-base font-bold mb-1.5 ${card.iconColor}`}>{card.title}</h4>
                      <p className="text-slate-600 text-sm leading-relaxed">{card.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-accent/20 rounded-full blur-3xl pointer-events-none" />
        
        <div className="container relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <Badge className="bg-white/20 text-white border-0 mb-5">Konsultasi Awal Gratis — Tanpa Komitmen</Badge>
            <h2 className="text-white text-3xl md:text-5xl font-extrabold mb-5 leading-tight">
              {cta?.title || "Mulai Urus Dokumen Usaha Anda Sekarang"}
            </h2>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-4 leading-relaxed">
              {cta?.subtitle || "Tim konsultan dan AI kami siap membantu dari legalitas, perizinan, SBU, SKK, ISO/SMK3, hingga dokumen tender dan proyek. Tidak perlu bayar untuk konsultasi pertama."}
            </p>
            <div className="flex flex-wrap gap-2 justify-center text-xs text-slate-400 mb-10">
              {["✓ Tidak ada biaya tersembunyi", "✓ Estimasi waktu & biaya transparan", "✓ Update status real-time", "✓ Jaminan sesuai regulasi"].map((t, i) => (
                <span key={i} className="bg-white/10 px-3 py-1 rounded-full">{t}</span>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-accent text-slate-900 hover:bg-accent/90 text-lg px-8 py-6 h-auto shadow-xl shadow-accent/20 font-bold"
                onClick={() => window.location.href = "/api/login"}
                data-testid="button-cta-register"
              >
                {cta?.primaryButtonText || "Mulai Konsultasi Gratis"}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Link href="/agent-hub">
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="border-white/40 text-white hover:bg-white hover:text-primary text-lg px-8 py-6 h-auto bg-transparent gap-2 font-bold"
                  data-testid="button-cta-ai"
                >
                  <Cpu className="w-5 h-5" />
                  Coba OpenClaw AI Sekarang
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer id="footer" className="bg-slate-950 text-slate-300 py-16 border-t border-slate-800">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            
            <div className="space-y-5">
              <div className="flex items-center gap-2">
                <div className="bg-accent p-1.5 rounded text-white">
                  <Building2 className="h-5 w-5" />
                </div>
                <span className="text-xl font-bold text-white">
                  DokumenTender<span className="text-accent">.com</span>
                </span>
              </div>
              <p className="text-sm leading-relaxed text-slate-400">
                Platform digital terpadu untuk layanan legalitas usaha, perizinan, sertifikasi SBU & SKK, ISO/SMK3, dokumen tender, dan proyek konstruksi Indonesia — ditenagai OpenClaw AI.
              </p>
              <div className="space-y-1.5">
                <p className="text-xs text-slate-500 flex items-center gap-2"><Mail className="w-3.5 h-3.5" /> info@dokumentender.com</p>
                <p className="text-xs text-slate-500 flex items-center gap-2"><Phone className="w-3.5 h-3.5" /> +62 812-0000-0000</p>
                <p className="text-xs text-slate-500 flex items-center gap-2"><MapPin className="w-3.5 h-3.5" /> Jakarta, Indonesia</p>
              </div>
              <div className="flex gap-3">
                {["WA", "IG", "LI"].map((s, i) => (
                  <div key={i} className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center hover:bg-accent hover:text-slate-900 transition-colors cursor-pointer text-xs font-bold text-slate-400">{s}</div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-5">Layanan Utama</h4>
              <ul className="space-y-2.5 text-sm">
                {[
                  ["Legalitas Usaha", "mod-legalitas"],
                  ["Perizinan Usaha", "mod-perizinan"],
                  ["Sertifikasi SBU", "mod-sbu"],
                  ["Sertifikasi SKK", "mod-skk"],
                  ["ISO & SMK3", "ekosistem"],
                ].map(([label, target], i) => (
                  <li key={i}>
                    <ScrollLink to={target} smooth={true} offset={-100} className="hover:text-accent transition-colors cursor-pointer text-slate-400 hover:text-accent flex items-center gap-1.5">
                      <ChevronRight className="w-3.5 h-3.5" />{label}
                    </ScrollLink>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-5">Platform & Tools</h4>
              <ul className="space-y-2.5 text-sm">
                {[
                  ["Dokumen Tender", "/tender-generator"],
                  ["Dokumen Proyek", "/projects"],
                  ["OpenClaw AI Hub", "/agent-hub"],
                  ["Verifikasi Dokumen", "/verify"],
                ].map(([label, href], i) => (
                  <li key={i}>
                    <Link href={href} className="hover:text-accent transition-colors text-slate-400 flex items-center gap-1.5">
                      <ChevronRight className="w-3.5 h-3.5" />{label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-6 p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl">
                <p className="text-amber-400 text-xs font-semibold mb-1">OpenClaw AI Engine</p>
                <p className="text-slate-500 text-[10px] leading-tight">GPT-4o • Agents SDK • RAG Regulasi Indonesia • 8 Agen Spesialis</p>
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-5">Regulasi & Info</h4>
              <ul className="space-y-2.5 text-sm text-slate-400">
                {["UU No.2/2017 Jaskon", "Perpres 12/2021 Pengadaan", "Permen PUPR 8/2022 SBU", "PP 50/2012 SMK3", "SE LPJK Terbaru"].map((reg, i) => (
                  <li key={i} className="text-xs font-mono bg-slate-800/50 px-2 py-1 rounded">{reg}</li>
                ))}
              </ul>
              <div className="mt-5">
                <ScrollLink to="eligibility" smooth={true} offset={-80}>
                  <Button size="sm" className="w-full bg-accent hover:bg-accent/90 text-slate-900 font-bold text-xs" data-testid="button-footer-cta">
                    Cek Kelayakan Gratis →
                  </Button>
                </ScrollLink>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8">
            <div className="grid md:grid-cols-2 gap-4 items-center">
              <p className="text-sm text-slate-600">© 2025 DokumenTender.com. Hak cipta dilindungi undang-undang.</p>
              <div className="flex items-center gap-2 md:justify-end">
                <Cpu className="w-3.5 h-3.5 text-amber-500" />
                <span className="text-xs text-slate-500">Powered by OpenClaw AI (OpenAI Agents SDK • GPT-4o) — DokumenTender.com</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="container mt-10">
          <ContactForm />
        </div>
      </footer>
    </div>
  );
}
