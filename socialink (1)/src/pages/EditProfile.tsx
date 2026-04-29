import { ChevronLeft, Camera, Save } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { CURRENT_USER } from '../constants';

export default function EditProfile() {
  const navigate = useNavigate();

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-600">
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-xl font-bold text-gray-900">Edit Profile</h2>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden p-8 space-y-10">
        <div className="flex flex-col items-center gap-6">
          <div className="relative group cursor-pointer">
            <img 
              src={CURRENT_USER.avatar} 
              alt="Profile" 
              className="w-32 h-32 rounded-3xl border-4 border-gray-50 shadow-lg group-hover:opacity-80 transition-opacity"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              <div className="bg-black/40 p-3 rounded-full text-white">
                <Camera size={24} />
              </div>
            </div>
            <p className="mt-3 text-sm font-bold text-purple-600 hover:underline text-center">Change Photo</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 ml-1">Username</label>
            <div className="relative group">
              <input 
                type="text" 
                defaultValue={CURRENT_USER.username}
                placeholder="Choose a username"
                className="w-full bg-gray-50 border border-transparent rounded-2xl p-4 outline-none focus:bg-white focus:border-purple-200 focus:ring-4 focus:ring-purple-50 transition-all font-medium text-gray-800"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 ml-1">Bio</label>
            <div className="relative group">
              <textarea 
                placeholder="Tell us about yourself..."
                className="w-full bg-gray-50 border border-transparent rounded-2xl p-4 outline-none focus:bg-white focus:border-purple-200 focus:ring-4 focus:ring-purple-50 transition-all font-medium text-gray-800 min-h-[160px] resize-none"
              />
              <div className="absolute bottom-4 right-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                0 / 200
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6">
          <button className="w-full bg-purple-600 text-white font-extrabold py-5 rounded-2xl hover:bg-purple-700 transition-all flex items-center justify-center gap-3 shadow-xl shadow-purple-100 hover:shadow-purple-200 active:scale-95 transform">
            <Save size={20} />
            Save Profile
          </button>
        </div>
      </div>
    </div>
  );
}
