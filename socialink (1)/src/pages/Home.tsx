import { Sparkles, Send } from 'lucide-react';
import { MOCK_POSTS, CURRENT_USER } from '../constants';
import Post from '../components/Post';

export default function Home() {
  return (
    <div className="animate-in fade-in duration-500">
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm mb-8">
        <div className="flex gap-4 items-start">
          <img 
            src={CURRENT_USER.avatar} 
            alt="My Profile" 
            className="w-10 h-10 rounded-full border border-gray-100 flex-shrink-0"
            referrerPolicy="no-referrer"
          />
          <div className="flex-1 space-y-4">
            <textarea 
              placeholder="What's on your mind?"
              className="w-full bg-gray-50 rounded-xl p-4 text-[15px] border-none focus:ring-2 focus:ring-purple-200 resize-none min-h-[100px] outline-none transition-all"
            />
            <div className="flex justify-end pt-2">
              <button className="bg-purple-600 text-white px-6 py-2 rounded-xl font-semibold text-sm hover:bg-purple-700 transition-all flex items-center gap-2 shadow-lg shadow-purple-100">
                <Send size={16} />
                Publish Post
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 bg-purple-100 rounded-lg text-purple-600">
          <Sparkles size={20} />
        </div>
        <h2 className="text-xl font-bold text-gray-900">Your Feed</h2>
      </div>

      <div className="space-y-6">
        {MOCK_POSTS.map((post) => (
          <Post key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
