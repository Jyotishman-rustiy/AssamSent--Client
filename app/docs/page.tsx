"use client";

import React, { useState, useEffect } from "react";
import {
  Search, Book, Code2, Terminal, Zap, ShieldAlert,
  Server, Key, ChevronRight, Copy, Check, Menu, X,
  ExternalLink, FileJson, Activity, ThumbsUp, ThumbsDown
} from "lucide-react";

export default function SaaSAPI_Documentation() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeCodeTab, setActiveCodeTab] = useState("curl");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("introduction");

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Simulated scroll spy for TOC
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["introduction", "authentication", "analyze", "models", "rate-limits", "errors"];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el && el.getBoundingClientRect().top < 150) {
          setActiveSection(section);
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-300 font-sans selection:bg-indigo-500/30 flex flex-col">
      
      {/* ─── TOP NAVBAR ─── */}
      <header className="sticky top-0 z-50 flex items-center justify-between px-4 sm:px-6 h-16 bg-[#09090b]/80 backdrop-blur-xl border-b border-white/5">
        <div className="flex items-center gap-6">
          <button className="md:hidden text-zinc-400" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <a href="/" className="flex items-center gap-2.5 font-bold tracking-tight text-white">
            <div className="flex h-7 w-7 items-center justify-center rounded bg-gradient-to-br from-indigo-600 to-cyan-500 shadow-lg shadow-indigo-500/20">
              <Zap className="h-4 w-4 text-white" fill="currentColor" />
            </div>
            <span className="text-lg">AssamSent API</span>
          </a>
          <div className="hidden md:flex items-center gap-1 text-sm">
            <span className="px-2 py-1 text-zinc-400 hover:text-white cursor-pointer transition">Docs</span>
            <span className="px-2 py-1 text-zinc-500 hover:text-white cursor-pointer transition">API Reference</span>
            <span className="px-2 py-1 text-zinc-500 hover:text-white cursor-pointer transition">Guides</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center bg-[#18181b] border border-white/5 rounded-lg h-9 px-3 w-64 focus-within:ring-1 focus-within:ring-indigo-500 transition-all">
            <Search size={14} className="text-zinc-500 mr-2" />
            <input type="text" placeholder="Search documentation... (Ctrl+K)" className="bg-transparent border-none text-white text-sm w-full h-full focus:outline-none placeholder:text-zinc-600" />
          </div>
          <button className="hidden md:block px-4 py-1.5 bg-white text-black text-sm font-semibold rounded-md hover:bg-zinc-200 transition">
            Dashboard
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        
        {/* ─── LEFT SIDEBAR (NAVIGATION) ─── */}
        <aside className={`fixed inset-y-0 left-0 z-40 w-64 transform border-r border-white/5 bg-[#09090b] pt-16 transition-transform duration-300 md:static md:translate-x-0 ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"} overflow-y-auto`}>
          <div className="p-6">
            <div className="mb-8">
              <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-3">Overview</h4>
              <ul className="space-y-1.5 text-sm">
                <li><a href="#introduction" className="flex items-center gap-2 px-2 py-1.5 rounded-md bg-indigo-500/10 text-indigo-400 font-medium"><Book size={16} /> Introduction</a></li>
                <li><a href="#authentication" className="flex items-center gap-2 px-2 py-1.5 rounded-md text-zinc-400 hover:text-white hover:bg-white/5 transition"><Key size={16} /> Authentication</a></li>
                <li><a href="#rate-limits" className="flex items-center gap-2 px-2 py-1.5 rounded-md text-zinc-400 hover:text-white hover:bg-white/5 transition"><Activity size={16} /> Rate Limits</a></li>
              </ul>
            </div>

            <div className="mb-8">
              <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-3">API Endpoints</h4>
              <ul className="space-y-1.5 text-sm">
                <li>
                  <a href="#analyze" className="flex items-center justify-between px-2 py-1.5 rounded-md text-zinc-400 hover:text-white hover:bg-white/5 transition group">
                    <span className="flex items-center gap-2"><Server size={16} /> /analyze</span>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-400/10 px-1.5 rounded border border-emerald-400/20">POST</span>
                  </a>
                </li>
                <li>
                  <a href="#models" className="flex items-center justify-between px-2 py-1.5 rounded-md text-zinc-400 hover:text-white hover:bg-white/5 transition group">
                    <span className="flex items-center gap-2"><FileJson size={16} /> /models</span>
                    <span className="text-[10px] font-mono text-blue-400 bg-blue-400/10 px-1.5 rounded border border-blue-400/20">GET</span>
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-3">Appendix</h4>
              <ul className="space-y-1.5 text-sm">
                <li><a href="#errors" className="flex items-center gap-2 px-2 py-1.5 rounded-md text-zinc-400 hover:text-white hover:bg-white/5 transition"><ShieldAlert size={16} /> Error Codes</a></li>
              </ul>
            </div>
          </div>
        </aside>

        {/* ─── MAIN CONTENT AREA ─── */}
        <main className="flex-1 overflow-y-auto scroll-smooth">
          <div className="max-w-4xl mx-auto px-6 py-10 pb-32">
            
            {/* Breadcrumbs */}
            <div className="flex items-center gap-2 text-xs text-zinc-500 font-mono mb-6">
              <span>AssamSent</span> <ChevronRight size={12} /> <span>API Reference</span> <ChevronRight size={12} /> <span className="text-indigo-400">v1.0.0</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-6 tracking-tight">API Reference</h1>
            <p className="text-lg text-zinc-400 leading-relaxed mb-12">
              The AssamSent API provides RESTful endpoints to perform high-speed sentiment analysis on Assamese text using state-of-the-art Deep Learning and Transformer models.
            </p>

            {/* --- INTRODUCTION --- */}
            <section id="introduction" className="scroll-mt-24 mb-16 border-t border-white/10 pt-10">
              <h2 className="text-2xl font-bold text-white mb-4">Base URL</h2>
              <p className="text-zinc-400 mb-6">All API requests should be routed to the following base URL:</p>
              <div className="bg-[#121214] border border-white/10 rounded-lg p-4 flex items-center justify-between">
                <code className="text-sm font-mono text-indigo-300">https://api.assamsent.com/v1</code>
                <button onClick={() => handleCopy("https://api.assamsent.com/v1", "base_url")} className="text-zinc-500 hover:text-white transition">
                  {copiedId === "base_url" ? <Check size={16} className="text-emerald-500" /> : <Copy size={16} />}
                </button>
              </div>
            </section>

            {/* --- AUTHENTICATION --- */}
            <section id="authentication" className="scroll-mt-24 mb-16 border-t border-white/10 pt-10">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">Authentication</h2>
              <p className="text-zinc-400 mb-6">
                Authenticate your API requests by including your secret API key in the <code className="text-indigo-300 bg-indigo-500/10 px-1 rounded">Authorization</code> header.
              </p>
              <div className="bg-[#121214] border border-white/10 rounded-lg overflow-hidden">
                <div className="bg-[#18181b] px-4 py-2 border-b border-white/5 text-xs font-mono text-zinc-500">Headers</div>
                <div className="p-4">
                  <code className="text-sm font-mono text-zinc-300">
                    Authorization: Bearer <span className="text-emerald-400">sk_live_...</span>
                  </code>
                </div>
              </div>
              <div className="mt-4 p-4 rounded-lg bg-amber-500/10 border border-amber-500/20 text-sm text-amber-200/80 flex gap-3">
                <ShieldAlert size={18} className="text-amber-500 shrink-0" />
                <p>Never share your secret keys. Keep them secure and do not expose them in client-side code (like frontend React apps).</p>
              </div>
            </section>

            {/* --- /ANALYZE ENDPOINT --- */}
            <section id="analyze" className="scroll-mt-24 mb-16 border-t border-white/10 pt-10">
              <div className="flex items-center gap-3 mb-4">
                <h2 className="text-2xl font-bold text-white">Analyze Sentiment</h2>
                <span className="text-xs font-bold font-mono text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded border border-emerald-400/20">POST /analyze</span>
              </div>
              <p className="text-zinc-400 mb-8">Process Assamese text and return a binary sentiment classification (Positive/Negative) along with a confidence score.</p>

              <h3 className="text-lg font-semibold text-white mb-4">Request Body</h3>
              <div className="border border-white/10 rounded-lg overflow-hidden mb-8">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#121214] border-b border-white/10">
                    <tr><th className="px-4 py-3 font-medium text-zinc-300">Parameter</th><th className="px-4 py-3 font-medium text-zinc-300">Details</th></tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 bg-[#09090b]">
                    <tr>
                      <td className="px-4 py-4 align-top">
                        <div className="flex items-center gap-2"><code className="text-indigo-300 font-bold">text</code> <span className="text-[10px] text-rose-400 border border-rose-400/20 bg-rose-400/10 px-1 rounded uppercase">Required</span></div>
                        <div className="text-xs text-zinc-500 mt-1">string</div>
                      </td>
                      <td className="px-4 py-4 text-zinc-400 align-top">The Assamese text to analyze. Maximum length is 512 tokens.</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-4 align-top">
                        <div className="flex items-center gap-2"><code className="text-indigo-300 font-bold">model_name</code> <span className="text-[10px] text-rose-400 border border-rose-400/20 bg-rose-400/10 px-1 rounded uppercase">Required</span></div>
                        <div className="text-xs text-zinc-500 mt-1">string</div>
                      </td>
                      <td className="px-4 py-4 text-zinc-400 align-top">
                        Selects the underlying AI architecture. Accepted values:<br/>
                        <code className="text-xs bg-white/5 px-1 rounded mt-2 inline-block">MuRIL</code>, <code className="text-xs bg-white/5 px-1 rounded inline-block">indicBERT</code>, <code className="text-xs bg-white/5 px-1 rounded inline-block">XLM-R</code>, <code className="text-xs bg-white/5 px-1 rounded inline-block">CNN_BiLSTM</code>, <code className="text-xs bg-white/5 px-1 rounded inline-block">SVM</code>.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Code Tabs */}
              <div className="bg-[#121214] border border-white/10 rounded-xl overflow-hidden shadow-2xl mb-8">
                <div className="flex items-center justify-between border-b border-white/5 bg-[#18181b]">
                  <div className="flex">
                    <button onClick={() => setActiveCodeTab('curl')} className={`px-4 py-2.5 text-xs font-mono transition-colors ${activeCodeTab === 'curl' ? 'text-indigo-400 border-b border-indigo-400 bg-white/5' : 'text-zinc-500 hover:text-white'}`}>cURL</button>
                    <button onClick={() => setActiveCodeTab('js')} className={`px-4 py-2.5 text-xs font-mono transition-colors ${activeCodeTab === 'js' ? 'text-indigo-400 border-b border-indigo-400 bg-white/5' : 'text-zinc-500 hover:text-white'}`}>Node.js</button>
                    <button onClick={() => setActiveCodeTab('py')} className={`px-4 py-2.5 text-xs font-mono transition-colors ${activeCodeTab === 'py' ? 'text-indigo-400 border-b border-indigo-400 bg-white/5' : 'text-zinc-500 hover:text-white'}`}>Python</button>
                  </div>
                  <button onClick={() => handleCopy("code-snippet", "code")} className="mr-3 text-zinc-500 hover:text-white transition">
                    {copiedId === "code" ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                  </button>
                </div>
                <div className="p-5 overflow-x-auto text-sm font-mono text-zinc-300">
                  {activeCodeTab === 'curl' && (
                    <pre>
<span className="text-indigo-400">curl</span> -X POST https://api.assamsent.com/v1/analyze \
  -H <span className="text-emerald-300">"Content-Type: application/json"</span> \
  -H <span className="text-emerald-300">"Authorization: Bearer YOUR_API_KEY"</span> \
  -d <span className="text-emerald-300">'{'{'}
    "text": "অসম এখন বৰ ধুনীয়া ঠাই।",
    "model_name": "CNN_BiLSTM"
  {'}'}'</span>
                    </pre>
                  )}
                  {activeCodeTab === 'js' && (
                    <pre>
<span className="text-purple-400">const</span> response = <span className="text-purple-400">await</span> <span className="text-blue-400">fetch</span>(<span className="text-emerald-300">'https://api.assamsent.com/v1/analyze'</span>, {'{'}
  method: <span className="text-emerald-300">'POST'</span>,
  headers: {'{'}
    <span className="text-emerald-300">'Content-Type'</span>: <span className="text-emerald-300">'application/json'</span>,
    <span className="text-emerald-300">'Authorization'</span>: <span className="text-emerald-300">'Bearer YOUR_API_KEY'</span>
  {'}'},
  body: JSON.<span className="text-blue-400">stringify</span>({'{'}
    text: <span className="text-emerald-300">"অসম এখন বৰ ধুনীয়া ঠাই।"</span>,
    model_name: <span className="text-emerald-300">"CNN_BiLSTM"</span>
  {'}'})
{'}'});
<span className="text-purple-400">const</span> data = <span className="text-purple-400">await</span> response.<span className="text-blue-400">json</span>();
                    </pre>
                  )}
                  {activeCodeTab === 'py' && (
                    <pre>
<span className="text-purple-400">import</span> requests

url = <span className="text-emerald-300">"https://api.assamsent.com/v1/analyze"</span>
headers = {'{"Authorization": "Bearer YOUR_API_KEY"}'}
payload = {'{'}
    <span className="text-emerald-300">"text"</span>: <span className="text-emerald-300">"অসম এখন বৰ ধুনীয়া ঠাই।"</span>,
    <span className="text-emerald-300">"model_name"</span>: <span className="text-emerald-300">"CNN_BiLSTM"</span>
{'}'}

response = requests.post(url, json=payload, headers=headers)
<span className="text-blue-400">print</span>(response.json())
                    </pre>
                  )}
                </div>
              </div>

              <h3 className="text-lg font-semibold text-white mb-4">Response</h3>
              <div className="bg-[#121214] border border-white/10 rounded-xl overflow-hidden shadow-2xl">
                <div className="px-4 py-2 border-b border-white/5 bg-[#18181b] flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                  <span className="text-xs font-mono text-zinc-400">200 OK</span>
                </div>
                <div className="p-5 overflow-x-auto text-sm font-mono text-zinc-300">
                  <pre>
{'{'}
  <span className="text-blue-400">"sentiment"</span>: <span className="text-emerald-300">"POSITIVE"</span>,
  <span className="text-blue-400">"confidence"</span>: <span className="text-amber-300">0.9842</span>,
  <span className="text-blue-400">"processing_time_ms"</span>: <span className="text-amber-300">42.5</span>
{'}'}
                  </pre>
                </div>
              </div>
            </section>

            {/* --- RATE LIMITS --- */}
            <section id="rate-limits" className="scroll-mt-24 mb-16 border-t border-white/10 pt-10">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">Rate Limits</h2>
              <p className="text-zinc-400 mb-6">We apply rate limits to ensure stability across the platform. If you exceed these limits, you will receive a <code className="text-indigo-300">429 Too Many Requests</code> response.</p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-5 border border-white/10 bg-[#121214] rounded-xl">
                  <h4 className="font-bold text-white mb-1">Free Tier</h4>
                  <p className="text-3xl font-extrabold text-indigo-400 mb-1">10 <span className="text-sm font-normal text-zinc-500">req / minute</span></p>
                </div>
                <div className="p-5 border border-indigo-500/30 bg-indigo-500/5 rounded-xl">
                  <h4 className="font-bold text-white mb-1">Pro API</h4>
                  <p className="text-3xl font-extrabold text-indigo-400 mb-1">500 <span className="text-sm font-normal text-zinc-500">req / minute</span></p>
                </div>
              </div>
            </section>

            {/* --- ERRORS --- */}
            <section id="errors" className="scroll-mt-24 mb-16 border-t border-white/10 pt-10">
              <h2 className="text-2xl font-bold text-white mb-4">Error Codes</h2>
              <p className="text-zinc-400 mb-6">AssamSent uses standard HTTP status codes to indicate the success or failure of an API request.</p>
              <div className="border border-white/10 rounded-lg overflow-hidden">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#121214] border-b border-white/10">
                    <tr><th className="px-4 py-3 font-medium text-zinc-300">Code</th><th className="px-4 py-3 font-medium text-zinc-300">Meaning</th></tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 bg-[#09090b]">
                    <tr><td className="px-4 py-3 font-mono text-emerald-400">200</td><td className="px-4 py-3 text-zinc-400">OK - Everything worked as expected.</td></tr>
                    <tr><td className="px-4 py-3 font-mono text-amber-400">400</td><td className="px-4 py-3 text-zinc-400">Bad Request - Often missing a required parameter or invalid model ID.</td></tr>
                    <tr><td className="px-4 py-3 font-mono text-rose-400">401</td><td className="px-4 py-3 text-zinc-400">Unauthorized - Invalid or missing API Key.</td></tr>
                    <tr><td className="px-4 py-3 font-mono text-rose-400">429</td><td className="px-4 py-3 text-zinc-400">Too Many Requests - You hit your rate limit.</td></tr>
                    <tr><td className="px-4 py-3 font-mono text-rose-400">500</td><td className="px-4 py-3 text-zinc-400">Server Error - A model failed to load or inference crashed.</td></tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Doc Footer */}
            <div className="mt-20 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-3">
                <span className="text-sm text-zinc-500">Was this page helpful?</span>
                <button className="p-2 border border-white/10 rounded bg-[#121214] hover:bg-white/5 text-zinc-400 transition"><ThumbsUp size={16} /></button>
                <button className="p-2 border border-white/10 rounded bg-[#121214] hover:bg-white/5 text-zinc-400 transition"><ThumbsDown size={16} /></button>
              </div>
              <div className="text-sm text-zinc-500">
                Last updated: Feb 2026
              </div>
            </div>

          </div>
        </main>

        {/* ─── RIGHT SIDEBAR (TABLE OF CONTENTS) ─── */}
        <aside className="hidden xl:flex flex-col w-64 border-l border-white/5 bg-[#09090b] pt-16 overflow-y-auto">
          <div className="p-6 sticky top-0">
            <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-4">On this page</h4>
            <nav className="flex flex-col gap-2.5 border-l border-white/10">
              {['Introduction', 'Authentication', 'Analyze', 'Rate Limits', 'Errors'].map((item) => {
                const id = item.toLowerCase().replace(' ', '-');
                const isActive = activeSection === id;
                return (
                  <a key={id} href={`#${id}`} className={`pl-4 text-sm font-medium transition-all duration-200 border-l-2 -ml-[1px] ${isActive ? 'border-indigo-500 text-indigo-400' : 'border-transparent text-zinc-500 hover:text-zinc-300'}`}>
                    {item}
                  </a>
                )
              })}
            </nav>
            
            <div className="mt-12 pt-6 border-t border-white/5">
              <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-4">Resources</h4>
              <a href="#" className="flex items-center gap-2 text-sm text-zinc-400 hover:text-indigo-400 mb-3 transition"><ExternalLink size={14} /> Postman Collection</a>
              <a href="#" className="flex items-center gap-2 text-sm text-zinc-400 hover:text-indigo-400 transition"><ExternalLink size={14} /> GitHub Repository</a>
            </div>
          </div>
        </aside>

      </div>
    </div>
  );
}