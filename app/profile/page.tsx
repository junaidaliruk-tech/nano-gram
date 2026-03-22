'use client';

import { currentUser, posts, highlights } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';
import { Grid, Bookmark, UserSquare, Settings, Heart, MessageCircle, PlaySquare, Plus, CheckCircle, Pin, Camera, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Post from '@/components/Post';

export default function Profile() {
  const [activeTab, setActiveTab] = useState('posts');
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showArchiveToast, setShowArchiveToast] = useState(false);
  const [activePost, setActivePost] = useState<any>(null);
  const [isGrid, setIsGrid] = useState(true);
  const [showFollowers, setShowFollowers] = useState(false);
  const [showFollowing, setShowFollowing] = useState(false);
  const userPosts = posts.filter(p => p.user.id === currentUser.id);

  const handleArchiveClick = () => {
    setShowArchiveToast(true);
    setTimeout(() => setShowArchiveToast(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto md:pt-8 pb-20 w-full">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between px-4 py-3 sticky top-0 bg-white dark:bg-black z-40 border-b border-neutral-200 dark:border-neutral-800 transition-colors">
        <div className="font-bold text-xl flex items-center gap-1 cursor-pointer">
          {currentUser.username}
          {currentUser.isVerified && <CheckCircle className="w-4 h-4 text-blue-500" />}
          <span className="text-xs ml-1">▼</span>
        </div>
        <div className="flex items-center gap-4">
          <button className="hover:opacity-70 transition-opacity"><Plus className="w-6 h-6" /></button>
          <button onClick={() => setShowSettings(true)} className="hover:opacity-70 transition-opacity"><Settings className="w-6 h-6" /></button>
        </div>
      </div>

      {/* Profile Info */}
      <div className="px-4 py-6 md:py-8 flex flex-col md:flex-row gap-8 items-start md:items-center">
        <div className="flex-shrink-0 mx-auto md:mx-16">
          <div className="w-20 h-20 md:w-36 md:h-36 rounded-full overflow-hidden relative border border-neutral-200 dark:border-neutral-800">
            <Image src={currentUser.avatarUrl} alt={currentUser.username} fill className="object-cover" />
          </div>
        </div>
        
        <div className="flex-1 w-full">
          <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
            <h1 className="text-xl md:text-2xl flex items-center gap-2">
              {currentUser.username}
              {currentUser.isVerified && <CheckCircle className="w-5 h-5 text-blue-500" />}
            </h1>
            <div className="flex gap-2">
              <button onClick={() => setShowEditProfile(true)} className="bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 px-4 py-1.5 rounded-lg font-semibold text-sm flex-1 md:flex-none transition-colors">Edit profile</button>
              <button onClick={handleArchiveClick} className="bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 px-4 py-1.5 rounded-lg font-semibold text-sm flex-1 md:flex-none transition-colors">View archive</button>
              <button onClick={() => setShowSettings(true)} className="bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 px-2 py-1.5 rounded-lg font-semibold text-sm hidden md:block transition-colors"><Settings className="w-5 h-5" /></button>
            </div>
          </div>
          
          <div className="hidden md:flex gap-8 mb-4">
            <div><span className="font-bold">{userPosts.length}</span> posts</div>
            <div className="cursor-pointer hover:opacity-70" onClick={() => setShowFollowers(true)}><span className="font-bold">1.2M</span> followers</div>
            <div className="cursor-pointer hover:opacity-70" onClick={() => setShowFollowing(true)}><span className="font-bold">42</span> following</div>
          </div>
          
          <div>
            <div className="font-bold text-sm md:text-base">{currentUser.fullName}</div>
            <div className="text-sm md:text-base whitespace-pre-wrap">Software Engineer | Creator{'\n'}Building cool things.</div>
            <a href="#" className="text-blue-600 dark:text-blue-200 font-semibold text-sm flex items-center gap-1 mt-1 hover:underline">
              <span className="bg-neutral-100 dark:bg-neutral-800 rounded-full px-2 py-0.5 text-xs text-black dark:text-white no-underline">@junaid.ali</span>
              linktr.ee/junaid
            </a>
            <div className="text-xs text-neutral-500 mt-2 font-semibold">Followed by nature_lover, tech_guru, and 3 others</div>
          </div>
        </div>
      </div>

      {/* Mobile Stats */}
      <div className="md:hidden flex justify-around py-3 border-t border-neutral-200 dark:border-neutral-800 text-sm">
        <div className="flex flex-col items-center"><span className="font-bold">{userPosts.length}</span> <span className="text-neutral-500">posts</span></div>
        <div className="flex flex-col items-center cursor-pointer" onClick={() => setShowFollowers(true)}><span className="font-bold">1.2M</span> <span className="text-neutral-500">followers</span></div>
        <div className="flex flex-col items-center cursor-pointer" onClick={() => setShowFollowing(true)}><span className="font-bold">42</span> <span className="text-neutral-500">following</span></div>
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
        <div className="flex flex-col items-center gap-2 shrink-0 cursor-pointer hover:opacity-80 transition-opacity">
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border border-neutral-300 dark:border-neutral-700 flex items-center justify-center">
            <Plus className="w-8 h-8 text-neutral-500" />
          </div>
          <span className="text-xs font-semibold">New</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex justify-center border-t border-neutral-200 dark:border-neutral-800 relative">
        <div className="flex gap-12">
          <button onClick={() => setActiveTab('posts')} className={`flex items-center gap-2 py-3 md:py-4 border-t-2 text-sm font-semibold transition-colors ${activeTab === 'posts' ? 'border-black dark:border-white text-black dark:text-white' : 'border-transparent text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-300'}`}>
            <Grid className="w-4 h-4" /> <span className="hidden md:inline">POSTS</span>
          </button>
          <button onClick={() => setActiveTab('reels')} className={`flex items-center gap-2 py-3 md:py-4 border-t-2 text-sm font-semibold transition-colors ${activeTab === 'reels' ? 'border-black dark:border-white text-black dark:text-white' : 'border-transparent text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-300'}`}>
            <PlaySquare className="w-4 h-4" /> <span className="hidden md:inline">REELS</span>
          </button>
          <button onClick={() => setActiveTab('saved')} className={`flex items-center gap-2 py-3 md:py-4 border-t-2 text-sm font-semibold transition-colors ${activeTab === 'saved' ? 'border-black dark:border-white text-black dark:text-white' : 'border-transparent text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-300'}`}>
            <Bookmark className="w-4 h-4" /> <span className="hidden md:inline">SAVED</span>
          </button>
          <button onClick={() => setActiveTab('tagged')} className={`flex items-center gap-2 py-3 md:py-4 border-t-2 text-sm font-semibold transition-colors ${activeTab === 'tagged' ? 'border-black dark:border-white text-black dark:text-white' : 'border-transparent text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-300'}`}>
            <UserSquare className="w-4 h-4" /> <span className="hidden md:inline">TAGGED</span>
          </button>
        </div>
        
        {/* Grid/List Toggle (Desktop only) */}
        {activeTab === 'posts' && (
          <div className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 gap-2">
            <button onClick={() => setIsGrid(true)} className={`p-1 rounded transition-colors ${isGrid ? 'bg-neutral-200 dark:bg-neutral-800' : 'hover:bg-neutral-100 dark:hover:bg-neutral-800'}`}><Grid className="w-5 h-5" /></button>
            <button onClick={() => setIsGrid(false)} className={`p-1 rounded transition-colors ${!isGrid ? 'bg-neutral-200 dark:bg-neutral-800' : 'hover:bg-neutral-100 dark:hover:bg-neutral-800'}`}><Menu className="w-5 h-5" /></button>
          </div>
        )}
      </div>

      {/* Grid */}
      {activeTab === 'posts' && isGrid && (
        <div className="grid grid-cols-3 gap-1 md:gap-4">
          {userPosts.map(post => (
            <div key={post.id} onClick={() => setActivePost(post)} className="aspect-square relative group cursor-pointer">
              <Image src={post.images[0]} alt="Post" fill className="object-cover" />
              {post.videoUrl && (
                <div className="absolute top-2 right-2 z-10">
                  <PlaySquare className="w-5 h-5 text-white drop-shadow-md fill-white" />
                </div>
              )}
              {post.isPinned && (
                <Pin className="w-4 h-4 text-white fill-white absolute top-2 right-2 drop-shadow-md z-10" />
              )}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 z-20">
                <div className="flex items-center gap-1 font-bold text-white"><Heart className="w-5 h-5 fill-white" /> {post.likes}</div>
                <div className="flex items-center gap-1 font-bold text-white"><MessageCircle className="w-5 h-5 fill-white" /> {post.comments.length}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* List View */}
      {activeTab === 'posts' && !isGrid && (
        <div className="flex flex-col gap-4 max-w-xl mx-auto">
          {userPosts.map(post => (
            <Post key={post.id} post={post} />
          ))}
        </div>
      )}

      {/* Empty States */}
      {activeTab === 'reels' && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 border-2 border-black dark:border-white rounded-full flex items-center justify-center mb-4">
            <PlaySquare className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Capture your moments</h2>
          <p className="text-neutral-500 mb-4">Create short videos to share with anyone.</p>
          <button className="text-blue-500 font-semibold">Create reel</button>
        </div>
      )}

      {activeTab === 'saved' && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 border-2 border-black dark:border-white rounded-full flex items-center justify-center mb-4">
            <Bookmark className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Save</h2>
          <p className="text-neutral-500 max-w-sm">Save photos and videos that you want to see again. No one is notified, and only you can see what you&apos;ve saved.</p>
        </div>
      )}

      {activeTab === 'tagged' && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 border-2 border-black dark:border-white rounded-full flex items-center justify-center mb-4">
            <UserSquare className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Photos of you</h2>
          <p className="text-neutral-500">When people tag you in photos, they&apos;ll appear here.</p>
        </div>
      )}

      {/* Edit Profile Modal Mockup */}
      <AnimatePresence>
        {showEditProfile && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80" onClick={() => setShowEditProfile(false)}>
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-neutral-900 w-full max-w-md rounded-xl overflow-hidden flex flex-col shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="p-4 border-b border-neutral-200 dark:border-neutral-800 flex justify-between items-center">
                <button onClick={() => setShowEditProfile(false)}>Cancel</button>
                <h3 className="font-bold text-lg">Edit profile</h3>
                <button className="text-blue-500 font-bold" onClick={() => setShowEditProfile(false)}>Done</button>
              </div>
              <div className="p-4 flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden relative">
                    <Image src={currentUser.avatarUrl} alt="Avatar" fill className="object-cover" />
                  </div>
                  <button className="text-blue-500 font-semibold">Change profile photo</button>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-sm text-neutral-500">Name</label>
                  <input type="text" defaultValue={currentUser.fullName} className="bg-transparent border-b border-neutral-300 dark:border-neutral-700 py-1 outline-none" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-sm text-neutral-500">Username</label>
                  <input type="text" defaultValue={currentUser.username} className="bg-transparent border-b border-neutral-300 dark:border-neutral-700 py-1 outline-none" />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-sm text-neutral-500">Bio</label>
                  <textarea defaultValue="Software Engineer | Creator" className="bg-transparent border-b border-neutral-300 dark:border-neutral-700 py-1 outline-none resize-none h-16" />
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Settings Modal Mockup */}
      <AnimatePresence>
        {showSettings && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80" onClick={() => setShowSettings(false)}>
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-neutral-900 w-full max-w-sm rounded-xl overflow-hidden flex flex-col shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex flex-col text-center">
                <button className="py-3 border-b border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors">Apps and websites</button>
                <button className="py-3 border-b border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors">QR code</button>
                <button className="py-3 border-b border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors">Notifications</button>
                <button className="py-3 border-b border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors">Settings and privacy</button>
                <button className="py-3 border-b border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors">Supervision</button>
                <button className="py-3 border-b border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors">Log Out</button>
                <button className="py-3 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors" onClick={() => setShowSettings(false)}>Cancel</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Active Post Modal */}
      <AnimatePresence>
        {activePost && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 md:p-12" onClick={() => setActivePost(null)}>
            <button onClick={() => setActivePost(null)} className="absolute top-4 right-4 text-white z-50">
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

      {/* Archive Toast */}
      <AnimatePresence>
        {showArchiveToast && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-16 left-1/2 -translate-x-1/2 bg-neutral-900 text-white px-4 py-3 rounded-lg flex items-center gap-3 z-50 shadow-xl whitespace-nowrap"
          >
            <span className="text-sm font-semibold">Archive is empty</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Followers Modal */}
      <AnimatePresence>
        {showFollowers && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center bg-black/60 p-4">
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
          <div className="fixed inset-0 z-[150] flex items-center justify-center bg-black/60 p-4">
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
