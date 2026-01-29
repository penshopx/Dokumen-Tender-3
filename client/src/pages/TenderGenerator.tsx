import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Link } from "wouter";
import { 
  Plus, 
  FileText, 
  ArrowLeft, 
  Download, 
  Eye,
  Calendar,
  Building2,
  MapPin,
  FileCheck,
  Loader2,
  Copy,
  CheckCircle2
} from "lucide-react";
import type { TenderDocument, UserProfile } from "@shared/schema";

const projectTypes = [
  { value: "gedung", label: "Konstruksi Bangunan Gedung" },
  { value: "infrastruktur", label: "Konstruksi Infrastruktur" },
  { value: "sipil", label: "Pekerjaan Sipil" },
  { value: "mekanikal", label: "Pekerjaan Mekanikal" },
  { value: "elektrikal", label: "Pekerjaan Elektrikal" },
];

const documentTypes = [
  { value: "administrasi", label: "Dokumen Administrasi" },
  { value: "teknis", label: "Dokumen Teknis" },
  { value: "harga", label: "Dokumen Harga" },
  { value: "semua", label: "Paket Lengkap" },
];

const statusLabels: Record<string, { label: string; variant: "default" | "secondary" | "outline" }> = {
  draft: { label: "Draft", variant: "secondary" },
  generated: { label: "Sudah Generate", variant: "default" },
  submitted: { label: "Sudah Diajukan", variant: "outline" },
};

export default function TenderGenerator() {
  const { toast } = useToast();
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [showViewDialog, setShowViewDialog] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState<TenderDocument | null>(null);
  const [copied, setCopied] = useState(false);
  
  const [newDoc, setNewDoc] = useState({
    projectName: "",
    projectType: "gedung",
    projectValue: "",
    projectLocation: "",
    clientName: "",
    deadline: "",
    documentType: "semua",
    companyName: "",
    companyAddress: "",
    npwp: "",
    sbuNumber: "",
    sbuClassification: "",
    directorName: "",
  });

  const { data: profile } = useQuery<UserProfile>({
    queryKey: ["/api/profile"],
  });

  const { data: documents = [], isLoading } = useQuery<TenderDocument[]>({
    queryKey: ["/api/tender-documents"],
  });

  const createMutation = useMutation({
    mutationFn: async (data: any) => apiRequest("/api/tender-documents", { 
      method: "POST", 
      body: JSON.stringify(data), 
      headers: { "Content-Type": "application/json" } 
    }),
    onSuccess: () => {
      toast({ title: "Dokumen tender berhasil dibuat" });
      queryClient.invalidateQueries({ queryKey: ["/api/tender-documents"] });
      setShowCreateDialog(false);
      setNewDoc({
        projectName: "",
        projectType: "gedung",
        projectValue: "",
        projectLocation: "",
        clientName: "",
        deadline: "",
        documentType: "semua",
        companyName: "",
        companyAddress: "",
        npwp: "",
        sbuNumber: "",
        sbuClassification: "",
        directorName: "",
      });
    },
    onError: () => {
      toast({ title: "Gagal membuat dokumen", variant: "destructive" });
    },
  });

  const generateMutation = useMutation({
    mutationFn: async (id: number) => {
      const response = await apiRequest(`/api/tender-documents/${id}/generate`, { 
        method: "POST",
        headers: { "Content-Type": "application/json" }
      });
      return response;
    },
    onSuccess: (data) => {
      toast({ title: "Dokumen berhasil di-generate!" });
      queryClient.invalidateQueries({ queryKey: ["/api/tender-documents"] });
      setSelectedDoc(data as TenderDocument);
      setShowViewDialog(true);
    },
    onError: () => {
      toast({ title: "Gagal generate dokumen", variant: "destructive" });
    },
  });

  const handleCreate = () => {
    if (!newDoc.projectName || !newDoc.projectType || !newDoc.documentType) {
      toast({ title: "Isi nama proyek, jenis proyek, dan jenis dokumen", variant: "destructive" });
      return;
    }
    createMutation.mutate({
      ...newDoc,
      deadline: newDoc.deadline ? new Date(newDoc.deadline).toISOString() : null,
    });
  };

  const handleCopy = () => {
    if (selectedDoc?.generatedContent) {
      navigator.clipboard.writeText(selectedDoc.generatedContent);
      setCopied(true);
      toast({ title: "Dokumen disalin ke clipboard" });
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    if (selectedDoc?.generatedContent) {
      const blob = new Blob([selectedDoc.generatedContent], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${selectedDoc.projectName.replace(/\s+/g, "_")}_tender.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast({ title: "Dokumen berhasil diunduh" });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card/50 backdrop-blur sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon" data-testid="button-back-dashboard">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-xl font-bold flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" />
                Generator Dokumen Tender
              </h1>
              <p className="text-sm text-muted-foreground">Buat dokumen tender otomatis sesuai standar</p>
            </div>
          </div>
          <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
            <DialogTrigger asChild>
              <Button data-testid="button-create-tender">
                <Plus className="w-4 h-4 mr-2" /> Buat Dokumen
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Buat Dokumen Tender Baru</DialogTitle>
              </DialogHeader>
              <div className="space-y-6 py-4">
                <div className="space-y-4">
                  <h3 className="font-semibold text-sm text-muted-foreground">Informasi Proyek</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2 space-y-2">
                      <Label>Nama Proyek *</Label>
                      <Input
                        placeholder="Nama pekerjaan/proyek..."
                        value={newDoc.projectName}
                        onChange={(e) => setNewDoc({ ...newDoc, projectName: e.target.value })}
                        data-testid="input-project-name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Jenis Proyek *</Label>
                      <Select value={newDoc.projectType} onValueChange={(v) => setNewDoc({ ...newDoc, projectType: v })}>
                        <SelectTrigger data-testid="select-project-type">
                          <SelectValue placeholder="Pilih jenis" />
                        </SelectTrigger>
                        <SelectContent>
                          {projectTypes.map((t) => (
                            <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Jenis Dokumen *</Label>
                      <Select value={newDoc.documentType} onValueChange={(v) => setNewDoc({ ...newDoc, documentType: v })}>
                        <SelectTrigger data-testid="select-document-type">
                          <SelectValue placeholder="Pilih dokumen" />
                        </SelectTrigger>
                        <SelectContent>
                          {documentTypes.map((t) => (
                            <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Nilai Proyek (Rp)</Label>
                      <Input
                        placeholder="Rp 1.000.000.000"
                        value={newDoc.projectValue}
                        onChange={(e) => setNewDoc({ ...newDoc, projectValue: e.target.value })}
                        data-testid="input-project-value"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Lokasi Proyek</Label>
                      <Input
                        placeholder="Kota/Kabupaten"
                        value={newDoc.projectLocation}
                        onChange={(e) => setNewDoc({ ...newDoc, projectLocation: e.target.value })}
                        data-testid="input-project-location"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Pemberi Kerja</Label>
                      <Input
                        placeholder="Nama instansi/perusahaan"
                        value={newDoc.clientName}
                        onChange={(e) => setNewDoc({ ...newDoc, clientName: e.target.value })}
                        data-testid="input-client-name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Batas Waktu</Label>
                      <Input
                        type="date"
                        value={newDoc.deadline}
                        onChange={(e) => setNewDoc({ ...newDoc, deadline: e.target.value })}
                        data-testid="input-deadline"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-sm text-muted-foreground">Informasi Perusahaan</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2 space-y-2">
                      <Label>Nama Perusahaan</Label>
                      <Input
                        placeholder="PT. Nama Perusahaan"
                        value={newDoc.companyName}
                        onChange={(e) => setNewDoc({ ...newDoc, companyName: e.target.value })}
                        data-testid="input-company-name"
                      />
                    </div>
                    <div className="col-span-2 space-y-2">
                      <Label>Alamat Perusahaan</Label>
                      <Textarea
                        placeholder="Alamat lengkap..."
                        value={newDoc.companyAddress}
                        onChange={(e) => setNewDoc({ ...newDoc, companyAddress: e.target.value })}
                        rows={2}
                        data-testid="input-company-address"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>NPWP</Label>
                      <Input
                        placeholder="00.000.000.0-000.000"
                        value={newDoc.npwp}
                        onChange={(e) => setNewDoc({ ...newDoc, npwp: e.target.value })}
                        data-testid="input-npwp"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Nama Direktur</Label>
                      <Input
                        placeholder="Nama lengkap"
                        value={newDoc.directorName}
                        onChange={(e) => setNewDoc({ ...newDoc, directorName: e.target.value })}
                        data-testid="input-director-name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Nomor SBU</Label>
                      <Input
                        placeholder="Nomor Sertifikat"
                        value={newDoc.sbuNumber}
                        onChange={(e) => setNewDoc({ ...newDoc, sbuNumber: e.target.value })}
                        data-testid="input-sbu-number"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Klasifikasi SBU</Label>
                      <Input
                        placeholder="BG001, SI001, dll"
                        value={newDoc.sbuClassification}
                        onChange={(e) => setNewDoc({ ...newDoc, sbuClassification: e.target.value })}
                        data-testid="input-sbu-classification"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                  Batal
                </Button>
                <Button onClick={handleCreate} disabled={createMutation.isPending} data-testid="button-submit-tender">
                  {createMutation.isPending ? "Menyimpan..." : "Simpan Draft"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        <Card className="bg-primary/5 border-primary/20 mb-6">
          <CardContent className="py-4">
            <div className="flex items-center gap-3">
              <FileCheck className="w-8 h-8 text-primary" />
              <div>
                <h3 className="font-semibold">Generator Dokumen Otomatis</h3>
                <p className="text-sm text-muted-foreground">
                  Buat dokumen tender lengkap sesuai standar pengadaan pemerintah dan swasta
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="py-6">
                  <div className="h-4 bg-muted rounded w-3/4 mb-2" />
                  <div className="h-4 bg-muted rounded w-1/2" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : documents.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <FileText className="w-12 h-12 mx-auto mb-3 text-muted-foreground opacity-50" />
              <p className="text-muted-foreground">Belum ada dokumen tender</p>
              <Button variant="outline" className="mt-4" onClick={() => setShowCreateDialog(true)}>
                <Plus className="w-4 h-4 mr-2" /> Buat Dokumen Pertama
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {documents.map((doc) => (
              <Card key={doc.id} className="hover-elevate" data-testid={`card-tender-${doc.id}`}>
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-lg line-clamp-2">{doc.projectName}</CardTitle>
                    <Badge variant={statusLabels[doc.status || "draft"].variant}>
                      {statusLabels[doc.status || "draft"].label}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="pb-2">
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4" />
                      <span>{projectTypes.find(t => t.value === doc.projectType)?.label || doc.projectType}</span>
                    </div>
                    {doc.projectLocation && (
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span>{doc.projectLocation}</span>
                      </div>
                    )}
                    {doc.deadline && (
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(doc.deadline).toLocaleDateString('id-ID')}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4" />
                      <span>{documentTypes.find(t => t.value === doc.documentType)?.label || doc.documentType}</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="pt-4 gap-2">
                  {doc.status === "generated" && doc.generatedContent ? (
                    <Button
                      className="flex-1"
                      variant="outline"
                      onClick={() => {
                        setSelectedDoc(doc);
                        setShowViewDialog(true);
                      }}
                      data-testid={`button-view-${doc.id}`}
                    >
                      <Eye className="w-4 h-4 mr-2" /> Lihat
                    </Button>
                  ) : (
                    <Button
                      className="flex-1"
                      onClick={() => generateMutation.mutate(doc.id)}
                      disabled={generateMutation.isPending}
                      data-testid={`button-generate-${doc.id}`}
                    >
                      {generateMutation.isPending ? (
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      ) : (
                        <FileCheck className="w-4 h-4 mr-2" />
                      )}
                      Generate
                    </Button>
                  )}
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </main>

      <Dialog open={showViewDialog} onOpenChange={setShowViewDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] flex flex-col">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-between gap-4">
              <span>Dokumen Tender: {selectedDoc?.projectName}</span>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={handleCopy} data-testid="button-copy">
                  {copied ? <CheckCircle2 className="w-4 h-4 mr-1" /> : <Copy className="w-4 h-4 mr-1" />}
                  {copied ? "Disalin" : "Salin"}
                </Button>
                <Button variant="outline" size="sm" onClick={handleDownload} data-testid="button-download">
                  <Download className="w-4 h-4 mr-1" /> Unduh
                </Button>
              </div>
            </DialogTitle>
          </DialogHeader>
          <div className="flex-1 overflow-auto">
            <pre className="whitespace-pre-wrap font-mono text-sm bg-muted p-4 rounded-lg overflow-x-auto">
              {selectedDoc?.generatedContent || "Tidak ada konten"}
            </pre>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
