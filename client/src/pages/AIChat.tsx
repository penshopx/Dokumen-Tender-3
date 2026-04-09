import { useState, useRef, useEffect } from "react";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { 
  ArrowLeft, Sparkles, Send, Loader2, Bot, User,
  Building2, Award, GraduationCap, Shield, FileText,
  FolderOpen, Zap, BookMarked, RotateCcw, Copy, Check
} from "lucide-react";
import { cn } from "@/lib/utils";
import { apiRequest } from "@/lib/queryClient";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

function formatMarkdown(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="underline text-blue-600 hover:text-blue-800 dark:text-blue-400">$1</a>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/^---$/gm, '<hr class="my-2 border-t border-gray-200 dark:border-gray-600"/>')
    .replace(/^• /gm, '&nbsp;&nbsp;• ')
    .replace(/\n/g, '<br/>');
}

const QUICK_PROMPTS = [
  { icon: FileText, text: "Buatkan draft Surat Penawaran Harga lengkap", color: "text-green-500" },
  { icon: Award, text: "Langkah lengkap mengurus SBU Konstruksi LPJK", color: "text-amber-500" },
  { icon: FolderOpen, text: "Cara daftar LPSE dan ikut tender pemerintah", color: "text-orange-500" },
  { icon: GraduationCap, text: "Cara urus SKK tenaga ahli dan terampil konstruksi", color: "text-purple-500" },
  { icon: BookMarked, text: "Apa itu TKDN dan cara memenuhi ambang batas?", color: "text-rose-500" },
  { icon: Building2, text: "Roadmap lengkap mendirikan perusahaan kontraktor", color: "text-blue-500" },
  { icon: Zap, text: "Perubahan penting Perpres 46/2025 untuk pengadaan", color: "text-teal-500" },
  { icon: Shield, text: "Cara urus NIB dan SBUJK via OSS-RBA PP 28/2025", color: "text-indigo-500" },
  { icon: FileText, text: "Buatkan draft Addendum Kontrak karena force majeure", color: "text-cyan-500" },
  { icon: Sparkles, text: "Strategi menang tender dengan harga paling kompetitif", color: "text-yellow-500" },
];

const WELCOME_MESSAGE: Message = {
  id: "welcome",
  role: "assistant",
  content: `Halo! Senang bisa ngobrol dengan Anda di sini.

Saya asisten AI dari **DokumenTender.com**. Ada beberapa hal yang bisa saya bantu:

- **Tanya jawab** seputar SBU, SKK, Legalitas, Perizinan, ISO/SMK3, Tender, dan Proyek konstruksi
- **Draft dokumen** siap pakai — surat penawaran, pakta integritas, RK3K, SPMK, berita acara, dan lainnya
- **Saran dan strategi** mengikuti tender agar lebih kompetitif
- **Meluruskan** jika ada informasi atau regulasi yang kurang tepat

Mau tanya apa, atau butuh draft dokumen apa? Cerita saja — saya siap bantu.`,
  timestamp: new Date(),
};

export default function AIChat() {
  const { user } = useAuth();
  const displayName = user?.firstName || user?.email?.split("@")[0] || "Pengguna";
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (text?: string) => {
    const messageText = (text || input).trim();
    if (!messageText || isLoading) return;

    setInput("");
    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: messageText,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const res = await apiRequest("POST", "/api/chat", { message: messageText });
      const data = await res.json();

      const botMsg: Message = {
        id: `bot-${Date.now()}`,
        role: "assistant",
        content: data.reply || "Maaf, terjadi kesalahan. Silakan coba lagi.",
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botMsg]);
    } catch {
      const errMsg: Message = {
        id: `err-${Date.now()}`,
        role: "assistant",
        content: "Maaf, terjadi kesalahan koneksi. Silakan coba lagi dalam beberapa saat.",
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errMsg]);
    } finally {
      setIsLoading(false);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  const copyMessage = (id: string, content: string) => {
    navigator.clipboard.writeText(content.replace(/\*\*(.*?)\*\*/g, '$1').replace(/\*(.*?)\*/g, '$1'));
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const clearChat = () => {
    setMessages([WELCOME_MESSAGE]);
    setInput("");
    inputRef.current?.focus();
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className="h-screen flex flex-col bg-slate-950">
      {/* Header */}
      <header className="flex-shrink-0 bg-slate-900 border-b border-slate-800 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/">
              <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white h-8 w-8" data-testid="button-back">
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Link>
            <div className="h-5 w-px bg-slate-700" />
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div>
                <h1 className="font-semibold text-white text-sm">AI Chat</h1>
                <p className="text-xs text-slate-400">DokumenTender Assistant</p>
              </div>
            </div>
            <Badge className="bg-green-500/20 text-green-400 border-green-500/30 text-[10px] ml-1">Online</Badge>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              className="text-slate-400 hover:text-white text-xs gap-1"
              onClick={clearChat}
              data-testid="button-clear-chat"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Baru
            </Button>
            <Link href="/agent-hub">
              <Button size="sm" className="bg-amber-500 hover:bg-amber-400 text-slate-900 font-semibold text-xs gap-1" data-testid="button-go-agent-hub">
                <Sparkles className="w-3.5 h-3.5" />
                Agent Hub
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">

          {/* Quick prompts — shown only at start */}
          {messages.length === 1 && (
            <div className="space-y-4">
              {/* Service Page Shortcuts */}
              <div>
                <p className="text-slate-500 text-xs text-center mb-2">Akses langsung layanan interaktif:</p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {[
                    { href: "/legalitas", icon: Building2, label: "Legalitas", color: "text-slate-400 border-slate-700 hover:border-slate-500" },
                    { href: "/oss-rba", icon: Shield, label: "Perizinan OSS", color: "text-blue-400 border-blue-900/50 hover:border-blue-700" },
                    { href: "/sbu", icon: Award, label: "SBU", color: "text-amber-400 border-amber-900/50 hover:border-amber-700" },
                    { href: "/skk", icon: GraduationCap, label: "SKK", color: "text-purple-400 border-purple-900/50 hover:border-purple-700" },
                    { href: "/iso-smk3", icon: Zap, label: "ISO/SMK3", color: "text-emerald-400 border-emerald-900/50 hover:border-emerald-700" },
                    { href: "/tender-generator", icon: FileText, label: "Tender", color: "text-green-400 border-green-900/50 hover:border-green-700" },
                    { href: "/doc-generator", icon: BookMarked, label: "Dokumen", color: "text-rose-400 border-rose-900/50 hover:border-rose-700" },
                    { href: "/mini-apps", icon: Sparkles, label: "Mini Apps", color: "text-teal-400 border-teal-900/50 hover:border-teal-700" },
                  ].map((svc) => {
                    const Icon = svc.icon;
                    return (
                      <Link key={svc.href} href={svc.href}>
                        <div className={cn("flex items-center gap-1.5 px-3 py-1.5 rounded-lg border bg-slate-800/50 cursor-pointer transition-all text-xs font-medium", svc.color)} data-testid={`link-service-${svc.label.toLowerCase()}`}>
                          <Icon className="w-3.5 h-3.5" />
                          {svc.label}
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Quick prompts */}
              <div>
                <p className="text-slate-500 text-xs text-center mb-3">Atau coba pertanyaan populer:</p>
                <div className="grid grid-cols-2 gap-2">
                  {QUICK_PROMPTS.map((p, i) => {
                    const Icon = p.icon;
                    return (
                      <button
                        key={i}
                        onClick={() => sendMessage(p.text)}
                        className="flex items-center gap-2 p-3 rounded-xl bg-slate-800/60 border border-slate-700/50 text-left hover:bg-slate-700/60 hover:border-slate-600 transition-all group"
                        data-testid={`button-quick-${i}`}
                      >
                        <Icon className={cn("w-4 h-4 flex-shrink-0", p.color)} />
                        <span className="text-slate-300 text-xs leading-snug">{p.text}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn("flex gap-3", msg.role === "user" ? "flex-row-reverse" : "flex-row")}
            >
              {/* Avatar */}
              <div className={cn(
                "w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-1",
                msg.role === "assistant"
                  ? "bg-gradient-to-br from-blue-600 to-indigo-600"
                  : "bg-gradient-to-br from-slate-600 to-slate-700"
              )}>
                {msg.role === "assistant"
                  ? <Bot className="w-4 h-4 text-white" />
                  : <User className="w-4 h-4 text-white" />
                }
              </div>

              {/* Bubble */}
              <div className={cn("group max-w-[80%] space-y-1", msg.role === "user" && "items-end flex flex-col")}>
                <div className={cn(
                  "px-4 py-3 rounded-2xl text-sm leading-relaxed",
                  msg.role === "assistant"
                    ? "bg-slate-800 text-slate-100 rounded-tl-sm"
                    : "bg-blue-600 text-white rounded-tr-sm"
                )}>
                  {msg.role === "assistant" ? (
                    <div dangerouslySetInnerHTML={{ __html: formatMarkdown(msg.content) }} />
                  ) : (
                    <p>{msg.content}</p>
                  )}
                </div>
                <div className="flex items-center gap-2 px-1">
                  <span className="text-[10px] text-slate-600">{formatTime(msg.timestamp)}</span>
                  {msg.role === "assistant" && (
                    <button
                      onClick={() => copyMessage(msg.id, msg.content)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                      data-testid={`button-copy-${msg.id}`}
                    >
                      {copiedId === msg.id
                        ? <Check className="w-3 h-3 text-green-400" />
                        : <Copy className="w-3 h-3 text-slate-500 hover:text-slate-300" />
                      }
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {isLoading && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center flex-shrink-0 mt-1">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="bg-slate-800 px-4 py-3 rounded-2xl rounded-tl-sm">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: "0ms" }} />
                  <div className="w-2 h-2 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: "150ms" }} />
                  <div className="w-2 h-2 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input */}
      <div className="flex-shrink-0 bg-slate-900 border-t border-slate-800 p-4">
        <div className="max-w-4xl mx-auto">
          <form
            onSubmit={(e) => { e.preventDefault(); sendMessage(); }}
            className="flex gap-3 items-end"
          >
            <div className="flex-1 relative">
              <Input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Tanyakan tentang SBU, SKK, Tender, Legalitas..."
                className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 rounded-xl pr-4 py-3 h-12 focus-visible:ring-blue-500 focus-visible:border-blue-500"
                disabled={isLoading}
                data-testid="input-chat"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
              />
            </div>
            <Button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="w-12 h-12 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 flex-shrink-0 p-0"
              data-testid="button-send-chat"
            >
              {isLoading
                ? <Loader2 className="w-5 h-5 animate-spin" />
                : <Send className="w-5 h-5" />
              }
            </Button>
          </form>
          <p className="text-center text-[10px] text-slate-600 mt-2">
            AI Chat DokumenTender — respons berbasis knowledge base layanan konstruksi
          </p>
        </div>
      </div>
    </div>
  );
}
