import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  MessageCircle, 
  X, 
  Send, 
  HelpCircle,
  Minimize2
} from "lucide-react";

function cleanMarkdown(text: string): string {
  return text
    .replace(/\*\*\*(.*?)\*\*\*/g, '$1')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/^###\s*/gm, '')
    .replace(/^##\s*/gm, '')
    .replace(/^#\s*/gm, '')
    .replace(/^---+$/gm, '')
    .replace(/^___+$/gm, '')
    .replace(/`(.*?)`/g, '$1');
}

interface Message {
  id: number;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

const platformKnowledge = {
  greeting: `Halo! Saya asisten DokumenTender. Saya bisa membantu Anda dengan:
• Informasi tentang fitur-fitur platform
• Cara menggunakan modul-modul
• Pertanyaan umum tentang DokumenTender

Silakan tanyakan apa saja!`,

  modules: {
    tender: `**Modul Tender**
Modul untuk membuat dokumen tender secara otomatis. Fitur:
• Template dokumen tender lengkap
• Auto-generate berdasarkan input data proyek
• Download dalam format PDF
• Tersedia template: Pengadaan Barang, Jasa Konstruksi, Jasa Konsultansi`,

    marketplace: `**Modul Marketplace (Pasok)**
Marketplace untuk jual beli material konstruksi. Fitur:
• Jual dan beli material konstruksi
• Sistem escrow untuk keamanan transaksi
• Flow: Escrow → Shipped → Delivered → Completed
• Kategori: Semen, Besi, Kayu, Keramik, dll`,

    projects: `**Modul Kendali Proyek**
Dashboard untuk monitoring proyek real-time. Fitur:
• Track progress proyek
• Milestone management
• Status: Planning, In Progress, On Hold, Completed
• Budget dan timeline tracking`,

    financial: `**Modul Financial**
Manajemen keuangan dan arus kas. Fitur:
• Tracking income dan expense
• Laporan arus kas (harian, mingguan, bulanan)
• Kategori transaksi otomatis
• Summary profit/loss`,

    equipment: `**Modul Alat (Equipment Rental)**
Marketplace sewa peralatan konstruksi. Fitur:
• Daftar peralatan tersedia untuk disewa
• Booking system dengan rentang tanggal
• Status rental: pending, active, completed, cancelled
• Kategori: Excavator, Crane, Mixer, Scaffolding, dll`,

    opportunities: `**Modul Peluang (Opportunities)**
Fitur untuk mengelola peluang bisnis. Fitur:
• Posting peluang tender/proyek
• Matching berdasarkan stakeholder type
• Filter berdasarkan kategori dan lokasi
• Status: open, closed, in_progress`,

    aichat: `**AI Chat**
Asisten AI untuk kebutuhan lebih kompleks. Fitur:
• Voice Transcription - konversi audio ke teks
• Image Generation - buat gambar dengan AI
• Deep Research - analisis topik mendalam
• Product Photoshoot - foto produk profesional
• Konsultasi dokumen tender dan proyek`,

    analytics: `**Dashboard Analytics**
Visualisasi data bisnis secara real-time. Fitur:
• Chart pendapatan bulanan
• Statistik proyek aktif
• Jumlah tender dan produk
• Insight bisnis untuk pengambilan keputusan`,

    verification: `**Verifikasi Dokumen**
Sistem verifikasi keaslian dokumen tender. Fitur:
• Scan QR Code pada dokumen
• Cek validitas dokumen tender
• Lihat detail dokumen asli
• Akses publik tanpa login di /verify`,

    smartsearch: `**Smart Search**
Pencarian cepat ke semua modul. Fitur:
• Tekan Cmd+K (Mac) atau Ctrl+K (Windows) untuk membuka
• Cari halaman, modul, atau aksi
• Quick links ke fitur populer
• Navigasi cepat ke mana saja`,

    notifications: `**Notification Center**
Pusat notifikasi untuk update terbaru. Fitur:
• Notifikasi real-time untuk aktivitas penting
• Mark as read / unread
• History notifikasi
• Badge counter untuk notif yang belum dibaca`
  },

  stakeholders: `**Jenis Stakeholder di DokumenTender:**

1. **Kontraktor** - Pelaksana proyek konstruksi
2. **Konsultan** - Penyedia jasa konsultasi
3. **Vendor** - Penyedia peralatan/jasa
4. **Supplier** - Penyedia material
5. **Tenaga Kerja** - Pekerja konstruksi
6. **Masyarakat** - Pengguna jasa konstruksi

Setiap stakeholder memiliki dashboard dan modul yang disesuaikan dengan kebutuhan mereka.`,

  registration: `**Cara Mendaftar:**
1. Klik tombol "Masuk / Daftar" di halaman utama
2. Login menggunakan akun Replit Anda
3. Lengkapi profil dengan memilih jenis stakeholder
4. Isi informasi perusahaan/pribadi
5. Mulai menggunakan platform!`,

  escrow: `**Sistem Escrow di Marketplace:**
Escrow melindungi pembeli dan penjual. Flow:
1. **Escrow** - Pembayaran ditahan oleh sistem
2. **Shipped** - Penjual mengirim barang
3. **Delivered** - Barang diterima pembeli
4. **Completed** - Dana dilepaskan ke penjual

Jika ada masalah, dana bisa dikembalikan ke pembeli.`,

  about: `**Tentang DokumenTender.com**
Platform digital terpadu untuk industri konstruksi Indonesia. Misi kami:
• Menyediakan ekosistem terintegrasi untuk stakeholder konstruksi
• Membantu kontraktor mendapat peluang usaha
• Menyederhanakan proses legalitas dan tender
• Mendukung pertumbuhan bisnis konstruksi`,

  contact: `**Kontak & Bantuan:**
• Website: dokumentender.com
• AI Chat: chat.dokumentender.com
• Untuk bantuan teknis, gunakan chatbot ini
• Untuk pertanyaan kompleks, gunakan AI Chat`
};

function findAnswer(question: string): string {
  const q = question.toLowerCase();
  
  if (q.includes("tender") && (q.includes("modul") || q.includes("fitur") || q.includes("apa") || q.includes("cara") || q.includes("buat"))) {
    return platformKnowledge.modules.tender;
  }
  if (q.includes("marketplace") || q.includes("pasok") || q.includes("jual") || q.includes("beli") || q.includes("material")) {
    return platformKnowledge.modules.marketplace;
  }
  if (q.includes("proyek") || q.includes("project") || q.includes("kendali") || q.includes("monitor")) {
    return platformKnowledge.modules.projects;
  }
  if (q.includes("financial") || q.includes("keuangan") || q.includes("uang") || q.includes("kas") || q.includes("income") || q.includes("expense")) {
    return platformKnowledge.modules.financial;
  }
  if (q.includes("alat") || q.includes("equipment") || q.includes("sewa") || q.includes("rental") || q.includes("excavator") || q.includes("crane")) {
    return platformKnowledge.modules.equipment;
  }
  if (q.includes("peluang") || q.includes("opportunities") || q.includes("lowongan")) {
    return platformKnowledge.modules.opportunities;
  }
  if (q.includes("ai chat") || q.includes("ai assistant") || q.includes("voice") || q.includes("transcription") || q.includes("image generation")) {
    return platformKnowledge.modules.aichat;
  }
  if (q.includes("analytics") || q.includes("analitik") || q.includes("chart") || q.includes("grafik") || q.includes("statistik")) {
    return platformKnowledge.modules.analytics;
  }
  if (q.includes("verifikasi") || q.includes("verification") || q.includes("qr") || q.includes("keaslian") || q.includes("asli") || q.includes("palsu")) {
    return platformKnowledge.modules.verification;
  }
  if (q.includes("search") || q.includes("cari") || q.includes("ctrl+k") || q.includes("cmd+k")) {
    return platformKnowledge.modules.smartsearch;
  }
  if (q.includes("notif") || q.includes("notification") || q.includes("pemberitahuan")) {
    return platformKnowledge.modules.notifications;
  }
  if (q.includes("stakeholder") || q.includes("kontraktor") || q.includes("konsultan") || q.includes("vendor") || q.includes("supplier") || q.includes("tenaga kerja") || q.includes("masyarakat")) {
    return platformKnowledge.stakeholders;
  }
  if (q.includes("daftar") || q.includes("registrasi") || q.includes("register") || q.includes("sign up") || q.includes("buat akun")) {
    return platformKnowledge.registration;
  }
  if (q.includes("escrow") || q.includes("pembayaran") || q.includes("payment") || q.includes("transaksi")) {
    return platformKnowledge.escrow;
  }
  if (q.includes("tentang") || q.includes("about") || q.includes("apa itu dokumentender") || q.includes("platform ini")) {
    return platformKnowledge.about;
  }
  if (q.includes("kontak") || q.includes("hubungi") || q.includes("bantuan") || q.includes("help") || q.includes("contact")) {
    return platformKnowledge.contact;
  }
  if (q.includes("modul") || q.includes("fitur") || q.includes("feature")) {
    return `**Modul-modul DokumenTender:**
1. **Tender** - Buat dokumen tender otomatis
2. **Marketplace/Pasok** - Jual beli material
3. **Kendali Proyek** - Monitor proyek real-time
4. **Financial** - Manajemen keuangan
5. **Alat/Equipment** - Sewa peralatan
6. **Peluang** - Cari peluang bisnis
7. **AI Chat** - Asisten AI untuk kebutuhan kompleks
8. **Analytics** - Dashboard analitik bisnis
9. **Verifikasi** - Cek keaslian dokumen via QR
10. **Smart Search** - Pencarian cepat (Cmd+K)
11. **Notifikasi** - Pusat pemberitahuan

Tanyakan modul spesifik untuk info lebih detail!`;
  }
  if (q.includes("halo") || q.includes("hai") || q.includes("hello") || q.includes("hi")) {
    return platformKnowledge.greeting;
  }
  
  return `Maaf, saya belum memahami pertanyaan Anda. Coba tanyakan tentang:
• Modul-modul platform (Tender, Marketplace, Proyek, dll)
• Cara mendaftar
• Jenis stakeholder
• Sistem escrow
• AI Chat

Atau ketik "modul" untuk melihat daftar fitur.`;
}

const quickQuestions = [
  "Apa itu DokumenTender?",
  "Modul apa saja yang ada?",
  "Cara mendaftar?",
  "Apa itu escrow?"
];

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: platformKnowledge.greeting, isBot: true, timestamp: new Date() }
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (text?: string) => {
    const messageText = text || input.trim();
    if (!messageText) return;

    const userMessage: Message = {
      id: Date.now(),
      text: messageText,
      isBot: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");

    setTimeout(() => {
      const botResponse: Message = {
        id: Date.now() + 1,
        text: findAnswer(messageText),
        isBot: true,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
    }, 500);
  };

  return (
    <>
      {!isOpen && (
        <div className="fixed bottom-6 left-6 z-50">
          <Button
            onClick={() => setIsOpen(true)}
            size="lg"
            className="w-14 h-14 rounded-full shadow-lg bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 p-0"
            data-testid="button-open-chatbot"
          >
            <HelpCircle className="w-6 h-6" />
          </Button>
        </div>
      )}

      {isOpen && (
        <Card className="fixed bottom-6 left-6 z-50 w-[360px] h-[500px] flex flex-col shadow-2xl border-0 overflow-hidden">
          <div className="bg-gradient-to-r from-emerald-500 to-teal-600 p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-white" />
              </div>
              <div className="text-white">
                <h3 className="font-semibold">Bantuan DokumenTender</h3>
                <p className="text-xs text-white/80">Tanya seputar platform</p>
              </div>
            </div>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-white/20"
              data-testid="button-close-chatbot"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 dark:bg-slate-900">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.isBot ? "justify-start" : "justify-end"}`}
              >
                <div
                  className={`max-w-[85%] p-3 rounded-2xl text-sm whitespace-pre-wrap ${
                    msg.isBot
                      ? "bg-white dark:bg-slate-800 text-foreground rounded-bl-md shadow-sm"
                      : "bg-emerald-500 text-white rounded-br-md"
                  }`}
                >
                  {msg.isBot ? cleanMarkdown(msg.text) : msg.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {messages.length === 1 && (
            <div className="px-4 pb-2 flex flex-wrap gap-2 bg-slate-50 dark:bg-slate-900">
              {quickQuestions.map((q) => (
                <Badge
                  key={q}
                  variant="secondary"
                  className="cursor-pointer hover-elevate text-xs"
                  onClick={() => handleSend(q)}
                  data-testid={`badge-quick-${q.slice(0, 10)}`}
                >
                  {q}
                </Badge>
              ))}
            </div>
          )}

          <div className="p-3 border-t bg-white dark:bg-slate-800">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex gap-2"
            >
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ketik pertanyaan..."
                className="flex-1"
                data-testid="input-chatbot"
              />
              <Button 
                type="submit" 
                size="icon"
                className="bg-emerald-500 hover:bg-emerald-600"
                data-testid="button-send-chatbot"
              >
                <Send className="w-4 h-4" />
              </Button>
            </form>
          </div>
        </Card>
      )}
    </>
  );
}
