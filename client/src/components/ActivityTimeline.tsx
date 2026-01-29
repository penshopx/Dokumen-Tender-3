import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Clock,
  FileText,
  DollarSign,
  ShoppingCart,
  Briefcase,
  Truck,
  User,
  CheckCircle,
  XCircle,
  AlertCircle,
  ChevronRight
} from "lucide-react";

interface ActivityItem {
  id: number;
  type: 'tender' | 'payment' | 'order' | 'project' | 'equipment' | 'user';
  action: string;
  target: string;
  status: 'success' | 'pending' | 'failed';
  timestamp: Date;
  user?: string;
}

const mockActivities: ActivityItem[] = [
  {
    id: 1,
    type: 'tender',
    action: 'Dokumen tender dibuat',
    target: 'Renovasi Gedung Kantor',
    status: 'success',
    timestamp: new Date(Date.now() - 1000 * 60 * 10),
    user: 'Wuryanto'
  },
  {
    id: 2,
    type: 'payment',
    action: 'Pembayaran escrow diterima',
    target: 'Order #12345',
    status: 'success',
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
  },
  {
    id: 3,
    type: 'order',
    action: 'Pesanan material dikirim',
    target: 'Semen Tiga Roda 50 sak',
    status: 'pending',
    timestamp: new Date(Date.now() - 1000 * 60 * 60),
  },
  {
    id: 4,
    type: 'project',
    action: 'Milestone proyek dicapai',
    target: 'Pembangunan Gudang - 50%',
    status: 'success',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3),
  },
  {
    id: 5,
    type: 'equipment',
    action: 'Sewa alat dimulai',
    target: 'Excavator CAT 320',
    status: 'success',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
  },
  {
    id: 6,
    type: 'user',
    action: 'Profil diperbarui',
    target: 'Informasi perusahaan',
    status: 'success',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
  },
  {
    id: 7,
    type: 'payment',
    action: 'Pembayaran gagal',
    target: 'Order #12340',
    status: 'failed',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48),
  },
];

const iconByType = {
  tender: FileText,
  payment: DollarSign,
  order: ShoppingCart,
  project: Briefcase,
  equipment: Truck,
  user: User
};

const colorByType = {
  tender: 'bg-amber-500',
  payment: 'bg-green-500',
  order: 'bg-purple-500',
  project: 'bg-blue-500',
  equipment: 'bg-orange-500',
  user: 'bg-slate-500'
};

const statusIcon = {
  success: CheckCircle,
  pending: AlertCircle,
  failed: XCircle
};

const statusColor = {
  success: 'text-green-500',
  pending: 'text-amber-500',
  failed: 'text-red-500'
};

function formatTimeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return 'Baru saja';
  if (seconds < 3600) return `${Math.floor(seconds / 60)} menit lalu`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)} jam lalu`;
  return `${Math.floor(seconds / 86400)} hari lalu`;
}

export function ActivityTimeline({ limit = 5 }: { limit?: number }) {
  const activities = mockActivities.slice(0, limit);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-4 pb-4">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Clock className="w-5 h-5 text-primary" />
          Aktivitas Terbaru
        </CardTitle>
        <Button variant="ghost" size="sm" data-testid="button-view-all-activities">
          Lihat Semua <ChevronRight className="w-4 h-4 ml-1" />
        </Button>
      </CardHeader>
      <CardContent>
        <div className="relative">
          <div className="absolute left-5 top-0 bottom-0 w-px bg-border" />
          
          <div className="space-y-4">
            {activities.map((activity, index) => {
              const Icon = iconByType[activity.type];
              const color = colorByType[activity.type];
              const StatusIcon = statusIcon[activity.status];
              const sColor = statusColor[activity.status];
              
              return (
                <div key={activity.id} className="flex gap-4 relative">
                  <div className={`w-10 h-10 rounded-full ${color} flex items-center justify-center z-10 flex-shrink-0`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 min-w-0 pb-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-medium text-sm">{activity.action}</p>
                        <p className="text-sm text-muted-foreground">{activity.target}</p>
                      </div>
                      <StatusIcon className={`w-4 h-4 ${sColor} flex-shrink-0`} />
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-muted-foreground">
                        {formatTimeAgo(activity.timestamp)}
                      </span>
                      {activity.user && (
                        <>
                          <span className="text-xs text-muted-foreground">•</span>
                          <span className="text-xs text-muted-foreground">{activity.user}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
