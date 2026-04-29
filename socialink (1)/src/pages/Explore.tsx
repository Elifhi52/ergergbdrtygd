import { TrendingUp } from 'lucide-react';
import { TRENDING_TAGS, MOCK_POSTS } from '../constants';

export default function Explore() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-purple-100 rounded-lg text-purple-600">
          <TrendingUp size={20} />
        </div>
        <h2 className="text-xl font-bold text-gray-900">Explore</h2>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4 flex items-center gap-2">
          <span className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
          Trending
        </h3>
        <div className="flex flex-wrap gap-2">
          {TRENDING_TAGS.map((tag) => (
            <button key={tag} className="px-4 py-2 bg-gray-50 text-gray-700 rounded-full text-sm font-medium hover:bg-purple-600 hover:text-white transition-all">
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {MOCK_POSTS.filter(p => p.image).map((post) => (
          <div key={post.id} className="relative group cursor-pointer aspect-square rounded-2xl overflow-hidden">
            <img 
              src={post.image} 
              alt="" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6 text-white font-bold">
              <div className="flex items-center gap-1">
                <span className="text-xl">❤️</span> {post.likes}
              </div>
              <div className="flex items-center gap-1">
                <span className="text-xl">💬</span> {post.commentsCount}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
