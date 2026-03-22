'use client';

import Link from 'next/link';
import { Post as PostType } from '@/lib/types';
import Image from 'next/image';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, ChevronLeft, ChevronRight, X, Link as LinkIcon, AlertCircle, UserMinus, CheckCircle, PlusSquare, VolumeX, Volume2 } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Post({ post, hideImage = false }: { post: PostType, hideImage?: boolean }) {
  const [isLiked, setIsLiked] = useState(post.isLiked || false);
  const [likes, setLikes] = useState(post.likes);
  const [isSaved, setIsSaved] = useState(post.isSaved || false);
  const [showHeart, setShowHeart] = useState(false);
  const [currentImageIdx, setCurrentImageIdx] = useState(0);
  const [isTranslated, setIsTranslated] = useState(false);
  const [isFollowing, setIsFollowing] = useState(true);
  
  // Modals & Toasts state
  const [showOptions, setShowOptions] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [showSaveToast, setShowSaveToast] = useState(false);
  const [showCopyToast, setShowCopyToast] = useState(false);
  const [commentInput, setCommentInput] = useState('');
  const [comments, setComments] = useState(post.comments);
  
  // Video state
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!post.videoUrl || hideImage) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            videoRef.current?.play().catch(() => {});
          } else {
            videoRef.current?.pause();
          }
        });
      },
      { threshold: 0.6 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [post.videoUrl, hideImage]);

  const handleAddComment = () => {
    if (!commentInput.trim()) return;
    const newComment = {
      id: `new-${Date.now()}`,
      user: {
        id: 'current-user',
        username: 'junaid.ali',
        avatarUrl: 'https://picsum.photos/seed/junaid/150/150',
        fullName: 'Junaid Ali',
        isVerified: true
      },
      text: commentInput.trim(),
      likes: 0,
      createdAt: 'Just now'
    };
    setComments([newComment, ...comments]);
    setCommentInput('');
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(prev => isLiked ? prev - 1 : prev + 1);
  };

  const handleDoubleTap = () => {
    if (!isLiked) {
      setIsLiked(true);
      setLikes(prev => prev + 1);
    }
    setShowHeart(true);
    setTimeout(() => setShowHeart(false), 1000);
  };

  const handleSave = () => {
    const newSavedState = !isSaved;
    setIsSaved(newSavedState);
    if (newSavedState) {
      setShowSaveToast(true);
      setTimeout(() => setShowSaveToast(false), 3000);
    }
  };

  const handleCopyLink = () => {
    setShowOptions(false);
    setShowCopyToast(true);
    setTimeout(() => setShowCopyToast(false), 3000);
  };

  const scrollCarousel = (dir: 'left' | 'right') => {
    if (carouselRef.current) {
      const width = carouselRef.current.clientWidth;
      carouselRef.current.scrollBy({ left: dir === 'left' ? -width : width, behavior: 'smooth' });
    }
  };

  const handleScroll = () => {
    if (carouselRef.current) {
      const idx = Math.round(carouselRef.current.scrollLeft / carouselRef.current.clientWidth);
      setCurrentImageIdx(idx);
    }
  };

  return (
    <div ref={containerRef} className={`border-b border-neutral-200 dark:border-neutral-800 pb-4 md:border md:rounded-lg md:bg-white md:dark:bg-black md:pb-0 md:mb-4 relative ${hideImage ? 'border-none md:border-none' : ''}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-3">
        <div className="flex items-center gap-3">
          <Link href={`/${post.user.username}`} className={`w-8 h-8 rounded-full p-[2px] ${post.user.hasStory ? (post.user.isCloseFriend ? 'bg-green-500' : 'bg-gradient-to-tr from-yellow-400 via-red-500 to-fuchsia-600') : ''}`}>
            <div className="w-full h-full rounded-full overflow-hidden relative border-2 border-white dark:border-black">
              <Image src={post.user.avatarUrl} alt={post.user.username} fill className="object-cover" />
            </div>
          </Link>
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              <Link href={`/${post.user.username}`} className="font-semibold text-sm hover:opacity-70">{post.user.username}</Link>
              {post.user.isVerified && <CheckCircle className="w-3 h-3 text-blue-500" />}
              <span className="text-neutral-500 text-sm">• {post.createdAt.split(' ')[0]}</span>
              {!isFollowing && (
                <>
                  <span className="text-neutral-500 text-sm">•</span>
                  <button onClick={() => setIsFollowing(true)} className="text-blue-500 text-sm font-semibold hover:text-blue-600">Follow</button>
                </>
              )}
            </div>
            {post.location && <span className="text-xs text-neutral-500 dark:text-neutral-400">{post.location}</span>}
          </div>
        </div>
        <button onClick={() => setShowOptions(true)} className="hover:opacity-70">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      {/* Image/Video Carousel */}
      {!hideImage && (
        <div className="relative aspect-square md:aspect-[4/5] w-full bg-neutral-100 dark:bg-neutral-900 group">
          <div 
            ref={carouselRef}
            className="flex w-full h-full overflow-x-auto snap-x snap-mandatory no-scrollbar"
            onScroll={handleScroll}
            onDoubleClick={handleDoubleTap}
          >
            {post.videoUrl ? (
              <div className="w-full h-full shrink-0 snap-center relative cursor-pointer select-none flex items-center justify-center bg-black">
                <video 
                  ref={videoRef}
                  src={post.videoUrl} 
                  className="object-contain w-full h-full"
                  playsInline
                  loop
                  muted={isMuted}
                />
                <button 
                  onClick={(e) => { e.stopPropagation(); setIsMuted(!isMuted); }}
                  className="absolute bottom-4 right-4 z-20 bg-black/40 p-2 rounded-full hover:bg-black/60 transition-colors"
                >
                  {isMuted ? <VolumeX className="w-4 h-4 text-white" /> : <Volume2 className="w-4 h-4 text-white" />}
                </button>
              </div>
            ) : (
              post.images.map((img, i) => (
                <div key={i} className="w-full h-full shrink-0 snap-center relative cursor-pointer select-none">
                  <Image src={img} alt="Post image" fill className="object-cover" />
                </div>
              ))
            )}
          </div>

          {/* Carousel Controls */}
          {!post.videoUrl && post.images.length > 1 && currentImageIdx > 0 && (
            <button onClick={() => scrollCarousel('left')} className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
              <ChevronLeft className="w-5 h-5 text-white" />
            </button>
          )}
          {!post.videoUrl && post.images.length > 1 && currentImageIdx < post.images.length - 1 && (
            <button onClick={() => scrollCarousel('right')} className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
              <ChevronRight className="w-5 h-5 text-white" />
            </button>
          )}
          
          {/* Heart Animation */}
          <AnimatePresence>
            {showHeart && (
              <motion.div 
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1.2, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                transition={{ type: 'spring', damping: 12, stiffness: 200 }}
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
              >
                <Heart className="w-24 h-24 fill-white text-white drop-shadow-2xl" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Actions */}
      <div className="p-3">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-4">
            <button onClick={handleLike} className="hover:opacity-70 transition-opacity">
              <Heart className={`w-6 h-6 ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
            </button>
            <button onClick={() => setShowComments(true)} className="hover:opacity-70 transition-opacity">
              <MessageCircle className="w-6 h-6" />
            </button>
            <button onClick={() => setShowShare(true)} className="hover:opacity-70 transition-opacity">
              <Send className="w-6 h-6" />
            </button>
          </div>
          
          {/* Carousel Dots */}
          {!post.videoUrl && post.images.length > 1 && (
            <div className="flex gap-1">
              {post.images.map((_, i) => (
                <div key={i} className={`w-1.5 h-1.5 rounded-full transition-colors ${currentImageIdx === i ? 'bg-blue-500' : 'bg-neutral-300 dark:bg-neutral-600'}`} />
              ))}
            </div>
          )}

          <button onClick={handleSave} className="hover:opacity-70 transition-opacity">
            <Bookmark className={`w-6 h-6 ${isSaved ? 'fill-black dark:fill-white' : ''}`} />
          </button>
        </div>

        {/* Likes */}
        <div className="font-semibold text-sm mb-1">{likes.toLocaleString()} likes</div>

        {/* Caption */}
        <div className="text-sm mb-1">
          <Link href={`/${post.user.username}`} className="font-semibold mr-2 hover:opacity-70">{post.user.username}</Link>
          {isTranslated && post.translatedText ? post.translatedText : post.caption}
        </div>
        
        {/* Translation Toggle */}
        {post.translatedText && (
          <button onClick={() => setIsTranslated(!isTranslated)} className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 mb-1">
            {isTranslated ? 'See original' : 'See translation'}
          </button>
        )}

        {/* Comments */}
        {comments.length > 0 && (
          <div onClick={() => setShowComments(true)} className="text-neutral-500 text-sm mb-2 cursor-pointer">
            View all {comments.length} comments
          </div>
        )}
        
        {/* Add comment */}
        <div className="flex items-center gap-2 mt-2">
          <input 
            type="text" 
            placeholder="Add a comment..." 
            className="bg-transparent text-sm outline-none flex-1 placeholder-neutral-500"
            value={commentInput}
            onChange={(e) => setCommentInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleAddComment();
            }}
          />
          <button 
            onClick={handleAddComment}
            disabled={!commentInput.trim()}
            className={`text-sm font-semibold ${commentInput.trim() ? 'text-blue-500 hover:text-blue-400' : 'text-blue-300 dark:text-blue-800 cursor-not-allowed'}`}
          >
            Post
          </button>
        </div>
      </div>

      {/* --- Modals & Toasts --- */}
      
      {/* Save Toast */}
      <AnimatePresence>
        {showSaveToast && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
            className="absolute bottom-16 left-4 right-4 bg-neutral-900 text-white p-3 rounded-lg flex items-center justify-between z-40 shadow-xl"
          >
            <div className="flex items-center gap-3">
              <Image src={post.images[0]} alt="Saved" width={32} height={32} className="rounded object-cover" />
              <span className="text-sm font-semibold">Saved</span>
            </div>
            <button className="text-blue-500 text-sm font-semibold">Save to collection</button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Copy Link Toast */}
      <AnimatePresence>
        {showCopyToast && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
            className="absolute bottom-16 left-4 right-4 bg-neutral-900 text-white p-3 rounded-lg flex items-center justify-center z-40 shadow-xl"
          >
            <span className="text-sm font-semibold">Link copied to clipboard.</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Options Modal */}
      <AnimatePresence>
        {showOptions && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60" onClick={() => setShowOptions(false)}>
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-neutral-900 w-80 rounded-xl overflow-hidden flex flex-col text-sm shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <button className="py-3.5 border-b border-neutral-200 dark:border-neutral-800 text-red-500 font-bold hover:bg-neutral-100 dark:hover:bg-neutral-800">Report</button>
              {isFollowing && <button onClick={() => { setIsFollowing(false); setShowOptions(false); }} className="py-3.5 border-b border-neutral-200 dark:border-neutral-800 text-red-500 font-bold hover:bg-neutral-100 dark:hover:bg-neutral-800">Unfollow</button>}
              <button className="py-3.5 border-b border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-800">Add to favorites</button>
              <button className="py-3.5 border-b border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-800">Go to post</button>
              <button className="py-3.5 border-b border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-800">Share to...</button>
              <button onClick={handleCopyLink} className="py-3.5 border-b border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-800">Copy link</button>
              <button className="py-3.5 hover:bg-neutral-100 dark:hover:bg-neutral-800" onClick={() => setShowOptions(false)}>Cancel</button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Share Modal */}
      <AnimatePresence>
        {showShare && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60" onClick={() => setShowShare(false)}>
            <motion.div 
              initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 100, opacity: 0 }}
              className="bg-white dark:bg-neutral-900 w-full max-w-sm rounded-t-xl md:rounded-xl h-[60vh] md:h-[500px] flex flex-col absolute bottom-0 md:relative shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="p-4 border-b border-neutral-200 dark:border-neutral-800 flex justify-between items-center">
                <h3 className="font-bold text-lg">Share</h3>
                <button onClick={() => setShowShare(false)}><X className="w-6 h-6" /></button>
              </div>
              
              {/* Add to story mockup */}
              <div className="p-4 border-b border-neutral-200 dark:border-neutral-800 flex items-center gap-4 cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-800">
                <div className="w-12 h-12 rounded-full bg-neutral-200 dark:bg-neutral-800 flex items-center justify-center">
                  <PlusSquare className="w-6 h-6" />
                </div>
                <span className="font-semibold">Add to story</span>
              </div>

              <div className="p-3 border-b border-neutral-200 dark:border-neutral-800">
                <input type="text" placeholder="Search..." className="w-full bg-neutral-100 dark:bg-neutral-800 rounded-lg px-4 py-2 text-sm outline-none" />
              </div>
              <div className="flex-1 overflow-y-auto p-2">
                {[1, 2, 3, 4, 5].map(i => (
                  <div key={i} className="flex items-center justify-between p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-neutral-300 dark:bg-neutral-700" />
                      <div>
                        <div className="text-sm font-semibold">User {i}</div>
                        <div className="text-xs text-neutral-500">user_{i}_name</div>
                      </div>
                    </div>
                    <div className="w-6 h-6 rounded-full border border-neutral-300 dark:border-neutral-500" />
                  </div>
                ))}
              </div>
              <div className="p-4 border-t border-neutral-200 dark:border-neutral-800">
                <button className="w-full bg-blue-500 text-white font-bold py-3 rounded-lg">Send</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Comments Modal */}
      <AnimatePresence>
        {showComments && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60" onClick={() => setShowComments(false)}>
            <motion.div 
              initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="bg-white dark:bg-neutral-900 w-full md:max-w-md rounded-t-xl md:rounded-xl h-[70vh] md:h-[600px] flex flex-col absolute bottom-0 md:relative shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="p-4 border-b border-neutral-200 dark:border-neutral-800 flex justify-between items-center shrink-0">
                <h3 className="font-bold text-lg mx-auto">Comments</h3>
                <button onClick={() => setShowComments(false)} className="absolute right-4"><X className="w-6 h-6" /></button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
                {/* Caption as first comment */}
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full overflow-hidden relative shrink-0">
                    <Image src={post.user.avatarUrl} alt={post.user.username} fill className="object-cover" />
                  </div>
                  <div>
                    <span className="font-semibold text-sm mr-2">{post.user.username}</span>
                    <span className="text-sm">{post.caption}</span>
                    <div className="text-xs text-neutral-500 mt-1">{post.createdAt}</div>
                  </div>
                </div>
                
                <hr className="border-neutral-200 dark:border-neutral-800 my-2" />

                {/* Actual Comments */}
                {comments.map(comment => (
                  <CommentItem key={comment.id} comment={comment} />
                ))}
              </div>

              {/* Add Comment Input */}
              <div className="p-4 border-t border-neutral-200 dark:border-neutral-800 flex items-center gap-3 shrink-0">
                <div className="w-8 h-8 rounded-full overflow-hidden relative shrink-0">
                  <Image src="https://picsum.photos/seed/junaid/150/150" alt="Current User" fill className="object-cover" />
                </div>
                <input 
                  type="text" 
                  placeholder={`Add a comment for ${post.user.username}...`}
                  className="bg-transparent text-sm outline-none flex-1"
                  value={commentInput}
                  onChange={(e) => setCommentInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleAddComment();
                  }}
                />
                <button 
                  onClick={handleAddComment}
                  disabled={!commentInput.trim()}
                  className={`text-sm font-semibold ${commentInput.trim() ? 'text-blue-500 hover:text-blue-400' : 'text-blue-300 dark:text-blue-800 cursor-not-allowed'}`}
                >
                  Post
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Extracted Comment Component for local state (like animation)
function CommentItem({ comment }: { comment: any }) {
  const [isLiked, setIsLiked] = useState(comment.isLiked);
  const [showHeart, setShowHeart] = useState(false);

  const handleDoubleTap = () => {
    if (!isLiked) setIsLiked(true);
    setShowHeart(true);
    setTimeout(() => setShowHeart(false), 1000);
  };

  return (
    <div className="flex gap-3 group relative" onDoubleClick={handleDoubleTap}>
      <div className="w-8 h-8 rounded-full overflow-hidden relative shrink-0">
        <Image src={comment.user.avatarUrl} alt={comment.user.username} fill className="object-cover" />
      </div>
      <div className="flex-1">
        <span className="font-semibold text-sm mr-2">{comment.user.username}</span>
        <span className="text-sm">{comment.text}</span>
        <div className="flex items-center gap-4 text-xs text-neutral-500 mt-1 font-semibold">
          <span>{comment.createdAt}</span>
          <button className="hover:text-neutral-400">Reply</button>
          <button className="hover:text-neutral-400">Send</button>
        </div>
        
        {/* Replies */}
        {comment.replies && comment.replies.length > 0 && (
          <div className="mt-2 flex items-center gap-2 text-xs text-neutral-500 font-semibold cursor-pointer hover:text-neutral-400">
            <div className="w-6 h-[1px] bg-neutral-500" />
            View replies ({comment.replies.length})
          </div>
        )}
      </div>
      <button onClick={() => setIsLiked(!isLiked)} className="shrink-0 self-center px-2">
        <Heart className={`w-3 h-3 transition-transform ${isLiked ? 'fill-red-500 text-red-500 scale-110' : 'text-neutral-500'}`} />
      </button>

      {/* Double Tap Heart Animation */}
      <AnimatePresence>
        {showHeart && (
          <motion.div 
            initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0, opacity: 0 }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            <Heart className="w-12 h-12 fill-red-500 text-red-500 drop-shadow-lg" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
