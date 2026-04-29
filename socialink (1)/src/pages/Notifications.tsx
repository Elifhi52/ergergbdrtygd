import { Bell } from 'lucide-react';
import { MOCK_NOTIFICATIONS } from '../constants';

export default function Notifications() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-purple-100 rounded-lg text-purple-600">
          <Bell size={20} />
        </div>
        <h2 className="text-xl font-bold text-gray-900">Notifications</h2>
      </div>

      <div className="space-y-4">
        {MOCK_NOTIFICATIONS.length > 0 ? (
          MOCK_NOTIFICATIONS.map((notif) => (
            <div 
              key={notif.id}
              className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4 hover:border-purple-200 transition-all group cursor-pointer"
            >
              <img 
                src={notif.user.avatar} 
                alt={notif.user.name} 
                className="w-12 h-12 rounded-full border-2 border-white shadow-sm"
                referrerPolicy="no-referrer"
              />
              <div className="flex-1">
                <p className="text-gray-900 text-[15px]">
                  <span className="font-bold">{notif.user.name}</span>
                  <span className="text-gray-600"> started following you</span>
                </p>
                <p className="text-gray-400 text-xs mt-1">{notif.timestamp}</p>
              </div>
              <div className="w-2 h-2 bg-purple-500 rounded-full group-hover:scale-125 transition-transform" />
            </div>
          ))
        ) : (
          <div className="text-center py-20 text-gray-400 space-y-4 bg-white rounded-3xl border border-gray-50 shadow-sm">
            <Bell size={48} className="mx-auto grayscale opacity-50" />
            <p className="font-medium text-lg">All caught up!</p>
            <p className="text-sm">No new notifications for you right now.</p>
          </div>
        )}
      </div>
    </div>
  );
}
