import { useState } from 'react';
import { Type, Image, Video, Send, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Create() {
  const [activeTab, setActiveTab] = useState<'text' | 'photo' | 'video'>('text');
  const navigate = useNavigate();

  return (
    <div className="max-w-xl mx-auto py-4">
      <div className="flex items-center gap-4 mb-8">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-600"
        >
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-xl font-bold text-gray-900">Create Post</h2>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden">
        <div className="flex border-b border-gray-50 flex-col sm:flex-row">
          {(['text', 'photo', 'video'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`
                flex-1 flex items-center justify-center gap-2 py-5 text-sm font-semibold transition-all relative
                ${activeTab === tab ? 'text-purple-600' : 'text-gray-400 hover:text-gray-600'}
              `}
            >
              {tab === 'text' && <Type size={18} />}
              {tab === 'photo' && <Image size={18} />}
              {tab === 'video' && <Video size={18} />}
              <span className="capitalize">{tab}</span>
              {activeTab === tab && (
                <span className="absolute bottom-0 left-4 right-4 h-1 bg-purple-600 rounded-t-full" />
              )}
            </button>
          ))}
        </div>

        <div className="p-8">
          <textarea
            placeholder={activeTab === 'text' ? "What's on your mind?" : "Write a caption..."}
            className="w-full text-lg text-gray-800 placeholder-gray-300 resize-none outline-none min-h-[200px]"
          />

          {(activeTab === 'photo' || activeTab === 'video') && (
            <div className="mt-6 border-2 border-dashed border-gray-200 rounded-2xl p-12 text-center group hover:border-purple-300 transition-colors cursor-pointer">
              <div className="w-16 h-16 bg-purple-50 rounded-full flex items-center justify-center mx-auto mb-4 text-purple-600 group-hover:scale-110 transition-transform">
                {activeTab === 'photo' ? <Image size={32} /> : <Video size={32} />}
              </div>
              <p className="text-sm font-semibold text-gray-900">Click to upload {activeTab}</p>
              <p className="text-xs text-gray-500 mt-1">or drag and drop here</p>
            </div>
          )}

          <div className="mt-10 flex justify-end">
            <button className="bg-purple-600 text-white px-10 py-4 rounded-2xl font-bold text-base hover:bg-purple-700 transition-all flex items-center gap-3 shadow-xl shadow-purple-100 active:scale-95 transform">
              <Send size={20} />
              Publish Post
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
