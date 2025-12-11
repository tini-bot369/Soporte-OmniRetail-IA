
import React from 'react';
import { Bell, CheckCircle, Info, AlertCircle, MessageSquare } from 'lucide-react';
import { Notification } from '../types';

interface NotificationsPanelProps {
  notifications: Notification[];
}

const NotificationsPanel: React.FC<NotificationsPanelProps> = ({ notifications }) => {
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('es-PE', {
      hour: '2-digit',
      minute: '2-digit',
      day: 'numeric',
      month: 'short'
    }).format(date);
  };

  return (
    <div className="h-full bg-white border-l border-slate-200 p-6 overflow-y-auto custom-scrollbar">
      <div className="flex items-center gap-2 mb-6 text-slate-800">
        <Bell className="w-5 h-5 text-blue-600" />
        <h2 className="font-bold text-lg">Mis Notificaciones</h2>
      </div>

      {notifications.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-64 text-slate-400 border-2 border-dashed border-slate-100 rounded-xl">
          <Bell className="w-10 h-10 mb-3 opacity-30" />
          <p className="text-sm font-medium">No tienes nuevas notificaciones</p>
        </div>
      ) : (
        <div className="space-y-4">
          {notifications.map((notif) => (
            <div key={notif.id} className="bg-white border border-slate-100 shadow-sm rounded-xl p-4 hover:shadow-md transition-all relative overflow-hidden group">
              <div className={`absolute left-0 top-0 bottom-0 w-1 ${
                notif.type === 'success' ? 'bg-emerald-500' : 
                notif.type === 'warning' ? 'bg-orange-500' : 'bg-blue-500'
              }`}></div>
              
              <div className="flex items-start gap-3 mb-2">
                <div className={`mt-0.5 flex-shrink-0 ${
                  notif.type === 'success' ? 'text-emerald-500' : 
                  notif.type === 'warning' ? 'text-orange-500' : 'text-blue-500'
                }`}>
                   {notif.type === 'success' && <CheckCircle size={18} />}
                   {notif.type === 'warning' && <AlertCircle size={18} />}
                   {notif.type === 'info' && <Info size={18} />}
                </div>
                <div className="flex-1">
                   <h4 className="font-bold text-slate-800 text-sm">{notif.title}</h4>
                   <p className="text-xs text-slate-500 mt-1 leading-relaxed">{notif.message}</p>
                </div>
              </div>
              
              <div className="flex justify-end items-center gap-2 mt-2 pt-2 border-t border-slate-50">
                 <span className="text-[10px] text-slate-400 font-medium">{formatDate(notif.date)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default NotificationsPanel;
