import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Link as ScrollLink } from "react-scroll";
import { Building2, Menu, X, Shield, Cpu, LayoutDashboard, LogOut, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useAuth } from "@/hooks/use-auth";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { user, isLoading, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Layanan", to: "ekosistem" },
    { name: "Sektor & Paket", to: "multi-sektor" },
    { name: "Mini Apps & Chat", to: "mini-apps" },
    { name: "Model Keagenan", to: "keagenan" },
    { name: "Tentang Kami", to: "tentang" },
    { name: "Kontak", to: "footer" },
  ];

  const displayName = user?.firstName || user?.email?.split("@")[0] || "Pengguna";
  const initials = displayName.substring(0, 2).toUpperCase();

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
        isScrolled 
          ? "bg-white/95 backdrop-blur-md shadow-md py-3 border-border/50" 
          : "bg-transparent py-5"
      )}
    >
      <div className="container flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group cursor-pointer">
          <div className="bg-accent p-2 rounded-lg text-white shadow-lg shadow-accent/20 group-hover:scale-105 transition-transform">
            <Building2 className="h-6 w-6" />
          </div>
          <span className={cn(
            "text-xl font-bold tracking-tight transition-colors",
            isScrolled ? "text-primary" : "text-white"
          )}>
            DokumenTender<span className="text-accent">.com</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <ScrollLink
              key={link.name}
              to={link.to}
              smooth={true}
              duration={500}
              offset={-100}
              className={cn(
                "text-sm font-medium cursor-pointer transition-colors hover:text-accent",
                isScrolled ? "text-muted-foreground" : "text-white/90"
              )}
            >
              {link.name}
            </ScrollLink>
          ))}
          <Link href="/agent-hub">
            <Button 
              variant="outline"
              size="sm"
              className={cn(
                "font-medium gap-1.5",
                isScrolled 
                  ? "border-amber-400/40 text-amber-600 hover:bg-amber-50" 
                  : "border-amber-400/40 text-amber-300 bg-amber-500/10 hover:bg-amber-500/20"
              )}
              data-testid="button-agent-hub-navbar"
            >
              <Cpu className="w-3.5 h-3.5" />
              OpenClaw AI
              <Badge className="bg-amber-400 text-slate-900 text-[10px] h-3.5 px-1 ml-0.5">NEW</Badge>
            </Button>
          </Link>
          <Link href="/verify">
            <Button 
              variant="outline"
              size="sm"
              className={cn(
                "font-medium gap-1",
                isScrolled 
                  ? "border-primary/30 text-primary" 
                  : "border-white/30 text-white bg-white/10"
              )}
              data-testid="button-verify-navbar"
            >
              <Shield className="w-4 h-4" />
              Verifikasi
            </Button>
          </Link>

          {!isLoading && (
            user ? (
              <div className="flex items-center gap-2 pl-3 border-l border-white/20">
                <Link href="/">
                  <Button
                    size="sm"
                    className={cn(
                      "font-semibold gap-1.5",
                      isScrolled ? "bg-primary text-white" : "bg-white text-primary"
                    )}
                    data-testid="button-dashboard-navbar"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    Dashboard
                  </Button>
                </Link>
                <Avatar className="h-8 w-8 cursor-pointer" data-testid="avatar-user-navbar">
                  <AvatarImage src={user?.profileImageUrl || undefined} />
                  <AvatarFallback className={cn(
                    "text-xs font-bold",
                    isScrolled ? "bg-primary text-white" : "bg-white/20 text-white"
                  )}>{initials}</AvatarFallback>
                </Avatar>
                <Button
                  variant="ghost"
                  size="icon"
                  className={cn("h-8 w-8", isScrolled ? "text-slate-500 hover:text-red-500" : "text-white/70 hover:text-white")}
                  onClick={() => logout()}
                  data-testid="button-logout-navbar"
                >
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              <Button 
                className={cn(
                  "font-semibold shadow-lg transition-all",
                  isScrolled 
                    ? "bg-primary text-white" 
                    : "bg-white text-primary"
                )}
                onClick={() => window.location.href = "/api/login"}
                data-testid="button-login-navbar"
              >
                Masuk / Daftar
              </Button>
            )
          )}
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className={isScrolled ? "text-primary" : "text-white"}>
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col gap-6 mt-8">
                {user && (
                  <div className="flex items-center gap-3 pb-4 border-b">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={user?.profileImageUrl || undefined} />
                      <AvatarFallback className="bg-primary text-white text-sm">{initials}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold text-sm">{displayName}</p>
                      <p className="text-xs text-muted-foreground">{user?.email}</p>
                    </div>
                  </div>
                )}
                {navLinks.map((link) => (
                  <ScrollLink
                    key={link.name}
                    to={link.to}
                    smooth={true}
                    duration={500}
                    offset={-100}
                    className="text-lg font-medium text-foreground hover:text-accent cursor-pointer"
                  >
                    {link.name}
                  </ScrollLink>
                ))}
                <Link href="/verify">
                  <Button 
                    variant="outline"
                    className="w-full mt-4"
                    data-testid="button-verify-mobile"
                  >
                    <Shield className="w-4 h-4 mr-2" />
                    Verifikasi Dokumen
                  </Button>
                </Link>
                {user ? (
                  <div className="flex flex-col gap-2">
                    <Link href="/">
                      <Button className="w-full" data-testid="button-dashboard-mobile">
                        <LayoutDashboard className="w-4 h-4 mr-2" />
                        Dashboard Saya
                      </Button>
                    </Link>
                    <Button 
                      variant="outline"
                      className="w-full text-red-500 border-red-200 hover:bg-red-50"
                      onClick={() => logout()}
                      data-testid="button-logout-mobile"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Keluar
                    </Button>
                  </div>
                ) : (
                  <Button 
                    className="w-full mt-2 bg-primary text-white"
                    onClick={() => window.location.href = "/api/login"}
                    data-testid="button-login-mobile"
                  >
                    Masuk / Daftar
                  </Button>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
