import { useState, useRef, useEffect } from "react";
import { useAuth } from "@/hooks/use-auth";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  ArrowLeft,
  Bot,
  Sparkles,
  Send,
  FileText,
  Shield,
  BarChart3,
  DollarSign,
  ChevronRight,
  Zap,
  CheckCircle,
  Clock,
  AlertCircle,
  Loader2,
  Network,
  Cpu,
  Activity,
  HardHat,
  Building2,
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
    role: "Spesialis Perizinan & Legalitas",
    icon: Shield,
    color: "text-blue-600",
    bgColor: "bg-blue-50 border-blue-200",
    description: "Mengurus SBU, NIB, SIUP, izin lingkungan, dan semua kebutuhan legalitas usaha konstruksi.",
    capabilities: ["Pengurusan SBU & SKK", "Legalitas perusahaan (NIB, NPWP)", "Izin lingkungan & operasional", "Reminder kadaluarsa sertifikat"],
    status: "idle",
  },
  {
    id: "tender",
    name: "Agen Tender",
    role: "Spesialis Dokumen Tender",
    icon: FileText,
    color: "text-amber-600",
    bgColor: "bg-amber-50 border-amber-200",
    description: "Generate dan review dokumen tender, RAB, spesifikasi teknis, dan dokumen penawaran.",
    capabilities: ["Generate dokumen tender otomatis", "Review & validasi dokumen", "Template administrasi & teknis", "Checklist kepatuhan regulasi"],
    status: "idle",
  },
  {
    id: "proyek",
    name: "Agen Proyek",
    role: "Spesialis Monitoring Proyek",
    icon: BarChart3,
    color: "text-green-600",
    bgColor: "bg-green-50 border-green-200",
    description: "Monitor progress proyek, buat laporan harian, analisis deviasi, dan tracking milestone.",
    capabilities: ["Dashboard real-time progress", "Laporan harian otomatis", "Analisis deviasi biaya & waktu", "Alert & notifikasi milestone"],
    status: "idle",
  },
  {
    id: "keuangan",
    name: "Agen Keuangan",
    role: "Spesialis Keuangan & Pajak",
    icon: DollarSign,
    color: "text-purple-600",
    bgColor: "bg-purple-50 border-purple-200",
    description: "Kalkulasi RAB, perhitungan pajak PPN/PPh, laporan keuangan proyek, dan konsultasi modal.",
    capabilities: ["Kalkulasi RAB otomatis", "Perhitungan pajak konstruksi", "Laporan keuangan proyek", "Konsultasi KUR & permodalan"],
    status: "idle",
  },
];

const QUICK_PROMPTS = [
  { icon: Shield, text: "Bantu saya mengurus SBU Konstruksi", agent: "legalitas" },
  { icon: FileText, text: "Generate dokumen tender gedung 3 lantai", agent: "tender" },
  { icon: BarChart3, text: "Buat laporan progress proyek saya", agent: "proyek" },
  { icon: DollarSign, text: "Hitung RAB untuk proyek renovasi", agent: "keuangan" },
];

function AgentCard({ agent, isActive }: { agent: Agent; isActive: boolean }) {
  const Icon = agent.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "border rounded-xl p-4 transition-all duration-300",
        agent.bgColor,
        isActive && "ring-2 ring-offset-1 ring-current shadow-lg scale-[1.02]"
      )}
    >
      <div className="flex items-start gap-3">
        <div className={cn("p-2 rounded-lg bg-white shadow-sm", agent.color)}>
          <Icon className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h4 className="font-bold text-sm text-slate-800">{agent.name}</h4>
            <StatusBadge status={agent.status} />
          </div>
          <p className="text-xs text-slate-500 mt-0.5">{agent.role}</p>
        </div>
      </div>
    </motion.div>
  );
}

function StatusBadge({ status }: { status: AgentStatus }) {
  if (status === "idle") return null;
  return (
    <Badge
      variant="outline"
      className={cn("text-xs px-1.5 py-0 h-4", {
        "border-blue-400 text-blue-600 bg-blue-50": status === "thinking",
        "border-amber-400 text-amber-600 bg-amber-50": status === "working",
        "border-green-400 text-green-600 bg-green-50": status === "done",
        "border-red-400 text-red-600 bg-red-50": status === "error",
      })}
    >
      {status === "thinking" && "Berpikir..."}
      {status === "working" && "Mengerjakan"}
      {status === "done" && "Selesai"}
      {status === "error" && "Error"}
    </Badge>
  );
}

function ChatMessage({ msg, agents }: { msg: Message; agents: Agent[] }) {
  const agent = agents.find((a) => a.id === msg.agentId);

  if (msg.role === "user") {
    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex justify-end"
      >
        <div className="bg-primary text-white rounded-2xl rounded-tr-sm px-4 py-3 max-w-[85%] text-sm">
          {msg.content}
        </div>
      </motion.div>
    );
  }

  if (msg.role === "orchestrator") {
    return (
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-start gap-3"
      >
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center flex-shrink-0 shadow-sm">
          <Network className="w-4 h-4 text-white" />
        </div>
        <div className="flex-1">
          <p className="text-xs font-semibold text-slate-500 mb-1">Orchestrator OpenClaw</p>
          <div className="bg-slate-100 border border-slate-200 rounded-2xl rounded-tl-sm px-4 py-3 max-w-[90%] text-sm text-slate-700">
            {msg.isThinking ? (
              <div className="flex items-center gap-2 text-slate-400">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Menganalisis permintaan & mendelegasikan tugas...</span>
              </div>
            ) : (
              msg.content
            )}
          </div>
        </div>
      </motion.div>
    );
  }

  if (msg.role === "agent" && agent) {
    const Icon = agent.icon;
    return (
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-start gap-3 ml-6"
      >
        <div className={cn("w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm bg-white border", agent.color)}>
          <Icon className="w-3.5 h-3.5" />
        </div>
        <div className="flex-1">
          <p className="text-xs font-semibold text-slate-400 mb-1">{agent.name}</p>
          <div className={cn("border rounded-2xl rounded-tl-sm px-4 py-3 max-w-[90%] text-sm text-slate-700", agent.bgColor)}>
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
    {
      role: "orchestrator",
      content: "Memahami kebutuhan Anda terkait SBU Konstruksi. Mendelegasikan ke Agen Legalitas untuk analisis dan panduan lengkap.",
      delay: 800,
    },
    {
      role: "agent",
      agentId: "legalitas",
      content: `Baik, saya akan bantu proses pengurusan SBU (Sertifikat Badan Usaha) Konstruksi Anda.

**Dokumen yang diperlukan:**
1. Akta pendirian perusahaan & SK Kemenkumham
2. NPWP Perusahaan & NIB (OSS)
3. Laporan Keuangan 2 tahun terakhir
4. Daftar tenaga ahli dengan SKK yang valid
5. Foto kantor & peralatan

**Proses & Timeline:**
- Pendaftaran LPJK: 3-5 hari kerja
- Verifikasi dokumen: 7-14 hari kerja
- Penerbitan SBU: 5-7 hari kerja

**Estimasi biaya:** Rp 2.500.000 - Rp 5.000.000

Apakah Anda ingin saya bantu menyiapkan checklist dokumen lengkap atau panduan pengisian formulir LPJK?`,
      delay: 2500,
    },
  ],
  tender: [
    {
      role: "orchestrator",
      content: "Permintaan generate dokumen tender diterima. Mendelegasikan ke Agen Tender untuk membuat dokumen lengkap.",
      delay: 800,
    },
    {
      role: "agent",
      agentId: "tender",
      content: `Siap generate dokumen tender gedung 3 lantai. Saya membutuhkan beberapa informasi tambahan:

**Data yang diperlukan:**
1. Nama proyek & lokasi
2. Nilai estimasi anggaran (HPS)
3. Nama pemilik proyek (owner)
4. Deadline penawaran
5. Jenis pekerjaan spesifik (struktur, arsitektur, MEP?)

**Dokumen yang akan saya generate:**
- ✅ Surat Penawaran Administrasi
- ✅ Spesifikasi Teknis Pekerjaan
- ✅ Daftar Kuantitas & Harga (BOQ)
- ✅ Jadwal Pelaksanaan (Time Schedule)
- ✅ Metodologi Pelaksanaan

Silakan berikan informasi di atas dan saya akan segera menyiapkan dokumen tender Anda!`,
      delay: 2500,
    },
  ],
  proyek: [
    {
      role: "orchestrator",
      content: "Permintaan laporan proyek diterima. Menghubungi Agen Proyek untuk analisis dan pembuatan laporan.",
      delay: 800,
    },
    {
      role: "agent",
      agentId: "proyek",
      content: `Untuk membuat laporan progress proyek yang komprehensif, saya perlu data berikut:

**Informasi yang dibutuhkan:**
1. Nama proyek & ID proyek
2. Tanggal pelaporan
3. Progress aktual saat ini (%)
4. Progress yang seharusnya (schedule) (%)
5. Masalah atau hambatan yang terjadi

**Laporan yang akan dibuat:**
- 📊 Kurva S Progress (Rencana vs Aktual)
- 📋 Laporan Harian/Mingguan/Bulanan
- ⚠️ Analisis Deviasi & Penyebab
- 📝 Rekomendasi Tindak Lanjut
- 💰 Status Anggaran & Cash Flow

Apakah Anda ingin laporan untuk proyek tertentu atau semua proyek aktif Anda?`,
      delay: 2500,
    },
  ],
  keuangan: [
    {
      role: "orchestrator",
      content: "Permintaan kalkulasi RAB diterima. Mendelegasikan ke Agen Keuangan untuk analisis dan perhitungan.",
      delay: 800,
    },
    {
      role: "agent",
      agentId: "keuangan",
      content: `Saya akan bantu kalkulasi RAB untuk proyek renovasi Anda.

**Data yang saya butuhkan:**
1. Luas area yang direnovasi (m²)
2. Jenis renovasi (ringan/sedang/berat/total)
3. Lokasi proyek (kota/provinsi)
4. Material yang diinginkan (standar/menengah/premium)
5. Target selesai (berapa bulan?)

**Komponen RAB yang akan dihitung:**
- 🏗️ Pekerjaan Struktur & Sipil
- 🏠 Pekerjaan Arsitektur & Finishing
- ⚡ Pekerjaan Mekanikal Elektrikal
- 👷 Upah Tenaga Kerja
- 📋 Biaya Overhead & Profit (15%)
- 🧾 PPN 11%

**Estimasi cepat berdasarkan standar:**
- Renovasi ringan: Rp 800K - 1,2jt/m²
- Renovasi sedang: Rp 1,5 - 2,5jt/m²
- Renovasi total: Rp 3 - 5jt/m²

Berikan data di atas untuk RAB yang lebih akurat!`,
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
      content: `Selamat datang di OpenClaw Agent Hub! Saya adalah Orchestrator yang akan mengkoordinasikan agen-agen spesialis untuk membantu Anda.\n\nSaya memiliki 4 agen spesialis siap bekerja:\n• Agen Legalitas - perizinan & SBU\n• Agen Tender - dokumen & penawaran\n• Agen Proyek - monitoring & laporan\n• Agen Keuangan - RAB & pajak\n\nApa yang bisa kami bantu hari ini?`,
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
    if (lower.includes("sbu") || lower.includes("izin") || lower.includes("legal") || lower.includes("perizinan") || lower.includes("nib") || lower.includes("siup")) return "legalitas";
    if (lower.includes("tender") || lower.includes("dokumen") || lower.includes("penawaran") || lower.includes("rab") && lower.includes("tender")) return "tender";
    if (lower.includes("proyek") || lower.includes("progress") || lower.includes("laporan") || lower.includes("monitoring")) return "proyek";
    if (lower.includes("rab") || lower.includes("keuangan") || lower.includes("pajak") || lower.includes("anggaran") || lower.includes("biaya") || lower.includes("renovasi")) return "keuangan";
    return "tender";
  };

  const handleSend = async (text?: string) => {
    const messageText = text || input.trim();
    if (!messageText || isProcessing) return;
    setInput("");
    setIsProcessing(true);

    addMessage({ role: "user", content: messageText });

    const detectedAgentId = detectAgent(messageText);
    const flow = DEMO_FLOWS[detectedAgentId] || DEMO_FLOWS.tender;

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
              4 Agen Aktif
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
        {/* Left Sidebar - Agent Status */}
        <aside className="w-72 flex-shrink-0 bg-slate-900 border-r border-slate-800 flex flex-col overflow-hidden">
          {/* Orchestrator */}
          <div className="p-4 border-b border-slate-800">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">Orchestrator</p>
            <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-600 to-slate-800 flex items-center justify-center shadow-inner border border-slate-600">
                  <Network className="w-5 h-5 text-slate-300" />
                </div>
                <div>
                  <p className="font-bold text-white text-sm">OpenClaw Core</p>
                  <div className="flex items-center gap-1.5">
                    <Activity className="w-3 h-3 text-emerald-400" />
                    <span className="text-xs text-emerald-400">Online & Ready</span>
                  </div>
                </div>
              </div>
              <p className="text-xs text-slate-400 mt-3 leading-relaxed">
                Menganalisis permintaan, memecah tugas, dan mendelegasikan ke agen spesialis yang tepat.
              </p>
            </div>
          </div>

          {/* Specialist Agents */}
          <div className="p-4 flex-1 overflow-y-auto">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">Agen Spesialis</p>
            <div className="space-y-2">
              {agents.map((agent) => (
                <AgentCard key={agent.id} agent={agent} isActive={activeAgent === agent.id} />
              ))}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="p-4 border-t border-slate-800">
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-slate-800 rounded-lg p-2">
                <p className="text-xs font-bold text-white">{messages.filter(m => m.role === "user").length}</p>
                <p className="text-[10px] text-slate-500">Pesan</p>
              </div>
              <div className="bg-slate-800 rounded-lg p-2">
                <p className="text-xs font-bold text-white">4</p>
                <p className="text-[10px] text-slate-500">Agen</p>
              </div>
              <div className="bg-slate-800 rounded-lg p-2">
                <p className="text-xs font-bold text-emerald-400">ON</p>
                <p className="text-[10px] text-slate-500">Status</p>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Chat Area */}
        <main className="flex-1 flex flex-col overflow-hidden bg-white">
          {/* Chat Messages */}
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
              <p className="text-xs text-slate-400 mb-3 font-medium">Coba pertanyaan cepat:</p>
              <div className="grid grid-cols-2 gap-2">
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
                      <span className="leading-snug">{prompt.text}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Input Area */}
          <div className="border-t border-slate-200 p-4 bg-slate-50">
            <div className="flex gap-3 items-end">
              <div className="flex-1 relative">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Tanyakan apa saja tentang tender, legalitas, proyek, atau keuangan..."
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
                {isProcessing ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
              </Button>
            </div>
            <p className="text-xs text-slate-400 mt-2 text-center">
              OpenClaw ditenagai oleh OpenAI Agents SDK • DokumenTender.com
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
