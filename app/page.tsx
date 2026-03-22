'use client';

import Stories from '@/components/Stories';
import Post from '@/components/Post';
import { posts, users } from '@/lib/data';
import { Heart, MessageCircle, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

function SuggestedUsers() {
  const [suggested, setSuggested] = useState(users.slice(4, 9));
  const [following, setFollowing] = useState<Record<string, boolean>>({});

  const handleRemove = (id: string) => {
    setSuggested(suggested.filter(u => u.id !== id));
  };

  const toggleFollow = (id: string) => {
    setFollowing(prev => ({ ...prev, [id]: !prev[id] }));
  };

  if (suggested.length === 0) return null;

  return (
    <div className="py-4 border-b border-neutral-200 dark:border-neutral-800 md:border md:rounded-lg md:bg-white md:dark:bg-black md:mb-4">
      <div className="flex justify-between items-center px-4 mb-3">
        <span className="font-semibold text-sm text-neutral-500">Suggested for you</span>
        <button className="text-blue-500 text-sm font-semibold hover:text-blue-400">See All</button>
      </div>
      <div className="flex gap-2 overflow-x-auto no-scrollbar px-4 pb-2">
        {suggested.map(user => {
          const isFollowing = following[user.id];
          return (
            <div key={user.id} className="flex flex-col items-center border border-neutral-200 dark:border-neutral-800 rounded-lg p-4 min-w-[160px] shrink-0 relative">
              <button onClick={() => handleRemove(user.id)} className="absolute top-2 right-2 text-neutral-400 hover:text-neutral-500">×</button>
              <Link href={`/${user.username}`} className="w-16 h-16 rounded-full overflow-hidden relative mb-2 hover:opacity-70">
                <Image src={user.avatarUrl} alt={user.username} fill className="object-cover" />
              </Link>
              <Link href={`/${user.username}`} className="font-semibold text-sm truncate w-full text-center hover:opacity-70">{user.username}</Link>
              <span className="text-xs text-neutral-500 mb-4 truncate w-full text-center">Followed by junaid.ali</span>
              <button 
                onClick={() => toggleFollow(user.id)}
                className={`w-full font-semibold py-1.5 rounded-lg text-sm transition-colors ${
                  isFollowing 
                    ? 'bg-neutral-200 text-black dark:bg-neutral-800 dark:text-white hover:bg-neutral-300 dark:hover:bg-neutral-700' 
                    : 'bg-blue-500 text-white hover:bg-blue-600'
                }`}
              >
                {isFollowing ? 'Following' : 'Follow'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="w-full h-full">
      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-14 bg-white dark:bg-black border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between px-4 z-40 transition-colors">
        <Link href="/" className="flex items-center">
          <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Instagram_logo.svg" alt="Instagram" className="h-8 dark:invert" />
        </Link>
        <div className="flex items-center gap-4">
          <button className="hover:opacity-70 transition-opacity"><Heart className="w-6 h-6" /></button>
          <Link href="/messages" className="relative hover:opacity-70 transition-opacity">
            <MessageCircle className="w-6 h-6" />
            <div className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold border border-white dark:border-black">2</div>
          </Link>
        </div>
      </div>

      <div className="max-w-xl mx-auto w-full pt-14 md:pt-8 pb-20">
        <Stories />
        <div className="flex flex-col md:gap-4 mt-4">
          {posts.map((post, index) => (
            <div key={post.id}>
              <Post post={post} />
              {/* Inject Suggested Users after the first post */}
              {index === 0 && <SuggestedUsers />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
