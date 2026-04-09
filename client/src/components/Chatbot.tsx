import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import {
  MessageCircle, X, Send, Sparkles, Loader2, ExternalLink, Bot, User
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Message {
  id: number;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

function formatMarkdown(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer" class="underline text-blue-600 hover:text-blue-800">$1</a>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/^---$/gm, '<hr class="my-2 border-t border-gray-200"/>')
    .replace(/^• /gm, '&nbsp;&nbsp;• ')
    .replace(/\n/g, '<br/>');
}

const WELCOME_TEXT = `Halo! Senang bisa ngobrol dengan Anda.

Saya asisten AI DokumenTender — cukup paham soal **SBU, SKK, legalitas usaha, perizinan, ISO/SMK3, tender, dan proyek konstruksi**.

Tanya apa saja, atau ceritakan kondisi usaha Anda dan saya bantu arahkan.`;

const QUICK_QUESTIONS = [
  "Apa itu SBU dan grednya?",
  "Dokumen apa yang dibutuhkan untuk tender?",
  "Syarat pendirian PT konstruksi?",
  "Cara daftar di LPSE/SPSE?",
  "Apa itu TKDN dan bagaimana cara memenuhinya?",
  "Apa itu evaluasi sistem gugur?",
  "Bagaimana proses force majeure di kontrak?",
  "Apa itu SKK tenaga ahli?",
  "Perubahan apa saja di Perpres 46/2025?",
  "Buatkan draft surat penawaran",
];

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: WELCOME_TEXT, isBot: true, timestamp: new Date() }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const handleSend = async (text?: string) => {
    const messageText = (text || input).trim();
    if (!messageText || isLoading) return;

    setInput("");
    setHasInteracted(true);

    const userMsg: Message = {
      id: Date.now(),
      text: messageText,
      isBot: false,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: messageText }),
      });

      if (!res.ok) throw new Error("network");
      const data = await res.json();

      const botMsg: Message = {
        id: Date.now() + 1,
        text: data.reply || "Maaf, terjadi kesalahan. Silakan coba lagi.",
        isBot: true,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botMsg]);
    } catch {
      const errMsg: Message = {
        id: Date.now() + 1,
        text: "Maaf, koneksi bermasalah. Silakan coba lagi.",
        isBot: true,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errMsg]);
    } finally {
      setIsLoading(false);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  return (
    <>
      {!isOpen && (
        <div className="fixed bottom-6 left-6 z-50">
          <button
            onClick={() => setIsOpen(true)}
            className="w-14 h-14 rounded-full shadow-xl bg-gradient-to-br from-blue-600 to-indigo-700 hover:from-blue-500 hover:to-indigo-600 flex items-center justify-center transition-all hover:scale-105 active:scale-95"
            data-testid="button-open-chatbot"
            aria-label="Buka chatbot"
          >
            <Sparkles className="w-6 h-6 text-white" />
          </button>
        </div>
      )}

      {isOpen && (
        <Card className="fixed bottom-6 left-6 z-50 w-[360px] h-[520px] flex flex-col shadow-2xl border border-slate-200 overflow-hidden rounded-2xl">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-4 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div className="text-white">
                <h3 className="font-bold text-sm leading-tight">OpenClaw AI</h3>
                <p className="text-[11px] text-white/70">Asisten dokumen konstruksi</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <Link href="/ai-chat">
                <button
                  className="text-white/70 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                  title="Buka chat penuh"
                  onClick={() => setIsOpen(false)}
                  data-testid="button-expand-chatbot"
                >
                  <ExternalLink className="w-4 h-4" />
                </button>
              </Link>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/70 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                data-testid="button-close-chatbot"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn("flex gap-2 items-end", msg.isBot ? "justify-start" : "justify-end")}
              >
                {msg.isBot && (
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center flex-shrink-0 mb-0.5">
                    <Bot className="w-3.5 h-3.5 text-white" />
                  </div>
                )}
                <div
                  className={cn(
                    "max-w-[82%] px-3 py-2.5 rounded-2xl text-sm",
                    msg.isBot
                      ? "bg-white text-slate-800 rounded-bl-sm shadow-sm border border-slate-100"
                      : "bg-blue-600 text-white rounded-br-sm"
                  )}
                >
                  {msg.isBot ? (
                    <div
                      className="leading-relaxed text-[13px]"
                      dangerouslySetInnerHTML={{ __html: formatMarkdown(msg.text) }}
                    />
                  ) : (
                    <p className="text-[13px]">{msg.text}</p>
                  )}
                </div>
                {!msg.isBot && (
                  <div className="w-6 h-6 rounded-full bg-slate-400 flex items-center justify-center flex-shrink-0 mb-0.5">
                    <User className="w-3.5 h-3.5 text-white" />
                  </div>
                )}
              </div>
            ))}

            {/* Typing indicator */}
            {isLoading && (
              <div className="flex gap-2 items-end">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-3.5 h-3.5 text-white" />
                </div>
                <div className="bg-white border border-slate-100 shadow-sm px-4 py-3 rounded-2xl rounded-bl-sm">
                  <div className="flex gap-1.5 items-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "0ms" }} />
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "150ms" }} />
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick questions — only shown before first user interaction */}
          {!hasInteracted && (
            <div className="px-3 pb-2 flex flex-wrap gap-1.5 bg-slate-50 flex-shrink-0">
              {QUICK_QUESTIONS.map((q) => (
                <Badge
                  key={q}
                  variant="secondary"
                  className="cursor-pointer text-[11px] hover:bg-blue-100 hover:text-blue-700 transition-colors px-2 py-0.5"
                  onClick={() => handleSend(q)}
                  data-testid={`badge-quick-${q.slice(0, 10)}`}
                >
                  {q}
                </Badge>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="p-3 border-t bg-white flex-shrink-0">
            <form
              onSubmit={(e) => { e.preventDefault(); handleSend(); }}
              className="flex gap-2 items-center"
            >
              <Input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Tanya SBU, SKK, Tender..."
                className="flex-1 text-sm h-9 rounded-xl border-slate-200 focus-visible:ring-blue-500"
                disabled={isLoading}
                data-testid="input-chatbot"
              />
              <Button
                type="submit"
                size="icon"
                disabled={isLoading || !input.trim()}
                className="w-9 h-9 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 flex-shrink-0"
                data-testid="button-send-chatbot"
              >
                {isLoading
                  ? <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  : <Send className="w-3.5 h-3.5" />
                }
              </Button>
            </form>
            <p className="text-center text-[10px] text-slate-400 mt-1.5">
              AI · knowledge base SBU, SKK, Tender, Legalitas &nbsp;·&nbsp;
              <Link href="/ai-chat" onClick={() => setIsOpen(false)}>
                <span className="text-blue-500 hover:underline cursor-pointer">Chat penuh</span>
              </Link>
            </p>
          </div>
        </Card>
      )}
    </>
  );
}
