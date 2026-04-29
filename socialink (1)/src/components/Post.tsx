import { Post as PostType } from '../types';
import { Heart, MessageCircle, Share2, MoreHorizontal } from 'lucide-react';
import { motion } from 'motion/react';

interface PostProps {
  post: PostType;
}

export default function Post({ post }: PostProps) {
  return (
    <article className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-6 transition-all hover:shadow-md">
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <img 
              src={post.author.avatar} 
              alt={post.author.name}
              className="w-10 h-10 rounded-full border border-gray-100"
              referrerPolicy="no-referrer"
            />
            <div>
              <h3 className="font-bold text-gray-900 text-sm">{post.author.name}</h3>
              <p className="text-gray-500 text-xs">{post.timestamp}</p>
            </div>
          </div>
          <button className="text-gray-400 hover:text-gray-600">
            <MoreHorizontal size={20} />
          </button>
        </div>

        <div className="space-y-4">
          <p className="text-gray-800 text-[15px] leading-relaxed">
            {post.content}
          </p>

          {post.image && (
            <div className="rounded-xl overflow-hidden bg-gray-50">
              <img 
                src={post.image} 
                alt="Post content" 
                className="w-full h-auto object-cover max-h-[500px]"
                referrerPolicy="no-referrer"
              />
            </div>
          )}

          {post.video && (
            <div className="rounded-xl overflow-hidden bg-black aspect-video">
              <video 
                src={post.video} 
                controls 
                className="w-full h-full"
              />
            </div>
          )}
        </div>

        <div className="flex items-center gap-6 mt-6 pt-4 border-t border-gray-50">
          <button className="flex items-center gap-2 text-gray-500 hover:text-purple-600 transition-colors group">
            <div className="p-2 rounded-lg group-hover:bg-purple-50 transition-colors">
              <Heart size={20} />
            </div>
            <span className="text-sm font-medium">{post.likes}</span>
          </button>
          
          <button className="flex items-center gap-2 text-gray-500 hover:text-blue-600 transition-colors group">
            <div className="p-2 rounded-lg group-hover:bg-blue-50 transition-colors">
              <MessageCircle size={20} />
            </div>
            <span className="text-sm font-medium">{post.commentsCount}</span>
          </button>

          <button className="flex items-center gap-2 text-gray-500 hover:text-green-600 transition-colors group">
            <div className="p-2 rounded-lg group-hover:bg-green-50 transition-colors">
              <Share2 size={20} />
            </div>
          </button>
        </div>
      </div>
    </article>
  );
}
