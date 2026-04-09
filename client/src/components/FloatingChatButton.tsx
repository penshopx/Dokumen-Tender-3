import { MessageSquare, X, Sparkles } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "wouter";

export function FloatingChatButton() {
  const [showTooltip, setShowTooltip] = useState(true);
  const [location] = useLocation();

  if (location === "/ai-chat") {
    return null;
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {showTooltip && (
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg border p-3 max-w-[200px] animate-in slide-in-from-bottom-2 fade-in duration-300">
          <button 
            onClick={() => setShowTooltip(false)}
            className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-xs"
            data-testid="button-close-tooltip"
          >
            <X className="w-3 h-3" />
          </button>
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-4 h-4 text-indigo-500" />
            <span className="font-semibold text-sm">AI Chat</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Buat apa saja draft dokumen perusahaan: dokumen Legalitas, Perijinan, Sertifikasi, Tender dan dokumen Proyek
          </p>
        </div>
      )}
      <Link href="/ai-chat">
        <Button
          size="lg"
          className="w-14 h-14 rounded-full shadow-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 p-0"
          data-testid="button-floating-chat"
        >
          <MessageSquare className="w-6 h-6" />
        </Button>
      </Link>
    </div>
  );
}
