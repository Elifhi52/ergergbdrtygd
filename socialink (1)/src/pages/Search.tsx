import { Search as SearchIcon } from 'lucide-react';

export default function Search() {
  return (
    <div className="max-w-2xl mx-auto space-y-12 py-8">
      <div className="relative group">
        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-purple-600 transition-colors" size={20} />
        <input 
          type="text"
          placeholder="Search posts, people, hashtags..."
          className="w-full bg-white border border-gray-100 rounded-2xl py-4 pl-12 pr-4 shadow-sm outline-none focus:ring-2 focus:ring-purple-100 focus:border-purple-200 transition-all text-gray-800"
        />
      </div>

      <div className="text-center space-y-4 py-12">
        <div className="w-20 h-20 bg-purple-50 rounded-full flex items-center justify-center mx-auto mb-6 text-purple-600">
          <SearchIcon size={40} strokeWidth={1.5} />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Search Socialink</h2>
        <p className="text-gray-500 max-w-sm mx-auto leading-relaxed">
          Find posts, people, and hashtags you're interested in. Start typing to see results.
        </p>
      </div>
    </div>
  );
}
