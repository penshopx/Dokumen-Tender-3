import { 
  FileText, Shield, LayoutDashboard, HardHat, DollarSign, Recycle,
  BookOpen, Users, Building, Building2, ShoppingBasket, ShieldCheck, PieChart,
  UserCheck, Truck, Wallet, Leaf, CheckCircle, Mail, Phone, MapPin,
  ChevronRight, ArrowRight, LucideIcon, Cpu, Network, Bot, Sparkles, Zap,
  Award, GraduationCap, FolderOpen, Landmark, Briefcase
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

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={hero?.backgroundImage || "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop"}
            alt="Construction Site"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-slate-900/60" />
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
                    {hero?.badge || "Platform Konstruksi Terpadu #1 di Indonesia"}
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-300 font-semibold text-xs backdrop-blur-sm">
                    <Cpu className="w-3 h-3" />
                    Powered by OpenClaw AI
                  </div>
                </div>
                
                <h1 className="font-extrabold leading-tight text-white drop-shadow-sm">
                  {hero?.title?.split("Legalitas")[0]}
                  <span className="text-accent">Legalitas, Tender, & Proyek</span>
                </h1>
                
                <p className="text-lg text-slate-300 leading-relaxed max-w-xl">
                  {hero?.subtitle || "Mendukung badan usaha jasa konstruksi dari perizinan, tender, pelaksanaan proyek, keselamatan kerja, hingga praktik ekonomi sirkular dalam satu ekosistem terintegrasi."}
                </p>
                
                <div className="flex flex-wrap gap-4 pt-4">
                  <ScrollLink to="ekosistem" smooth={true} offset={-100}>
                    <Button size="lg" className="bg-accent hover:bg-accent/90 text-slate-900 font-bold px-8 h-12">
                      {hero?.primaryButtonText || "Jelajahi Ekosistem"} <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </ScrollLink>
                  <Link href="/agent-hub">
                    <Button variant="outline" size="lg" className="border-amber-400/50 hover:bg-amber-500/10 text-amber-300 hover:text-amber-200 h-12 gap-2">
                      <Cpu className="w-4 h-4" />
                      Coba OpenClaw AI
                    </Button>
                  </Link>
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
            <h3 className="text-white font-semibold mb-6 text-center border-b border-white/10 pb-4">Akses Cepat Modul</h3>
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

      {/* OpenClaw AI Engine Section */}
      <section className="py-16 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(#f59e0b 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        
        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Description */}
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
                Multi-Agent AI System
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed">
                OpenClaw adalah execution engine berbasis OpenAI Agents SDK yang menggerakkan agen-agen AI spesialis di DokumenTender. Setiap tugas dianalisis oleh Orchestrator, lalu didelegasikan ke agen yang tepat.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Network, title: "Orchestrator", desc: "Koordinasi & delegasi tugas" },
                  { icon: Shield, title: "Agen Legalitas", desc: "Perizinan & SBU otomatis" },
                  { icon: FileText, title: "Agen Tender", desc: "Generate dokumen tender" },
                  { icon: DollarSign, title: "Agen Keuangan", desc: "RAB & kalkulasi pajak" },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="flex items-start gap-3 bg-slate-800/50 border border-slate-700/50 rounded-xl p-3">
                      <div className="p-1.5 bg-amber-500/10 rounded-lg">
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

            {/* Right: Agent Flow Visualization */}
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
                      <span className="text-xs text-emerald-400">4 Agen Aktif</span>
                    </div>
                  </div>
                </div>

                {/* Simulated agent conversation */}
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-lg bg-slate-600 flex items-center justify-center flex-shrink-0">
                      <Network className="w-3.5 h-3.5 text-slate-300" />
                    </div>
                    <div className="bg-slate-700 rounded-xl rounded-tl-sm px-3 py-2 text-slate-300 text-xs max-w-xs">
                      Permintaan diterima: "Bantu urus SBU Konstruksi Gred B"
                    </div>
                  </div>
                  <div className="flex items-start gap-3 ml-4">
                    <div className="w-6 h-6 rounded-lg bg-blue-900 border border-blue-700 flex items-center justify-center flex-shrink-0">
                      <Shield className="w-3 h-3 text-blue-400" />
                    </div>
                    <div className="bg-blue-900/50 border border-blue-800 rounded-xl rounded-tl-sm px-3 py-2 text-blue-300 text-xs max-w-xs">
                      <p className="font-semibold text-blue-200 mb-1">Agen Legalitas</p>
                      Dokumen diperlukan: Akta PT, NPWP, Daftar SKK Tenaga Ahli, Laporan Keuangan 2 tahun...
                    </div>
                  </div>
                  <div className="flex items-start gap-3 ml-4">
                    <div className="w-6 h-6 rounded-lg bg-amber-900 border border-amber-700 flex items-center justify-center flex-shrink-0">
                      <FileText className="w-3 h-3 text-amber-400" />
                    </div>
                    <div className="bg-amber-900/30 border border-amber-800/50 rounded-xl rounded-tl-sm px-3 py-2 text-amber-300 text-xs max-w-xs">
                      <p className="font-semibold text-amber-200 mb-1">Agen Tender</p>
                      Siap generate dokumen administrasi pengajuan SBU ke LPJK...
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 pl-2 pt-1">
                    <Zap className="w-3 h-3 text-amber-500" />
                    Powered by OpenAI Agents SDK
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Ecosystem Section */}
      <section id="ekosistem" className="section bg-slate-50">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-accent font-bold tracking-wide uppercase text-sm">6 Layanan Inti</span>
            <h2 className="mt-2 mb-6">Jasa & Konsultasi Dokumen Usaha Konstruksi</h2>
            <p className="text-lg text-muted-foreground">
              Kami melayani seluruh kebutuhan dokumen badan usaha jasa konstruksi — dari legalitas perusahaan, perizinan, sertifikasi SBU & SKK, hingga dokumen tender dan proyek.
            </p>
          </div>

          {isLoading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[...Array(12)].map((_, idx) => (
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
        </div>
      </section>

      {/* Users Section */}
      <section id="pengguna" className="section bg-white border-y border-slate-100">
        <div className="container">
          <h2 className="text-center mb-12">Siapa yang Kami Layani?</h2>
          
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

      {/* Why Us Section */}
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
              {/* AI-Powered Box */}
              <div className="bg-white rounded-2xl p-8 border-l-4 border-l-amber-500 shadow-lg hover:shadow-xl transition-shadow flex gap-6 items-start">
                <div className="bg-amber-100 p-4 rounded-xl text-amber-600">
                  <Cpu className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-amber-600 mb-2">AI-Powered dengan OpenClaw</h3>
                  <p className="text-slate-600">
                    Engine multi-agent kami (OpenClaw) mempercepat penyusunan draft dokumen tender, legalitas, dan proyek — akurat, cepat, dan sesuai regulasi.
                  </p>
                </div>
              </div>

              {/* Compliance Box */}
              <div className="bg-white rounded-2xl p-8 border-l-4 border-l-blue-500 shadow-lg hover:shadow-xl transition-shadow flex gap-6 items-start">
                <div className="bg-blue-100 p-4 rounded-xl text-blue-600">
                  <Award className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-blue-600 mb-2">Sesuai Regulasi Terkini</h3>
                  <p className="text-slate-600">
                    Semua dokumen yang kami proses mengacu pada UUJK No.2/2017, Perpres 16/2018, dan Permen PUPR terbaru — termasuk standar LPJK dan BNSP.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
        
        <div className="container relative z-10 text-center">
          <h2 className="text-white text-3xl md:text-5xl mb-6">
            {cta?.title || "Siap Mengembangkan Usaha Konstruksi Anda?"}
          </h2>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-10">
            {cta?.subtitle || "Gabung dalam ekosistem digital dokumentender.com. Dari legalitas, tender, proyek, safety, hingga keberlanjutan dalam satu platform terintegrasi."}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-accent text-slate-900 hover:bg-accent/90 text-lg px-8 py-6 h-auto shadow-xl shadow-accent/20"
              onClick={() => window.location.href = "/api/login"}
              data-testid="button-cta-register"
            >
              {cta?.primaryButtonText || "Daftar Anggota Sekarang"}
            </Button>
            <ScrollLink to="footer" smooth={true} duration={500}>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-white text-white hover:bg-white hover:text-primary text-lg px-8 py-6 h-auto bg-transparent"
                data-testid="button-cta-contact"
              >
                {cta?.secondaryButtonText || "Konsultasi dengan Tim"}
              </Button>
            </ScrollLink>
          </div>
        </div>
      </section>

      {/* Footer & Contact */}
      <footer id="footer" className="bg-slate-900 text-slate-300 py-16 border-t border-slate-800">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            
            {/* Brand Column */}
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
                Platform digital terpadu yang melayani seluruh siklus usaha jasa konstruksi Indonesia, dari perizinan hingga keberlanjutan.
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

            {/* Links Columns */}
            <div>
              <h4 className="text-white font-bold mb-6">Layanan Dokumen</h4>
              <ul className="space-y-3 text-sm">
                <li><ScrollLink to="mod-legalitas" smooth={true} offset={-100} className="hover:text-accent transition-colors cursor-pointer">Legalitas Usaha</ScrollLink></li>
                <li><ScrollLink to="mod-perizinan" smooth={true} offset={-100} className="hover:text-accent transition-colors cursor-pointer">Perizinan Usaha</ScrollLink></li>
                <li><ScrollLink to="mod-sbu" smooth={true} offset={-100} className="hover:text-accent transition-colors cursor-pointer">Sertifikasi SBU</ScrollLink></li>
                <li><ScrollLink to="mod-skk" smooth={true} offset={-100} className="hover:text-accent transition-colors cursor-pointer">Sertifikasi SKK</ScrollLink></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Layanan Lainnya</h4>
              <ul className="space-y-3 text-sm">
                <li><ScrollLink to="mod-tender" smooth={true} offset={-100} className="hover:text-accent transition-colors cursor-pointer">Dokumen Tender</ScrollLink></li>
                <li><ScrollLink to="mod-proyek" smooth={true} offset={-100} className="hover:text-accent transition-colors cursor-pointer">Dokumen Proyek</ScrollLink></li>
                <li><Link href="/agent-hub" className="hover:text-accent transition-colors">OpenClaw AI Hub</Link></li>
                <li><Link href="/verify" className="hover:text-accent transition-colors">Verifikasi Dokumen</Link></li>
              </ul>
            </div>

            {/* Contact Column */}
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
          
          {/* Contact Form Section */}
          <div className="border-t border-slate-800 pt-12">
             <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                   <h3 className="text-2xl font-bold text-white mb-4">Butuh Bantuan?</h3>
                   <p className="text-slate-400 mb-6">Isi formulir di samping dan tim kami akan menghubungi Anda dalam waktu 24 jam.</p>
                </div>
                <div className="lg:-mt-24 relative z-20">
                   <ContactForm />
                </div>
             </div>
          </div>

          <div className="border-t border-slate-800 mt-12 pt-8 text-center text-sm text-slate-500">
            &copy; {new Date().getFullYear()} Dokumentender.com. Hak Cipta Dilindungi Undang-Undang.
          </div>
        </div>
      </footer>
    </div>
  );
}
