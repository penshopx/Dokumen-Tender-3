import { useState, useMemo } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
  ArrowLeft, 
  DollarSign,
  TrendingUp,
  TrendingDown,
  Wallet,
  Receipt,
  PieChart,
  ArrowUpRight,
  ArrowDownRight,
  Calendar,
  BarChart3
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";
import type { Transaction, Project, UserProfile } from "@shared/schema";

const incomeCategories = [
  { value: "payment_received", label: "Pembayaran Diterima" },
  { value: "termin", label: "Termin Proyek" },
  { value: "invoice_paid", label: "Invoice Terbayar" },
  { value: "other_income", label: "Pendapatan Lain" },
];

const expenseCategories = [
  { value: "material", label: "Material" },
  { value: "labor", label: "Upah Tenaga Kerja" },
  { value: "equipment", label: "Sewa Peralatan" },
  { value: "transport", label: "Transportasi" },
  { value: "overhead", label: "Overhead" },
  { value: "tax", label: "Pajak" },
  { value: "other_expense", label: "Pengeluaran Lain" },
];

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(amount);
}

export default function FinancialModule() {
  const { toast } = useToast();
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [transactionType, setTransactionType] = useState<"income" | "expense">("expense");
  const [filterMonth, setFilterMonth] = useState<string>("");
  
  const [newTransaction, setNewTransaction] = useState({
    type: "expense",
    category: "material",
    description: "",
    amount: "",
    date: new Date().toISOString().split('T')[0],
    projectId: null as number | null,
    notes: "",
  });

  const { data: profile } = useQuery<UserProfile>({
    queryKey: ["/api/profile"],
  });

  const { data: transactions = [], isLoading } = useQuery<Transaction[]>({
    queryKey: ["/api/transactions"],
  });

  const { data: projects = [] } = useQuery<Project[]>({
    queryKey: ["/api/projects"],
  });

  const createMutation = useMutation({
    mutationFn: async (data: any) => apiRequest("/api/transactions", { 
      method: "POST", 
      body: JSON.stringify(data), 
      headers: { "Content-Type": "application/json" } 
    }),
    onSuccess: () => {
      toast({ title: "Transaksi berhasil ditambahkan" });
      queryClient.invalidateQueries({ queryKey: ["/api/transactions"] });
      setShowAddDialog(false);
      setNewTransaction({
        type: "expense",
        category: "material",
        description: "",
        amount: "",
        date: new Date().toISOString().split('T')[0],
        projectId: null,
        notes: "",
      });
    },
    onError: () => {
      toast({ title: "Gagal menambahkan transaksi", variant: "destructive" });
    },
  });

  const handleCreate = () => {
    if (!newTransaction.description || !newTransaction.amount) {
      toast({ title: "Isi deskripsi dan jumlah", variant: "destructive" });
      return;
    }
    const amountNum = parseInt(newTransaction.amount.replace(/[^0-9]/g, ""));
    if (isNaN(amountNum) || amountNum <= 0) {
      toast({ title: "Jumlah tidak valid", variant: "destructive" });
      return;
    }
    createMutation.mutate({
      ...newTransaction,
      amount: amountNum,
      date: new Date(newTransaction.date).toISOString(),
    });
  };

  const filteredTransactions = useMemo(() => {
    if (!filterMonth) return transactions;
    return transactions.filter(t => {
      const txDate = new Date(t.date || t.createdAt || "");
      const monthStr = `${txDate.getFullYear()}-${String(txDate.getMonth() + 1).padStart(2, '0')}`;
      return monthStr === filterMonth;
    });
  }, [transactions, filterMonth]);

  const summary = useMemo(() => {
    const txns = filteredTransactions;
    const totalIncome = txns.filter(t => t.type === "income").reduce((sum, t) => sum + (t.amount || 0), 0);
    const totalExpense = txns.filter(t => t.type === "expense").reduce((sum, t) => sum + (t.amount || 0), 0);
    const balance = totalIncome - totalExpense;
    
    const expenseByCategory: Record<string, number> = {};
    txns.filter(t => t.type === "expense").forEach(t => {
      expenseByCategory[t.category] = (expenseByCategory[t.category] || 0) + (t.amount || 0);
    });
    
    return { totalIncome, totalExpense, balance, expenseByCategory };
  }, [filteredTransactions]);

  const incomeTransactions = filteredTransactions.filter(t => t.type === "income");
  const expenseTransactions = filteredTransactions.filter(t => t.type === "expense");

  const months = useMemo(() => {
    const monthSet = new Set<string>();
    transactions.forEach(t => {
      const d = new Date(t.date || t.createdAt || "");
      monthSet.add(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`);
    });
    return Array.from(monthSet).sort().reverse();
  }, [transactions]);

  const monthlyChartData = useMemo(() => {
    if (transactions.length === 0) {
      const months = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun"];
      return months.map((m, i) => ({
        bulan: m,
        pemasukan: Math.floor(Math.random() * 200 + 100) * 1_000_000,
        pengeluaran: Math.floor(Math.random() * 150 + 80) * 1_000_000,
        _sample: true,
      }));
    }
    const monthMap: Record<string, { pemasukan: number; pengeluaran: number }> = {};
    transactions.forEach(t => {
      const d = new Date(t.date || t.createdAt || "");
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      const label = d.toLocaleDateString('id-ID', { month: 'short', year: '2-digit' });
      if (!monthMap[key]) monthMap[key] = { pemasukan: 0, pengeluaran: 0 };
      if (t.type === "income") monthMap[key].pemasukan += t.amount || 0;
      else monthMap[key].pengeluaran += t.amount || 0;
    });
    return Object.entries(monthMap)
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-6)
      .map(([key, data]) => {
        const d = new Date(key + "-01");
        return {
          bulan: d.toLocaleDateString('id-ID', { month: 'short', year: '2-digit' }),
          ...data,
          _sample: false,
        };
      });
  }, [transactions]);

  const formatChartValue = (value: number) => {
    if (value >= 1_000_000_000) return `${(value / 1_000_000_000).toFixed(1)}M`;
    if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(0)}jt`;
    return `${(value / 1000).toFixed(0)}rb`;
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
                <Wallet className="w-5 h-5 text-primary" />
                Financial Module
              </h1>
              <p className="text-sm text-muted-foreground">Laporan Keuangan & Tracking Cash Flow</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Select value={filterMonth} onValueChange={setFilterMonth}>
              <SelectTrigger className="w-40" data-testid="select-filter-month">
                <Calendar className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Semua Bulan" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">Semua Bulan</SelectItem>
                {months.map(m => (
                  <SelectItem key={m} value={m}>
                    {new Date(m + "-01").toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
              <DialogTrigger asChild>
                <Button data-testid="button-add-transaction">
                  <Plus className="w-4 h-4 mr-2" /> Tambah Transaksi
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Tambah Transaksi</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="flex gap-2">
                    <Button
                      type="button"
                      variant={newTransaction.type === "income" ? "default" : "outline"}
                      className="flex-1"
                      onClick={() => {
                        setNewTransaction({ ...newTransaction, type: "income", category: "payment_received" });
                      }}
                      data-testid="button-type-income"
                    >
                      <ArrowUpRight className="w-4 h-4 mr-2 text-green-500" />
                      Pemasukan
                    </Button>
                    <Button
                      type="button"
                      variant={newTransaction.type === "expense" ? "default" : "outline"}
                      className="flex-1"
                      onClick={() => {
                        setNewTransaction({ ...newTransaction, type: "expense", category: "material" });
                      }}
                      data-testid="button-type-expense"
                    >
                      <ArrowDownRight className="w-4 h-4 mr-2 text-red-500" />
                      Pengeluaran
                    </Button>
                  </div>
                  <div className="space-y-2">
                    <Label>Kategori</Label>
                    <Select 
                      value={newTransaction.category} 
                      onValueChange={(v) => setNewTransaction({ ...newTransaction, category: v })}
                    >
                      <SelectTrigger data-testid="select-category">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {(newTransaction.type === "income" ? incomeCategories : expenseCategories).map(c => (
                          <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Deskripsi *</Label>
                    <Input
                      placeholder="Deskripsi transaksi..."
                      value={newTransaction.description}
                      onChange={(e) => setNewTransaction({ ...newTransaction, description: e.target.value })}
                      data-testid="input-description"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Jumlah (Rp) *</Label>
                      <Input
                        placeholder="1.000.000"
                        value={newTransaction.amount}
                        onChange={(e) => setNewTransaction({ ...newTransaction, amount: e.target.value })}
                        data-testid="input-amount"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Tanggal</Label>
                      <Input
                        type="date"
                        value={newTransaction.date}
                        onChange={(e) => setNewTransaction({ ...newTransaction, date: e.target.value })}
                        data-testid="input-date"
                      />
                    </div>
                  </div>
                  {projects.length > 0 && (
                    <div className="space-y-2">
                      <Label>Proyek (Opsional)</Label>
                      <Select 
                        value={newTransaction.projectId?.toString() || ""} 
                        onValueChange={(v) => setNewTransaction({ ...newTransaction, projectId: v ? parseInt(v) : null })}
                      >
                        <SelectTrigger data-testid="select-project">
                          <SelectValue placeholder="Pilih proyek..." />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="">Tidak terkait proyek</SelectItem>
                          {projects.map(p => (
                            <SelectItem key={p.id} value={p.id.toString()}>{p.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                  <div className="space-y-2">
                    <Label>Catatan</Label>
                    <Textarea
                      placeholder="Catatan tambahan..."
                      value={newTransaction.notes}
                      onChange={(e) => setNewTransaction({ ...newTransaction, notes: e.target.value })}
                      rows={2}
                      data-testid="input-notes"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setShowAddDialog(false)}>
                    Batal
                  </Button>
                  <Button onClick={handleCreate} disabled={createMutation.isPending} data-testid="button-submit">
                    {createMutation.isPending ? "Menyimpan..." : "Simpan"}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800">
            <CardContent className="pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-green-700 dark:text-green-300">Total Pemasukan</p>
                  <p className="text-2xl font-bold text-green-700 dark:text-green-300">
                    {formatCurrency(summary.totalIncome)}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-green-100 dark:bg-green-900 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-800">
            <CardContent className="pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-red-700 dark:text-red-300">Total Pengeluaran</p>
                  <p className="text-2xl font-bold text-red-700 dark:text-red-300">
                    {formatCurrency(summary.totalExpense)}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-lg bg-red-100 dark:bg-red-900 flex items-center justify-center">
                  <TrendingDown className="w-6 h-6 text-red-600 dark:text-red-400" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className={summary.balance >= 0 ? "bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800" : "bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800"}>
            <CardContent className="pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-sm ${summary.balance >= 0 ? "text-blue-700 dark:text-blue-300" : "text-amber-700 dark:text-amber-300"}`}>Saldo</p>
                  <p className={`text-2xl font-bold ${summary.balance >= 0 ? "text-blue-700 dark:text-blue-300" : "text-amber-700 dark:text-amber-300"}`}>
                    {formatCurrency(summary.balance)}
                  </p>
                </div>
                <div className={`w-12 h-12 rounded-lg ${summary.balance >= 0 ? "bg-blue-100 dark:bg-blue-900" : "bg-amber-100 dark:bg-amber-900"} flex items-center justify-center`}>
                  <DollarSign className={`w-6 h-6 ${summary.balance >= 0 ? "text-blue-600 dark:text-blue-400" : "text-amber-600 dark:text-amber-400"}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Monthly Cash Flow Chart */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-base">
                <BarChart3 className="w-5 h-5 text-primary" />
                Cash Flow Bulanan
              </CardTitle>
              {monthlyChartData[0]?._sample && (
                <Badge variant="secondary" className="text-xs">Data contoh</Badge>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyChartData} barGap={4}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="bulan" tick={{ fontSize: 11 }} />
                  <YAxis tickFormatter={formatChartValue} tick={{ fontSize: 11 }} width={48} />
                  <Tooltip
                    formatter={(value: number) => formatCurrency(value)}
                    labelStyle={{ fontWeight: "bold" }}
                  />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="pemasukan" name="Pemasukan" fill="#22c55e" radius={[3, 3, 0, 0]} />
                  <Bar dataKey="pengeluaran" name="Pengeluaran" fill="#ef4444" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="all" className="space-y-4">
          <TabsList>
            <TabsTrigger value="all" data-testid="tab-all">Semua ({filteredTransactions.length})</TabsTrigger>
            <TabsTrigger value="income" data-testid="tab-income">Pemasukan ({incomeTransactions.length})</TabsTrigger>
            <TabsTrigger value="expense" data-testid="tab-expense">Pengeluaran ({expenseTransactions.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            {filteredTransactions.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <Receipt className="w-12 h-12 mx-auto mb-3 text-muted-foreground opacity-50" />
                  <p className="text-muted-foreground">Belum ada transaksi</p>
                  <Button variant="outline" className="mt-4" onClick={() => setShowAddDialog(true)}>
                    <Plus className="w-4 h-4 mr-2" /> Tambah Transaksi
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-2">
                {filteredTransactions.map((txn) => (
                  <TransactionRow key={txn.id} transaction={txn} projects={projects} />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="income" className="space-y-4">
            {incomeTransactions.length === 0 ? (
              <Card>
                <CardContent className="py-8 text-center">
                  <TrendingUp className="w-12 h-12 mx-auto mb-3 text-muted-foreground opacity-50" />
                  <p className="text-muted-foreground">Belum ada pemasukan</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-2">
                {incomeTransactions.map((txn) => (
                  <TransactionRow key={txn.id} transaction={txn} projects={projects} />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="expense" className="space-y-4">
            {expenseTransactions.length === 0 ? (
              <Card>
                <CardContent className="py-8 text-center">
                  <TrendingDown className="w-12 h-12 mx-auto mb-3 text-muted-foreground opacity-50" />
                  <p className="text-muted-foreground">Belum ada pengeluaran</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-2">
                {expenseTransactions.map((txn) => (
                  <TransactionRow key={txn.id} transaction={txn} projects={projects} />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

function TransactionRow({ transaction, projects }: { transaction: Transaction; projects: Project[] }) {
  const isIncome = transaction.type === "income";
  const allCategories = [...incomeCategories, ...expenseCategories];
  const categoryLabel = allCategories.find(c => c.value === transaction.category)?.label || transaction.category;
  const project = projects.find(p => p.id === transaction.projectId);

  return (
    <Card className="hover-elevate" data-testid={`txn-${transaction.id}`}>
      <CardContent className="py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${isIncome ? "bg-green-100 dark:bg-green-900" : "bg-red-100 dark:bg-red-900"}`}>
            {isIncome ? (
              <ArrowUpRight className="w-5 h-5 text-green-600 dark:text-green-400" />
            ) : (
              <ArrowDownRight className="w-5 h-5 text-red-600 dark:text-red-400" />
            )}
          </div>
          <div>
            <p className="font-medium">{transaction.description}</p>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span>{categoryLabel}</span>
              {project && (
                <>
                  <span>|</span>
                  <span>{project.name}</span>
                </>
              )}
              <span>|</span>
              <span>{new Date(transaction.date || transaction.createdAt || "").toLocaleDateString('id-ID')}</span>
            </div>
          </div>
        </div>
        <p className={`font-semibold ${isIncome ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>
          {isIncome ? "+" : "-"}{formatCurrency(transaction.amount)}
        </p>
      </CardContent>
    </Card>
  );
}
