import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, Phone, Video, MoreVertical, Send, Paperclip, Smile, ArrowLeft } from "lucide-react";
import { BottomNav } from "../components/BottomNav";

interface Message {
  id: number;
  text: string;
  time: string;
  isMine: boolean;
}

interface Conversation {
  id: number;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
}

export function MessagesPage() {
  const [selectedChat, setSelectedChat] = useState<number | null>(null);
  const [messageText, setMessageText] = useState("");

  const conversations: Conversation[] = [
    {
      id: 1,
      name: "Sarah Johnson",
      avatar: "S",
      lastMessage: "Thanks for the update on the project!",
      time: "2m",
      unread: 2,
      online: true,
    },
    {
      id: 2,
      name: "TechStart Liberia",
      avatar: "T",
      lastMessage: "We'd like to schedule an interview",
      time: "1h",
      unread: 1,
      online: true,
    },
    {
      id: 3,
      name: "Michael Davis",
      avatar: "M",
      lastMessage: "Could you send me the portfolio?",
      time: "3h",
      unread: 0,
      online: false,
    },
    {
      id: 4,
      name: "Creative Agency LR",
      avatar: "C",
      lastMessage: "Your proposal looks great!",
      time: "5h",
      unread: 0,
      online: false,
    },
    {
      id: 5,
      name: "Emma Williams",
      avatar: "E",
      lastMessage: "See you tomorrow at 10am",
      time: "1d",
      unread: 0,
      online: false,
    },
  ];

  const messages: Record<number, Message[]> = {
    1: [
      { id: 1, text: "Hi! I saw your profile and I'm interested in your services", time: "10:30 AM", isMine: false },
      { id: 2, text: "Hello! Thanks for reaching out. I'd be happy to help.", time: "10:32 AM", isMine: true },
      { id: 3, text: "Great! Can we discuss the project requirements?", time: "10:33 AM", isMine: false },
      { id: 4, text: "Of course! What kind of project are you working on?", time: "10:35 AM", isMine: true },
      { id: 5, text: "We need a mobile app for our business", time: "10:36 AM", isMine: false },
      { id: 6, text: "Thanks for the update on the project!", time: "10:38 AM", isMine: false },
    ],
    2: [
      { id: 1, text: "Thank you for applying to our Full-Stack Developer position", time: "9:15 AM", isMine: false },
      { id: 2, text: "Thank you! I'm very interested in this opportunity.", time: "9:20 AM", isMine: true },
      { id: 3, text: "We'd like to schedule an interview", time: "9:45 AM", isMine: false },
    ],
  };

  const handleSendMessage = () => {
    if (messageText.trim() && selectedChat) {
      // In a real app, this would send the message to the backend
      setMessageText("");
    }
  };

  const selectedConversation = conversations.find((c) => c.id === selectedChat);

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900 pb-32">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700 px-4 md:px-6 py-4 sticky top-0 z-10"
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-10 md:size-12 bg-black dark:bg-white rounded-2xl flex items-center justify-center">
              <span className="text-white dark:text-black text-lg md:text-xl">G</span>
            </div>
            <div>
              <span className="text-lg md:text-xl font-bold block text-neutral-900 dark:text-white">Messages</span>
              <span className="text-xs text-neutral-400 hidden md:block">Stay connected</span>
            </div>
          </div>
          <button className="p-2 md:p-3 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-xl transition-colors">
            <MoreVertical className="size-5 md:size-6 text-neutral-900 dark:text-white" />
          </button>
        </div>
      </motion.header>

      {/* Mobile/Tablet View */}
      <div className="flex-1 flex overflow-hidden">
        {/* Conversations List */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className={`${
            selectedChat ? "hidden lg:flex" : "flex"
          } flex-col w-full lg:w-96 border-r border-neutral-200 bg-white`}
        >
          {/* Header */}
          <div className="px-4 md:px-6 py-4 border-b border-neutral-200">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-xl md:text-2xl font-bold">Messages</h1>
              <button className="p-2 hover:bg-neutral-100 rounded-xl transition-colors">
                <MoreVertical className="size-5 md:size-6" />
              </button>
            </div>

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-4 md:size-5 text-neutral-400" />
              <input
                type="text"
                placeholder="Search messages..."
                className="w-full pl-11 md:pl-12 pr-4 py-2 md:py-3 bg-neutral-50 border-2 border-neutral-200 rounded-xl outline-none focus:border-emerald-500 transition-all text-sm md:text-base"
              />
            </div>
          </div>

          {/* Conversations */}
          <div className="flex-1 overflow-y-auto">
            {conversations.map((conv) => (
              <motion.button
                key={conv.id}
                whileHover={{ backgroundColor: "rgb(250 250 250)" }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedChat(conv.id)}
                className={`w-full px-4 md:px-6 py-4 flex items-start gap-3 border-b border-neutral-100 transition-colors text-left ${
                  selectedChat === conv.id ? "bg-emerald-50" : ""
                }`}
              >
                <div className="relative flex-shrink-0">
                  <div className="size-12 md:size-14 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-lg md:text-xl">
                    {conv.avatar}
                  </div>
                  {conv.online && (
                    <span className="absolute bottom-0 right-0 size-3 md:size-4 bg-emerald-500 border-2 border-white rounded-full"></span>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="font-bold text-sm md:text-base truncate">{conv.name}</h3>
                    <span className="text-xs md:text-sm text-neutral-400 whitespace-nowrap ml-2">
                      {conv.time}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-xs md:text-sm text-neutral-600 truncate">
                      {conv.lastMessage}
                    </p>
                    {conv.unread > 0 && (
                      <span className="ml-2 size-5 md:size-6 bg-emerald-600 text-white text-[10px] md:text-xs font-medium rounded-full flex items-center justify-center flex-shrink-0">
                        {conv.unread}
                      </span>
                    )}
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Chat Area */}
        <AnimatePresence mode="wait">
          {selectedChat ? (
            <motion.div
              key={selectedChat}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-1 flex flex-col bg-neutral-50"
            >
              {/* Chat Header */}
              <div className="px-4 md:px-6 py-4 bg-white border-b border-neutral-200 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setSelectedChat(null)}
                    className="lg:hidden p-2 hover:bg-neutral-100 rounded-xl transition-colors"
                  >
                    <ArrowLeft className="size-5" />
                  </button>
                  <div className="relative">
                    <div className="size-10 md:size-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-base md:text-lg">
                      {selectedConversation?.avatar}
                    </div>
                    {selectedConversation?.online && (
                      <span className="absolute bottom-0 right-0 size-3 bg-emerald-500 border-2 border-white rounded-full"></span>
                    )}
                  </div>
                  <div>
                    <h2 className="font-bold text-sm md:text-base">{selectedConversation?.name}</h2>
                    <p className="text-xs md:text-sm text-neutral-500">
                      {selectedConversation?.online ? "Active now" : "Offline"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2 md:p-3 hover:bg-neutral-100 rounded-xl transition-colors"
                  >
                    <Phone className="size-4 md:size-5" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2 md:p-3 hover:bg-neutral-100 rounded-xl transition-colors"
                  >
                    <Video className="size-4 md:size-5" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2 md:p-3 hover:bg-neutral-100 rounded-xl transition-colors"
                  >
                    <MoreVertical className="size-4 md:size-5" />
                  </motion.button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto px-4 md:px-6 py-6 space-y-4">
                {messages[selectedChat]?.map((msg, index) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`flex ${msg.isMine ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] md:max-w-[70%] ${
                        msg.isMine
                          ? "bg-black text-white"
                          : "bg-white text-neutral-900"
                      } rounded-2xl md:rounded-3xl px-4 md:px-5 py-3 md:py-4 shadow-sm`}
                    >
                      <p className="text-sm md:text-base mb-1">{msg.text}</p>
                      <p
                        className={`text-[10px] md:text-xs ${
                          msg.isMine ? "text-neutral-300" : "text-neutral-400"
                        }`}
                      >
                        {msg.time}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Message Input */}
              <div className="px-4 md:px-6 py-4 bg-white border-t border-neutral-200">
                <div className="flex items-end gap-2 md:gap-3">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2 md:p-3 hover:bg-neutral-100 rounded-xl transition-colors flex-shrink-0"
                  >
                    <Paperclip className="size-5 md:size-6 text-neutral-600" />
                  </motion.button>

                  <div className="flex-1 flex items-end gap-2 bg-neutral-50 rounded-2xl md:rounded-3xl px-4 md:px-5 py-3 md:py-4 border-2 border-neutral-200 focus-within:border-emerald-500 transition-all">
                    <textarea
                      value={messageText}
                      onChange={(e) => setMessageText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          handleSendMessage();
                        }
                      }}
                      placeholder="Type a message..."
                      rows={1}
                      className="flex-1 bg-transparent outline-none resize-none text-sm md:text-base max-h-32"
                    />
                    <button className="p-1 hover:bg-neutral-200 rounded-lg transition-colors flex-shrink-0">
                      <Smile className="size-5 md:size-6 text-neutral-600" />
                    </button>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleSendMessage}
                    className="p-3 md:p-4 bg-black rounded-xl md:rounded-2xl flex-shrink-0"
                  >
                    <Send className="size-5 md:size-6 text-white" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="hidden lg:flex flex-1 items-center justify-center bg-neutral-50"
            >
              <div className="text-center">
                <div className="size-24 bg-neutral-200 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="size-12 text-neutral-400" />
                </div>
                <h3 className="text-xl font-bold mb-2">Select a conversation</h3>
                <p className="text-neutral-500">Choose a message from the list to start chatting</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Navigation - Only show when no chat is selected on mobile */}
      <div className={selectedChat ? "hidden lg:block" : "block"}>
        <BottomNav />
      </div>
    </div>
  );
}