import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Bell, 
  X, 
  Check,
  FileText,
  DollarSign,
  Briefcase,
  ShoppingCart,
  Truck,
  AlertCircle,
  CheckCircle,
  Clock,
  Trash2
} from "lucide-react";

interface Notification {
  id: number;
  type: 'tender' | 'payment' | 'order' | 'project' | 'equipment' | 'system';
  title: string;
  message: string;
  timestamp: Date;
  isRead: boolean;
}

const mockNotifications: Notification[] = [
  {
    id: 1,
    type: 'tender',
    title: 'Tender Baru',
    message: 'Tender Renovasi Gedung Kantor telah dibuka',
    timestamp: new Date(Date.now() - 1000 * 60 * 5),
    isRead: false
  },
  {
    id: 2,
    type: 'payment',
    title: 'Pembayaran Diterima',
    message: 'Dana escrow Rp 25.000.000 telah masuk',
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
    isRead: false
  },
  {
    id: 3,
    type: 'order',
    title: 'Pesanan Dikirim',
    message: 'Pesanan material semen telah dikirim',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
    isRead: true
  },
  {
    id: 4,
    type: 'project',
    title: 'Milestone Tercapai',
    message: 'Proyek A mencapai milestone 50%',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
    isRead: true
  },
  {
    id: 5,
    type: 'equipment',
    title: 'Sewa Berakhir',
    message: 'Sewa Excavator berakhir dalam 2 hari',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
    isRead: true
  }
];

const iconByType = {
  tender: FileText,
  payment: DollarSign,
  order: ShoppingCart,
  project: Briefcase,
  equipment: Truck,
  system: AlertCircle
};

const colorByType = {
  tender: 'bg-amber-500',
  payment: 'bg-green-500',
  order: 'bg-purple-500',
  project: 'bg-blue-500',
  equipment: 'bg-orange-500',
  system: 'bg-red-500'
};

function formatTimeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return 'Baru saja';
  if (seconds < 3600) return `${Math.floor(seconds / 60)} menit lalu`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)} jam lalu`;
  return `${Math.floor(seconds / 86400)} hari lalu`;
}

export function NotificationCenter() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const markAsRead = (id: number) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, isRead: true } : n)
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const deleteNotification = (id: number) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  return (
    <>
      <Button 
        variant="ghost" 
        size="icon" 
        className="relative"
        onClick={() => setIsOpen(!isOpen)}
        data-testid="button-notifications"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </Button>

      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setIsOpen(false)}
            data-testid="overlay-notifications"
          />
          <Card className="absolute right-0 top-full mt-2 w-80 sm:w-96 z-50 shadow-xl max-h-[70vh] overflow-hidden flex flex-col">
            <div className="p-4 border-b flex items-center justify-between bg-slate-50 dark:bg-slate-800">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-primary" />
                <h3 className="font-semibold">Notifikasi</h3>
                {unreadCount > 0 && (
                  <Badge variant="secondary" className="text-xs">{unreadCount} baru</Badge>
                )}
              </div>
              <div className="flex items-center gap-1">
                {unreadCount > 0 && (
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={markAllAsRead}
                    className="text-xs"
                    data-testid="button-mark-all-read"
                  >
                    <Check className="w-3 h-3 mr-1" />
                    Tandai dibaca
                  </Button>
                )}
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => setIsOpen(false)}
                  data-testid="button-close-notifications"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="overflow-y-auto flex-1">
              {notifications.length === 0 ? (
                <div className="p-8 text-center text-muted-foreground">
                  <Bell className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>Tidak ada notifikasi</p>
                </div>
              ) : (
                <div className="divide-y">
                  {notifications.map((notif) => {
                    const Icon = iconByType[notif.type];
                    const color = colorByType[notif.type];
                    
                    return (
                      <div 
                        key={notif.id}
                        className={`p-3 hover-elevate transition-colors ${
                          !notif.isRead ? 'bg-blue-50/50 dark:bg-blue-900/10' : ''
                        }`}
                        data-testid={`notification-${notif.id}`}
                      >
                        <div className="flex gap-3">
                          <div className={`w-10 h-10 rounded-full ${color} flex items-center justify-center flex-shrink-0`}>
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <p className="font-medium text-sm">{notif.title}</p>
                                <p className="text-sm text-muted-foreground line-clamp-2">{notif.message}</p>
                              </div>
                              {!notif.isRead && (
                                <div className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0 mt-2" />
                              )}
                            </div>
                            <div className="flex items-center justify-between mt-2">
                              <span className="text-xs text-muted-foreground flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {formatTimeAgo(notif.timestamp)}
                              </span>
                              <div className="flex gap-1">
                                {!notif.isRead && (
                                  <Button 
                                    variant="ghost" 
                                    size="icon" 
                                    className="h-6 w-6"
                                    onClick={() => markAsRead(notif.id)}
                                    data-testid={`button-mark-read-${notif.id}`}
                                  >
                                    <CheckCircle className="w-3 h-3" />
                                  </Button>
                                )}
                                <Button 
                                  variant="ghost" 
                                  size="icon" 
                                  className="h-6 w-6 text-muted-foreground"
                                  onClick={() => deleteNotification(notif.id)}
                                  data-testid={`button-delete-${notif.id}`}
                                >
                                  <Trash2 className="w-3 h-3" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </Card>
        </>
      )}
    </>
  );
}
