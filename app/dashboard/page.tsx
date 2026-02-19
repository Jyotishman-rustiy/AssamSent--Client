"use client"

import React, { useState, useEffect, useRef } from "react"
import {
  Send,
  Trash2,
  Menu,
  X,
  TerminalSquare,
  Code2,
  Share2
} from "lucide-react"
import { ModeToggle } from "@/components/themes/dark.mode" // Keep your dark mode toggle!
import Link from "next/link"

// --- CONFIGURATION: Updated to exactly match FastAPI backend keys ---
const MODELS = [
  { 
    id: "MuRIL", 
    name: "MuRIL", 
    version: "Transformer", 
    desc: "State-of-the-art for Indic languages.",
    latency: 120 
  },
  { 
    id: "indicBERT", 
    name: "indicBERT", 
    version: "v1.1", 
    desc: "Transformer pre-trained on Indic languages.",
    latency: 120 
  },
  { 
    id: "XLM-R", 
    name: "XLM-R", 
    version: "base-cased", 
    desc: "XLM-RoBERTa (Cross-lingual).",
    latency: 140 
  },
  { 
    id: "CNN_BiLSTM", 
    name: "CNN_BiLSTM", 
    version: "legacy", 
    desc: "Lightweight Deep Learning architecture.",
    latency: 45 
  },
  { 
    id: "SVM", 
    name: "SVM", 
    version: "scikit-learn", 
    desc: "Classical baseline (TF-IDF features).",
    latency: 5 
  },
]

type Message = {
  id: string
  role: "user" | "assistant"
  text?: string
  data?: {
    sentiment: "POSITIVE" | "NEGATIVE" | "NEUTRAL"
    score: number
    model_id: string
    inference_time: string
    tokens: number
  }
}

export default function ProfessionalChat() {
  const [selectedModel, setSelectedModel] = useState(MODELS[0])
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const [isSidebarOpen, setSidebarOpen] = useState(true) 

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isTyping])

  const handleSend = async () => {
    if (!input.trim()) return

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      text: input,
    }

    setMessages(prev => [...prev, userMsg])
    setInput("")
    setIsTyping(true)

    try {
      // LIVE API CALL TO FASTAPI
      const response = await fetch('http://127.0.0.1:8000/api/v1/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: userMsg.text,
          model_name: selectedModel.id, 
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to reach backend API');
      }

      const data = await response.json();

      // Ensure sentiment matches our strict types
      const rawSentiment = data.sentiment.toUpperCase();
      const mappedSentiment = ["POSITIVE", "NEGATIVE", "NEUTRAL"].includes(rawSentiment) 
        ? rawSentiment as "POSITIVE" | "NEGATIVE" | "NEUTRAL"
        : "NEUTRAL";

      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        data: {
          sentiment: mappedSentiment,
          score: data.confidence,
          model_id: selectedModel.id,
          inference_time: `${data.processing_time_ms}ms`,
          tokens: userMsg.text?.length || 0 
        }
      }

      setMessages(prev => [...prev, botMsg])
      
    } catch (error) {
      console.error("API Error:", error);
      // Fallback message if the FastAPI server is turned off
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        text: "Error: Could not connect to the AssamSent backend. Ensure FastAPI is running on port 8000."
      }
      setMessages(prev => [...prev, errorMsg])
    } finally {
      setIsTyping(false)
    }
  }

  return (
    <div className="flex h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 font-sans selection:bg-indigo-500/20">
      
      {/* ─── SIDEBAR ──────────────────────────────────────────────────────── */}
      <aside 
        className={`${isSidebarOpen ? "w-80" : "w-0"} transition-all duration-300 border-r border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 flex flex-col overflow-hidden relative z-20`}
      >
        <Link href="/">
        <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
         
            <div className="flex items-center gap-2 font-bold">
            
             <div className="w-5 h-5 bg-indigo-600 rounded-sm" ></div>
                <span>AssamSent</span>
            
               
            </div>
            
            <button onClick={() => setSidebarOpen(false)} className="md:hidden text-zinc-500"><X size={18} /></button>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-1">
            <div className="px-3 py-2 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Models</div>
            {MODELS.map((model) => (
                <button
                    key={model.id}
                    onClick={() => setSelectedModel(model)}
                    className={`w-full text-left px-3 py-3 rounded-md text-sm transition-colors border ${
                        selectedModel.id === model.id
                            ? "bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 shadow-sm"
                            : "border-transparent text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50"
                    }`}
                >
                    <div className="flex items-center justify-between mb-1">
                        <span className="font-medium">{model.name}</span>
                        {selectedModel.id === model.id && <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />}
                    </div>
                    <div className="text-xs text-zinc-500 truncate">{model.version}</div>
                </button>
            ))}
        </div>

        <div className="p-4 border-t border-zinc-200 dark:border-zinc-800">
            <button 
                onClick={() => setMessages([])} 
                className="flex items-center gap-2 text-xs text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-300 w-full px-2 py-2 rounded hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors"
            >
                <Trash2 size={14} /> Clear History
            </button>
        </div>
        </Link>
      </aside>

      {/* ─── MAIN CHAT ────────────────────────────────────────────────────── */}
      <main className="flex-1 flex flex-col min-w-0 bg-white dark:bg-zinc-950 relative">
        
        {/* Header */}
        <header className="h-14 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between px-4 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-sm sticky top-0 z-10">
            <div className="flex items-center gap-4">
                <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200">
                    <Menu size={18} />
                </button>
                <div className="flex flex-col">
                    <span className="text-sm font-semibold">{selectedModel.name}</span>
                    <span className="text-[10px] text-zinc-500 font-mono">Status: Online</span>
                </div>
            </div>
            <div className="flex gap-2 items-center">
                <ModeToggle/>
                <button className="p-2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"><Share2 size={16} /></button>
                <button className="p-2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"><Code2 size={16} /></button>
            </div>
        </header>

        {/* Message List */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-8">
            {messages.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center text-zinc-400">
                    <TerminalSquare size={48} className="mb-4 text-zinc-200 dark:text-zinc-800" />
                    <p className="text-sm">Select a model and start testing.</p>
                </div>
            )}
            
            {messages.map((msg) => (
                <div key={msg.id} className={`flex gap-4 max-w-3xl mx-auto ${msg.role === 'assistant' ? '' : 'flex-row-reverse'}`}>
                    
                    {/* Avatar */}
                    <div className={`
                        flex-shrink-0 w-8 h-8 rounded flex items-center justify-center text-xs font-bold
                        ${msg.role === 'user' ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400' : 'bg-indigo-600 text-white'}
                    `}>
                        {msg.role === 'user' ? 'U' : 'AI'}
                    </div>

                    {/* Content */}
                    <div className={`flex-1 ${msg.role === 'user' ? 'text-right' : ''}`}>
                        {msg.role === 'user' ? (
                            <div className="inline-block text-sm bg-zinc-100 dark:bg-zinc-800 px-4 py-2 rounded-lg text-zinc-900 dark:text-zinc-100">
                                {msg.text}
                            </div>
                        ) : msg.text ? (
                            <div className="inline-block text-sm bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400 px-4 py-2 rounded-lg border border-rose-200 dark:border-rose-800">
                                {msg.text}
                            </div>
                        ) : (
                            <div className="border border-zinc-200 dark:border-zinc-800 rounded-lg overflow-hidden bg-zinc-50 dark:bg-zinc-900/40 w-full md:w-96 shadow-sm">
                                {/* Result Header */}
                                <div className="px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 flex justify-between items-center bg-white dark:bg-zinc-900">
                                    <span className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Analysis Result</span>
                                    <div className={`
                                        px-2 py-0.5 text-[10px] font-bold rounded border
                                        ${msg.data?.sentiment === 'POSITIVE' 
                                            ? 'bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-500/20' 
                                            : msg.data?.sentiment === 'NEGATIVE'
                                            ? 'bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-500/20'
                                            : 'bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-500/20'}
                                    `}>
                                        {msg.data?.sentiment}
                                    </div>
                                </div>
                                
                                {/* Metrics */}
                                <div className="p-4 space-y-4">
                                    <div>
                                        <div className="flex justify-between text-xs mb-1">
                                            <span className="text-zinc-500">Confidence Score</span>
                                            <span className="font-mono text-zinc-900 dark:text-zinc-200">{(msg.data!.score * 100).toFixed(2)}%</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                                            <div 
                                                className={`h-full rounded-full ${
                                                  msg.data?.sentiment === 'POSITIVE' ? 'bg-emerald-500' : 
                                                  msg.data?.sentiment === 'NEGATIVE' ? 'bg-rose-500' : 'bg-amber-500'
                                                }`} 
                                                style={{ width: `${msg.data!.score * 100}%` }}
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-2">
                                        <div className="p-2 bg-zinc-100 dark:bg-zinc-800/50 rounded border border-zinc-200 dark:border-zinc-800/50">
                                            <div className="text-[10px] text-zinc-500 uppercase">Time</div>
                                            <div className="text-xs font-mono text-zinc-700 dark:text-zinc-300">{msg.data?.inference_time}</div>
                                        </div>
                                        <div className="p-2 bg-zinc-100 dark:bg-zinc-800/50 rounded border border-zinc-200 dark:border-zinc-800/50">
                                            <div className="text-[10px] text-zinc-500 uppercase">Model ID</div>
                                            <div className="text-xs font-mono text-zinc-700 dark:text-zinc-300 truncate">{msg.data?.model_id}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div className="text-[10px] text-zinc-400 mt-2">
                            {new Date().toLocaleTimeString()}
                        </div>
                    </div>
                </div>
            ))}
            
            {isTyping && (
                 <div className="flex gap-4 max-w-3xl mx-auto">
                    <div className="w-8 h-8 rounded bg-indigo-600 flex items-center justify-center text-xs font-bold text-white">AI</div>
                    <div className="flex items-center gap-1 h-8 px-2">
                        <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                        <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                        <span className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                 </div>
            )}
            <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
            <div className="max-w-3xl mx-auto relative group">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Enter Assamese text to analyze..."
                    className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg pl-4 pr-12 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all placeholder:text-zinc-400"
                />
                <button 
                    onClick={handleSend}
                    disabled={!input.trim()}
                    className="absolute right-2 top-2 p-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-md disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                    <Send size={16} />
                </button>
            </div>
            <div className="max-w-3xl mx-auto mt-2 flex justify-between text-[10px] text-zinc-400">
                <span>Markdown supported</span>
                <span>Press Enter to send</span>
            </div>
        </div>

      </main>
    </div>
  )
}