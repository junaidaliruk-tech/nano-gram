'use client';

import { posts } from '@/lib/data';
import Image from 'next/image';
import { Search, Heart, MessageCircle, PlaySquare, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Post from '@/components/Post';

const CATEGORIES = ['IGTV', 'Shop', 'Travel', 'Architecture', 'Decor', 'Art', 'Food', 'Style', 'TV & Movies', 'Music'];

const INITIAL_HISTORY = [
  { id: '1', term: 'nature_photography' },
  { id: '2', term: 'tech_gadgets' },
  { id: '3', term: 'coding_setup' }
];

export default function Explore() {
  const [searchFocused, setSearchFocused] = useState(false);
  const [activePost, setActivePost] = useState<typeof posts[0] | null>(null);
  const [searchHistory, setSearchHistory] = useState(INITIAL_HISTORY);

  const removeHistoryItem = (id: string) => {
    setSearchHistory(prev => prev.filter(item => item.id !== id));
  };

  const clearHistory = () => {
    setSearchHistory([]);
  };

  return (
    <div className="md:pt-8 pb-20 w-full h-full relative">
      {/* Mobile Search & Categories */}
      <div className="md:hidden sticky top-0 bg-white dark:bg-black z-40 flex flex-col gap-2 pt-2 pb-2">
        <div className="px-4">
          <div className="bg-neutral-200 dark:bg-neutral-800 rounded-lg px-4 py-2 flex items-center gap-2">
            <Search className="w-4 h-4 text-neutral-500 dark:text-neutral-400" />
            <input 
              type="text" 
              placeholder="Search" 
              className="bg-transparent outline-none w-full text-sm"
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setTimeout(() => setSearchFocused(false), 200)}
            />
          </div>
        </div>
        
        {!searchFocused && (
          <div className="flex gap-2 overflow-x-auto no-scrollbar px-4 pb-1">
            <button className="flex items-center gap-1 border border-neutral-300 dark:border-neutral-700 rounded-lg px-4 py-1.5 text-sm font-semibold shrink-0 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors">
              <PlaySquare className="w-4 h-4" /> IGTV
            </button>
            <button className="flex items-center gap-1 border border-neutral-300 dark:border-neutral-700 rounded-lg px-4 py-1.5 text-sm font-semibold shrink-0 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors">
              <ShoppingBag className="w-4 h-4" /> Shop
            </button>
            {CATEGORIES.slice(2).map(cat => (
              <button key={cat} className="border border-neutral-300 dark:border-neutral-700 rounded-lg px-4 py-1.5 text-sm font-semibold shrink-0 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors">
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Search History Overlay */}
      {searchFocused && (
        <div className="absolute inset-0 top-14 bg-white dark:bg-black z-30 p-4 md:hidden">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold">Recent</h3>
            {searchHistory.length > 0 && (
              <button onClick={clearHistory} className="text-blue-500 text-sm font-semibold hover:text-blue-600 transition-colors">Clear All</button>
            )}
          </div>
          {searchHistory.length === 0 ? (
            <p className="text-neutral-500 text-center mt-10">No recent searches.</p>
          ) : (
            searchHistory.map(item => (
              <div key={item.id} className="flex items-center gap-3 mb-4 cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-900 p-2 rounded-lg transition-colors">
                <div className="w-12 h-12 rounded-full border border-neutral-200 dark:border-neutral-800 flex items-center justify-center shrink-0">
                  <Search className="w-6 h-6 text-neutral-500 dark:text-neutral-400" />
                </div>
                <div className="flex-1 font-semibold">{item.term}</div>
                <button 
                  onClick={(e) => { e.stopPropagation(); removeHistoryItem(item.id); }} 
                  className="text-neutral-500 p-2 hover:bg-neutral-200 dark:hover:bg-neutral-800 rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            ))
          )}
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-3 gap-1 md:gap-4 max-w-4xl mx-auto">
        {posts.map((post, i) => (
          <div 
            key={post.id} 
            onClick={() => setActivePost(post)}
            className={`relative group cursor-pointer ${i % 7 === 0 ? 'col-span-2 row-span-2 aspect-auto' : 'aspect-square'}`}
          >
            <Image src={post.images[0]} alt="Explore" fill className="object-cover" />
            {post.videoUrl && (
              <div className="absolute top-2 right-2 z-10">
                <PlaySquare className="w-5 h-5 text-white drop-shadow-md fill-white" />
              </div>
            )}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 text-white z-20">
              <div className="flex items-center gap-1 font-bold"><Heart className="w-5 h-5 fill-white" /> {post.likes}</div>
              <div className="flex items-center gap-1 font-bold"><MessageCircle className="w-5 h-5 fill-white" /> {post.comments.length}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Active Post Modal */}
      <AnimatePresence>
        {activePost && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 md:p-12" onClick={() => setActivePost(null)}>
            <button onClick={() => setActivePost(null)} className="absolute top-4 right-4 text-white z-50 hover:opacity-70 transition-opacity">
              <X className="w-8 h-8" />
            </button>
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-black w-full max-w-5xl h-full max-h-[90vh] rounded-xl overflow-hidden flex flex-col md:flex-row shadow-2xl relative"
              onClick={e => e.stopPropagation()}
            >
              {/* Image Side */}
              <div className="w-full md:w-3/5 h-[50vh] md:h-full bg-black relative flex items-center justify-center">
                {activePost.videoUrl ? (
                  <video 
                    src={activePost.videoUrl} 
                    className="object-contain w-full h-full"
                    controls
                    autoPlay
                    loop
                    muted
                    playsInline
                  />
                ) : (
                  <Image src={activePost.images[0]} alt="Post" fill className="object-contain" />
                )}
              </div>
              {/* Content Side */}
              <div className="w-full md:w-2/5 h-[40vh] md:h-full flex flex-col border-l border-neutral-200 dark:border-neutral-800 overflow-y-auto no-scrollbar">
                <div className="hidden md:block">
                  <Post post={activePost} hideImage={true} />
                </div>
                <div className="md:hidden p-4">
                  <p className="text-neutral-500 text-sm mb-4">View post details on desktop for the full experience.</p>
                  <button onClick={() => setActivePost(null)} className="w-full bg-neutral-200 dark:bg-neutral-800 font-semibold py-2 rounded-lg hover:bg-neutral-300 dark:hover:bg-neutral-700 transition-colors">Close</button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
