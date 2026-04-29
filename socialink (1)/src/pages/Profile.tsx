import { useState } from 'react';
import { Settings, Grid, List, Heart, Play, UserPlus, ChevronLeft } from 'lucide-react';
import { CURRENT_USER } from '../constants';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const [activeTab, setActiveTab] = useState<'posts' | 'feed' | 'likes' | 'media'>('posts');
  const navigate = useNavigate();

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-4 mb-4">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-600">
          <ChevronLeft size={24} />
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        {/* Header/Cover Placeholder */}
        <div className="h-32 bg-gradient-to-r from-purple-500 to-indigo-500" />
        
        <div className="px-8 pb-8 relative">
          <div className="flex justify-between items-end -mt-12 mb-6">
            <div className="relative">
              <img 
                src={CURRENT_USER.avatar} 
                alt={CURRENT_USER.name} 
                className="w-32 h-32 rounded-3xl border-8 border-white bg-white shadow-xl flex-shrink-0"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex gap-3 pb-2">
              <button 
                onClick={() => navigate('/profile/edit')}
                className="px-6 py-2.5 bg-gray-50 text-gray-700 rounded-xl font-bold text-sm hover:bg-gray-100 transition-all border border-gray-200"
              >
                Edit Profile
              </button>
              <button className="p-2.5 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-all shadow-lg shadow-purple-100">
                <Settings size={20} />
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">{CURRENT_USER.name}</h2>
              <p className="text-gray-500 font-medium">{CURRENT_USER.username}</p>
            </div>
            
            <p className="text-gray-600 leading-relaxed max-w-xl">
              {CURRENT_USER.bio || "No bio yet. Tell the world about yourself!"}
            </p>

            <div className="flex gap-8 pt-4">
              <div className="text-center">
                <p className="text-xl font-bold text-gray-900">{CURRENT_USER.postsCount}</p>
                <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider">Posts</p>
              </div>
              <div className="text-center">
                <p className="text-xl font-bold text-gray-900">{CURRENT_USER.followers}</p>
                <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider">Followers</p>
              </div>
              <div className="text-center">
                <p className="text-xl font-bold text-gray-900">{CURRENT_USER.following}</p>
                <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider">Following</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex border-t border-gray-100">
          {(['posts', 'feed', 'likes', 'media'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`
                flex-1 flex items-center justify-center gap-2 py-4 text-xs font-bold uppercase tracking-widest transition-all relative
                ${activeTab === tab ? 'text-purple-600' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'}
              `}
            >
              {tab === 'posts' && <Grid size={16} />}
              {tab === 'feed' && <List size={16} />}
              {tab === 'likes' && <Heart size={16} />}
              {tab === 'media' && <Play size={16} />}
              <span>{tab}</span>
              {activeTab === tab && (
                <span className="absolute bottom-0 left-0 right-0 h-1 bg-purple-600" />
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="text-center py-20 bg-white rounded-3xl border border-gray-50 shadow-sm space-y-4">
        <div className="relative inline-block">
          <div className="w-20 h-20 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-300 mx-auto">
            <UserPlus size={40} />
          </div>
        </div>
        <div>
          <p className="font-bold text-gray-900 text-lg">No posts yet</p>
          <p className="text-gray-500 text-sm max-w-xs mx-auto">When you share photos or videos, they'll appear here on your profile.</p>
        </div>
        <button 
          onClick={() => navigate('/create')}
          className="text-purple-600 font-bold text-sm hover:underline"
        >
          Share your first post
        </button>
      </div>
    </div>
  );
}
