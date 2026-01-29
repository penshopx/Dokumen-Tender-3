import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft,
  Shield,
  QrCode,
  CheckCircle,
  XCircle,
  FileText,
  Calendar,
  Building2,
  User,
  Search,
  Download
} from "lucide-react";
import { Link } from "wouter";

interface VerificationResult {
  isValid: boolean;
  documentId: string;
  documentType: string;
  projectName: string;
  issuer: string;
  issuedDate: string;
  expiryDate?: string;
  status: 'valid' | 'expired' | 'revoked' | 'not_found';
}

const mockVerifications: Record<string, VerificationResult> = {
  'DOK-2026-001': {
    isValid: true,
    documentId: 'DOK-2026-001',
    documentType: 'Dokumen Tender Pengadaan Barang',
    projectName: 'Renovasi Gedung Kantor Pusat',
    issuer: 'PT Konstruksi Jaya',
    issuedDate: '2026-01-15',
    expiryDate: '2026-06-15',
    status: 'valid'
  },
  'DOK-2026-002': {
    isValid: false,
    documentId: 'DOK-2026-002',
    documentType: 'Dokumen Tender Jasa Konstruksi',
    projectName: 'Pembangunan Gudang Logistik',
    issuer: 'PT Bangun Sejahtera',
    issuedDate: '2025-06-01',
    expiryDate: '2025-12-01',
    status: 'expired'
  }
};

export default function DocumentVerification() {
  const [documentCode, setDocumentCode] = useState("");
  const [verificationResult, setVerificationResult] = useState<VerificationResult | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [notFound, setNotFound] = useState(false);

  const handleVerify = () => {
    setIsVerifying(true);
    setNotFound(false);
    setVerificationResult(null);

    setTimeout(() => {
      const result = mockVerifications[documentCode.toUpperCase()];
      if (result) {
        setVerificationResult(result);
      } else {
        setNotFound(true);
      }
      setIsVerifying(false);
    }, 1000);
  };

  const statusConfig = {
    valid: { color: 'bg-green-500', text: 'Dokumen Valid', icon: CheckCircle },
    expired: { color: 'bg-amber-500', text: 'Dokumen Kedaluwarsa', icon: XCircle },
    revoked: { color: 'bg-red-500', text: 'Dokumen Dibatalkan', icon: XCircle },
    not_found: { color: 'bg-slate-500', text: 'Tidak Ditemukan', icon: XCircle }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      <header className="sticky top-0 z-50 bg-white dark:bg-slate-800 border-b shadow-sm">
        <div className="container mx-auto px-4 h-14 flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon" data-testid="button-back">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary" />
            <h1 className="font-semibold">Verifikasi Dokumen</h1>
          </div>
          <Badge variant="secondary" className="ml-auto">
            <QrCode className="w-3 h-3 mr-1" />
            QR Verification
          </Badge>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="w-5 h-5" />
              Verifikasi Keaslian Dokumen
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              Masukkan kode dokumen atau scan QR Code untuk memverifikasi keaslian dokumen tender.
            </p>
            <div className="flex gap-2">
              <Input
                placeholder="Contoh: DOK-2026-001"
                value={documentCode}
                onChange={(e) => setDocumentCode(e.target.value)}
                className="flex-1"
                data-testid="input-document-code"
              />
              <Button 
                onClick={handleVerify}
                disabled={!documentCode.trim() || isVerifying}
                data-testid="button-verify"
              >
                {isVerifying ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
                ) : (
                  <>
                    <Shield className="w-4 h-4 mr-2" />
                    Verifikasi
                  </>
                )}
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Coba: DOK-2026-001 (valid) atau DOK-2026-002 (expired)
            </p>
          </CardContent>
        </Card>

        {notFound && (
          <Card className="border-red-200 bg-red-50 dark:bg-red-900/20">
            <CardContent className="p-6 text-center">
              <XCircle className="w-16 h-16 mx-auto text-red-500 mb-4" />
              <h3 className="text-xl font-bold text-red-700 dark:text-red-300 mb-2">
                Dokumen Tidak Ditemukan
              </h3>
              <p className="text-red-600 dark:text-red-400">
                Kode dokumen "{documentCode}" tidak terdaftar dalam sistem.
                Pastikan kode yang dimasukkan sudah benar.
              </p>
            </CardContent>
          </Card>
        )}

        {verificationResult && (
          <Card className={`border-0 ${verificationResult.isValid ? 'bg-green-50 dark:bg-green-900/20' : 'bg-amber-50 dark:bg-amber-900/20'}`}>
            <CardContent className="p-6">
              <div className="flex items-center gap-4 mb-6">
                {verificationResult.isValid ? (
                  <div className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center">
                    <CheckCircle className="w-10 h-10 text-white" />
                  </div>
                ) : (
                  <div className="w-16 h-16 rounded-full bg-amber-500 flex items-center justify-center">
                    <XCircle className="w-10 h-10 text-white" />
                  </div>
                )}
                <div>
                  <h3 className={`text-xl font-bold ${verificationResult.isValid ? 'text-green-700 dark:text-green-300' : 'text-amber-700 dark:text-amber-300'}`}>
                    {statusConfig[verificationResult.status].text}
                  </h3>
                  <p className="text-muted-foreground">
                    Kode: {verificationResult.documentId}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3 p-3 rounded-lg bg-white dark:bg-slate-800">
                  <FileText className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Jenis Dokumen</p>
                    <p className="font-medium">{verificationResult.documentType}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-white dark:bg-slate-800">
                  <Building2 className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Nama Proyek</p>
                    <p className="font-medium">{verificationResult.projectName}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-lg bg-white dark:bg-slate-800">
                  <User className="w-5 h-5 text-primary mt-0.5" />
                  <div>
                    <p className="text-sm text-muted-foreground">Diterbitkan Oleh</p>
                    <p className="font-medium">{verificationResult.issuer}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-start gap-3 p-3 rounded-lg bg-white dark:bg-slate-800">
                    <Calendar className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Tanggal Terbit</p>
                      <p className="font-medium">
                        {new Date(verificationResult.issuedDate).toLocaleDateString('id-ID')}
                      </p>
                    </div>
                  </div>

                  {verificationResult.expiryDate && (
                    <div className="flex items-start gap-3 p-3 rounded-lg bg-white dark:bg-slate-800">
                      <Calendar className="w-5 h-5 text-primary mt-0.5" />
                      <div>
                        <p className="text-sm text-muted-foreground">Berlaku Sampai</p>
                        <p className="font-medium">
                          {new Date(verificationResult.expiryDate).toLocaleDateString('id-ID')}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6 flex gap-2">
                <Button variant="outline" className="flex-1" data-testid="button-download-cert">
                  <Download className="w-4 h-4 mr-2" />
                  Download Sertifikat
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setVerificationResult(null);
                    setDocumentCode("");
                  }}
                  data-testid="button-verify-another"
                >
                  Verifikasi Lainnya
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <QrCode className="w-5 h-5" />
              Cara Verifikasi
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="space-y-3 text-sm text-muted-foreground">
              <li className="flex gap-3">
                <span className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs flex-shrink-0">1</span>
                <span>Temukan QR Code atau kode dokumen pada dokumen tender Anda</span>
              </li>
              <li className="flex gap-3">
                <span className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs flex-shrink-0">2</span>
                <span>Scan QR Code atau masukkan kode dokumen di kolom pencarian</span>
              </li>
              <li className="flex gap-3">
                <span className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs flex-shrink-0">3</span>
                <span>Sistem akan memverifikasi keaslian dan status dokumen</span>
              </li>
              <li className="flex gap-3">
                <span className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs flex-shrink-0">4</span>
                <span>Hasil verifikasi akan menampilkan detail dokumen dan status validitas</span>
              </li>
            </ol>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
