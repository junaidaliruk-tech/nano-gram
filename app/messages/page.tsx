'use client';

import { chats as initialChats, currentUser } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';
import { Edit, Camera, MessageCircle, Phone, Video, Info, Image as ImageIcon, Mic, Heart, Smile } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

export default function Messages() {
  const [chats, setChats] = useState(initialChats);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const activeChat = chats.find(c => c.id === activeChatId);
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeChat?.messages]);

  const handleSendMessage = () => {
    if (!inputText.trim() || !activeChatId) return;

    const newMessage = {
      id: `msg-${Date.now()}`,
      senderId: currentUser.id,
      text: inputText.trim(),
      time: 'Just now',
      isRead: false,
    };

    setChats(prevChats => 
      prevChats.map(chat => {
        if (chat.id === activeChatId) {
          return {
            ...chat,
            messages: [...chat.messages, newMessage]
          };
        }
        return chat;
      })
    );
    setInputText('');
  };

  return (
    <div className="flex h-full md:h-screen bg-white dark:bg-black w-full transition-colors">
      {/* Sidebar */}
      <div className={`w-full md:w-[350px] border-r border-neutral-200 dark:border-neutral-800 flex flex-col ${activeChatId ? 'hidden md:flex' : 'flex'}`}>
        <div className="h-14 md:h-16 flex items-center justify-between px-4 border-b border-neutral-200 dark:border-neutral-800 shrink-0">
          <div className="font-bold text-xl flex items-center gap-1 cursor-pointer">
            {currentUser.username} <span className="text-xs">▼</span>
          </div>
          <button className="hover:opacity-70 transition-opacity"><Edit className="w-6 h-6" /></button>
        </div>
        <div className="p-4 shrink-0">
          <div className="font-bold mb-4">Messages</div>
        </div>
        <div className="flex-1 overflow-y-auto pb-20 md:pb-0">
          {chats.map(chat => (
            <div 
              key={chat.id} 
              onClick={() => setActiveChatId(chat.id)}
              className={`flex items-center gap-3 px-4 py-2 hover:bg-neutral-100 dark:hover:bg-neutral-900 cursor-pointer transition-colors ${activeChatId === chat.id ? 'bg-neutral-100 dark:bg-neutral-900' : ''}`}
            >
              <div className="w-14 h-14 rounded-full overflow-hidden relative shrink-0">
                <Image src={chat.user.avatarUrl} alt={chat.user.username} fill className="object-cover" />
                {chat.user.isOnline && (
                  <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white dark:border-black" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className={`truncate ${chat.unread ? 'font-bold' : 'font-semibold'}`}>{chat.user.fullName}</div>
                <div className={`text-sm truncate ${chat.unread ? 'font-bold text-black dark:text-white' : 'text-neutral-500'}`}>
                  {chat.user.isTyping ? (
                    <span className="italic">Typing...</span>
                  ) : (
                    <>{chat.messages[chat.messages.length - 1]?.text} • {chat.messages[chat.messages.length - 1]?.time}</>
                  )}
                </div>
              </div>
              {chat.unread ? (
                <div className="w-2 h-2 bg-blue-500 rounded-full shrink-0" />
              ) : (
                <Camera className="w-6 h-6 text-neutral-500 shrink-0 hover:text-neutral-700 dark:hover:text-neutral-300 transition-colors" />
              )}
            </div>
          ))}
        </div>
      </div>
      
      {/* Main Chat Area */}
      {activeChat ? (
        <div className={`flex-1 flex flex-col ${!activeChatId ? 'hidden md:flex' : 'flex'}`}>
          {/* Chat Header */}
          <div className="h-14 md:h-16 flex items-center justify-between px-4 border-b border-neutral-200 dark:border-neutral-800 shrink-0">
            <div className="flex items-center gap-3">
              <button className="md:hidden hover:opacity-70 transition-opacity" onClick={() => setActiveChatId(null)}>←</button>
              <Link href={`/${activeChat.user.username}`} className="w-8 h-8 rounded-full overflow-hidden relative cursor-pointer hover:opacity-70">
                <Image src={activeChat.user.avatarUrl} alt={activeChat.user.username} fill className="object-cover" />
                {activeChat.user.isOnline && (
                  <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border border-white dark:border-black" />
                )}
              </Link>
              <Link href={`/${activeChat.user.username}`} className="flex flex-col cursor-pointer hover:opacity-70">
                <div className="font-semibold text-sm">{activeChat.user.fullName}</div>
                {activeChat.user.isOnline && <div className="text-xs text-neutral-500">Active now</div>}
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <button className="hover:opacity-70 transition-opacity"><Phone className="w-6 h-6" /></button>
              <button className="hover:opacity-70 transition-opacity"><Video className="w-6 h-6" /></button>
              <button className="hover:opacity-70 transition-opacity"><Info className="w-6 h-6" /></button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 pb-20 md:pb-4">
            <div className="flex flex-col items-center justify-center py-8">
              <Link href={`/${activeChat.user.username}`} className="w-24 h-24 rounded-full overflow-hidden relative mb-4 cursor-pointer hover:opacity-70">
                <Image src={activeChat.user.avatarUrl} alt={activeChat.user.username} fill className="object-cover" />
              </Link>
              <Link href={`/${activeChat.user.username}`} className="font-bold text-xl cursor-pointer hover:opacity-70">{activeChat.user.fullName}</Link>
              <div className="text-neutral-500 text-sm">@{activeChat.user.username}</div>
              <Link href={`/${activeChat.user.username}`} className="bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors px-4 py-1.5 rounded-lg font-semibold text-sm mt-4">View Profile</Link>
            </div>

            {activeChat.messages.map((msg, idx) => {
              const isMe = msg.senderId === currentUser.id;
              const showReadReceipt = isMe && msg.isRead && idx === activeChat.messages.length - 1;
              
              return (
                <div key={msg.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'} group`}>
                  <div className={`flex ${isMe ? 'justify-end' : 'justify-start'} w-full`}>
                    {!isMe && (
                      <div className="w-7 h-7 rounded-full overflow-hidden relative shrink-0 mr-2 self-end cursor-pointer">
                        <Image src={activeChat.user.avatarUrl} alt={activeChat.user.username} fill className="object-cover" />
                      </div>
                    )}
                    <div className={`max-w-[70%] rounded-2xl px-4 py-2 text-sm relative ${isMe ? 'bg-blue-500 text-white' : 'bg-neutral-200 dark:bg-neutral-800 text-black dark:text-white'}`}>
                      {msg.text}
                      {msg.isLiked && (
                        <div className="absolute -bottom-2 -right-2 bg-white dark:bg-neutral-900 rounded-full p-1 border border-neutral-200 dark:border-black shadow-sm">
                          <Heart className="w-3 h-3 fill-red-500 text-red-500" />
                        </div>
                      )}
                    </div>
                    {isMe && <div className="w-7 h-7 ml-2" />} {/* Spacer for alignment */}
                  </div>
                  {showReadReceipt && (
                    <div className="text-xs text-neutral-500 mt-1 mr-9">Seen</div>
                  )}
                </div>
              );
            })}

            {/* Typing Indicator */}
            {activeChat.user.isTyping && (
              <div className="flex justify-start w-full mt-2">
                <div className="w-7 h-7 rounded-full overflow-hidden relative shrink-0 mr-2 self-end">
                  <Image src={activeChat.user.avatarUrl} alt={activeChat.user.username} fill className="object-cover" />
                </div>
                <div className="bg-neutral-200 dark:bg-neutral-800 rounded-2xl px-4 py-3 flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-neutral-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-1.5 h-1.5 bg-neutral-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-1.5 h-1.5 bg-neutral-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 shrink-0 bg-white dark:bg-black fixed md:relative bottom-0 left-0 right-0 z-40 pb-safe md:pb-4">
            <div className="border border-neutral-300 dark:border-neutral-700 rounded-full flex items-center px-4 py-2 gap-3 bg-white dark:bg-black">
              <button className="hover:opacity-70 transition-opacity"><Smile className="w-6 h-6 text-neutral-500" /></button>
              <input 
                type="text" 
                placeholder="Message..." 
                className="bg-transparent outline-none flex-1 text-sm"
                value={inputText}
                onChange={e => setInputText(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter') handleSendMessage();
                }}
              />
              {inputText.length > 0 ? (
                <button onClick={handleSendMessage} className="text-blue-500 font-semibold text-sm hover:text-blue-400 transition-colors">Send</button>
              ) : (
                <>
                  <button className="hover:opacity-70 transition-opacity"><Mic className="w-6 h-6 text-neutral-500" /></button>
                  <button className="hover:opacity-70 transition-opacity"><ImageIcon className="w-6 h-6 text-neutral-500" /></button>
                  <button className="hover:opacity-70 transition-opacity"><Heart className="w-6 h-6 text-neutral-500" /></button>
                </>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="hidden md:flex flex-1 flex-col items-center justify-center">
          <div className="w-24 h-24 border-2 border-black dark:border-white rounded-full flex items-center justify-center mb-4">
            <MessageCircle className="w-12 h-12" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Your Messages</h2>
          <p className="text-neutral-500 mb-6">Send private photos and messages to a friend or group.</p>
          <button onClick={() => setActiveChatId(chats[0]?.id)} className="bg-blue-500 hover:bg-blue-600 transition-colors text-white px-4 py-2 rounded-lg font-semibold">Send Message</button>
        </div>
      )}
    </div>
  );
}
