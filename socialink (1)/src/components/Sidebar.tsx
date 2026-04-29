import { NavLink, useNavigate } from 'react-router-dom';
import { 
  Home, 
  Compass, 
  Search, 
  PlusSquare, 
  MessageCircle, 
  Bell, 
  LogOut,
  User as UserIcon
} from 'lucide-react';
import { CURRENT_USER } from '../constants';
import { motion } from 'motion/react';

const navItems = [
  { icon: Home, label: 'Home', path: '/' },
  { icon: Compass, label: 'Explore', path: '/explore' },
  { icon: Search, label: 'Search', path: '/search' },
  { icon: PlusSquare, label: 'Create', path: '/create' },
  { icon: MessageCircle, label: 'Messages', path: '/messages' },
  { icon: Bell, label: 'Notifications', path: '/notifications' },
];

export default function Sidebar() {
  const navigate = useNavigate();

  return (
    <aside className="w-64 h-screen border-r border-gray-200 flex flex-col fixed left-0 top-0 bg-white z-50">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-xl">S</span>
        </div>
        <span className="font-bold text-xl text-gray-800">Socialink</span>
      </div>

      <nav className="flex-1 px-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `
              flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group
              ${isActive 
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-200' 
                : 'text-gray-600 hover:bg-purple-50 hover:text-purple-600'}
            `}
          >
            <item.icon size={24} className="flex-shrink-0" />
            <span className="font-medium text-[15px]">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-100 mb-4">
        <button 
          onClick={() => navigate('/profile')}
          className="flex items-center gap-3 w-full p-2 rounded-xl hover:bg-gray-50 transition-colors group text-left"
        >
          <img 
            src={CURRENT_USER.avatar} 
            alt={CURRENT_USER.name}
            className="w-10 h-10 rounded-full border border-gray-200"
            referrerPolicy="no-referrer"
          />
          <div className="flex-1 min-w-0">
            <p className="font-bold text-gray-900 text-sm truncate">{CURRENT_USER.name}</p>
            <p className="text-gray-500 text-xs truncate">{CURRENT_USER.username}</p>
          </div>
        </button>

        <button className="flex items-center gap-4 px-4 py-3 mt-2 w-full text-gray-600 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all duration-200">
          <LogOut size={24} />
          <span className="font-medium text-[15px]">Logout</span>
        </button>
      </div>
    </aside>
  );
}
