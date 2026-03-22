'use client';

import { posts } from '@/lib/data';
import { Heart, MessageCircle, Send, MoreVertical, Music, VolumeX, Volume2, Play, Bookmark } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

function ReelItem({ 
  post, 
  isActive, 
  isMuted, 
  toggleMute,
  likedReels,
  handleLike,
  savedReels,
  handleSave,
  following,
  handleFollow,
  handleShare,
  handleOptions,
  setShowToast
}: any) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (isActive) {
      if (videoRef.current) {
        videoRef.current.currentTime = 0;
        const playPromise = videoRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch(e => {
            console.log("Autoplay prevented", e);
          });
        }
      }
    } else {
      if (videoRef.current) {
        videoRef.current.pause();
      }
    }
  }, [isActive]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
    }
    setIsPlaying(!isPlaying);
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const current = videoRef.current.currentTime;
      const total = videoRef.current.duration;
      setProgress((current / total) * 100);
    }
  };

  const isLiked = likedReels[post.id] || false;
  const isSaved = savedReels[post.id] || false;
  const isFollowing = following[post.user.id] || false;

  return (
    <div className="h-full w-full snap-start relative flex justify-center items-center">
      <div 
        className="relative w-full max-w-md h-full md:h-[90%] md:rounded-xl overflow-hidden bg-neutral-900 cursor-pointer"
        onClick={togglePlay}
      >
        {post.videoUrl ? (
          <video
            ref={videoRef}
            src={post.videoUrl}
            className="object-cover w-full h-full"
            loop
            muted={isMuted}
            playsInline
            onTimeUpdate={handleTimeUpdate}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
          />
        ) : (
          <Image src={post.images[0]} alt="Reel" fill className="object-cover" />
        )}
        
        {/* Play/Pause Overlay */}
        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 z-10">
            <Play className="w-20 h-20 fill-white text-white opacity-80" />
          </div>
        )}

        {/* Mute Toggle */}
        <button 
          onClick={(e) => { e.stopPropagation(); toggleMute(); }}
          className="absolute top-4 right-4 z-20 bg-black/40 p-2 rounded-full hover:bg-black/60 transition-colors"
        >
          {isMuted ? <VolumeX className="w-5 h-5 text-white" /> : <Volume2 className="w-5 h-5 text-white" />}
        </button>

        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80 z-0" />
        
        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-4 flex items-end justify-between z-20">
          <div className="flex-1 mr-4">
            <div className="flex items-center gap-2 mb-3">
              <Link href={`/${post.user.username}`} className="w-8 h-8 rounded-full overflow-hidden relative border border-white/20 hover:opacity-70">
                <Image src={post.user.avatarUrl} alt={post.user.username} fill className="object-cover" />
              </Link>
              <Link href={`/${post.user.username}`} className="font-bold text-sm text-white hover:underline">{post.user.username}</Link>
              {!isFollowing && (
                <button 
                  onClick={(e) => handleFollow(e, post.user.id)}
                  className="border border-white/40 px-2 py-1 rounded-lg text-xs font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  Follow
                </button>
              )}
            </div>
            <p className="text-sm line-clamp-2 mb-2 text-white">{post.caption}</p>
            <div className="flex items-center gap-2 text-xs bg-white/20 w-fit px-3 py-1 rounded-full text-white cursor-pointer hover:bg-white/30 transition-colors">
              <Music className="w-3 h-3" />
              <span>Original Audio - {post.user.username}</span>
            </div>
          </div>
          
          {/* Actions */}
          <div className="flex flex-col items-center gap-5 pb-4">
            <button onClick={(e) => handleLike(e, post.id)} className="flex flex-col items-center gap-1 text-white group">
              <Heart className={`w-7 h-7 transition-transform group-hover:scale-110 ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
              <span className="text-xs font-semibold">{post.likes + (isLiked ? 1 : 0)}</span>
            </button>
            <button onClick={(e) => { e.stopPropagation(); setShowToast('Comments opened'); setTimeout(() => setShowToast(null), 3000); }} className="flex flex-col items-center gap-1 text-white group">
              <MessageCircle className="w-7 h-7 transition-transform group-hover:scale-110" />
              <span className="text-xs font-semibold">{post.comments.length}</span>
            </button>
            <button onClick={handleShare} className="flex flex-col items-center gap-1 text-white group">
              <Send className="w-7 h-7 transition-transform group-hover:scale-110" />
            </button>
            <button onClick={(e) => handleSave(e, post.id)} className="flex flex-col items-center gap-1 text-white group">
              <Bookmark className={`w-7 h-7 transition-transform group-hover:scale-110 ${isSaved ? 'fill-white text-white' : ''}`} />
            </button>
            <button onClick={handleOptions} className="flex flex-col items-center gap-1 text-white group">
              <MoreVertical className="w-7 h-7 transition-transform group-hover:scale-110" />
            </button>
            
            {/* Spinning Record */}
            <motion.div 
              animate={{ rotate: isPlaying ? 360 : 0 }}
              transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
              className="w-8 h-8 rounded-md overflow-hidden relative border-2 border-white mt-2 cursor-pointer hover:scale-105 transition-transform"
            >
              <Image src={post.user.avatarUrl} alt="Audio" fill className="object-cover" />
            </motion.div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/30 z-30">
          <div className="h-full bg-white transition-all duration-100 ease-linear" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
}

export default function Reels() {
  const [activeId, setActiveId] = useState<string | null>(posts[0].id);
  const [isMuted, setIsMuted] = useState(true); // Start muted for autoplay policies
  
  const containerRef = useRef<HTMLDivElement>(null);

  // Interactive states
  const [likedReels, setLikedReels] = useState<Record<string, boolean>>({});
  const [savedReels, setSavedReels] = useState<Record<string, boolean>>({});
  const [following, setFollowing] = useState<Record<string, boolean>>({});
  const [showToast, setShowToast] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.getAttribute('data-id'));
          }
        });
      },
      {
        root: containerRef.current,
        threshold: 0.6, // Trigger when 60% of the reel is visible
      }
    );

    const elements = document.querySelectorAll('.reel-container');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleLike = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setLikedReels(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSave = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const isSaved = !savedReels[id];
    setSavedReels(prev => ({ ...prev, [id]: isSaved }));
    if (isSaved) {
      setShowToast('Saved to collection');
      setTimeout(() => setShowToast(null), 3000);
    }
  };

  const handleFollow = (e: React.MouseEvent, userId: string) => {
    e.stopPropagation();
    setFollowing(prev => ({ ...prev, [userId]: !prev[userId] }));
  };

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowToast('Link copied to clipboard');
    setTimeout(() => setShowToast(null), 3000);
  };

  const handleOptions = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowToast('Options menu opened');
    setTimeout(() => setShowToast(null), 3000);
  };

  return (
    <div ref={containerRef} className="h-[100dvh] md:h-screen overflow-y-scroll snap-y snap-mandatory no-scrollbar bg-black pb-12 md:pb-0">
      {posts.map(post => (
        <div key={post.id} data-id={post.id} className="reel-container h-full w-full snap-start">
          <ReelItem
            post={post}
            isActive={activeId === post.id}
            isMuted={isMuted}
            toggleMute={() => setIsMuted(!isMuted)}
            likedReels={likedReels}
            handleLike={handleLike}
            savedReels={savedReels}
            handleSave={handleSave}
            following={following}
            handleFollow={handleFollow}
            handleShare={handleShare}
            handleOptions={handleOptions}
            setShowToast={setShowToast}
          />
        </div>
      ))}

      {/* Global Toast */}
      <AnimatePresence>
        {showToast && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-20 left-1/2 -translate-x-1/2 bg-neutral-900 text-white px-4 py-3 rounded-lg flex items-center gap-3 z-50 shadow-xl whitespace-nowrap"
          >
            <span className="text-sm font-semibold">{showToast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
