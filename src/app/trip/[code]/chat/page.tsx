"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { 
  MessageSquare, 
  Send, 
  Video, 
  VideoOff, 
  Mic, 
  MicOff, 
  PhoneOff, 
  Users, 
  Sparkles, 
  ShieldCheck, 
  Maximize2, 
  Minimize2,
  X
} from "lucide-react";
import { INITIAL_MESSAGES, INITIAL_MEMBERS, MessageItem } from "@/lib/mock-data";

export default function ChatPage() {
  const params = useParams();
  const tripCode = (params?.code as string)?.toUpperCase() || "GOA789";

  const [messages, setMessages] = useState<MessageItem[]>(INITIAL_MESSAGES);
  const [inputText, setInputText] = useState("");
  const [isVideoActive, setIsVideoActive] = useState(false);
  const [isMicMuted, setIsMicMuted] = useState(false);
  const [isVideoMuted, setIsVideoMuted] = useState(false);
  const [filterMode, setFilterMode] = useState<"ALL" | "ALERTS" | "CHAT">("ALL");

  const filteredMessages = messages.filter((m) => {
    if (filterMode === "ALERTS") return m.isSystem;
    if (filterMode === "CHAT") return !m.isSystem;
    return true;
  });

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMsg: MessageItem = {
      id: `m-${Date.now()}`,
      sender: "You (Member)",
      avatar: "ME",
      content: inputText.trim(),
      timestamp: "Just now",
    };

    setMessages([...messages, newMsg]);
    setInputText("");
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center space-x-2">
            <MessageSquare className="w-6 h-6 text-purple-400" />
            <span>Real-Time Squad Hub & Video Call</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Group channel #{tripCode}. Real-time socket updates for chats, itinerary votes, and calls.
          </p>
        </div>

        {/* Video Call Trigger */}
        <button
          onClick={() => setIsVideoActive(!isVideoActive)}
          className={`inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all self-start sm:self-auto ${
            isVideoActive
              ? "bg-rose-600 hover:bg-rose-500 text-white shadow-lg shadow-rose-600/30"
              : "bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-400 text-white shadow-lg shadow-purple-500/20"
          }`}
        >
          <Video className="w-4 h-4" />
          <span>{isVideoActive ? "End Squad Video Call" : "Start Group Video Call"}</span>
        </button>
      </div>

      {/* 2-Column Chat Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Active Squad Members (1 col) */}
        <div className="bg-slate-900 rounded-2xl p-4 border border-slate-800 space-y-4 h-fit">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-xs">
            <span className="font-bold text-white uppercase tracking-wider">Squad Room</span>
            <span className="text-emerald-400 flex items-center space-x-1 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>5 Active</span>
            </span>
          </div>

          <div className="space-y-2">
            {INITIAL_MEMBERS.map((m) => (
              <div
                key={m.id}
                className="p-2 rounded-xl bg-slate-950 border border-slate-800 flex items-center space-x-2.5"
              >
                <div className="w-7 h-7 rounded-lg bg-sky-950 text-sky-400 border border-sky-800 flex items-center justify-center text-xs font-bold">
                  {m.avatar}
                </div>
                <div className="flex-1 truncate">
                  <p className="text-xs font-semibold text-white truncate">{m.name}</p>
                  <p className="text-[10px] text-slate-500">{m.role}</p>
                </div>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              </div>
            ))}
          </div>
        </div>

        {/* Chat Feed (3 cols) */}
        <div className="lg:col-span-3 bg-slate-900 rounded-2xl border border-slate-800 flex flex-col h-[580px] overflow-hidden">
          {/* Filter Bar */}
          <div className="p-3 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center space-x-1">
              {(["ALL", "CHAT", "ALERTS"] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setFilterMode(mode)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                    filterMode === mode
                      ? "bg-purple-600 text-white"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {mode === "ALL" ? "All Activity" : mode === "CHAT" ? "Chat Only" : "System Alerts"}
                </button>
              ))}
            </div>
            <span className="text-[11px] text-slate-400 font-mono">Socket.io Connected</span>
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3">
            {filteredMessages.map((msg) => {
              if (msg.isSystem) {
                return (
                  <div
                    key={msg.id}
                    className="p-2.5 rounded-xl bg-sky-950/60 border border-sky-800/60 text-sky-300 text-xs flex items-center space-x-2"
                  >
                    <span className="text-sm">⚡</span>
                    <span className="flex-1">{msg.content}</span>
                    <span className="text-[10px] text-sky-400 font-mono">{msg.timestamp}</span>
                  </div>
                );
              }

              const isMe = msg.sender.includes("You");

              return (
                <div
                  key={msg.id}
                  className={`flex items-start space-x-2.5 ${isMe ? "justify-end" : "justify-start"}`}
                >
                  {!isMe && (
                    <div className="w-7 h-7 rounded-lg bg-indigo-600 text-white flex items-center justify-center text-xs font-bold shrink-0">
                      {msg.avatar}
                    </div>
                  )}

                  <div
                    className={`max-w-md p-3 rounded-2xl text-xs space-y-1 ${
                      isMe
                        ? "bg-purple-600 text-white rounded-br-none"
                        : "bg-slate-950 border border-slate-800 text-slate-200 rounded-bl-none"
                    }`}
                  >
                    <div className="flex items-center justify-between space-x-3 text-[10px] opacity-75">
                      <span className="font-semibold">{msg.sender}</span>
                      <span>{msg.timestamp}</span>
                    </div>
                    <p className="leading-relaxed">{msg.content}</p>
                  </div>

                  {isMe && (
                    <div className="w-7 h-7 rounded-lg bg-purple-700 text-white flex items-center justify-center text-xs font-bold shrink-0">
                      ME
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Send Input */}
          <form onSubmit={handleSendMessage} className="p-3 bg-slate-950 border-t border-slate-800 flex items-center space-x-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Message your squad in #GOA789..."
              className="flex-1 py-2.5 px-4 bg-slate-900 border border-slate-800 rounded-xl text-xs sm:text-sm text-white focus:border-purple-500 outline-none"
            />
            <button
              type="submit"
              className="p-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      {/* Floating Picture-in-Picture Video Call Window */}
      {isVideoActive && (
        <div className="fixed bottom-6 right-6 z-50 w-80 sm:w-96 bg-slate-900 border border-purple-500/40 rounded-3xl shadow-2xl overflow-hidden animate-in slide-in-from-bottom-5">
          {/* Video Header */}
          <div className="p-3 bg-slate-950/90 border-b border-slate-800 flex items-center justify-between text-xs text-white">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
              <span className="font-bold">Live Call ({tripCode})</span>
            </div>
            <button
              onClick={() => setIsVideoActive(false)}
              className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Video Mock Streams Grid */}
          <div className="p-3 grid grid-cols-2 gap-2 bg-slate-950">
            <div className="h-28 rounded-xl bg-slate-800 relative overflow-hidden flex items-center justify-center text-xs font-bold text-white border border-slate-700">
              <div className="text-center space-y-1">
                <span className="text-2xl">🌴</span>
                <p>You</p>
              </div>
              <span className="absolute bottom-1.5 left-1.5 text-[9px] bg-slate-950/80 px-1 rounded text-white">
                {isMicMuted ? "Muted" : "Active"}
              </span>
            </div>

            <div className="h-28 rounded-xl bg-indigo-950 relative overflow-hidden flex items-center justify-center text-xs font-bold text-white border border-indigo-800">
              <div className="text-center space-y-1">
                <span className="text-2xl">😎</span>
                <p>Priya</p>
              </div>
              <span className="absolute bottom-1.5 left-1.5 text-[9px] bg-slate-950/80 px-1 rounded text-emerald-400">
                Speaking...
              </span>
            </div>
          </div>

          {/* Controls Bar */}
          <div className="p-3 bg-slate-900 border-t border-slate-800 flex items-center justify-center space-x-3">
            <button
              onClick={() => setIsMicMuted(!isMicMuted)}
              className={`p-2.5 rounded-full ${
                isMicMuted ? "bg-rose-600 text-white" : "bg-slate-800 text-slate-300 hover:text-white"
              }`}
              title={isMicMuted ? "Unmute Mic" : "Mute Mic"}
            >
              {isMicMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setIsVideoMuted(!isVideoMuted)}
              className={`p-2.5 rounded-full ${
                isVideoMuted ? "bg-rose-600 text-white" : "bg-slate-800 text-slate-300 hover:text-white"
              }`}
              title={isVideoMuted ? "Turn On Video" : "Turn Off Video"}
            >
              {isVideoMuted ? <VideoOff className="w-4 h-4" /> : <Video className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setIsVideoActive(false)}
              className="p-2.5 rounded-full bg-rose-600 hover:bg-rose-500 text-white"
              title="Hang Up"
            >
              <PhoneOff className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
