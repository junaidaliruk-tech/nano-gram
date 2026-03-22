'use client';

import { getUserByUsername, posts, highlights, currentUser } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';
import { Grid, Bookmark, UserSquare, Settings, Heart, MessageCircle, PlaySquare, Plus, CheckCircle, Pin, Camera, Menu, X, MoreHorizontal, ChevronLeft } from 'lucide-react';
import { useState, use } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Post from '@/components/Post';
import { useRouter } from 'next/navigation';

export default function UserProfile({ params }: { params: Promise<{ username: string }> }) {
  const resolvedParams = use(params);
  const username = resolvedParams.username;
  const user = getUserByUsername(username);
  const router = useRouter();

  const [activeTab, setActiveTab] = useState('posts');
  const [isGrid, setIsGrid] = useState(true);
  const [activePost, setActivePost] = useState<any>(null);
  const [isFollowing, setIsFollowing] = useState(false);
  
  // Modals
  const [showFollowers, setShowFollowers] = useState(false);
  const [showFollowing, setShowFollowing] = useState(false);

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center h-full pt-20">
        <h2 className="text-2xl font-bold mb-4">User not found</h2>
        <p className="text-neutral-500">The link you followed may be broken, or the page may have been removed.</p>
      </div>
    );
  }

  // If it's the current user, redirect to /profile
  if (user.id === currentUser.id) {
    router.replace('/profile');
    return null;
  }

  const userPosts = posts.filter(p => p.user.id === user.id);

  return (
    <div className="max-w-4xl mx-auto md:pt-8 pb-20 w-full">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between px-4 py-3 sticky top-0 bg-white dark:bg-black z-40 border-b border-neutral-200 dark:border-neutral-800 transition-colors">
        <button onClick={() => router.back()} className="hover:opacity-70"><ChevronLeft className="w-6 h-6" /></button>
        <div className="font-bold text-xl flex items-center gap-1">
          {user.username}
          {user.isVerified && <CheckCircle className="w-4 h-4 text-blue-500" />}
        </div>
        <button className="hover:opacity-70"><MoreHorizontal className="w-6 h-6" /></button>
      </div>

      {/* Profile Info */}
      <div className="px-4 py-6 md:py-8 flex flex-col md:flex-row gap-8 items-start md:items-center">
        <div className="flex-shrink-0 mx-auto md:mx-16">
          <div className="w-20 h-20 md:w-36 md:h-36 rounded-full overflow-hidden relative border border-neutral-200 dark:border-neutral-800">
            <Image src={user.avatarUrl} alt={user.username} fill className="object-cover" />
          </div>
        </div>
        
        <div className="flex-1 w-full">
          <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
            <h1 className="text-xl md:text-2xl flex items-center gap-2">
              {user.username}
              {user.isVerified && <CheckCircle className="w-5 h-5 text-blue-500" />}
            </h1>
            <div className="flex gap-2">
              <button 
                onClick={() => setIsFollowing(!isFollowing)} 
                className={`px-6 py-1.5 rounded-lg font-semibold text-sm flex-1 md:flex-none transition-colors ${isFollowing ? 'bg-neutral-100 dark:bg-neutral-800 text-black dark:text-white hover:bg-neutral-200 dark:hover:bg-neutral-700' : 'bg-blue-500 text-white hover:bg-blue-600'}`}
              >
                {isFollowing ? 'Following' : 'Follow'}
              </button>
              <Link href="/messages" className="bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 px-4 py-1.5 rounded-lg font-semibold text-sm flex-1 md:flex-none transition-colors text-center">Message</Link>
              <button className="bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 px-2 py-1.5 rounded-lg font-semibold text-sm hidden md:block transition-colors"><MoreHorizontal className="w-5 h-5" /></button>
            </div>
          </div>
          
          <div className="hidden md:flex gap-8 mb-4">
            <div><span className="font-bold">{userPosts.length}</span> posts</div>
            <div className="cursor-pointer hover:opacity-70" onClick={() => setShowFollowers(true)}><span className="font-bold">12.4K</span> followers</div>
            <div className="cursor-pointer hover:opacity-70" onClick={() => setShowFollowing(true)}><span className="font-bold">420</span> following</div>
          </div>
          
          <div>
            <div className="font-bold text-sm md:text-base">{user.fullName}</div>
            <div className="text-sm md:text-base whitespace-pre-wrap">Digital Creator{'\n'}Living life to the fullest. ✨</div>
          </div>
        </div>
      </div>

      {/* Mobile Stats */}
      <div className="md:hidden flex justify-around py-3 border-t border-neutral-200 dark:border-neutral-800 text-sm">
        <div className="flex flex-col items-center"><span className="font-bold">{userPosts.length}</span> <span className="text-neutral-500">posts</span></div>
        <div className="flex flex-col items-center cursor-pointer" onClick={() => setShowFollowers(true)}><span className="font-bold">12.4K</span> <span className="text-neutral-500">followers</span></div>
        <div className="flex flex-col items-center cursor-pointer" onClick={() => setShowFollowing(true)}><span className="font-bold">420</span> <span className="text-neutral-500">following</span></div>
      </div>

      {/* Highlights */}
      <div className="px-4 py-4 flex gap-4 overflow-x-auto no-scrollbar border-b border-neutral-200 dark:border-neutral-800 md:border-none">
        {highlights.map(h => (
          <div key={h.id} className="flex flex-col items-center gap-2 shrink-0 cursor-pointer hover:opacity-80 transition-opacity">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full p-[2px] border border-neutral-300 dark:border-neutral-700">
              <div className="w-full h-full rounded-full overflow-hidden relative">
                <Image src={h.cover} alt={h.title} fill className="object-cover" />
              </div>
            </div>
            <span className="text-xs font-semibold">{h.title}</span>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex justify-center border-t border-neutral-200 dark:border-neutral-800 mt-4">
        <button 
          onClick={() => setActiveTab('posts')}
          className={`flex items-center gap-2 px-4 py-3 text-xs font-bold tracking-widest uppercase border-t-2 transition-colors ${activeTab === 'posts' ? 'border-black dark:border-white text-black dark:text-white' : 'border-transparent text-neutral-500 hover:text-black dark:hover:text-white'}`}
        >
          <Grid className="w-4 h-4" /> Posts
        </button>
        <button 
          onClick={() => setActiveTab('tagged')}
          className={`flex items-center gap-2 px-4 py-3 text-xs font-bold tracking-widest uppercase border-t-2 transition-colors ${activeTab === 'tagged' ? 'border-black dark:border-white text-black dark:text-white' : 'border-transparent text-neutral-500 hover:text-black dark:hover:text-white'}`}
        >
          <UserSquare className="w-4 h-4" /> Tagged
        </button>
      </div>

      {/* Grid/List Toggle (Mobile only) */}
      <div className="md:hidden flex justify-end px-4 py-2 border-b border-neutral-200 dark:border-neutral-800">
        <button onClick={() => setIsGrid(!isGrid)} className="text-blue-500 font-semibold text-sm">
          {isGrid ? 'List View' : 'Grid View'}
        </button>
      </div>

      {/* Content */}
      {activeTab === 'posts' && (
        userPosts.length > 0 ? (
          isGrid ? (
            <div className="grid grid-cols-3 gap-1 md:gap-8">
              {userPosts.map(post => (
                <div key={post.id} onClick={() => setActivePost(post)} className="aspect-square relative group cursor-pointer bg-neutral-100 dark:bg-neutral-900">
                  {post.videoUrl ? (
                    <>
                      <video src={post.videoUrl} className="w-full h-full object-cover" muted playsInline />
                      <div className="absolute top-2 right-2 z-10">
                        <PlaySquare className="w-5 h-5 text-white drop-shadow-md" />
                      </div>
                    </>
                  ) : (
                    <Image src={post.images[0]} alt="Post" fill className="object-cover" />
                  )}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6 text-white font-bold z-20">
                    <div className="flex items-center gap-2"><Heart className="w-6 h-6 fill-white" /> {post.likes}</div>
                    <div className="flex items-center gap-2"><MessageCircle className="w-6 h-6 fill-white" /> {post.comments.length}</div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-6 max-w-lg mx-auto">
              {userPosts.map(post => (
                <Post key={post.id} post={post} />
              ))}
            </div>
          )
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center px-4">
            <div className="w-24 h-24 rounded-full border-2 border-black dark:border-white flex items-center justify-center mb-6">
              <Camera className="w-12 h-12" />
            </div>
            <h2 className="text-3xl font-bold mb-4">No Posts Yet</h2>
          </div>
        )
      )}

      {activeTab === 'tagged' && (
        <div className="flex flex-col items-center justify-center py-20 text-center px-4">
          <div className="w-24 h-24 rounded-full border-2 border-black dark:border-white flex items-center justify-center mb-6">
            <UserSquare className="w-12 h-12" />
          </div>
          <h2 className="text-3xl font-bold mb-4">Photos of {user.username}</h2>
          <p className="text-neutral-500 max-w-sm">When people tag {user.username} in photos, they&apos;ll appear here.</p>
        </div>
      )}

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
                  <button onClick={() => setActivePost(null)} className="w-full bg-neutral-200 dark:bg-neutral-800 font-semibold py-2 rounded-lg">Close</button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Followers Modal */}
      <AnimatePresence>
        {showFollowers && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-neutral-900 w-full max-w-sm rounded-xl overflow-hidden flex flex-col shadow-2xl"
            >
              <div className="flex items-center justify-between p-4 border-b border-neutral-200 dark:border-neutral-800">
                <div className="w-6" /> {/* Spacer */}
                <h3 className="font-semibold text-lg">Followers</h3>
                <button onClick={() => setShowFollowers(false)} className="hover:opacity-70"><X className="w-6 h-6" /></button>
              </div>
              <div className="p-2">
                <input type="text" placeholder="Search" className="w-full bg-neutral-100 dark:bg-neutral-800 rounded-lg px-4 py-2 text-sm outline-none" />
              </div>
              <div className="flex-1 overflow-y-auto max-h-[50vh] p-2">
                {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                  <div key={i} className="flex items-center justify-between p-2 hover:bg-neutral-50 dark:hover:bg-neutral-800 rounded-lg">
                    <Link href={`/user_${i}`} className="flex items-center gap-3 flex-1">
                      <div className="w-10 h-10 rounded-full bg-neutral-200 dark:bg-neutral-700 overflow-hidden relative">
                        <Image src={`https://picsum.photos/seed/follower${i}/150/150`} alt="User" fill className="object-cover" />
                      </div>
                      <div>
                        <div className="font-semibold text-sm hover:opacity-70">user_{i}</div>
                        <div className="text-xs text-neutral-500">User Name {i}</div>
                      </div>
                    </Link>
                    <button className="bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 px-4 py-1.5 rounded-lg font-semibold text-sm transition-colors">Remove</button>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Following Modal */}
      <AnimatePresence>
        {showFollowing && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-neutral-900 w-full max-w-sm rounded-xl overflow-hidden flex flex-col shadow-2xl"
            >
              <div className="flex items-center justify-between p-4 border-b border-neutral-200 dark:border-neutral-800">
                <div className="w-6" /> {/* Spacer */}
                <h3 className="font-semibold text-lg">Following</h3>
                <button onClick={() => setShowFollowing(false)} className="hover:opacity-70"><X className="w-6 h-6" /></button>
              </div>
              <div className="p-2">
                <input type="text" placeholder="Search" className="w-full bg-neutral-100 dark:bg-neutral-800 rounded-lg px-4 py-2 text-sm outline-none" />
              </div>
              <div className="flex-1 overflow-y-auto max-h-[50vh] p-2">
                {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                  <div key={i} className="flex items-center justify-between p-2 hover:bg-neutral-50 dark:hover:bg-neutral-800 rounded-lg">
                    <Link href={`/following_${i}`} className="flex items-center gap-3 flex-1">
                      <div className="w-10 h-10 rounded-full bg-neutral-200 dark:bg-neutral-700 overflow-hidden relative">
                        <Image src={`https://picsum.photos/seed/following${i}/150/150`} alt="User" fill className="object-cover" />
                      </div>
                      <div>
                        <div className="font-semibold text-sm hover:opacity-70">following_{i}</div>
                        <div className="text-xs text-neutral-500">Following Name {i}</div>
                      </div>
                    </Link>
                    <button className="bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 px-4 py-1.5 rounded-lg font-semibold text-sm transition-colors">Following</button>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
