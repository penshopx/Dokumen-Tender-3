import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { 
  ArrowLeft, 
  Maximize2, 
  ExternalLink,
  Sparkles
} from "lucide-react";
import { Link } from "wouter";

export default function AIChat() {
  const { user } = useAuth();
  const displayName = user?.firstName || user?.email?.split("@")[0] || "Pengguna";

  return (
    <div className="h-screen flex flex-col bg-slate-50 dark:bg-slate-900">
      <header className="sticky top-0 z-50 bg-white dark:bg-slate-800 border-b shadow-sm">
        <div className="container mx-auto px-4 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/">
              <Button variant="ghost" size="icon" data-testid="button-back">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div>
                <h1 className="font-semibold text-sm">AI Assistant</h1>
                <p className="text-xs text-muted-foreground">Powered by DokumenTender AI</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <a 
              href="https://chat.dokumentender.com" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button variant="outline" size="sm" data-testid="button-open-fullscreen">
                <ExternalLink className="w-4 h-4 mr-2" />
                Buka Fullscreen
              </Button>
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-hidden">
        <iframe
          src="https://chat.dokumentender.com"
          className="w-full h-full border-0"
          title="AI Chat DokumenTender"
          allow="microphone; camera; clipboard-read; clipboard-write"
          data-testid="iframe-ai-chat"
        />
      </main>
    </div>
  );
}
