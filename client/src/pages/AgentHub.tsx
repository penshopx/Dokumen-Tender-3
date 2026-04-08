import { useState, useRef, useEffect } from "react";
import { useAuth } from "@/hooks/use-auth";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  ArrowLeft, Bot, Sparkles, Send, FileText, Shield, BarChart3, DollarSign,
  ChevronRight, Zap, CheckCircle, Clock, AlertCircle, Loader2, Network,
  Cpu, Activity, Building2, Award, GraduationCap, FolderOpen, Search,
  BookMarked, Users, ShieldCheck, Leaf, HardHat, ClipboardList,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

type AgentStatus = "idle" | "thinking" | "working" | "done" | "error";

interface Agent {
  id: string;
  name: string;
  role: string;
  icon: any;
  color: string;
  bgColor: string;
  borderColor: string;
  description: string;
  capabilities: string[];
  status: AgentStatus;
}

interface Message {
  id: string;
  role: "user" | "orchestrator" | "agent";
  agentId?: string;
  content: string;
  timestamp: Date;
  isThinking?: boolean;
}

const AGENTS: Agent[] = [
  {
    id: "legalitas",
    name: "Agen Legalitas",
    role: "Perizinan, NIB, OSS, AHU",
    icon: Building2,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
    description: "Pendirian PT/CV, NIB OSS, KBLI, NPWP Badan Usaha, AHU, perubahan data usaha.",
    capabilities: ["Pendirian PT, CV & Firma", "NIB via OSS", "NPWP & KBLI Badan Usaha", "Perubahan Akta & AHU"],
    status: "idle",
  },
  {
    id: "perizinan",
    name: "Agen Perizinan",
    role: "SIUJK, Izin Sektoral, AMDAL",
    icon: ShieldCheck,
    color: "text-indigo-600",
    bgColor: "bg-indigo-50",
    borderColor: "border-indigo-200",
    description: "Izin operasional sektoral, SIUJK/IUJK konstruksi, izin lingkungan, perizinan OSS.",
    capabilities: ["SIUJK & IUJK Konstruksi", "Izin lingkungan & AMDAL", "Perizinan OSS sektoral", "Perpanjangan izin usaha"],
    status: "idle",
  },
  {
    id: "sbu",
    name: "Agen Sertifikasi SBU",
    role: "SBU Kontraktor & Konsultan",
    icon: Award,
    color: "text-amber-600",
    bgColor: "bg-amber-50",
    borderColor: "border-amber-200",
    description: "SBU LPJK untuk kontraktor dan konsultan — klasifikasi, kualifikasi, renewal, upgrade.",
    capabilities: ["SBU Kontraktor (Sipil, ME, Arsitektur)", "SBU Konsultan Perencana & Pengawas", "Upgrade & perpanjangan SBU", "Integrasi data SIKI LPJK"],
    status: "idle",
  },
  {
    id: "skk",
    name: "Agen Sertifikasi SKK",
    role: "SKK Tenaga Ahli & Terampil",
    icon: GraduationCap,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    borderColor: "border-purple-200",
    description: "SKK/SKA/SKT untuk tenaga ahli dan terampil — uji kompetensi, resertifikasi, BNSP.",
    capabilities: ["SKK Tenaga Ahli (SKA)", "SKK Tenaga Terampil (SKT)", "Uji kompetensi LSP/BNSP", "Perpanjangan & upgrade SKK"],
    status: "idle",
  },
  {
    id: "iso",
    name: "Agen ISO & SMK3",
    role: "Sistem Manajemen & Sertifikasi",
    icon: ShieldCheck,
    color: "text-green-600",
    bgColor: "bg-green-50",
    borderColor: "border-green-200",
    description: "ISO 9001, 14001, 45001, 37001, SMK3, gap analysis, implementasi, dan audit readiness.",
    capabilities: ["Gap Analysis ISO & SMK3", "Penyusunan dokumen sistem", "Pendampingan audit sertifikasi", "Surveillance & resertifikasi"],
    status: "idle",
  },
  {
    id: "tender",
    name: "Agen Tender",
    role: "Go/No-Go, Compliance, Submit",
    icon: FileText,
    color: "text-orange-600",
    bgColor: "bg-orange-50",
    borderColor: "border-orange-200",
    description: "Tender eligibility, compliance matrix, review administrasi/teknis/harga, pendampingan submit.",
    capabilities: ["Go / No-Go Scoring", "Compliance Matrix Builder", "Review Adm, Teknis, Harga", "Final Submission Checklist"],
    status: "idle",
  },
  {
    id: "proyek",
    name: "Agen Proyek",
    role: "Kontrak, Laporan, Close-Out",
    icon: FolderOpen,
    color: "text-teal-600",
    bgColor: "bg-teal-50",
    borderColor: "border-teal-200",
    description: "Administrasi proyek dari kontrak, pelaksanaan, submittal, perubahan, hingga serah terima.",
    capabilities: ["Kontrak kerja & addendum", "Berita acara & laporan progress", "Submittal & RFI register", "Close-out & arsip proyek"],
    status: "idle",
  },
  {
    id: "knowledge",
    name: "Agen Knowledge",
    role: "Regulasi, FAQ, Drafting",
    icon: BookMarked,
    color: "text-slate-600",
    bgColor: "bg-slate-50",
    borderColor: "border-slate-200",
    description: "Tanya jawab regulasi, FAQ layanan, drafting surat/checklist/email, penjelasan persyaratan.",
    capabilities: ["Tanya jawab regulasi konstruksi", "Draft surat & email bisnis", "FAQ & panduan persyaratan", "Penjelasan istilah teknis"],
    status: "idle",
  },
];

const QUICK_PROMPTS = [
  { icon: Award, text: "Apa persyaratan SBU Kontraktor Gred B?", agent: "sbu" },
  { icon: FileText, text: "Bantu saya review kelayakan tender ini", agent: "tender" },
  { icon: GraduationCap, text: "Bagaimana cara mengurus SKK Tenaga Ahli?", agent: "skk" },
  { icon: ShieldCheck, text: "Gap analysis ISO 9001 untuk perusahaan kami", agent: "iso" },
  { icon: Building2, text: "Proses pendirian PT untuk BUJK baru", agent: "legalitas" },
  { icon: FolderOpen, text: "Dokumen apa yang dibutuhkan untuk kontrak proyek?", agent: "proyek" },
];

function StatusBadge({ status }: { status: AgentStatus }) {
  if (status === "idle") return null;
  return (
    <Badge
      variant="outline"
      className={cn("text-[10px] px-1.5 py-0 h-4", {
        "border-blue-400 text-blue-600 bg-blue-50": status === "thinking",
        "border-amber-400 text-amber-600 bg-amber-50": status === "working",
        "border-green-400 text-green-600 bg-green-50": status === "done",
        "border-red-400 text-red-600 bg-red-50": status === "error",
      })}
    >
      {status === "thinking" && "Berpikir..."}
      {status === "working" && "Mengerjakan"}
      {status === "done" && "Selesai ✓"}
      {status === "error" && "Error"}
    </Badge>
  );
}

function AgentCard({ agent, isActive }: { agent: Agent; isActive: boolean }) {
  const Icon = agent.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "border rounded-xl p-3 transition-all duration-300",
        agent.bgColor,
        agent.borderColor,
        isActive && "ring-2 ring-offset-1 ring-current shadow-md scale-[1.02]"
      )}
    >
      <div className="flex items-center gap-2.5">
        <div className={cn("p-1.5 rounded-lg bg-white shadow-sm flex-shrink-0", agent.color)}>
          <Icon className="w-4 h-4" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap">
            <h4 className="font-bold text-xs text-slate-800 leading-tight">{agent.name}</h4>
            <StatusBadge status={agent.status} />
          </div>
          <p className="text-[10px] text-slate-500 leading-tight mt-0.5 truncate">{agent.role}</p>
        </div>
      </div>
    </motion.div>
  );
}

function ChatMessage({ msg, agents }: { msg: Message; agents: Agent[] }) {
  const agent = agents.find((a) => a.id === msg.agentId);

  if (msg.role === "user") {
    return (
      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex justify-end">
        <div className="bg-primary text-white rounded-2xl rounded-tr-sm px-4 py-3 max-w-[85%] text-sm leading-relaxed">
          {msg.content}
        </div>
      </motion.div>
    );
  }

  if (msg.role === "orchestrator") {
    return (
      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center flex-shrink-0 shadow-sm">
          <Network className="w-4 h-4 text-white" />
        </div>
        <div className="flex-1">
          <p className="text-xs font-semibold text-slate-500 mb-1">Orchestrator OpenClaw</p>
          <div className="bg-slate-100 border border-slate-200 rounded-2xl rounded-tl-sm px-4 py-3 max-w-[90%] text-sm text-slate-700 leading-relaxed">
            {msg.isThinking ? (
              <div className="flex items-center gap-2 text-slate-400">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Menganalisis & mendelegasikan ke agen spesialis...</span>
              </div>
            ) : msg.content}
          </div>
        </div>
      </motion.div>
    );
  }

  if (msg.role === "agent" && agent) {
    const Icon = agent.icon;
    return (
      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex items-start gap-3 ml-6">
        <div className={cn("w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm bg-white border", agent.color)}>
          <Icon className="w-3.5 h-3.5" />
        </div>
        <div className="flex-1">
          <p className="text-xs font-semibold text-slate-400 mb-1">{agent.name}</p>
          <div className={cn("border rounded-2xl rounded-tl-sm px-4 py-3 max-w-[90%] text-sm text-slate-700 leading-relaxed", agent.bgColor, agent.borderColor)}>
            {msg.isThinking ? (
              <div className="flex items-center gap-2 text-slate-400">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Sedang mengerjakan tugas...</span>
              </div>
            ) : (
              <div className="whitespace-pre-wrap">{msg.content}</div>
            )}
          </div>
        </div>
      </motion.div>
    );
  }
  return null;
}

const DEMO_FLOWS: Record<string, Array<{ role: "orchestrator" | "agent"; agentId?: string; content: string; delay: number }>> = {
  legalitas: [
    { role: "orchestrator", content: "Memahami kebutuhan Anda terkait pendirian BUJK. Mendelegasikan ke Agen Legalitas untuk panduan lengkap.", delay: 800 },
    {
      role: "agent", agentId: "legalitas",
      content: `Baik, saya bantu panduan pendirian PT untuk BUJK (Badan Usaha Jasa Konstruksi) baru.

**Tahapan & Dokumen:**

**1) Pendirian PT (via Notaris)**
- Akta Pendirian PT + SK Kemenkumham
- Anggaran Dasar & Daftar Pemegang Saham
- Estimasi: 7-14 hari kerja

**2) Legalitas Dasar**
- NPWP Badan Usaha (Kantor Pajak)
- NIB melalui OSS-RBA (Online)
- KBLI yang sesuai bidang konstruksi
- Estimasi: 3-5 hari kerja

**3) Dokumen Pendukung BUJK**
- Domisili perusahaan (SKDP)
- Rekening bank atas nama perusahaan
- Stempel & surat kuasa direksi

**4) Selanjutnya: SBU & SIUJK**
Setelah legalitas selesai, Agen Sertifikasi SBU saya siap bantu proses SBU Konstruksi.

Apakah Anda ingin saya siapkan checklist dokumen lengkap untuk dikirim ke email Anda?`,
      delay: 2500,
    },
  ],
  perizinan: [
    { role: "orchestrator", content: "Permintaan terkait perizinan usaha diterima. Mendelegasikan ke Agen Perizinan.", delay: 800 },
    {
      role: "agent", agentId: "perizinan",
      content: `Saya siap bantu pengurusan SIUJK (Surat Izin Usaha Jasa Konstruksi) untuk perusahaan Anda.

**Dokumen yang diperlukan:**
1. NIB aktif dengan KBLI konstruksi
2. SBU yang sudah terbit (dari LPJK)
3. Akta perusahaan & SK Kemenkumham
4. NPWP Perusahaan
5. KTP & NPWP Direktur
6. Sertifikat tenaga ahli (SKK)

**Proses SIUJK:**
- Submit via OSS-RBA (online)
- Verifikasi Dinas Pekerjaan Umum setempat
- Estimasi: 7-14 hari kerja
- Masa berlaku: 3 tahun (dapat diperpanjang)

**Catatan penting:**
SIUJK hanya bisa diterbitkan setelah SBU terbit dari LPJK. Jika SBU belum ada, Agen Sertifikasi SBU kami siap membantu lebih dulu.

Mau saya bantu cek apakah perusahaan Anda sudah memenuhi syarat untuk langsung proses SIUJK?`,
      delay: 2500,
    },
  ],
  sbu: [
    { role: "orchestrator", content: "Permintaan SBU diterima. Menugaskan Agen Sertifikasi SBU untuk analisis dan panduan.", delay: 800 },
    {
      role: "agent", agentId: "sbu",
      content: `Saya bantu urus SBU (Sertifikat Badan Usaha) Konstruksi dari LPJK.

**Persyaratan SBU Kontraktor Gred B (Menengah):**

**Dokumen Perusahaan:**
- Akta pendirian + perubahan terakhir
- SK Kemenkumham & NPWP
- NIB & SIUP/SIUJK
- Laporan keuangan 2 tahun (diaudit)
- Rekening koran 3 bulan terakhir

**Persyaratan Personel (Tenaga Ahli):**
- Min. 1 Penanggung Jawab Teknis (PJT) ber-SKK
- Min. 2 Tenaga Ahli sesuai subklasifikasi
- CV + ijazah + SKK yang masih berlaku

**Persyaratan Pengalaman:**
- Portofolio proyek senilai min. 100% SBU yang diminta
- Referensi dari pemberi kerja / owner proyek

**Timeline Proses:**
- Upload SIKI LPJK: 3-5 hari
- Verifikasi asosiasi: 7-14 hari
- Penerbitan SBU: 5-7 hari
- Total estimasi: 3-4 minggu

Apakah Anda sudah punya SKK untuk tenaga ahli? Kalau belum, Agen SKK kami bisa bantu prosesnya paralel.`,
      delay: 2500,
    },
  ],
  skk: [
    { role: "orchestrator", content: "Kebutuhan SKK terdeteksi. Mendelegasikan ke Agen Sertifikasi SKK.", delay: 800 },
    {
      role: "agent", agentId: "skk",
      content: `Saya bantu proses SKK (Sertifikat Kompetensi Kerja) untuk tenaga ahli dan tenaga terampil konstruksi.

**Jenis SKK Konstruksi:**

**1) SKA — Tenaga Ahli (S1/S2/S3)**
- Ahli Teknik Sipil (Madya/Utama)
- Ahli Arsitektur, ME, Geoteknik, dll.
- Jenjang: Muda → Madya → Utama

**2) SKT — Tenaga Terampil (SMK/SMA/D3)**
- Pelaksana Lapangan, Surveyor, Estimator
- Jenjang: Kelas III → Kelas II → Kelas I

**Proses Pengajuan SKK:**
1. Siapkan dokumen: CV, ijazah, KTP, pas foto
2. Pilih LSP (Lembaga Sertifikasi Profesi) yang terakreditasi
3. Ikut asesmen kompetensi (online/tatap muka)
4. Verifikasi dokumen portofolio
5. Penerbitan SKK oleh BNSP via portal

**Masa Berlaku:** SKK berlaku 5 tahun → dapat diperpanjang/upgrade

**Biaya estimasi:** Rp 500.000 – Rp 2.000.000 tergantung jenjang & subklasifikasi

Anda ingin saya bantu tentukan jabatan kerja dan jenjang yang paling tepat berdasarkan latar belakang pendidikan dan pengalaman Anda?`,
      delay: 2500,
    },
  ],
  iso: [
    { role: "orchestrator", content: "Permintaan gap analysis ISO/SMK3 diterima. Menugaskan Agen ISO & SMK3.", delay: 800 },
    {
      role: "agent", agentId: "iso",
      content: `Saya siap lakukan gap analysis untuk sertifikasi ISO 9001 (Sistem Manajemen Mutu).

**Klausul ISO 9001:2015 yang perlu diperiksa:**

**Klausul 4 — Konteks Organisasi**
☐ Pemahaman organisasi & konteks eksternal-internal
☐ Pemahaman kebutuhan pihak berkepentingan
☐ Ruang lingkup sistem manajemen mutu

**Klausul 5 — Kepemimpinan**
☐ Komitmen manajemen puncak
☐ Kebijakan mutu terdokumentasi
☐ Peran, tanggung jawab & wewenang

**Klausul 6 — Perencanaan**
☐ Risiko dan peluang teridentifikasi
☐ Sasaran mutu terukur & terdokumentasi

**Klausul 7 — Dukungan**
☐ Kompetensi SDM terdokumentasi
☐ Infrastruktur & lingkungan kerja memadai

**Klausul 8 — Operasi (kritis untuk konstruksi)**
☐ Proses operasional terkontrol
☐ Pengendalian output tidak sesuai

**Klausul 9 & 10 — Evaluasi & Peningkatan**
☐ Audit internal terjadwal
☐ Tinjauan manajemen dilaksanakan

**Estimasi Waktu Implementasi:**
- Gap analysis: 2-3 minggu
- Penyusunan dokumen: 4-6 minggu
- Implementasi & pelatihan: 6-8 minggu
- Audit sertifikasi: 2-3 hari

Total estimasi: 4-6 bulan sampai sertifikat terbit.

Mau saya buat template dokumen sistem manajemen yang sesuai dengan profil perusahaan Anda?`,
      delay: 2500,
    },
  ],
  tender: [
    { role: "orchestrator", content: "Permintaan analisis tender diterima. Mendelegasikan ke Agen Tender.", delay: 800 },
    {
      role: "agent", agentId: "tender",
      content: `Saya siap bantu evaluasi kelayakan dan persiapan dokumen tender Anda.

**Tahap 1 — Go / No-Go Analysis:**

Jawab pertanyaan berikut untuk scoring:
1. Apakah perusahaan memiliki SBU sesuai pekerjaan? (Kritis)
2. Apakah ada tenaga ahli ber-SKK yang valid? (Kritis)
3. Apakah pengalaman perusahaan memenuhi syarat? (Penting)
4. Apakah kemampuan keuangan mencukupi? (Penting)
5. Apakah deadline penawaran realistis? (Pertimbangan)

**Tahap 2 — Compliance Matrix:**
- Daftar persyaratan administrasi dari dokumen pemilihan
- Status pemenuhan tiap persyaratan
- Red flag yang harus segera diselesaikan

**Tahap 3 — Dokumen yang Harus Disiapkan:**
✅ Surat penawaran harga
✅ Dokumen administrasi (SIUJK, SBU, NPWP, dll.)
✅ Daftar Kuantitas & Harga (BOQ)
✅ Metode pelaksanaan & jadwal
✅ Daftar personel & peralatan

**Post-Mortem (jika kalah sebelumnya):**
Saya juga bisa bantu analisis mengapa penawaran sebelumnya tidak menang dan strategi perbaikannya.

Apakah Anda ingin upload dokumen pemilihan tender agar saya bisa buat compliance matrix yang spesifik?`,
      delay: 2500,
    },
  ],
  proyek: [
    { role: "orchestrator", content: "Permintaan dokumen proyek diterima. Menugaskan Agen Proyek.", delay: 800 },
    {
      role: "agent", agentId: "proyek",
      content: `Saya bantu persiapan dokumentasi proyek dari awal hingga close-out.

**Dokumen Pra-Konstruksi:**
- Kontrak kerja & addendum
- Kick-off meeting minutes
- Project execution plan
- Schedule mobilisasi personel & alat

**Dokumen Pelaksanaan:**
- Laporan harian, mingguan, bulanan
- Berita acara kemajuan pekerjaan
- Request for Information (RFI)
- Submittal register material & gambar
- NCR (Non-Conformance Report)

**Dokumen Perubahan:**
- Berita Acara Tambah Kurang (BATK)
- Addendum kontrak
- Persetujuan variasi pekerjaan

**Dokumen Penutupan:**
- Berita Acara Serah Terima I (BAST-I)
- Defect Liability Period (masa pemeliharaan)
- Berita Acara Serah Terima II (BAST-II)
- As-built drawing
- Final account & dispute resolution docs

**Dokumen Klaim:**
Jika ada klaim keterlambatan atau perubahan lingkup, saya bantu siapkan dokumen pendukung klaim secara terstruktur.

Proyek Anda sedang di fase mana? Saya siapkan template yang sesuai.`,
      delay: 2500,
    },
  ],
  knowledge: [
    { role: "orchestrator", content: "Pertanyaan umum diterima. Mendelegasikan ke Agen Knowledge.", delay: 800 },
    {
      role: "agent", agentId: "knowledge",
      content: `Saya siap menjawab pertanyaan Anda tentang regulasi, persyaratan, dan layanan kami.

**Regulasi utama jasa konstruksi:**
- UU No. 2 Tahun 2017 tentang Jasa Konstruksi
- PP No. 22 Tahun 2020 (pelaksanaan UU Jaskon)
- Perpres No. 16 Tahun 2018 tentang Pengadaan
- Permen PUPR No. 8 Tahun 2022 tentang SBU
- Permen PUPR terkait SKK dan klasifikasi usaha

**FAQ Populer:**
Q: Berapa lama proses SBU?
A: Rata-rata 3-6 minggu tergantung kesiapan dokumen.

Q: Apakah SKK bisa diurus parallel dengan SBU?
A: Ya, sangat disarankan untuk efisiensi waktu.

Q: Apakah ISO wajib untuk ikut tender pemerintah?
A: Tidak wajib untuk semua, tetapi beberapa proyek besar mensyaratkan ISO 9001.

Q: Berapa biaya pengurusan SBU Gred Kecil?
A: Estimasi Rp 1,5 - 3 juta tergantung klasifikasi dan agen.

Pertanyaan apa yang ingin Anda tanyakan lebih lanjut? Saya juga bisa bantu draft surat, email resmi, atau checklist khusus untuk kebutuhan Anda.`,
      delay: 2500,
    },
  ],
};

export default function AgentHub() {
  const { user } = useAuth();
  const [agents, setAgents] = useState<Agent[]>(AGENTS);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "orchestrator",
      content: `Selamat datang di OpenClaw Agent Hub! Saya Orchestrator yang mengkoordinasikan 8 agen spesialis untuk membantu kebutuhan dokumen dan sertifikasi usaha Anda.

**8 Agen Spesialis siap bekerja:**
• Agen Legalitas — NIB, OSS, AHU, pendirian perusahaan
• Agen Perizinan — SIUJK, izin sektoral, AMDAL
• Agen Sertifikasi SBU — SBU Kontraktor & Konsultan LPJK
• Agen Sertifikasi SKK — SKA & SKT Tenaga Ahli/Terampil
• Agen ISO & SMK3 — Gap analysis, implementasi, audit
• Agen Tender — Go/No-Go, compliance matrix, submit
• Agen Proyek — Kontrak, laporan, close-out, klaim
• Agen Knowledge — Regulasi, FAQ, drafting dokumen

Apa yang bisa kami bantu hari ini?`,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeAgent, setActiveAgent] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const addMessage = (msg: Omit<Message, "id" | "timestamp">) => {
    const newMsg: Message = { ...msg, id: Date.now().toString() + Math.random(), timestamp: new Date() };
    setMessages((prev) => [...prev, newMsg]);
    return newMsg.id;
  };

  const updateMessage = (id: string, update: Partial<Message>) => {
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, ...update } : m)));
  };

  const updateAgentStatus = (agentId: string, status: AgentStatus) => {
    setAgents((prev) => prev.map((a) => (a.id === agentId ? { ...a, status } : a)));
  };

  const detectAgent = (text: string): string => {
    const lower = text.toLowerCase();
    if (lower.includes("sbu") || lower.includes("lpjk") || lower.includes("subklasifikasi") || lower.includes("klasifikasi badan usaha")) return "sbu";
    if (lower.includes("skk") || lower.includes("ska") || lower.includes("skt") || lower.includes("tenaga ahli") || lower.includes("kompetensi kerja") || lower.includes("bnsp") || lower.includes("lsp")) return "skk";
    if (lower.includes("iso") || lower.includes("smk3") || lower.includes("sistem manajemen") || lower.includes("gap analysis") || lower.includes("audit")) return "iso";
    if (lower.includes("tender") || lower.includes("pengadaan") || lower.includes("penawaran") || lower.includes("go no go") || lower.includes("compliance matrix")) return "tender";
    if (lower.includes("proyek") || lower.includes("kontrak") || lower.includes("laporan") || lower.includes("bast") || lower.includes("berita acara") || lower.includes("klaim")) return "proyek";
    if (lower.includes("siujk") || lower.includes("iujk") || lower.includes("amdal") || lower.includes("izin lingkungan") || lower.includes("izin operasional")) return "perizinan";
    if (lower.includes("nib") || lower.includes("oss") || lower.includes("npwp") || lower.includes("kbli") || lower.includes("pendirian") || lower.includes("pt") || lower.includes("cv") || lower.includes("bujk baru") || lower.includes("legalitas")) return "legalitas";
    return "knowledge";
  };

  const handleSend = async (text?: string) => {
    const messageText = text || input.trim();
    if (!messageText || isProcessing) return;
    setInput("");
    setIsProcessing(true);

    addMessage({ role: "user", content: messageText });

    const detectedAgentId = detectAgent(messageText);
    const flow = DEMO_FLOWS[detectedAgentId] || DEMO_FLOWS.knowledge;

    const orcThinkId = addMessage({ role: "orchestrator", content: "", isThinking: true });
    await new Promise((r) => setTimeout(r, 600));

    for (const step of flow) {
      await new Promise((r) => setTimeout(r, step.delay));
      if (step.role === "orchestrator") {
        updateMessage(orcThinkId, { content: step.content, isThinking: false });
      } else if (step.role === "agent" && step.agentId) {
        setActiveAgent(step.agentId);
        updateAgentStatus(step.agentId, "thinking");
        const agentThinkId = addMessage({ role: "agent", agentId: step.agentId, content: "", isThinking: true });
        await new Promise((r) => setTimeout(r, 800));
        updateAgentStatus(step.agentId, "working");
        await new Promise((r) => setTimeout(r, 600));
        updateMessage(agentThinkId, { content: step.content, isThinking: false });
        updateAgentStatus(step.agentId, "done");
        setTimeout(() => {
          updateAgentStatus(step.agentId!, "idle");
          setActiveAgent(null);
        }, 3000);
      }
    }

    setIsProcessing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="h-screen flex flex-col bg-slate-950 overflow-hidden">
      {/* Header */}
      <header className="bg-slate-900 border-b border-slate-800 flex-shrink-0">
        <div className="px-4 h-14 flex items-center justify-between gap-4 max-w-screen-2xl mx-auto">
          <div className="flex items-center gap-3">
            <Link href="/">
              <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white h-8 w-8" data-testid="button-back">
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Link>
            <div className="h-6 w-px bg-slate-700" />
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-900/30">
                <Cpu className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white text-sm">OpenClaw</span>
                  <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30 text-[10px] h-4 px-1.5">BETA</Badge>
                </div>
                <p className="text-xs text-slate-500">by DokumenTender.com</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 text-xs text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              8 Agen Aktif
            </div>
            <div className="h-5 w-px bg-slate-700" />
            <Link href="/tender-generator">
              <Button variant="outline" size="sm" className="border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 h-7 text-xs" data-testid="button-tender-generator">
                <FileText className="w-3.5 h-3.5 mr-1.5" />
                Tender Generator
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden max-w-screen-2xl mx-auto w-full">
        {/* Left Sidebar */}
        <aside className="w-64 flex-shrink-0 bg-slate-900 border-r border-slate-800 flex flex-col overflow-hidden">
          {/* Orchestrator */}
          <div className="p-4 border-b border-slate-800">
            <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest mb-2">Orchestrator</p>
            <div className="bg-slate-800 border border-slate-700 rounded-xl p-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-slate-600 to-slate-800 flex items-center justify-center border border-slate-600">
                  <Network className="w-4 h-4 text-slate-300" />
                </div>
                <div>
                  <p className="font-bold text-white text-xs">OpenClaw Core</p>
                  <div className="flex items-center gap-1">
                    <Activity className="w-3 h-3 text-emerald-400" />
                    <span className="text-[10px] text-emerald-400">Online & Ready</span>
                  </div>
                </div>
              </div>
              <p className="text-[10px] text-slate-400 mt-2 leading-relaxed">
                Menganalisis intent, memecah tugas, dan mendelegasikan ke agen spesialis yang tepat.
              </p>
            </div>
          </div>

          {/* Specialist Agents */}
          <div className="p-3 flex-1 overflow-y-auto">
            <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest mb-2">8 Agen Spesialis</p>
            <div className="space-y-1.5">
              {agents.map((agent) => (
                <AgentCard key={agent.id} agent={agent} isActive={activeAgent === agent.id} />
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="p-3 border-t border-slate-800">
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-slate-800 rounded-lg p-2">
                <p className="text-xs font-bold text-white">{messages.filter(m => m.role === "user").length}</p>
                <p className="text-[9px] text-slate-500">Pesan</p>
              </div>
              <div className="bg-slate-800 rounded-lg p-2">
                <p className="text-xs font-bold text-white">8</p>
                <p className="text-[9px] text-slate-500">Agen</p>
              </div>
              <div className="bg-slate-800 rounded-lg p-2">
                <p className="text-xs font-bold text-emerald-400">ON</p>
                <p className="text-[9px] text-slate-500">Status</p>
              </div>
            </div>
          </div>
        </aside>

        {/* Chat Area */}
        <main className="flex-1 flex flex-col overflow-hidden bg-white">
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            <AnimatePresence>
              {messages.map((msg) => (
                <ChatMessage key={msg.id} msg={msg} agents={agents} />
              ))}
            </AnimatePresence>
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts */}
          {messages.length <= 1 && (
            <div className="px-6 pb-4">
              <p className="text-xs text-slate-400 mb-3 font-medium">Pertanyaan yang sering ditanyakan:</p>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-2">
                {QUICK_PROMPTS.map((prompt, idx) => {
                  const Icon = prompt.icon;
                  return (
                    <button
                      key={idx}
                      onClick={() => handleSend(prompt.text)}
                      className="flex items-center gap-2 text-left px-3 py-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-sm text-slate-600 hover:text-slate-900 transition-colors group"
                      data-testid={`button-quick-prompt-${idx}`}
                    >
                      <Icon className="w-4 h-4 text-slate-400 group-hover:text-primary flex-shrink-0" />
                      <span className="leading-snug text-xs">{prompt.text}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="border-t border-slate-200 p-4 bg-slate-50">
            <div className="flex gap-3 items-end">
              <div className="flex-1">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Tanya tentang SBU, SKK, ISO, tender, proyek, legalitas, atau perizinan..."
                  className="pr-4 py-3 h-auto bg-white border-slate-300 focus:border-primary rounded-xl text-sm"
                  disabled={isProcessing}
                  data-testid="input-chat-message"
                />
              </div>
              <Button
                onClick={() => handleSend()}
                disabled={!input.trim() || isProcessing}
                className="h-10 w-10 p-0 rounded-xl bg-primary hover:bg-primary/90 flex-shrink-0"
                data-testid="button-send-message"
              >
                {isProcessing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              </Button>
            </div>
            <p className="text-xs text-slate-400 mt-2 text-center">
              OpenClaw • 8 Agen Spesialis • OpenAI Agents SDK • DokumenTender.com
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
