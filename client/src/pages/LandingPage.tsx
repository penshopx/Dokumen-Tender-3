import { 
  FileText, Shield, LayoutDashboard, HardHat, DollarSign, Recycle,
  BookOpen, Users, Building, Building2, ShoppingBasket, ShieldCheck, PieChart,
  UserCheck, Truck, Wallet, Leaf, CheckCircle, Mail, Phone, MapPin,
  ChevronRight, ArrowRight
} from "lucide-react";
import { Link as ScrollLink } from "react-scroll";
import { Navbar } from "@/components/Navbar";
import { FeatureCard } from "@/components/FeatureCard";
import { ContactForm } from "@/components/ContactForm";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function LandingPage() {
  const quickAccessItems = [
    { icon: <FileText className="w-6 h-6" />, label: "Tender", to: "mod-tender" },
    { icon: <Shield className="w-6 h-6" />, label: "Perizinan", to: "mod-legalitas" },
    { icon: <LayoutDashboard className="w-6 h-6" />, label: "Kendali", to: "mod-kendali" },
    { icon: <HardHat className="w-6 h-6" />, label: "Safety", to: "mod-safety" },
    { icon: <DollarSign className="w-6 h-6" />, label: "Financial", to: "mod-financial" },
    { icon: <Recycle className="w-6 h-6" />, label: "Sirkular", to: "mod-circular" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          {/* Unsplash image of construction site/blueprints */}
          <img 
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop"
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
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 border border-accent/30 text-accent font-semibold text-sm backdrop-blur-sm">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
              </span>
              Platform Konstruksi Terpadu #1 di Indonesia
            </div>
            
            <h1 className="font-extrabold leading-tight text-white drop-shadow-sm">
              Satu Platform Digital untuk <span className="text-accent">Legalitas, Tender, & Proyek</span>
            </h1>
            
            <p className="text-lg text-slate-300 leading-relaxed max-w-xl">
              Mendukung badan usaha jasa konstruksi dari perizinan, tender, pelaksanaan proyek, 
              keselamatan kerja, hingga praktik ekonomi sirkular dalam satu ekosistem terintegrasi.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <ScrollLink to="ekosistem" smooth={true} offset={-100}>
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-slate-900 font-bold px-8 h-12">
                  Jelajahi Ekosistem <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </ScrollLink>
              <ScrollLink to="tentang" smooth={true} offset={-100}>
                <Button variant="outline" size="lg" className="border-white/30 hover:bg-white/10 text-white h-12">
                  Pelajari Lebih Lanjut
                </Button>
              </ScrollLink>
            </div>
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

        {/* Mobile Quick Access Bar - Bottom Overlay */}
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

      {/* Ecosystem Section */}
      <section id="ekosistem" className="section bg-slate-50">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-accent font-bold tracking-wide uppercase text-sm">Layanan Terpadu</span>
            <h2 className="mt-2 mb-6">Ekosistem Digital Dokumentender.com</h2>
            <p className="text-lg text-muted-foreground">
              Platform terpadu pengembangan usaha berkelanjutan jasa konstruksi dengan 12 modul unggulan yang saling terintegrasi untuk efisiensi maksimal.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {/* 1. Kompeten */}
            <FeatureCard 
              icon={<BookOpen className="w-6 h-6" />}
              title="Kompeten & Latih"
              description="Pengembangan kompetensi usaha & tenaga kerja profesional."
              features={["Chatbot konsultasi kompetensi", "Generator dokumen usaha", "Mini apps & E-course digital"]}
            />

            {/* 2. Tuman */}
            <FeatureCard 
              icon={<Users className="w-6 h-6" />}
              title="Tuman (Tenaga Kerja)"
              description="Platform temu cepat tukang, mandor, dan pengguna jasa."
              features={["Pekerjaan konstruksi khusus", "Pekerjaan spesialis", "Infrastruktur skala masyarakat"]}
            />

            {/* 3. RancangBangun */}
            <FeatureCard 
              icon={<Building className="w-6 h-6" />}
              title="RancangBangun"
              description="Fasilitasi badan usaha dengan pengguna jasa untuk proyek bangunan."
              features={["Pekerjaan bangunan hunian", "Bagian dari bangunan", "Pekerjaan infrastruktur"]}
            />

            {/* 4. Pasok */}
            <FeatureCard 
              icon={<ShoppingBasket className="w-6 h-6" />}
              title="Pasok (Marketplace)"
              description="Marketplace pengadaan material & tenaga kerja terverifikasi."
              features={["Penyedia terverifikasi & aman", "Harga kompetitif pasar", "Sistem pembayaran escrow"]}
            />

            {/* 5. Tender - Featured */}
            <div id="mod-tender">
              <FeatureCard 
                featured
                featuredLabel="UNGGULAN"
                icon={<FileText className="w-6 h-6" />}
                title="Tender"
                description="Informasi proyek & Generator dokumen tender otomatis."
                features={["Informasi peluang proyek terkini", "Generator dokumen tender otomatis", "Template administrasi & teknis", "Checklist kepatuhan regulasi"]}
                className="lg:col-span-2 xl:col-span-1"
              />
            </div>

            {/* 6. Legalitas - Featured */}
            <div id="mod-legalitas">
              <FeatureCard 
                featured
                featuredLabel="WAJIB"
                icon={<ShieldCheck className="w-6 h-6" />}
                title="Perizinan & Legalitas"
                description="Layanan terpadu legalitas usaha dan sertifikasi konstruksi."
                features={["Jasa pengurusan SBU & SKK", "Legalitas perusahaan (NIB, NPWP)", "Izin lingkungan & operasional", "Reminder otomatis kadaluarsa"]}
              />
            </div>

            {/* 7. Kendali - Featured */}
            <div id="mod-kendali">
              <FeatureCard 
                featured
                featuredLabel="POPULER"
                icon={<PieChart className="w-6 h-6" />}
                title="Kendali Proyek"
                description="Monitoring & kinerja proyek secara real-time dashboard."
                features={["Dashboard real-time progress", "Tracking progress proyek harian", "Reporting otomatis", "Monitoring biaya & deviasi waktu"]}
              />
            </div>

            {/* 8. Penilai Ahli */}
            <FeatureCard 
              icon={<UserCheck className="w-6 h-6" />}
              title="Penilai Ahli"
              description="Akses konsultasi teknis, administratif, hukum konstruksi."
              features={["Konsultasi ahli berpengalaman", "Review dokumen teknis", "Opini profesional & hukum"]}
            />

            {/* 9. Alat */}
            <FeatureCard 
              icon={<Truck className="w-6 h-6" />}
              title="Alat"
              description="Sewa & manajemen peralatan konstruksi."
              features={["Marketplace sewa alat", "Sewa harian / mingguan fleksibel", "Manajemen inventaris", "Solusi hukum penggunaan alat"]}
            />

            {/* 10. Financial */}
            <div id="mod-financial">
              <FeatureCard 
                icon={<Wallet className="w-6 h-6" />}
                title="Financial"
                description="Laporan keuangan, perpajakan, dan permodalan."
                features={["Laporan keuangan otomatis", "Kalkulator pajak konstruksi", "Konsultasi perpajakan", "Konsultasi permodalan (KUR/KJK)"]}
              />
            </div>

            {/* 11. Safety Ready */}
            <div id="mod-safety">
              <FeatureCard 
                type="safety"
                featuredLabel="SAFETY FIRST"
                icon={<HardHat className="w-6 h-6" />}
                title="Safety Ready"
                description="Integrasi K3 dan keselamatan kerja di setiap tahapan proyek."
                features={["Rencana & Sistem Manajemen K3", "Checklist APD & Risk Assessment", "Training & Sertifikasi Safety", "Laporan insiden digital"]}
              />
            </div>

            {/* 12. Ekonomi Sirkular */}
            <div id="mod-circular">
              <FeatureCard 
                type="circular"
                featuredLabel="SUSTAINABILITY"
                icon={<Leaf className="w-6 h-6" />}
                title="Ekonomi Sirkular"
                description="Praktik konstruksi berkelanjutan dan pengelolaan limbah."
                features={["Manajemen limbah konstruksi (B3)", "Penggunaan material daur ulang", "Green Procurement & Sertifikasi", "Laporan keberlanjutan proyek"]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Users Section */}
      <section id="pengguna" className="section bg-white border-y border-slate-100">
        <div className="container">
          <h2 className="text-center mb-12">Siapa yang Bisa Menggunakan Platform Ini?</h2>
          <div className="flex flex-wrap justify-center gap-6">
            {[
              { icon: <Building className="w-8 h-8" />, title: "Badan Usaha", sub: "Kontraktor & Pengadaan" },
              { icon: <Users className="w-8 h-8" />, title: "Anggota", sub: "Member Ekosistem" },
              { icon: <HardHat className="w-8 h-8" />, title: "Tenaga Kerja", sub: "Tukang & Mandor" },
              { icon: <Users className="w-8 h-8" />, title: "Masyarakat", sub: "Pengguna Jasa" },
              { icon: <Truck className="w-8 h-8" />, title: "Mitra", sub: "Vendor Material & Alat" },
            ].map((role, idx) => (
              <div key={idx} className="group bg-slate-50 p-6 rounded-2xl w-48 text-center hover:bg-white hover:shadow-xl hover:scale-105 transition-all duration-300 border border-slate-100 hover:border-accent/20">
                <div className="w-16 h-16 mx-auto mb-4 bg-white rounded-full flex items-center justify-center text-accent shadow-sm group-hover:bg-accent group-hover:text-white transition-colors">
                  {role.icon}
                </div>
                <h3 className="text-lg font-bold mb-1">{role.title}</h3>
                <p className="text-sm text-muted-foreground">{role.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section id="tentang" className="section bg-slate-50 relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl -z-0 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -z-0 pointer-events-none" />

        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="mb-6">Kenapa Memilih <br/><span className="text-accent">DokumenTender.com</span>?</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Kami memahami kompleksitas industri konstruksi. Platform kami dirancang untuk menyederhanakan proses, meningkatkan kepatuhan, dan mendorong keberlanjutan.
              </p>
              
              <ul className="space-y-4">
                {[
                  "Dikembangkan oleh ekosistem konstruksi profesional berpengalaman.",
                  "Fokus pada kepatuhan & keberlanjutan usaha (SMAP).",
                  "Terintegrasi penuh dari hulu ke hilir (End-to-End).",
                  "Digital, praktis, dan data terverifikasi otomatis.",
                  "Mendukung kewajiban pasca-sertifikasi badan usaha."
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-slate-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6">
              {/* Safety Box */}
              <div className="bg-white rounded-2xl p-8 border-l-4 border-l-red-500 shadow-lg hover:shadow-xl transition-shadow flex gap-6 items-start">
                <div className="bg-red-100 p-4 rounded-xl text-red-600">
                  <HardHat className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-red-600 mb-2">Safety Ready</h3>
                  <p className="text-slate-600">
                    Memastikan setiap proyek berjalan dengan standar K3 tertinggi, zero accident, dan perlindungan menyeluruh bagi tenaga kerja.
                  </p>
                </div>
              </div>

              {/* Circular Box */}
              <div className="bg-white rounded-2xl p-8 border-l-4 border-l-emerald-500 shadow-lg hover:shadow-xl transition-shadow flex gap-6 items-start">
                <div className="bg-emerald-100 p-4 rounded-xl text-emerald-600">
                  <Leaf className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-emerald-600 mb-2">Ekonomi Sirkular</h3>
                  <p className="text-slate-600">
                    Mendorong efisiensi penggunaan material, pengelolaan limbah konstruksi yang bertanggung jawab, dan praktek ramah lingkungan.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
        
        <div className="container relative z-10 text-center">
          <h2 className="text-white text-3xl md:text-5xl mb-6">Siap Mengembangkan Usaha Konstruksi Anda?</h2>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-10">
            Gabung dalam ekosistem digital dokumentender.com. Dari legalitas, tender, proyek, safety, hingga keberlanjutan dalam satu platform terintegrasi.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-accent text-slate-900 hover:bg-accent/90 text-lg px-8 py-6 h-auto shadow-xl shadow-accent/20">
              Daftar Anggota Sekarang
            </Button>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary text-lg px-8 py-6 h-auto bg-transparent">
              Konsultasi dengan Tim
            </Button>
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
                {/* Social icons placeholders */}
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
              <h4 className="text-white font-bold mb-6">Layanan Utama</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#" className="hover:text-accent transition-colors">Tender Generator</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Kendali Proyek</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Perizinan & Legalitas</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Safety Ready</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Layanan Pendukung</h4>
              <ul className="space-y-3 text-sm">
                <li><a href="#" className="hover:text-accent transition-colors">Marketplace Pasok</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Ekonomi Sirkular</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Financial Dashboard</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">Konsultasi Ahli</a></li>
              </ul>
            </div>

            {/* Contact Form Column */}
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
