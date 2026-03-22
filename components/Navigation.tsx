'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, Compass, Film, MessageCircle, Heart, PlusSquare, Menu, X, Image as ImageIcon, CheckCircle, Moon, Sun, LogOut, Settings, Bookmark, Smile, ChevronLeft, Instagram } from 'lucide-react';
import { currentUser, notifications, users } from '@/lib/data';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navigation() {
  const pathname = usePathname();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const [isDark, setIsDark] = useState(true);
  
  // Create Post State
  const [createStep, setCreateStep] = useState<'select' | 'details'>('select');
  const [caption, setCaption] = useState('');
  const [showToast, setShowToast] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleTheme = () => {
    setIsDark(!isDark);
    if ((window as any).toggleTheme) {
      (window as any).toggleTheme();
    }
  };

  const handleSharePost = () => {
    setShowToast('Post shared successfully!');
    setTimeout(() => {
      setShowToast(null);
      setShowCreate(false);
      setCreateStep('select');
      setCaption('');
    }, 2000);
  };

  const filteredUsers = users.filter(u => 
    u.username.toLowerCase().includes(searchQuery.toLowerCase()) || 
    u.fullName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden md:flex flex-col w-[72px] lg:w-64 h-full border-r border-neutral-300 dark:border-neutral-800 px-3 py-5 sticky top-0 bg-white dark:bg-black z-50 transition-colors">
        <div className="mb-8 px-3 hidden lg:block mt-2">
          <Link href="/" className="flex items-center">
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Instagram_logo.svg" alt="Instagram" className="h-8 dark:invert" />
          </Link>
        </div>
        <div className="mb-8 px-3 lg:hidden flex justify-center mt-2">
          <Link href="/" className="flex items-center justify-center hover:scale-105 transition-transform">
            <Instagram className="w-7 h-7" />
          </Link>
        </div>
        
        <nav className="flex-1 flex flex-col gap-2">
          <NavItem href="/" icon={<Home className={pathname === '/' ? 'fill-black dark:fill-white' : ''} />} label="Home" isActive={pathname === '/'} />
          
          <button onClick={() => { setShowSearch(!showSearch); setShowNotifications(false); }} className={`flex items-center gap-4 p-3 hover:bg-neutral-100 dark:hover:bg-neutral-900 rounded-lg transition-colors group w-full text-left`}>
            <div className="group-hover:scale-105 transition-transform"><Search className={showSearch ? 'stroke-[3px]' : ''} /></div>
            <span className={`hidden lg:block text-base ${showSearch ? 'font-bold' : ''}`}>Search</span>
          </button>

          <NavItem href="/explore" icon={<Compass className={pathname === '/explore' ? 'fill-black dark:fill-white' : ''} />} label="Explore" isActive={pathname === '/explore'} className="hidden lg:flex" />
          <NavItem href="/reels" icon={<Film className={pathname === '/reels' ? 'fill-black dark:fill-white' : ''} />} label="Reels" isActive={pathname === '/reels'} />
          
          <NavItem href="/messages" icon={
            <div className="relative">
              <MessageCircle className={pathname === '/messages' ? 'fill-black dark:fill-white' : ''} />
              <div className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold border border-white dark:border-black">2</div>
            </div>
          } label="Messages" isActive={pathname === '/messages'} />
          
          <button onClick={() => { setShowNotifications(!showNotifications); setShowSearch(false); }} className={`flex items-center gap-4 p-3 hover:bg-neutral-100 dark:hover:bg-neutral-900 rounded-lg transition-colors group w-full text-left`}>
            <div className="group-hover:scale-105 transition-transform relative">
              <Heart className={showNotifications ? 'fill-black dark:fill-white' : ''} />
              <div className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border border-white dark:border-black" />
            </div>
            <span className={`hidden lg:block text-base ${showNotifications ? 'font-bold' : ''}`}>Notifications</span>
          </button>

          <button onClick={() => setShowCreate(true)} className={`flex items-center gap-4 p-3 hover:bg-neutral-100 dark:hover:bg-neutral-900 rounded-lg transition-colors group w-full text-left`}>
            <div className="group-hover:scale-105 transition-transform"><PlusSquare /></div>
            <span className="hidden lg:block text-base">Create</span>
          </button>

          <NavItem 
            href="/profile" 
            icon={
              <div className={`w-6 h-6 rounded-full overflow-hidden border ${pathname === '/profile' ? 'border-black dark:border-white border-2' : 'border-neutral-300 dark:border-neutral-800'}`}>
                <Image src={currentUser.avatarUrl} alt="Profile" width={24} height={24} className="object-cover w-full h-full" />
              </div>
            } 
            label="Profile" 
            isActive={pathname === '/profile'} 
          />
        </nav>
        
        <div className="mt-auto relative">
          <button onClick={() => setShowMore(!showMore)} className="flex items-center gap-4 p-3 hover:bg-neutral-100 dark:hover:bg-neutral-900 rounded-lg transition-colors group w-full text-left">
            <div className="group-hover:scale-105 transition-transform"><Menu /></div>
            <span className="hidden lg:block text-base">More</span>
          </button>
          
          {/* More Menu Dropdown */}
          <AnimatePresence>
            {showMore && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                className="absolute bottom-14 left-0 w-64 bg-white dark:bg-neutral-900 rounded-xl shadow-2xl border border-neutral-200 dark:border-neutral-800 p-2 flex flex-col gap-1 z-50"
              >
                <button className="flex items-center gap-3 text-left px-4 py-3 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg text-sm"><Settings className="w-4 h-4"/> Settings</button>
                <button className="flex items-center gap-3 text-left px-4 py-3 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg text-sm"><Bookmark className="w-4 h-4"/> Saved</button>
                <button onClick={toggleTheme} className="flex items-center gap-3 text-left px-4 py-3 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg text-sm">
                  {isDark ? <Sun className="w-4 h-4"/> : <Moon className="w-4 h-4"/>} Switch appearance
                </button>
                <div className="h-[1px] bg-neutral-200 dark:bg-neutral-800 my-1" />
                <button className="text-left px-4 py-3 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg text-sm">Switch accounts</button>
                <button className="flex items-center gap-3 text-left px-4 py-3 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg text-sm text-red-500"><LogOut className="w-4 h-4"/> Log out</button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 h-12 bg-white dark:bg-black border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-around z-50 pb-safe transition-colors">
        <Link href="/"><Home className={`w-6 h-6 ${pathname === '/' ? 'fill-black dark:fill-white' : ''}`} /></Link>
        <Link href="/explore"><Search className={`w-6 h-6 ${pathname === '/explore' ? 'stroke-[3px]' : ''}`} /></Link>
        <button onClick={() => setShowCreate(true)}><PlusSquare className="w-6 h-6" /></button>
        <Link href="/reels"><Film className={`w-6 h-6 ${pathname === '/reels' ? 'fill-black dark:fill-white' : ''}`} /></Link>
        <Link href="/profile">
          <div className={`w-6 h-6 rounded-full overflow-hidden border ${pathname === '/profile' ? 'border-black dark:border-white border-2' : 'border-neutral-300 dark:border-neutral-800'}`}>
            <Image src={currentUser.avatarUrl} alt="Profile" width={24} height={24} className="object-cover w-full h-full" />
          </div>
        </Link>
      </div>

      {/* Search Panel */}
      <AnimatePresence>
        {showSearch && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setShowSearch(false)}
            />
            <motion.div 
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 md:left-[72px] lg:left-64 bottom-0 w-full md:w-96 bg-white dark:bg-black border-r border-neutral-200 dark:border-neutral-800 z-50 flex flex-col shadow-2xl"
            >
              <div className="p-4 border-b border-neutral-200 dark:border-neutral-800 flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold">Search</h2>
                  <button className="md:hidden" onClick={() => setShowSearch(false)}><X className="w-6 h-6" /></button>
                </div>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                  <input 
                    type="text" 
                    placeholder="Search" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-neutral-100 dark:bg-neutral-800 rounded-lg pl-10 pr-4 py-2 text-sm outline-none"
                  />
                  {searchQuery && (
                    <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2">
                      <X className="w-4 h-4 text-neutral-500" />
                    </button>
                  )}
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-4">
                <h3 className="font-bold mb-4">Recent</h3>
                {filteredUsers.map(u => (
                  <Link href={`/${u.username}`} key={u.id} onClick={() => setShowSearch(false)} className="flex items-center gap-3 mb-4 hover:bg-neutral-50 dark:hover:bg-neutral-900 p-2 rounded-lg transition-colors">
                    <div className="w-11 h-11 rounded-full overflow-hidden relative shrink-0">
                      <Image src={u.avatarUrl} alt={u.username} fill className="object-cover" />
                    </div>
                    <div className="flex-1 text-sm">
                      <div className="font-bold">{u.username}</div>
                      <div className="text-neutral-500">{u.fullName}</div>
                    </div>
                    <button className="text-neutral-500 hover:text-black dark:hover:text-white"><X className="w-4 h-4" /></button>
                  </Link>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Notifications Panel */}
      <AnimatePresence>
        {showNotifications && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setShowNotifications(false)}
            />
            <motion.div 
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 md:left-[72px] lg:left-64 bottom-0 w-full md:w-96 bg-white dark:bg-black border-r border-neutral-200 dark:border-neutral-800 z-50 flex flex-col shadow-2xl"
            >
              <div className="p-4 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
                <h2 className="text-2xl font-bold">Notifications</h2>
                <button className="md:hidden" onClick={() => setShowNotifications(false)}><X className="w-6 h-6" /></button>
              </div>
              <div className="flex-1 overflow-y-auto p-4">
                <h3 className="font-bold mb-4">New</h3>
                {notifications.map(notif => (
                  <div key={notif.id} className="flex items-center gap-3 mb-4">
                    <Link href={`/${notif.user.username}`} onClick={() => setShowNotifications(false)} className="w-11 h-11 rounded-full overflow-hidden relative shrink-0">
                      <Image src={notif.user.avatarUrl} alt={notif.user.username} fill className="object-cover" />
                    </Link>
                    <div className="flex-1 text-sm">
                      <Link href={`/${notif.user.username}`} onClick={() => setShowNotifications(false)} className="font-bold mr-1 hover:underline">{notif.user.username}</Link>
                      {notif.type === 'like' && 'liked your photo.'}
                      {notif.type === 'comment' && `commented: ${notif.text}`}
                      {notif.type === 'follow' && 'started following you.'}
                      {notif.type === 'mention' && notif.text}
                      <span className="text-neutral-500 ml-1">{notif.time}</span>
                    </div>
                    {notif.postImage ? (
                      <div className="w-11 h-11 relative shrink-0">
                        <Image src={notif.postImage} alt="Post" fill className="object-cover" />
                      </div>
                    ) : (
                      <button className="bg-blue-500 text-white px-4 py-1.5 rounded-lg text-sm font-bold">Follow</button>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Create Post Modal */}
      <AnimatePresence>
        {showCreate && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4" onClick={() => setShowCreate(false)}>
            <button className="absolute top-4 right-4 text-white hover:opacity-70"><X className="w-8 h-8" /></button>
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              className={`bg-white dark:bg-neutral-900 w-full rounded-xl overflow-hidden flex flex-col shadow-2xl transition-all duration-300 ${createStep === 'select' ? 'max-w-xl aspect-square md:aspect-[4/3]' : 'max-w-4xl h-[60vh] md:h-[70vh] flex-row'}`}
              onClick={e => e.stopPropagation()}
            >
              {createStep === 'select' ? (
                <>
                  <div className="h-12 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-center font-bold shrink-0">
                    Create new post
                  </div>
                  <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                    <ImageIcon className="w-24 h-24 text-neutral-400 mb-4" />
                    <h3 className="text-xl mb-6">Drag photos and videos here</h3>
                    <button onClick={() => setCreateStep('details')} className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-1.5 px-4 rounded-lg transition-colors">
                      Select from computer
                    </button>
                  </div>
                </>
              ) : (
                <div className="flex flex-col md:flex-row w-full h-full">
                  <div className="h-12 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between px-4 font-bold shrink-0 md:hidden w-full">
                    <button onClick={() => setCreateStep('select')}><ChevronLeft className="w-6 h-6" /></button>
                    <span>New post</span>
                    <button onClick={handleSharePost} className="text-blue-500 hover:text-blue-600">Share</button>
                  </div>
                  <div className="w-full md:w-[60%] h-[40vh] md:h-full bg-neutral-100 dark:bg-neutral-800 relative flex items-center justify-center">
                    <Image src="https://picsum.photos/seed/newpost/800/800" alt="Selected" fill className="object-contain" />
                  </div>
                  <div className="w-full md:w-[40%] flex flex-col border-l border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
                    <div className="h-12 border-b border-neutral-200 dark:border-neutral-800 hidden md:flex items-center justify-between px-4 font-bold shrink-0">
                      <button onClick={() => setCreateStep('select')} className="hover:opacity-70"><ChevronLeft className="w-6 h-6" /></button>
                      <span>Create new post</span>
                      <button onClick={handleSharePost} className="text-blue-500 hover:text-blue-600">Share</button>
                    </div>
                    <div className="p-4 flex items-center gap-3 border-b border-neutral-200 dark:border-neutral-800">
                      <div className="w-8 h-8 rounded-full overflow-hidden relative">
                        <Image src={currentUser.avatarUrl} alt={currentUser.username} fill className="object-cover" />
                      </div>
                      <span className="font-semibold">{currentUser.username}</span>
                    </div>
                    <div className="p-4 flex-1">
                      <textarea 
                        placeholder="Write a caption..." 
                        className="w-full h-full bg-transparent resize-none outline-none text-sm"
                        value={caption}
                        onChange={(e) => setCaption(e.target.value)}
                      />
                    </div>
                    <div className="p-4 border-t border-neutral-200 dark:border-neutral-800 flex justify-between items-center text-neutral-500">
                      <Smile className="w-5 h-5 cursor-pointer hover:text-neutral-700 dark:hover:text-neutral-300" />
                      <span className="text-xs">{caption.length}/2,200</span>
                    </div>
                  </div>
                </div>
              )}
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

function NavItem({ href, icon, label, isActive, className = '' }: { href: string, icon: React.ReactNode, label: string, isActive: boolean, className?: string }) {
  return (
    <Link href={href} className={`flex items-center gap-4 p-3 hover:bg-neutral-100 dark:hover:bg-neutral-900 rounded-lg transition-colors group ${className}`}>
      <div className="group-hover:scale-105 transition-transform">{icon}</div>
      <span className={`hidden lg:block text-base ${isActive ? 'font-bold' : ''}`}>{label}</span>
    </Link>
  );
}
