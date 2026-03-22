'use client';

import { stories, users } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, MoreHorizontal, Heart, Send } from 'lucide-react';

export default function Stories() {
  const [activeStoryIdx, setActiveStoryIdx] = useState<number | null>(null);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  
  // Interactive states
  const [likedStories, setLikedStories] = useState<Record<string, boolean>>({});
  const [replyText, setReplyText] = useState('');
  const [showToast, setShowToast] = useState<string | null>(null);
  
  const activeStory = activeStoryIdx !== null ? stories[activeStoryIdx] : null;

  useEffect(() => {
    if (activeStoryIdx === null || isPaused) return;

    const duration = activeStory?.items[0].duration || 5000;
    const interval = 50; // Update every 50ms
    const step = (interval / duration) * 100;

    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev + step >= 100) {
          // Move to next story or close
          if (activeStoryIdx < stories.length - 1) {
            setActiveStoryIdx(activeStoryIdx + 1);
            return 0;
          } else {
            setActiveStoryIdx(null);
            return 0;
          }
        }
        return prev + step;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [activeStoryIdx, isPaused, activeStory]);

  const handleNext = () => {
    if (activeStoryIdx !== null && activeStoryIdx < stories.length - 1) {
      setActiveStoryIdx(activeStoryIdx + 1);
      setProgress(0);
    } else {
      setActiveStoryIdx(null);
    }
  };

  const handlePrev = () => {
    if (activeStoryIdx !== null && activeStoryIdx > 0) {
      setActiveStoryIdx(activeStoryIdx - 1);
      setProgress(0);
    }
  };

  const handleLike = (e: React.MouseEvent, storyId: string) => {
    e.stopPropagation();
    setLikedStories(prev => ({ ...prev, [storyId]: !prev[storyId] }));
  };

  const handleSendReply = (e: React.KeyboardEvent | React.MouseEvent) => {
    if ('key' in e && e.key !== 'Enter') return;
    if (!replyText.trim()) return;
    
    e.stopPropagation();
    setShowToast(`Reply sent to ${activeStory?.user.username}`);
    setReplyText('');
    setTimeout(() => setShowToast(null), 3000);
  };

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowToast('Story shared');
    setTimeout(() => setShowToast(null), 3000);
  };

  const handleOptions = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowToast('Options menu opened');
    setTimeout(() => setShowToast(null), 3000);
  };

  const handleAddStory = () => {
    setShowToast('Opening camera to add story...');
    setTimeout(() => setShowToast(null), 3000);
  };

  return (
    <>
      <div className="flex gap-4 overflow-x-auto no-scrollbar px-4 py-2 border-b border-neutral-800 md:border-none md:mb-4">
        {/* Current User Story */}
        <div onClick={handleAddStory} className="flex flex-col items-center gap-1 shrink-0 cursor-pointer">
          <div className="w-16 h-16 rounded-full relative">
            <Image src={users[0].avatarUrl} alt="Your story" fill className="object-cover rounded-full" />
            <div className="absolute bottom-0 right-0 bg-blue-500 rounded-full border-2 border-black w-5 h-5 flex items-center justify-center">
              <span className="text-white text-lg leading-none mb-0.5">+</span>
            </div>
          </div>
          <span className="text-xs text-neutral-400">Your story</span>
        </div>

        {/* Other Users */}
        {stories.map((story, idx) => (
          <div key={story.id} onClick={() => { setActiveStoryIdx(idx); setProgress(0); }} className="flex flex-col items-center gap-1 shrink-0 cursor-pointer">
            <div className={`w-16 h-16 rounded-full p-[2px] ${story.isCloseFriend ? 'bg-green-500' : 'bg-gradient-to-tr from-yellow-400 via-red-500 to-fuchsia-600'}`}>
              <div className="w-full h-full rounded-full overflow-hidden relative border-2 border-black">
                <Image src={story.user.avatarUrl} alt={story.user.username} fill className="object-cover" />
              </div>
            </div>
            <span className="text-xs truncate w-16 text-center">{story.user.username}</span>
          </div>
        ))}
      </div>

      {/* Story Viewer Modal */}
      <AnimatePresence>
        {activeStoryIdx !== null && activeStory && (
          <div className="fixed inset-0 z-[200] bg-black flex items-center justify-center">
            {/* Desktop Close Button */}
            <button onClick={() => setActiveStoryIdx(null)} className="absolute top-4 right-4 text-white z-50 hidden md:block hover:opacity-70 transition-opacity">
              <X className="w-8 h-8" />
            </button>

            {/* Desktop Nav Buttons */}
            {activeStoryIdx > 0 && (
              <button onClick={handlePrev} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 p-2 rounded-full hidden md:block z-50 hover:bg-white/40 transition-colors">
                <ChevronLeft className="w-6 h-6 text-white" />
              </button>
            )}
            {activeStoryIdx < stories.length - 1 && (
              <button onClick={handleNext} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 p-2 rounded-full hidden md:block z-50 hover:bg-white/40 transition-colors">
                <ChevronRight className="w-6 h-6 text-white" />
              </button>
            )}

            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full h-full md:w-[400px] md:h-[90vh] md:rounded-xl overflow-hidden bg-neutral-900"
              onMouseDown={() => setIsPaused(true)}
              onMouseUp={() => setIsPaused(false)}
              onTouchStart={() => setIsPaused(true)}
              onTouchEnd={() => setIsPaused(false)}
            >
              {/* Progress Bar */}
              <div className="absolute top-0 left-0 right-0 flex gap-1 p-2 z-20">
                <div className="h-0.5 bg-white/30 flex-1 rounded-full overflow-hidden">
                  <div className="h-full bg-white" style={{ width: `${progress}%` }} />
                </div>
              </div>

              {/* Header */}
              <div className="absolute top-4 left-0 right-0 p-2 flex items-center justify-between z-20">
                <div className="flex items-center gap-2">
                  <Link href={`/${activeStory.user.username}`} className="w-8 h-8 rounded-full overflow-hidden relative border border-white/20 hover:opacity-70">
                    <Image src={activeStory.user.avatarUrl} alt={activeStory.user.username} fill className="object-cover" />
                  </Link>
                  <Link href={`/${activeStory.user.username}`} className="font-semibold text-sm text-white drop-shadow-md hover:underline">{activeStory.user.username}</Link>
                  <span className="text-white/80 text-xs drop-shadow-md">2h</span>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={handleOptions} className="hover:opacity-70 transition-opacity"><MoreHorizontal className="w-6 h-6 text-white drop-shadow-md" /></button>
                  <button onClick={() => setActiveStoryIdx(null)} className="md:hidden hover:opacity-70 transition-opacity"><X className="w-6 h-6 text-white drop-shadow-md" /></button>
                </div>
              </div>

              {/* Image */}
              <Image src={activeStory.items[0].url} alt="Story" fill className="object-cover" />

              {/* Tap Zones */}
              <div className="absolute inset-0 flex z-10">
                <div className="w-1/3 h-full cursor-pointer" onClick={handlePrev} />
                <div className="w-2/3 h-full cursor-pointer" onClick={handleNext} />
              </div>

              {/* Footer */}
              <div className="absolute bottom-0 left-0 right-0 p-4 flex items-center gap-4 z-20 bg-gradient-to-t from-black/80 to-transparent">
                <div className="flex-1 border border-white/40 rounded-full px-4 py-2 flex items-center bg-black/20 backdrop-blur-sm">
                  <input 
                    type="text" 
                    placeholder={`Reply to ${activeStory.user.username}...`} 
                    className="bg-transparent text-sm text-white outline-none w-full placeholder-white/80"
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    onKeyDown={handleSendReply}
                    onFocus={() => setIsPaused(true)}
                    onBlur={() => setIsPaused(false)}
                  />
                  {replyText && (
                    <button onClick={handleSendReply} className="text-white font-semibold text-sm ml-2 hover:opacity-70 transition-opacity">Send</button>
                  )}
                </div>
                <button onClick={(e) => handleLike(e, activeStory.id)} className="hover:scale-110 transition-transform">
                  <Heart className={`w-7 h-7 drop-shadow-md ${likedStories[activeStory.id] ? 'fill-red-500 text-red-500' : 'text-white'}`} />
                </button>
                <button onClick={handleShare} className="hover:scale-110 transition-transform">
                  <Send className="w-7 h-7 text-white drop-shadow-md" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Global Toast */}
      <AnimatePresence>
        {showToast && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-20 left-1/2 -translate-x-1/2 bg-neutral-900 text-white px-4 py-3 rounded-lg flex items-center gap-3 z-[300] shadow-xl whitespace-nowrap"
          >
            <span className="text-sm font-semibold">{showToast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
