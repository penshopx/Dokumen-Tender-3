import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import { apiRequest } from "@/lib/queryClient";
import { Link } from "wouter";
import { RelatedServices } from "@/components/ServiceNav";
import {
  ArrowLeft, Calculator, FileText, FolderOpen, Plus, Trash2,
  CheckCircle2, Copy, Zap, TrendingUp, AlertTriangle, Info,
  BarChart3, Clock, DollarSign, Layers, RefreshCw, CheckCheck,
  Package, Star, Activity, Percent, Scale, Calendar, Grid3x3,
  Save, Loader2, Award, Shield, BookOpen
} from "lucide-react";

// ── Shared Save Button ────────────────────────────────────────────────
function SaveButton({ calcType, title, resultSummary, inputData }: {
  calcType: string; title: string; resultSummary: string; inputData?: Record<string, unknown>;
}) {
  const { user } = useAuth();
  const { toast } = useToast();
  const [saving, setSaving] = useState(false);

  if (!user) return null;

  const handleSave = async () => {
    if (!resultSummary) return;
    setSaving(true);
    try {
      await apiRequest("POST", "/api/saved-calculations", { calcType, title, resultSummary, inputData });
      toast({ title: "Kalkulasi disimpan!", description: `"${title}" tersimpan di riwayat kalkulasi Anda.` });
    } catch {
      toast({ title: "Gagal menyimpan", description: "Coba lagi nanti.", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Button
      variant="outline"
      size="sm"
      className="text-xs gap-1.5 h-7"
      onClick={handleSave}
      disabled={saving || !resultSummary}
      data-testid={`button-save-calc-${calcType}`}
    >
      {saving ? <Loader2 className="w-3 h-3 animate-spin" /> : <Save className="w-3 h-3" />}
      Simpan
    </Button>
  );
}

// ── Formatters ──────────────────────────────────────────────────────────
function fmtRp(n: number) {
  if (!n || isNaN(n)) return "Rp 0";
  return "Rp " + Math.round(n).toLocaleString("id-ID");
}
function parseRp(s: string) {
  return parseFloat(s.replace(/[^0-9.]/g, "")) || 0;
}

// ═══════════════════════════════════════════════════════════════════════
// MINI APP 1 — Kalkulator Jaminan Kontrak
// ═══════════════════════════════════════════════════════════════════════
function AppJaminan() {
  const [nilaiHPS, setNilaiHPS] = useState("");
  const [nilaiKontrak, setNilaiKontrak] = useState("");
  const [persenUM, setPersenUM] = useState("20");

  const hps = parseRp(nilaiHPS);
  const kontrak = parseRp(nilaiKontrak) || hps;

  const jaminanPenawaran2 = hps * 0.02;
  const jaminanPenawaran3 = hps * 0.03;
  const jaminanPelaksanaan = kontrak * 0.05;
  const uangMuka = kontrak * (parseFloat(persenUM) / 100);
  const jaminanUM = uangMuka;
  const jaminanPemeliharaan = kontrak * 0.05;

  const rows = [
    { nama: "Jaminan Penawaran (2%)", nilai: jaminanPenawaran2, ket: "Dikembalikan jika tidak menang / setelah kontrak ditandatangani", warna: "text-blue-700" },
    { nama: "Jaminan Penawaran (3%)", nilai: jaminanPenawaran3, ket: "Atas nilai HPS — persentase ditentukan Pokja di Dok. Pemilihan", warna: "text-blue-600" },
    { nama: "Jaminan Pelaksanaan (5%)", nilai: jaminanPelaksanaan, ket: "Diserahkan sebelum kontrak ditandatangani — berlaku s.d. PHO (BAST-1)", warna: "text-green-700" },
    { nama: `Uang Muka (${persenUM}%)`, nilai: uangMuka, ket: "Dibayar PPK setelah penyedia serahkan Jaminan Uang Muka senilai ini", warna: "text-amber-700" },
    { nama: `Jaminan Uang Muka (${persenUM}%)`, nilai: jaminanUM, ket: "Diserahkan penyedia ke PPK sebelum UM dicairkan", warna: "text-amber-600" },
    { nama: "Jaminan Pemeliharaan (5%)", nilai: jaminanPemeliharaan, ket: "Diserahkan saat PHO (atau retensi 5% ditahan) — berlaku s.d. FHO (BAST-2)", warna: "text-purple-700" },
  ];

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-3 gap-3">
        <div className="space-y-1.5">
          <Label className="text-xs">Nilai HPS (Rp)</Label>
          <Input placeholder="Contoh: 5000000000" value={nilaiHPS} onChange={e => setNilaiHPS(e.target.value)} data-testid="input-hps" />
          <p className="text-[10px] text-muted-foreground">{hps > 0 ? fmtRp(hps) : "—"}</p>
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs">Nilai Kontrak (Rp) — jika berbeda dari HPS</Label>
          <Input placeholder="Dikosongkan = sama dengan HPS" value={nilaiKontrak} onChange={e => setNilaiKontrak(e.target.value)} data-testid="input-kontrak" />
          <p className="text-[10px] text-muted-foreground">{kontrak > 0 ? fmtRp(kontrak) : "—"}</p>
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs">% Uang Muka</Label>
          <Input placeholder="20" value={persenUM} onChange={e => setPersenUM(e.target.value)} type="number" min={0} max={30} data-testid="input-um-persen" />
          <p className="text-[10px] text-muted-foreground">Maks. 30% (Perpres 46/2025)</p>
        </div>
      </div>
      {hps > 0 && (
        <div className="rounded-xl border overflow-hidden">
          <div className="bg-slate-50 px-4 py-2 text-[11px] font-bold uppercase text-slate-500 tracking-wide grid grid-cols-3">
            <span>Jenis Jaminan</span><span className="text-right">Nilai</span><span className="hidden sm:block text-right">Keterangan</span>
          </div>
          {rows.map(r => (
            <div key={r.nama} className="px-4 py-3 border-t grid grid-cols-3 gap-2 items-start">
              <div className={`text-xs font-semibold ${r.warna}`}>{r.nama}</div>
              <div className="text-xs font-bold text-right">{fmtRp(r.nilai)}</div>
              <div className="hidden sm:block text-[10px] text-muted-foreground text-right leading-relaxed">{r.ket}</div>
            </div>
          ))}
        </div>
      )}
      {hps > 0 && (
        <div className="flex justify-end mt-2">
          <SaveButton
            calcType="jaminan"
            title={`Jaminan Kontrak HPS ${fmtRp(hps)}`}
            resultSummary={rows.map(r => `${r.nama}: ${fmtRp(r.nilai)}`).join(" | ")}
            inputData={{ hps, kontrak, persenUM }}
          />
        </div>
      )}
      {!hps && <div className="text-center py-6 text-sm text-muted-foreground">Masukkan nilai HPS untuk melihat hasil perhitungan</div>}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
// MINI APP 2 — Kalkulator Denda Keterlambatan
// ═══════════════════════════════════════════════════════════════════════
function AppDenda() {
  const [nilaiKontrak, setNilaiKontrak] = useState("");
  const [hariTerlambat, setHariTerlambat] = useState("");
  const [catatanSP, setCatatanSP] = useState("");

  const kontrak = parseRp(nilaiKontrak);
  const hari = parseInt(hariTerlambat) || 0;
  const dendaPerHari = kontrak / 1000;
  const totalDenda = dendaPerHari * hari;
  const maksDenda = kontrak * 0.05;
  const dendaAkhir = Math.min(totalDenda, maksDenda);
  const sudahMaks = totalDenda >= maksDenda;
  const hariMaks = kontrak > 0 ? Math.ceil(maksDenda / dendaPerHari) : 0;

  const spMilestones = [
    { sp: "SP-1", hari: 10, aksi: "Peringatan pertama — penyedia harus merespons dalam 3 hari" },
    { sp: "SP-2", hari: 20, aksi: "Peringatan kedua — PPK dapat panggil rapat klarifikasi" },
    { sp: "SP-3", hari: 30, aksi: "Peringatan ketiga — PPK dapat memutus kontrak + klaim jaminan" },
    { sp: "PMK", hari: hariMaks, aksi: `Denda capai maks. 5% (${fmtRp(maksDenda)}) — PPK dapat putus kontrak` },
  ];

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label className="text-xs">Nilai Kontrak (Rp)</Label>
          <Input placeholder="Contoh: 3000000000" value={nilaiKontrak} onChange={e => setNilaiKontrak(e.target.value)} data-testid="input-kontrak-denda" />
          <p className="text-[10px] text-muted-foreground">{kontrak > 0 ? fmtRp(kontrak) : "—"}</p>
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs">Hari Terlambat (hari kalender)</Label>
          <Input placeholder="Contoh: 14" value={hariTerlambat} onChange={e => setHariTerlambat(e.target.value)} type="number" min={0} data-testid="input-hari-terlambat" />
        </div>
      </div>

      {kontrak > 0 && (
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "Denda Per Hari", val: fmtRp(dendaPerHari), sub: "1/1000 × nilai kontrak", color: "border-blue-200 bg-blue-50" },
              { label: "Total Denda", val: fmtRp(dendaAkhir), sub: `${hari} hari${sudahMaks ? " (sudah maks)" : ""}`, color: sudahMaks ? "border-red-200 bg-red-50" : "border-amber-200 bg-amber-50" },
              { label: "Maks. Denda (5%)", val: fmtRp(maksDenda), sub: `= hari ke-${hariMaks}`, color: "border-purple-200 bg-purple-50" },
            ].map(k => (
              <div key={k.label} className={`p-3 rounded-xl border ${k.color}`}>
                <div className="text-[10px] text-muted-foreground mb-1">{k.label}</div>
                <div className="font-bold text-sm">{k.val}</div>
                <div className="text-[10px] text-muted-foreground">{k.sub}</div>
              </div>
            ))}
          </div>

          {hari > 0 && (
            <div>
              <Progress value={Math.min((totalDenda / maksDenda) * 100, 100)} className="h-2 mb-1" />
              <p className="text-[10px] text-muted-foreground">{((totalDenda / maksDenda) * 100).toFixed(1)}% dari batas maksimal denda</p>
            </div>
          )}

          {sudahMaks && (
            <div className="flex items-start gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800">
              <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span><strong>Denda sudah mencapai batas 5%!</strong> PPK berhak memutus kontrak dan mencairkan Jaminan Pelaksanaan.</span>
            </div>
          )}

          <div className="rounded-xl border overflow-hidden">
            <div className="bg-slate-50 px-4 py-2 text-[11px] font-bold uppercase text-slate-500 tracking-wide">Milestone Surat Peringatan</div>
            {spMilestones.map(m => (
              <div key={m.sp} className={`px-4 py-2.5 border-t flex items-center gap-3 ${hari >= m.hari ? "bg-red-50" : ""}`}>
                <Badge variant={hari >= m.hari ? "destructive" : "secondary"} className="text-[10px] w-10 justify-center flex-shrink-0">{m.sp}</Badge>
                <span className="text-xs font-semibold w-16 flex-shrink-0">Hari ke-{m.hari}</span>
                <span className="text-xs text-muted-foreground">{m.aksi}</span>
                {hari >= m.hari && <CheckCircle2 className="w-4 h-4 text-red-500 ml-auto flex-shrink-0" />}
              </div>
            ))}
          </div>
        </div>
      )}
      {kontrak > 0 && (
        <div className="flex justify-end mt-2">
          <SaveButton
            calcType="denda"
            title={`Denda Keterlambatan Kontrak ${fmtRp(kontrak)}`}
            resultSummary={`Denda ${hari} hari: ${fmtRp(dendaAkhir)} (maks ${fmtRp(maksDenda)})`}
            inputData={{ kontrak, hariTerlambat: hari }}
          />
        </div>
      )}
      {!kontrak && <div className="text-center py-6 text-sm text-muted-foreground">Masukkan nilai kontrak untuk menghitung denda</div>}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
// MINI APP 3 — Evaluasi Kewajaran Harga Penawaran vs HPS
// ═══════════════════════════════════════════════════════════════════════
function AppEvaluasiHarga() {
  const [hps, setHps] = useState("");
  const [penawaran, setPenawaran] = useState("");

  const hpsVal = parseRp(hps);
  const penawaranVal = parseRp(penawaran);
  const persen = hpsVal > 0 ? (penawaranVal / hpsVal) * 100 : 0;
  const selisih = penawaranVal - hpsVal;

  const status = persen === 0 ? null
    : persen > 100 ? { label: "GUGUR — Melebihi HPS", color: "text-red-700 bg-red-50 border-red-200", icon: "🔴", saran: "Penawaran TIDAK SAH — nilai melebihi 100% HPS. Peserta akan gugur secara otomatis." }
    : persen >= 80 ? { label: "WAJAR — Dalam Rentang Aman", color: "text-green-700 bg-green-50 border-green-200", icon: "✅", saran: "Penawaran berada di rentang 80–100% HPS. Aman dan tidak memerlukan klarifikasi harga tambahan." }
    : persen >= 70 ? { label: "PERHATIAN — Di Bawah 80% HPS", color: "text-amber-700 bg-amber-50 border-amber-200", icon: "⚠️", saran: "Penawaran di bawah 80% HPS. Pokja WAJIB klarifikasi — penyedia harus buktikan kemampuan melaksanakan pekerjaan dengan harga ini." }
    : { label: "SANGAT RENDAH — Risiko Tinggi", color: "text-red-700 bg-red-50 border-red-200", icon: "🔴", saran: "Penawaran terlalu rendah (di bawah 70% HPS). Berisiko tinggi tidak bisa dilaksanakan. Pokja kemungkinan besar menggugurkan." };

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label className="text-xs">Nilai HPS (Rp)</Label>
          <Input placeholder="Contoh: 8000000000" value={hps} onChange={e => setHps(e.target.value)} data-testid="input-hps-eval" />
          <p className="text-[10px] text-muted-foreground">{hpsVal > 0 ? fmtRp(hpsVal) : "—"}</p>
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs">Nilai Penawaran (Rp)</Label>
          <Input placeholder="Nilai yang akan diajukan" value={penawaran} onChange={e => setPenawaran(e.target.value)} data-testid="input-penawaran-eval" />
          <p className="text-[10px] text-muted-foreground">{penawaranVal > 0 ? fmtRp(penawaranVal) : "—"}</p>
        </div>
      </div>

      {hpsVal > 0 && penawaranVal > 0 && status && (
        <div className="space-y-3">
          <div className={`p-4 rounded-xl border ${status.color}`}>
            <div className="flex items-center gap-2 font-bold text-sm mb-1">
              <span>{status.icon}</span> {status.label}
            </div>
            <p className="text-xs leading-relaxed">{status.saran}</p>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "% Terhadap HPS", val: `${persen.toFixed(2)}%`, color: persen > 100 ? "text-red-600" : persen >= 80 ? "text-green-600" : "text-amber-600" },
              { label: "Selisih (Rp)", val: fmtRp(Math.abs(selisih)), sub: selisih < 0 ? "Di bawah HPS" : "Di atas HPS" },
              { label: "Sisa Margin (ke 80%)", val: persen < 80 ? fmtRp(hpsVal * 0.8 - penawaranVal) + " kurang" : "—", sub: persen >= 80 ? "Sudah di zona aman" : "Agar aman minimal" },
            ].map(k => (
              <div key={k.label} className="p-3 rounded-xl border bg-slate-50">
                <div className="text-[10px] text-muted-foreground mb-0.5">{k.label}</div>
                <div className={`font-bold text-sm ${k.color || ""}`}>{k.val}</div>
                {k.sub && <div className="text-[10px] text-muted-foreground">{k.sub}</div>}
              </div>
            ))}
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-[10px] text-muted-foreground">
              <span>0%</span><span>70%</span><span>80%</span><span>100% (HPS)</span>
            </div>
            <div className="relative h-4 bg-slate-100 rounded-full overflow-hidden">
              <div className="absolute left-0 top-0 h-full bg-red-200" style={{ width: "70%" }} />
              <div className="absolute left-[70%] top-0 h-full bg-amber-200" style={{ width: "10%" }} />
              <div className="absolute left-[80%] top-0 h-full bg-green-200" style={{ width: "20%" }} />
              <div className="absolute top-0 h-full w-1 bg-blue-600 rounded" style={{ left: `${Math.min(persen, 105)}%`, transform: "translateX(-50%)" }} />
            </div>
            <div className="flex justify-between text-[10px]">
              <span className="text-red-500 font-semibold">Sangat Rendah</span>
              <span className="text-amber-500 font-semibold">Perhatian</span>
              <span className="text-green-600 font-semibold">Wajar</span>
            </div>
          </div>
        </div>
      )}
      {(!hpsVal || !penawaranVal) && <div className="text-center py-6 text-sm text-muted-foreground">Masukkan nilai HPS dan nilai penawaran</div>}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
// MINI APP 4 — Kalkulator AHSP (Analisis Harga Satuan Pekerjaan)
// ═══════════════════════════════════════════════════════════════════════
function AppAHSP() {
  const [namaItem, setNamaItem] = useState("");
  const [satuan, setSatuan] = useState("m²");
  const [overhead, setOverhead] = useState("15");
  const [profit, setProfit] = useState("10");
  const [komponenUpah, setKomponenUpah] = useState([{ uraian: "Mandor", koef: "0.05", harga: "150000" }, { uraian: "Tukang", koef: "1", harga: "120000" }]);
  const [komponenMaterial, setKomponenMaterial] = useState([{ uraian: "Semen PC 50kg", koef: "8.25", harga: "65000" }]);
  const [komponenAlat, setKomponenAlat] = useState([{ uraian: "Concrete Mixer", koef: "0.02", harga: "500000" }]);
  const { toast } = useToast();

  type Komponen = { uraian: string; koef: string; harga: string };
  function subTotal(items: Komponen[]) {
    return items.reduce((s, i) => s + (parseFloat(i.koef) || 0) * (parseRp(i.harga)), 0);
  }
  function addRow(setter: React.Dispatch<React.SetStateAction<Komponen[]>>) {
    setter(prev => [...prev, { uraian: "", koef: "1", harga: "0" }]);
  }
  function updateRow(setter: React.Dispatch<React.SetStateAction<Komponen[]>>, idx: number, field: keyof Komponen, val: string) {
    setter(prev => prev.map((r, i) => i === idx ? { ...r, [field]: val } : r));
  }
  function removeRow(setter: React.Dispatch<React.SetStateAction<Komponen[]>>, idx: number) {
    setter(prev => prev.filter((_, i) => i !== idx));
  }

  const totalUpah = subTotal(komponenUpah);
  const totalMaterial = subTotal(komponenMaterial);
  const totalAlat = subTotal(komponenAlat);
  const biayaLangsung = totalUpah + totalMaterial + totalAlat;
  const biayaOverhead = biayaLangsung * (parseFloat(overhead) / 100);
  const biayaProfit = biayaLangsung * (parseFloat(profit) / 100);
  const hargaSatuan = biayaLangsung + biayaOverhead + biayaProfit;

  function copyAHSP() {
    const text = `AHSP: ${namaItem || "Item Pekerjaan"} (per ${satuan})\n` +
      `Upah: ${fmtRp(totalUpah)}\nMaterial: ${fmtRp(totalMaterial)}\nAlat: ${fmtRp(totalAlat)}\n` +
      `Overhead (${overhead}%): ${fmtRp(biayaOverhead)}\nProfit (${profit}%): ${fmtRp(biayaProfit)}\n` +
      `HARGA SATUAN: ${fmtRp(hargaSatuan)} / ${satuan}`;
    navigator.clipboard.writeText(text);
    toast({ title: "AHSP disalin!" });
  }

  function renderGroup(label: string, items: Komponen[], setter: React.Dispatch<React.SetStateAction<Komponen[]>>, color: string) {
    return (
      <div>
        <div className={`flex items-center justify-between mb-1.5`}>
          <span className={`text-[11px] font-bold uppercase tracking-wide ${color}`}>{label}</span>
          <Button variant="ghost" size="sm" className="h-6 text-[10px]" onClick={() => addRow(setter)}>
            <Plus className="w-3 h-3 mr-0.5" /> Tambah
          </Button>
        </div>
        <div className="space-y-1.5">
          {items.map((row, idx) => (
            <div key={idx} className="grid grid-cols-12 gap-1.5 items-center">
              <Input className="col-span-5 h-7 text-xs" placeholder="Uraian" value={row.uraian} onChange={e => updateRow(setter, idx, "uraian", e.target.value)} />
              <Input className="col-span-2 h-7 text-xs" placeholder="Koef" value={row.koef} onChange={e => updateRow(setter, idx, "koef", e.target.value)} />
              <Input className="col-span-4 h-7 text-xs" placeholder="Harga/unit" value={row.harga} onChange={e => updateRow(setter, idx, "harga", e.target.value)} />
              <Button variant="ghost" size="icon" className="col-span-1 h-7 w-7" onClick={() => removeRow(setter, idx)}><Trash2 className="w-3 h-3 text-red-400" /></Button>
            </div>
          ))}
        </div>
        <div className="text-right text-xs font-semibold mt-1">Sub-Total: {fmtRp(subTotal(items))}</div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-4 gap-2">
        <div className="col-span-2 space-y-1"><Label className="text-xs">Nama Item Pekerjaan</Label><Input placeholder="Pekerjaan Beton K-250" value={namaItem} onChange={e => setNamaItem(e.target.value)} className="h-8 text-xs" /></div>
        <div className="space-y-1"><Label className="text-xs">Satuan</Label><Input placeholder="m³" value={satuan} onChange={e => setSatuan(e.target.value)} className="h-8 text-xs" /></div>
        <div className="space-y-1"><Label className="text-xs">Overhead (%)</Label><Input type="number" value={overhead} onChange={e => setOverhead(e.target.value)} className="h-8 text-xs" /></div>
      </div>
      <div className="text-[11px] grid grid-cols-12 gap-1.5 text-slate-400 font-semibold px-0.5">
        <span className="col-span-5">Uraian</span><span className="col-span-2">Koef.</span><span className="col-span-4">Harga/Unit</span>
      </div>
      <div className="space-y-3">
        {renderGroup("Upah (A)", komponenUpah, setKomponenUpah, "text-blue-600")}
        {renderGroup("Material (B)", komponenMaterial, setKomponenMaterial, "text-green-600")}
        {renderGroup("Alat (C)", komponenAlat, setKomponenAlat, "text-amber-600")}
      </div>
      <div className="p-4 rounded-xl border bg-slate-900 text-white space-y-2">
        <div className="text-[11px] text-slate-400 font-semibold uppercase">Hasil AHSP {namaItem && `— ${namaItem}`}</div>
        {[
          ["Biaya Langsung (A+B+C)", fmtRp(biayaLangsung)],
          [`Overhead (${overhead}%)`, fmtRp(biayaOverhead)],
          [`Profit (${profit}%)`, fmtRp(biayaProfit)],
        ].map(([l, v]) => (
          <div key={l} className="flex justify-between text-xs"><span className="text-slate-300">{l}</span><span>{v}</span></div>
        ))}
        <div className="border-t border-slate-600 pt-2 flex justify-between items-center">
          <span className="font-bold text-sm">Harga Satuan / {satuan}</span>
          <span className="font-bold text-lg text-green-400">{fmtRp(hargaSatuan)}</span>
        </div>
        <Button variant="outline" size="sm" className="w-full border-slate-600 text-slate-300 hover:text-white text-xs" onClick={copyAHSP} data-testid="button-copy-ahsp">
          <Copy className="w-3 h-3 mr-1" /> Salin Hasil AHSP
        </Button>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
// MINI APP 5 — BOQ Mini Calculator
// ═══════════════════════════════════════════════════════════════════════
function AppBOQ() {
  const [namaProyek, setNamaProyek] = useState("");
  const [ppn, setPpn] = useState("11");
  const [items, setItems] = useState([
    { no: 1, uraian: "Pekerjaan Tanah & Galian", satuan: "m³", volume: "150", hargaSatuan: "85000" },
    { no: 2, uraian: "Pekerjaan Beton K-250", satuan: "m³", volume: "80", hargaSatuan: "1250000" },
    { no: 3, uraian: "Pekerjaan Pasangan Bata", satuan: "m²", volume: "320", hargaSatuan: "180000" },
  ]);
  const { toast } = useToast();

  function addItem() {
    setItems(prev => [...prev, { no: prev.length + 1, uraian: "", satuan: "m²", volume: "0", hargaSatuan: "0" }]);
  }
  function removeItem(idx: number) { setItems(prev => prev.filter((_, i) => i !== idx).map((r, i) => ({ ...r, no: i + 1 }))); }
  function updateItem(idx: number, field: string, val: string) {
    setItems(prev => prev.map((r, i) => i === idx ? { ...r, [field]: val } : r));
  }

  const subTotals = items.map(i => (parseFloat(i.volume) || 0) * parseRp(i.hargaSatuan));
  const totalHarga = subTotals.reduce((s, v) => s + v, 0);
  const nilaiPPN = totalHarga * (parseFloat(ppn) / 100);
  const totalAkhir = totalHarga + nilaiPPN;

  function copyBOQ() {
    const header = `BOQ — ${namaProyek || "Proyek"}\n${"─".repeat(70)}\nNo | Uraian | Satuan | Volume | Harga Satuan | Jumlah\n`;
    const rows = items.map((i, idx) =>
      `${i.no}. ${i.uraian} | ${i.satuan} | ${i.volume} | ${fmtRp(parseRp(i.hargaSatuan))} | ${fmtRp(subTotals[idx])}`
    ).join("\n");
    navigator.clipboard.writeText(header + rows + `\n${"─".repeat(70)}\nSub Total: ${fmtRp(totalHarga)}\nPPN ${ppn}%: ${fmtRp(nilaiPPN)}\nTOTAL: ${fmtRp(totalAkhir)}`);
    toast({ title: "BOQ disalin!" });
  }

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-3 gap-2">
        <div className="col-span-2 space-y-1"><Label className="text-xs">Nama Proyek</Label><Input placeholder="Pembangunan Gedung..." value={namaProyek} onChange={e => setNamaProyek(e.target.value)} className="h-8 text-xs" /></div>
        <div className="space-y-1"><Label className="text-xs">PPN (%)</Label><Input type="number" value={ppn} onChange={e => setPpn(e.target.value)} className="h-8 text-xs" /></div>
      </div>
      <div className="overflow-x-auto rounded-xl border">
        <table className="w-full text-xs">
          <thead className="bg-slate-50">
            <tr>{["No", "Uraian Pekerjaan", "Sat.", "Volume", "Harga Satuan", "Jumlah", ""].map(h => <th key={h} className="px-2 py-2 text-left font-semibold text-slate-500 text-[10px] uppercase">{h}</th>)}</tr>
          </thead>
          <tbody>
            {items.map((item, idx) => (
              <tr key={idx} className="border-t hover:bg-slate-50/50">
                <td className="px-2 py-1.5 text-slate-400 w-6">{item.no}</td>
                <td className="px-2 py-1.5"><Input className="h-7 text-xs border-0 bg-transparent p-0 focus-visible:ring-0" value={item.uraian} onChange={e => updateItem(idx, "uraian", e.target.value)} placeholder="Uraian..." /></td>
                <td className="px-2 py-1.5 w-14"><Input className="h-7 text-xs border-0 bg-transparent p-0 focus-visible:ring-0 w-12" value={item.satuan} onChange={e => updateItem(idx, "satuan", e.target.value)} /></td>
                <td className="px-2 py-1.5 w-20"><Input className="h-7 text-xs border-0 bg-transparent p-0 focus-visible:ring-0 w-16" value={item.volume} onChange={e => updateItem(idx, "volume", e.target.value)} /></td>
                <td className="px-2 py-1.5 w-32"><Input className="h-7 text-xs border-0 bg-transparent p-0 focus-visible:ring-0 w-28" value={item.hargaSatuan} onChange={e => updateItem(idx, "hargaSatuan", e.target.value)} placeholder="0" /></td>
                <td className="px-2 py-1.5 w-32 font-semibold">{fmtRp(subTotals[idx])}</td>
                <td className="px-2 py-1.5 w-8"><Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => removeItem(idx)}><Trash2 className="w-3 h-3 text-red-400" /></Button></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="px-4 py-2 border-t bg-slate-50 flex justify-between items-center">
          <Button variant="ghost" size="sm" className="text-xs h-7" onClick={addItem}><Plus className="w-3 h-3 mr-1" /> Tambah Item</Button>
          <div className="text-right space-y-0.5">
            <div className="text-xs text-muted-foreground">Sub Total: <span className="font-semibold text-slate-800">{fmtRp(totalHarga)}</span></div>
            <div className="text-xs text-muted-foreground">PPN {ppn}%: <span className="font-semibold text-slate-800">{fmtRp(nilaiPPN)}</span></div>
            <div className="text-sm font-bold text-green-700">TOTAL: {fmtRp(totalAkhir)}</div>
          </div>
        </div>
      </div>
      <Button variant="outline" size="sm" onClick={copyBOQ} data-testid="button-copy-boq"><Copy className="w-3.5 h-3.5 mr-1" /> Salin BOQ</Button>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
// MINI APP 6 — Planner Termin Pembayaran
// ═══════════════════════════════════════════════════════════════════════
function AppTermin() {
  const [nilaiKontrak, setNilaiKontrak] = useState("");
  const [persenUM, setPersenUM] = useState("20");
  const [skema, setSkema] = useState("3");
  const { toast } = useToast();

  const kontrak = parseRp(nilaiKontrak);
  const um = kontrak * (parseFloat(persenUM) / 100);
  const sisa = kontrak - um;
  const nTermin = parseInt(skema) || 3;

  const skemaTermin = useMemo(() => {
    const defaultPersen = [
      [], [100], [60, 40], [40, 30, 30], [30, 25, 25, 20], [25, 20, 20, 20, 15]
    ];
    const p = defaultPersen[Math.min(nTermin, 5)] || [];
    return p.map((pct, i) => ({
      no: i + 1, label: `Termin ${i + 1}`, progres: [30, 50, 70, 85, 100][i] || 100,
      persen: pct, nilai: sisa * (pct / 100),
      potongUM: um / nTermin,
      bersih: (sisa * (pct / 100)) - (um / nTermin),
    }));
  }, [sisa, nTermin, um]);

  function copyTermin() {
    const rows = skemaTermin.map(t =>
      `Termin ${t.no} (Progres ${t.progres}%): Bruto ${fmtRp(t.nilai)} — Potongan UM ${fmtRp(t.potongUM)} = Bersih ${fmtRp(t.bersih)}`
    ).join("\n");
    navigator.clipboard.writeText(`PLANNER TERMIN PEMBAYARAN\nNilai Kontrak: ${fmtRp(kontrak)}\nUang Muka: ${fmtRp(um)}\n${"─".repeat(50)}\n${rows}\n${"─".repeat(50)}\nRetensi 5%: ${fmtRp(kontrak * 0.05)} (dilepas saat FHO)`);
    toast({ title: "Jadwal termin disalin!" });
  }

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-3 gap-3">
        <div className="space-y-1.5"><Label className="text-xs">Nilai Kontrak (Rp)</Label><Input placeholder="Contoh: 5000000000" value={nilaiKontrak} onChange={e => setNilaiKontrak(e.target.value)} /><p className="text-[10px] text-muted-foreground">{kontrak > 0 ? fmtRp(kontrak) : "—"}</p></div>
        <div className="space-y-1.5"><Label className="text-xs">Uang Muka (%)</Label><Input type="number" value={persenUM} onChange={e => setPersenUM(e.target.value)} min={0} max={30} /><p className="text-[10px] text-muted-foreground">{kontrak > 0 ? fmtRp(um) : "—"}</p></div>
        <div className="space-y-1.5">
          <Label className="text-xs">Jumlah Termin</Label>
          <select className="w-full h-10 rounded-md border px-3 text-sm" value={skema} onChange={e => setSkema(e.target.value)}>
            {[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n} Termin</option>)}
          </select>
        </div>
      </div>

      {kontrak > 0 && (
        <div className="space-y-2">
          <div className="rounded-xl border overflow-hidden">
            <div className="bg-slate-50 grid grid-cols-5 px-3 py-2 text-[10px] font-bold uppercase text-slate-400 tracking-wide">
              <span>Termin</span><span>Progres</span><span className="text-right">Bruto</span><span className="text-right">Pot. UM</span><span className="text-right">Bersih</span>
            </div>
            <div className="px-3 py-2.5 border-t grid grid-cols-5 items-center">
              <span className="text-xs font-semibold text-blue-700">Uang Muka</span>
              <span className="text-xs text-muted-foreground">0%</span>
              <span className="text-xs font-bold text-right">{fmtRp(um)}</span>
              <span className="text-xs text-right text-muted-foreground">—</span>
              <span className="text-xs font-bold text-right text-blue-700">{fmtRp(um)}</span>
            </div>
            {skemaTermin.map(t => (
              <div key={t.no} className="px-3 py-2.5 border-t grid grid-cols-5 items-center">
                <span className="text-xs font-semibold">{t.label}</span>
                <div className="flex items-center gap-1"><span className="text-xs">{t.progres}%</span><Progress value={t.progres} className="h-1.5 w-12" /></div>
                <span className="text-xs text-right">{fmtRp(t.nilai)}</span>
                <span className="text-xs text-right text-red-500">({fmtRp(t.potongUM)})</span>
                <span className="text-xs font-bold text-right text-green-700">{fmtRp(t.bersih)}</span>
              </div>
            ))}
            <div className="px-3 py-2.5 border-t bg-amber-50 grid grid-cols-5 items-center">
              <span className="text-xs font-semibold text-amber-700 col-span-2">Retensi 5% (FHO)</span>
              <span className="text-xs font-bold text-right text-amber-700 col-span-3">{fmtRp(kontrak * 0.05)}</span>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={copyTermin} data-testid="button-copy-termin"><Copy className="w-3.5 h-3.5 mr-1" /> Salin Jadwal</Button>
          <p className="text-[10px] text-muted-foreground">* Skema termin bersifat ilustratif. Nilai aktual sesuai Syarat Khusus Kontrak (SSKK).</p>
        </div>
      )}
      {!kontrak && <div className="text-center py-6 text-sm text-muted-foreground">Masukkan nilai kontrak untuk membuat jadwal termin</div>}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
// MINI APP 7 — Punch List / Defect List Tracker
// ═══════════════════════════════════════════════════════════════════════
function AppPunchList() {
  const [items, setItems] = useState([
    { id: 1, lokasi: "Lantai 1 — Lobby", temuan: "Nat keramik tidak rata, ada yang lepas", selesai: false, prioritas: "tinggi" },
    { id: 2, lokasi: "Lantai 2 — Ruang Kantor", temuan: "Pengecatan dinding belum merata — ada bekas sambungan", selesai: false, prioritas: "sedang" },
    { id: 3, lokasi: "Atap", temuan: "Flashing nok bocor saat hujan lebat", selesai: true, prioritas: "tinggi" },
  ]);
  const [newLokasi, setNewLokasi] = useState("");
  const [newTemuan, setNewTemuan] = useState("");
  const [newPrioritas, setNewPrioritas] = useState("sedang");
  const { toast } = useToast();

  function addItem() {
    if (!newTemuan.trim()) return toast({ title: "Isi uraian temuan terlebih dahulu", variant: "destructive" });
    setItems(prev => [...prev, { id: Date.now(), lokasi: newLokasi, temuan: newTemuan, selesai: false, prioritas: newPrioritas }]);
    setNewLokasi(""); setNewTemuan("");
  }
  function toggleItem(id: number) { setItems(prev => prev.map(i => i.id === id ? { ...i, selesai: !i.selesai } : i)); }
  function removeItem(id: number) { setItems(prev => prev.filter(i => i.id !== id)); }

  const selesai = items.filter(i => i.selesai).length;
  const pct = items.length > 0 ? Math.round((selesai / items.length) * 100) : 0;
  const prioColor: Record<string, string> = { tinggi: "bg-red-100 text-red-700 border-red-200", sedang: "bg-amber-100 text-amber-700 border-amber-200", rendah: "bg-blue-100 text-blue-700 border-blue-200" };

  function copyPunchList() {
    const rows = items.map((i, idx) =>
      `${idx + 1}. [${i.selesai ? "✅" : "⬜"}] [${i.prioritas.toUpperCase()}] ${i.lokasi ? `(${i.lokasi}) ` : ""}${i.temuan}`
    ).join("\n");
    navigator.clipboard.writeText(`PUNCH LIST / DEFECT LIST\nProgress: ${selesai}/${items.length} (${pct}%)\n${"─".repeat(50)}\n${rows}`);
    toast({ title: "Punch list disalin!" });
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="flex-1"><Progress value={pct} className="h-3" /></div>
        <div className="text-sm font-bold whitespace-nowrap">{selesai}/{items.length} ({pct}%)</div>
        <Button variant="outline" size="sm" onClick={copyPunchList}><Copy className="w-3.5 h-3.5 mr-1" /> Salin</Button>
      </div>

      <div className="grid sm:grid-cols-3 gap-2">
        <Input placeholder="Lokasi (Lantai 2, Toilet...)" value={newLokasi} onChange={e => setNewLokasi(e.target.value)} className="h-8 text-xs" />
        <Input placeholder="Uraian temuan / cacat mutu" value={newTemuan} onChange={e => setNewTemuan(e.target.value)} className="h-8 text-xs" onKeyDown={e => e.key === "Enter" && addItem()} />
        <div className="flex gap-1.5">
          <select className="flex-1 h-8 rounded-md border px-2 text-xs" value={newPrioritas} onChange={e => setNewPrioritas(e.target.value)}>
            <option value="tinggi">🔴 Tinggi</option>
            <option value="sedang">🟡 Sedang</option>
            <option value="rendah">🔵 Rendah</option>
          </select>
          <Button size="sm" className="h-8 px-3" onClick={addItem} data-testid="button-add-punch"><Plus className="w-3.5 h-3.5" /></Button>
        </div>
      </div>

      <div className="space-y-2 max-h-72 overflow-y-auto">
        {items.length === 0 && <div className="text-center py-6 text-sm text-muted-foreground">Belum ada item punch list</div>}
        {items.map(item => (
          <div key={item.id} className={`flex gap-3 p-3 rounded-xl border transition-all ${item.selesai ? "bg-green-50/50 border-green-200 opacity-70" : "bg-white"}`}>
            <button onClick={() => toggleItem(item.id)} className="flex-shrink-0 mt-0.5" data-testid={`check-punch-${item.id}`}>
              {item.selesai
                ? <CheckCircle2 className="w-5 h-5 text-green-500" />
                : <div className="w-5 h-5 rounded-full border-2 border-slate-300" />}
            </button>
            <div className="flex-1 min-w-0">
              {item.lokasi && <span className="text-[10px] text-muted-foreground">{item.lokasi} — </span>}
              <span className={`text-xs ${item.selesai ? "line-through text-muted-foreground" : ""}`}>{item.temuan}</span>
            </div>
            <Badge variant="outline" className={`text-[9px] flex-shrink-0 border ${prioColor[item.prioritas]}`}>{item.prioritas}</Badge>
            <Button variant="ghost" size="icon" className="h-6 w-6 flex-shrink-0" onClick={() => removeItem(item.id)}><Trash2 className="w-3 h-3 text-red-400" /></Button>
          </div>
        ))}
      </div>

      {pct === 100 && items.length > 0 && (
        <div className="flex items-center gap-2 p-3 rounded-xl bg-green-50 border border-green-200 text-green-800 text-xs font-semibold">
          <CheckCheck className="w-4 h-4" /> Semua temuan sudah diselesaikan — siap ajukan BAST-2 (FHO)!
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
// MINI APP 8 — Threshold Metode Pengadaan
// ═══════════════════════════════════════════════════════════════════════
function AppThreshold() {
  const [nilaiPaket, setNilaiPaket] = useState("");
  const [jenisULP, setJenisULP] = useState("konstruksi");

  const nilai = parseRp(nilaiPaket);

  const thresholds = {
    konstruksi: [
      { maks: 50_000_000, metode: "Pengadaan Langsung", desc: "Dapat dilaksanakan tanpa lelang — cukup 1 penawaran. PPK langsung tunjuk penyedia.", badge: "bg-green-100 text-green-800" },
      { maks: 200_000_000, metode: "Pengadaan Langsung (s.d. Rp 200 Jt)", desc: "Konstruksi s.d. Rp 200 juta dapat dilakukan melalui Pengadaan Langsung (Perpres 46/2025).", badge: "bg-green-100 text-green-800" },
      { maks: 1_000_000_000, metode: "Tender Sederhana", desc: "Wajib tender — peserta kualifikasi kecil. Proses lebih singkat dari tender umum.", badge: "bg-blue-100 text-blue-800" },
      { maks: Infinity, metode: "Tender Umum", desc: "Tender terbuka penuh — semua kualifikasi bisa ikut. Proses standar SPSE/LPSE.", badge: "bg-purple-100 text-purple-800" },
    ],
    konsultansi: [
      { maks: 50_000_000, metode: "Pengadaan Langsung", desc: "Jasa konsultansi perorangan atau badan usaha — 1 penawaran cukup.", badge: "bg-green-100 text-green-800" },
      { maks: 100_000_000, metode: "Seleksi Langsung", desc: "Minimal 3 penawaran dari penyedia yang diundang langsung PPK.", badge: "bg-blue-100 text-blue-800" },
      { maks: Infinity, metode: "Seleksi Umum", desc: "Seleksi terbuka — evaluasi teknis (quality/cost based selection).", badge: "bg-purple-100 text-purple-800" },
    ],
  };

  const t = thresholds[jenisULP as keyof typeof thresholds];
  const match = t.find(r => nilai <= r.maks);

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <Label className="text-xs">Nilai Paket (Rp)</Label>
          <Input placeholder="Contoh: 500000000" value={nilaiPaket} onChange={e => setNilaiPaket(e.target.value)} data-testid="input-nilai-paket" />
          <p className="text-[10px] text-muted-foreground">{nilai > 0 ? fmtRp(nilai) : "—"}</p>
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs">Jenis Pengadaan</Label>
          <select className="w-full h-10 rounded-md border px-3 text-sm" value={jenisULP} onChange={e => setJenisULP(e.target.value)}>
            <option value="konstruksi">Konstruksi (Kontraktor)</option>
            <option value="konsultansi">Konsultansi (Konsultan)</option>
          </select>
        </div>
      </div>

      {nilai > 0 && match && (
        <div className={`p-4 rounded-xl border text-sm ${match.badge.replace("100", "50/30").replace("text-", "border-")} bg-opacity-30`}>
          <div className={`font-bold text-base mb-1 px-2 py-0.5 rounded inline-block ${match.badge}`}>📋 {match.metode}</div>
          <p className="text-xs mt-2 leading-relaxed">{match.desc}</p>
        </div>
      )}

      <div className="rounded-xl border overflow-hidden">
        <div className="bg-slate-50 px-4 py-2 text-[11px] font-bold uppercase text-slate-400">Tabel Threshold {jenisULP === "konstruksi" ? "Konstruksi" : "Konsultansi"} — Perpres 46/2025</div>
        {t.map(r => (
          <div key={r.metode} className={`px-4 py-3 border-t flex items-start gap-3 ${match?.metode === r.metode && nilai > 0 ? "bg-blue-50" : ""}`}>
            <Badge className={`text-[10px] flex-shrink-0 ${r.badge}`}>{r.metode}</Badge>
            <p className="text-xs text-muted-foreground">{r.desc}</p>
            {match?.metode === r.metode && nilai > 0 && <CheckCircle2 className="w-4 h-4 text-blue-500 flex-shrink-0 ml-auto" />}
          </div>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════
// MAIN PAGE
// ═══════════════════════════════════════════════════════════════════════
const miniApps = [
  { id: "jaminan", tab: "tender", icon: DollarSign, label: "Kalkulator Jaminan Kontrak", desc: "Hitung jaminan penawaran, pelaksanaan, UM, dan pemeliharaan otomatis", badge: "Tender + Proyek", color: "text-blue-600", bgBadge: "bg-blue-100 text-blue-800" },
  { id: "denda", tab: "proyek", icon: Clock, label: "Kalkulator Denda Keterlambatan", desc: "Hitung denda per hari (1/1000) dan milestone SP-1, SP-2, SP-3", badge: "Proyek", color: "text-red-600", bgBadge: "bg-red-100 text-red-800" },
  { id: "evaluasi", tab: "tender", icon: Scale, label: "Evaluasi Kewajaran Harga vs HPS", desc: "Cek % penawaran vs HPS — wajar, perlu klarifikasi, atau gugur", badge: "Tender", color: "text-amber-600", bgBadge: "bg-amber-100 text-amber-800" },
  { id: "ahsp", tab: "tender", icon: Calculator, label: "AHSP Builder", desc: "Susun Analisis Harga Satuan Pekerjaan (upah + material + alat + overhead + profit)", badge: "Tender", color: "text-green-600", bgBadge: "bg-green-100 text-green-800" },
  { id: "boq", tab: "tender", icon: Grid3x3, label: "BOQ Mini Calculator", desc: "Buat Bill of Quantities sederhana dengan kalkulasi total dan PPN", badge: "Tender", color: "text-purple-600", bgBadge: "bg-purple-100 text-purple-800" },
  { id: "termin", tab: "proyek", icon: BarChart3, label: "Planner Termin Pembayaran", desc: "Simulasi jadwal termin pembayaran dari uang muka hingga retensi FHO", badge: "Proyek", color: "text-orange-600", bgBadge: "bg-orange-100 text-orange-800" },
  { id: "punchlist", tab: "proyek", icon: CheckCheck, label: "Punch List / Defect List", desc: "Catat dan pantau penyelesaian temuan cacat mutu sebelum serah terima", badge: "Proyek", color: "text-teal-600", bgBadge: "bg-teal-100 text-teal-800" },
  { id: "threshold", tab: "tender", icon: Layers, label: "Threshold Metode Pengadaan", desc: "Cek metode pengadaan yang tepat berdasarkan nilai paket (Perpres 46/2025)", badge: "Tender", color: "text-indigo-600", bgBadge: "bg-indigo-100 text-indigo-800" },
];

const appComponents: Record<string, () => JSX.Element> = {
  jaminan: AppJaminan, denda: AppDenda, evaluasi: AppEvaluasiHarga,
  ahsp: AppAHSP, boq: AppBOQ, termin: AppTermin,
  punchlist: AppPunchList, threshold: AppThreshold,
};

export default function MiniAppsPage() {
  const [activeTab, setActiveTab] = useState("all");
  const [openApp, setOpenApp] = useState<string | null>(null);

  const filtered = activeTab === "all" ? miniApps : miniApps.filter(a => a.tab === activeTab);
  const ActiveComponent = openApp ? appComponents[openApp] : null;
  const activeApp = miniApps.find(a => a.id === openApp);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3 flex-wrap">
          {openApp ? (
            <Button variant="ghost" size="sm" onClick={() => setOpenApp(null)} data-testid="button-back-mini">
              <ArrowLeft className="w-4 h-4 mr-1" /> Semua Mini Apps
            </Button>
          ) : (
            <Link href="/">
              <Button variant="ghost" size="sm" data-testid="button-back-dashboard"><ArrowLeft className="w-4 h-4 mr-1" /> Kembali</Button>
            </Link>
          )}
          <div className="h-5 w-px bg-slate-200" />
          <div className="flex items-center gap-2 flex-wrap">
            <Calculator className="w-5 h-5 text-indigo-600" />
            <span className="font-bold text-slate-800">{openApp ? activeApp?.label : "Mini Apps — Kalkulasi Dokumen"}</span>
            {openApp && <Badge className={`text-xs ${activeApp?.bgBadge}`}>{activeApp?.badge}</Badge>}
          </div>
          <div className="ml-auto flex gap-2">
            <Link href="/tender-generator">
              <Button variant="outline" size="sm" data-testid="button-goto-tender-mini"><FileText className="w-4 h-4 mr-1" /> Dok. Tender</Button>
            </Link>
            <Link href="/proyek">
              <Button variant="outline" size="sm" data-testid="button-goto-proyek-mini"><FolderOpen className="w-4 h-4 mr-1" /> Dok. Proyek</Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {!openApp ? (
          <div className="space-y-6">
            {/* Hero */}
            <div>
              <Badge className="mb-3 bg-indigo-600 text-white text-xs px-3 py-1">8 Mini Apps Interaktif</Badge>
              <h1 className="text-3xl font-bold text-slate-900 mb-2">Kalkulasi & Tools<br /><span className="text-indigo-600">Dokumen Tender & Proyek</span></h1>
              <p className="text-slate-600 text-sm leading-relaxed max-w-xl">
                Tools kalkulasi interaktif untuk kebutuhan sehari-hari kontraktor dan konsultan — dari hitung jaminan, denda keterlambatan, AHSP, BOQ, planner termin, punch list, hingga cek threshold metode pengadaan.
              </p>
            </div>

            {/* Filter */}
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList>
                <TabsTrigger value="all" data-testid="filter-all">Semua ({miniApps.length})</TabsTrigger>
                <TabsTrigger value="tender" data-testid="filter-tender"><FileText className="w-3.5 h-3.5 mr-1" /> Tender ({miniApps.filter(a => a.tab === "tender").length})</TabsTrigger>
                <TabsTrigger value="proyek" data-testid="filter-proyek"><FolderOpen className="w-3.5 h-3.5 mr-1" /> Proyek ({miniApps.filter(a => a.tab === "proyek").length})</TabsTrigger>
              </TabsList>
              <TabsContent value={activeTab}>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-4">
                  {filtered.map(app => (
                    <Card
                      key={app.id}
                      className="cursor-pointer hover:border-indigo-300 hover:shadow-md transition-all group"
                      onClick={() => setOpenApp(app.id)}
                      data-testid={`card-mini-app-${app.id}`}
                    >
                      <CardContent className="pt-5 pb-4">
                        <div className={`w-10 h-10 rounded-xl mb-3 flex items-center justify-center ${app.bgBadge.split(" ")[0]} group-hover:scale-110 transition-transform`}>
                          <app.icon className={`w-5 h-5 ${app.color}`} />
                        </div>
                        <Badge className={`text-[9px] mb-2 ${app.bgBadge}`}>{app.badge}</Badge>
                        <div className="font-bold text-sm mb-1 leading-tight">{app.label}</div>
                        <p className="text-xs text-muted-foreground leading-relaxed">{app.desc}</p>
                      </CardContent>
                      <CardFooter className="pt-0 pb-4">
                        <Button variant="ghost" size="sm" className="w-full text-xs group-hover:bg-indigo-50 group-hover:text-indigo-700" data-testid={`button-open-${app.id}`}>
                          Buka Calculator <Zap className="w-3 h-3 ml-1" />
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>

            {/* Quick Links */}
            <Card className="bg-gradient-to-r from-indigo-50 to-blue-50 border-indigo-200">
              <CardContent className="py-4 flex flex-col sm:flex-row items-center gap-4">
                <div className="flex-1">
                  <div className="font-bold mb-1">Butuh Dokumen Lengkap?</div>
                  <p className="text-sm text-muted-foreground">Generate dokumen tender atau konsultasi dokumen proyek via OpenClaw AI</p>
                </div>
                <div className="flex gap-2 flex-shrink-0 flex-wrap">
                  <Link href="/tender-generator"><Button size="sm" data-testid="button-cta-tender-mini"><FileText className="w-4 h-4 mr-1" /> Generator Tender</Button></Link>
                  <Link href="/proyek"><Button variant="outline" size="sm" data-testid="button-cta-proyek-mini"><FolderOpen className="w-4 h-4 mr-1" /> Panduan Proyek</Button></Link>
                  <Link href="/agent-hub"><Button variant="outline" size="sm" data-testid="button-cta-ai-mini"><Zap className="w-4 h-4 mr-1" /> Tanya AI</Button></Link>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          /* ── Open App View ── */
          <div className="max-w-3xl mx-auto">
            <Card>
              <CardHeader className="pb-4 border-b">
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${activeApp?.bgBadge.split(" ")[0]}`}>
                    {activeApp && <activeApp.icon className={`w-5 h-5 ${activeApp.color}`} />}
                  </div>
                  <div>
                    <CardTitle className="text-base">{activeApp?.label}</CardTitle>
                    <p className="text-xs text-muted-foreground mt-0.5">{activeApp?.desc}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-5">
                {ActiveComponent && <ActiveComponent />}
              </CardContent>
              <CardFooter className="border-t pt-4 flex items-center justify-between flex-wrap gap-3">
                <div className="flex gap-2 flex-wrap">
                  {miniApps.filter(a => a.id !== openApp).slice(0, 3).map(a => (
                    <Button key={a.id} variant="outline" size="sm" className="text-xs h-7" onClick={() => setOpenApp(a.id)} data-testid={`button-switch-${a.id}`}>
                      <a.icon className="w-3 h-3 mr-1" /> {a.label.split(" ").slice(0, 2).join(" ")}
                    </Button>
                  ))}
                </div>
                <Button variant="ghost" size="sm" className="text-xs" onClick={() => setOpenApp(null)}>
                  <ArrowLeft className="w-3.5 h-3.5 mr-1" /> Semua Apps
                </Button>
              </CardFooter>
            </Card>
          </div>
        )}

        {/* Layanan Terkait */}
        <RelatedServices
          subtitle="Setelah kalkulasi selesai, lanjutkan ke dokumen dan sertifikasi:"
          services={[
            { href: "/tender-generator", icon: FileText, label: "Generator Dokumen Tender", desc: "Buat dokumen penawaran lengkap setelah kalkulasi HPS & jaminan", color: "bg-green-600", badge: "Tools" },
            { href: "/doc-generator", icon: BookOpen, label: "Generator Dokumen Hukum", desc: "Buat addendum kontrak, SPK, PKS & dokumen hukum proyek", color: "bg-rose-600" },
            { href: "/sbu", icon: Award, label: "SBU Konstruksi LPJK", desc: "Cek sertifikasi badan usaha — syarat ikut tender pemerintah", color: "bg-amber-600" },
            { href: "/ai-chat", icon: Zap, label: "Konsultasi AI Tender", desc: "Tanya strategi kalkulasi biaya, markup & analisis HPS", color: "bg-indigo-600", badge: "AI" },
          ]}
          nextStep={{ href: "/tender-generator", label: "Buat Dokumen Tender →", icon: FileText }}
        />
      </main>
    </div>
  );
}
