import { useState } from 'react';
import { MessageSquare, Plus, Search, X, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CURRENT_USER } from '../constants';

export default function Messages() {
  const [showNewGroupModal, setShowNewGroupModal] = useState(false);

  return (
    <div className="h-[calc(100vh-80px)] flex bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Sidebar - Conversations */}
      <div className="w-80 border-r border-gray-100 flex flex-col">
        <div className="p-4 flex items-center justify-between border-b border-gray-50">
          <h2 className="text-xl font-bold text-gray-900">Messages</h2>
          <button 
            onClick={() => setShowNewGroupModal(true)}
            className="p-2 hover:bg-purple-50 text-purple-600 rounded-lg transition-colors border border-purple-50"
          >
            <Plus size={20} />
          </button>
        </div>
        
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4">
          <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-gray-400">
            <MessageSquare size={32} />
          </div>
          <p className="font-semibold text-gray-900">No messages yet</p>
          <p className="text-xs text-gray-500 leading-relaxed">
            Visit a profile to start a DM, or create a group chat.
          </p>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col items-center justify-center p-12 text-center bg-gray-50/30">
        <div className="max-w-xs space-y-6">
          <div className="w-24 h-24 bg-purple-50 rounded-full flex items-center justify-center mx-auto text-purple-600">
            <MessageSquare size={48} strokeWidth={1} />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-gray-900">Select a conversation</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              Go to a profile and tap "Message" for a DM or create a group chat below.
            </p>
          </div>
          <button 
            onClick={() => setShowNewGroupModal(true)}
            className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 rounded-xl font-semibold text-sm hover:border-purple-300 hover:text-purple-600 transition-all mx-auto shadow-sm"
          >
            <Users size={18} />
            Create a group chat
          </button>
        </div>
      </div>

      {/* New Group Modal */}
      <AnimatePresence>
        {showNewGroupModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowNewGroupModal(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white w-full max-w-md rounded-3xl shadow-2xl relative overflow-hidden"
            >
              <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                <h3 className="text-lg font-bold">New Group Chat</h3>
                <button onClick={() => setShowNewGroupModal(false)} className="p-2 hover:bg-gray-100 rounded-full text-gray-400">
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 space-y-6">
                <div>
                  <input 
                    type="text" 
                    placeholder="Group name..." 
                    className="w-full bg-gray-50 border-none rounded-xl p-4 outline-none focus:ring-2 focus:ring-purple-200 transition-all font-medium"
                  />
                </div>

                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input 
                    type="text" 
                    placeholder="Search people..." 
                    className="w-full bg-gray-50 border-none rounded-xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-purple-200 transition-all"
                  />
                </div>

                <div className="py-8 text-center text-gray-400 space-y-2">
                  <p className="text-sm">No users found</p>
                </div>

                <button 
                  disabled 
                  className="w-full bg-purple-600/50 text-white font-bold py-4 rounded-2xl cursor-not-allowed transition-all shadow-lg shadow-purple-100"
                >
                  Create Group — select at least 2
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
