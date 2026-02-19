"use client"

import React, { useState } from "react"
import {
  Github, ArrowRight, BarChart2, Menu, X, ChevronDown, ExternalLink, 
  Play, RefreshCw, Zap, Cpu, Globe2, ShieldCheck, CheckCircle2, 
  TerminalSquare, Code2, MessageSquare, ShoppingCart, TrendingUp, Check
} from "lucide-react"
import DarkVeil from '@/components/DarkVeil';
import ShinyText from "@/components/ShinyText"

// ─── CONFIG ───────────────────────────────────────────────────────────────
const MODELS = [
  { id: "CNN_BiLSTM", name: "CNN-BiLSTM (Fastest)", type: "Deep Learning", latency: "~45ms" },
  { id: "MuRIL", name: "MuRIL (Highly Accurate)", type: "Transformer", latency: "~120ms" },
  { id: "indicBERT", name: "indicBERT", type: "Transformer", latency: "~120ms" },
  { id: "XLM-R", name: "XLM-RoBERTa", type: "Transformer", latency: "~140ms" },
  { id: "SVM", name: "SVM (Baseline)", type: "Classical", latency: "~5ms" },
]

const USE_CASES = [
  { icon: MessageSquare, title: "Social Media Monitoring", desc: "Track public sentiment on Assamese news, political campaigns, and trending hashtags in real-time." },
  { icon: ShoppingCart, title: "E-Commerce Reviews", desc: "Automatically categorize product reviews written in Assamese to identify customer pain points." },
  { icon: TrendingUp, title: "Customer Support Routing", desc: "Detect angry or frustrated support tickets instantly and route them to senior agents." }
]

const PRICING = [
  { name: "Hobby", price: "Free", desc: "Perfect for testing and small academic projects.", features: ["1,000 requests / month", "Standard CNN-BiLSTM model", "Community support", "Rate limited to 10 req/min"], cta: "Start Free", popular: false },
  { name: "Pro API", price: "₹ 3999", period: "/mo", desc: "For startups and production applications.", features: ["100,000 requests / month", "Access to all Transformer models", "Sub-50ms priority routing", "Email support"], cta: "Get API Key", popular: true },
  { name: "Enterprise", price: "Custom", desc: "Dedicated infrastructure for massive scale.", features: ["Unlimited requests", "Custom model fine-tuning", "On-premise deployment options", "24/7 SLA & Phone support"], cta: "Contact Sales", popular: false }
]

export default function LandingPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [selectedModel, setSelectedModel] = useState(MODELS[0])
  const [inputText, setInputText] = useState("অসম এখন বৰ ধুনীয়া ঠাই। মই ইয়াত থাকি বহুত ভাল পাওঁ।")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<null | { label: string; score: number; time: string }>(null)
  const [apiError, setApiError] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState('curl')

  const handleAnalyze = async () => {
    if (!inputText.trim()) return
    setIsAnalyzing(true)
    setResult(null)
    setApiError(null)

    try {
      const response = await fetch('http://127.0.0.1:8000/api/v1/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: inputText, model_name: selectedModel.id }),
      });

      if (!response.ok) throw new Error('Failed to connect to backend.');
      const data = await response.json();
      
      setResult({
        label: data.sentiment.toUpperCase(),
        score: data.confidence,
        time: `${data.processing_time_ms}ms`,
      });
    } catch (error: any) {
      setApiError("Backend offline. Ensure FastAPI is running on port 8000.");
    } finally {
      setIsAnalyzing(false);
    }
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans antialiased selection:bg-indigo-500/30">
      
      {/* ─── NAV ─── */}
      <nav className="fixed top-0 w-full z-50 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-6">
          <div className="flex items-center gap-7">
            <a href="#" className="flex items-center gap-2.5 font-bold tracking-tight">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-cyan-600 shadow-lg shadow-indigo-500/20">
                <Zap className="h-5 w-5 text-white" fill="currentColor" />
              </div>
              <span className="text-xl">AssamSent</span>
            </a>
            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-400">
              <a href="#features" className="hover:text-white transition-colors">Features</a>
              <a href="#playground" className="hover:text-white transition-colors">Playground</a>
              <a href="#use-cases" className="hover:text-white transition-colors">Use Cases</a>
              <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://github.com" target="_blank" className="hidden md:flex items-center gap-2 text-sm font-medium text-zinc-300 hover:text-white transition-colors">
              <Github className="h-4 w-4" /> Star on GitHub
            </a>
            <button className="rounded-full bg-zinc-800 p-2.5 text-zinc-400 hover:text-white md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

    {/* ─── HERO ─── */}
<section className="relative w-full min-h-[90vh] flex flex-col items-center justify-center pt-16 overflow-hidden">

  {/* DarkVeil Background */}
  <div className="absolute inset-0 w-full h-full z-0">
    <DarkVeil
      hueShift={180}
      noiseIntensity={0.04}
      scanlineIntensity={0}
      speed={0.6}
      scanlineFrequency={0}
      warpAmount={0}
    />
  </div>

  {/* Soft Gradient Overlay (NOT blocking animation) */}
  <div className="absolute inset-0 z-10 bg-gradient-to-br from-indigo-900/30 via-transparent to-zinc-950/70 pointer-events-none" />

  {/* Content */}
  <div className="relative z-20 mx-auto max-w-7xl px-5 sm:px-6 text-center w-full">
    
    <div className="inline-flex items-center rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-medium text-indigo-400 mb-8 backdrop-blur-sm">
      <span className="relative flex h-2 w-2 mr-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-70" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500" />
      </span>
      AssamSent API v1.0 is now live in production
    </div>

   <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.1] mb-8 max-w-4xl mx-auto">
  The standard for{" "}
  
  <span className="inline-block">
    <ShinyText
      text="Assamese"
      speed={2}
      delay={0}
      color="#a5b4fc"
      shineColor="#ffffff"
      spread={120}
      direction="left"
      yoyo={false}
      pauseOnHover={false}
      disabled={false}
    />
  </span>
  
  {" "}NLP infrastructure.
</h1>


    <p className="text-lg sm:text-xl text-zinc-300 mb-10 leading-relaxed max-w-2xl mx-auto">
      Fast, highly accurate sentiment analysis models built exclusively for the Assamese language.
      Integrate sub-50ms inference into your apps with our FastAPI backend.
    </p>

    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
      <a
        href="#playground"
        className="w-full sm:w-auto inline-flex h-12 items-center justify-center gap-2.5 rounded-xl bg-white px-8 font-semibold text-zinc-900 hover:bg-zinc-200 transition-colors"
      >
        Try the Playground
      </a>
      <a
        href="#pricing"
        className="w-full sm:w-auto inline-flex h-12 items-center justify-center gap-2.5 rounded-xl border border-zinc-700 bg-zinc-900/50 px-8 font-medium text-zinc-300 hover:bg-zinc-800 transition-colors backdrop-blur-sm"
      >
        View Documentation
      </a>
    </div>

  </div>
</section>


      {/* ─── LOGO CLOUD ─── */}
      <section className="py-10 border-y border-zinc-800/50 bg-zinc-900/20 relative z-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 text-center">
          <p className="text-xs font-semibold text-zinc-500 uppercase tracking-widest mb-6">Built with industry-standard open source technology</p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 grayscale">
            <div className="flex items-center gap-2 font-bold text-xl"><TerminalSquare /> FastAPI</div>
            <div className="flex items-center gap-2 font-bold text-xl"><Cpu /> TensorFlow</div>
            <div className="flex items-center gap-2 font-bold text-xl"><Globe2 /> HuggingFace</div>
            <div className="flex items-center gap-2 font-bold text-xl"><Code2 /> Next.js</div>
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS PIPELINE ─── */}
      <section className="py-24 bg-zinc-950 relative z-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4">How it works under the hood</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">A streamlined, async pipeline ensures your Assamese text is tokenized and processed with zero bottlenecks.</p>
          </div>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
            <div className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900/50 w-full md:w-64 text-center">
              <MessageSquare className="h-8 w-8 text-indigo-400 mx-auto mb-4" />
              <h4 className="font-semibold mb-2">1. Input</h4>
              <p className="text-xs text-zinc-400">Raw Assamese text is sent via JSON payload to the API.</p>
            </div>
            <ArrowRight className="hidden md:block text-zinc-700 h-8 w-8 flex-shrink-0" />
            <div className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900/50 w-full md:w-64 text-center">
              <Cpu className="h-8 w-8 text-cyan-400 mx-auto mb-4" />
              <h4 className="font-semibold mb-2">2. Tokenization</h4>
              <p className="text-xs text-zinc-400">Custom BPE tokenizers convert scripts into tensor arrays.</p>
            </div>
            <ArrowRight className="hidden md:block text-zinc-700 h-8 w-8 flex-shrink-0" />
            <div className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900/50 w-full md:w-64 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-indigo-500/10 animate-pulse" />
              <ShieldCheck className="h-8 w-8 text-teal-400 mx-auto mb-4 relative z-10" />
              <h4 className="font-semibold mb-2 relative z-10">3. Inference</h4>
              <p className="text-xs text-zinc-400 relative z-10">Transformers or CNNs analyze context and return sentiment.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── PLAYGROUND ─── */}
      <section id="playground" className="py-24 bg-zinc-900/15 border-y border-zinc-800 relative z-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="mb-12 text-center md:text-left">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">Interactive Playground</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto md:mx-0">
              Test our live FastAPI backend. Select an architecture and see how it processes Assamese text in real-time.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-6 lg:gap-8">
            <div className="lg:col-span-3 space-y-5">
              <div className="rounded-2xl border border-zinc-800 bg-zinc-950 shadow-xl overflow-hidden focus-within:border-indigo-500/50 transition-all duration-200">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 bg-zinc-900/70 px-4 py-3 sm:px-5">
                  <div className="flex items-center gap-3 flex-1 min-w-[180px]">
                    <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wide">Select AI Model</span>
                    <div className="relative flex-1 max-w-xs">
                      <select value={selectedModel.id} onChange={e => setSelectedModel(MODELS.find(m => m.id === e.target.value)!)} className="w-full bg-zinc-950 border border-zinc-700 rounded-lg py-1.5 pl-3 pr-9 text-sm text-zinc-200 focus:outline-none focus:border-indigo-500/60 appearance-none cursor-pointer">
                        {MODELS.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                      </select>
                      <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500 pointer-events-none" />
                    </div>
                  </div>
                </div>

                <textarea value={inputText} onChange={e => setInputText(e.target.value)} placeholder="Enter Assamese text here..." spellCheck={false} className="w-full h-64 bg-transparent px-5 py-6 text-lg text-zinc-100 placeholder:text-zinc-600 resize-none outline-none" />

                <div className="flex items-center justify-between border-t border-zinc-800 bg-zinc-900/40 px-4 py-3 sm:px-5">
                  <button onClick={() => setInputText("")} className="text-sm text-zinc-500 hover:text-zinc-300 transition">Clear</button>
                  <button onClick={handleAnalyze} disabled={isAnalyzing || !inputText.trim()} className="inline-flex items-center gap-2 rounded-xl bg-white text-zinc-900 px-6 py-2.5 font-semibold hover:bg-zinc-200 disabled:opacity-50 transition-all">
                    {isAnalyzing ? <><RefreshCw className="h-4 w-4 animate-spin" /> Analyzing...</> : <><Play className="h-4 w-4 fill-current" /> Analyze Sentiment</>}
                  </button>
                </div>
              </div>
              {apiError && <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-lg text-rose-400 text-sm flex items-center gap-2"><ShieldCheck className="h-4 w-4" /> {apiError}</div>}
            </div>

            <div className="lg:col-span-2">
              <div className="h-full rounded-2xl border border-zinc-800 bg-zinc-950 p-6 flex flex-col shadow-xl relative overflow-hidden">
                <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wide mb-6">Backend Response</h3>
                {!result ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-center opacity-60">
                    <BarChart2 className="h-12 w-12 text-zinc-700 mb-4" />
                    <p className="text-sm text-zinc-500 max-w-xs">Awaiting data. Send a request to the FastAPI server.</p>
                  </div>
                ) : (
                  <div className="space-y-7 animate-in fade-in duration-500">
                    <div className="text-center pb-7 border-b border-zinc-800">
                      <div className="text-xs text-zinc-500 mb-1.5">Predicted Sentiment</div>
                      <div className={`text-5xl font-extrabold ${result.label === "POSITIVE" ? "text-emerald-400" : "text-rose-400"}`}>{result.label}</div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-2.5">
                        <span className="text-zinc-400">Model Confidence</span>
                        <span className="font-mono font-semibold">{(result.score * 100).toFixed(2)}%</span>
                      </div>
                      <div className="h-2.5 bg-zinc-900 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full transition-all duration-1000 ease-out ${result.label === "POSITIVE" ? "bg-emerald-500" : "bg-rose-500"}`} style={{ width: `${result.score * 100}%` }} />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="rounded-lg bg-zinc-900/60 p-3.5 border border-zinc-800">
                        <div className="text-xs text-zinc-500 mb-1">Server Latency</div>
                        <div className="font-mono text-indigo-300">{result.time}</div>
                      </div>
                      <div className="rounded-lg bg-zinc-900/60 p-3.5 border border-zinc-800">
                        <div className="text-xs text-zinc-500 mb-1">Active Model</div>
                        <div className="font-mono text-zinc-200 truncate">{selectedModel.id}</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── DEVELOPER INTEGRATION ─── */}
      <section className="py-24 bg-zinc-950 relative z-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight mb-4">Built for developers.</h2>
              <p className="text-zinc-400 leading-relaxed mb-8">
                Integrate Assamese sentiment analysis into your existing stack in minutes. Our REST API is language-agnostic and built to scale effortlessly from side projects to enterprise workloads.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-indigo-400 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-zinc-300">Simple JSON payloads</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-indigo-400 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-zinc-300">Stateless architecture for infinite scaling</p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-indigo-400 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-zinc-300">Secure CORS and rate-limiting built-in</p>
                </div>
              </div>
            </div>
            
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/80 overflow-hidden shadow-2xl">
              <div className="flex border-b border-zinc-800 bg-zinc-950">
                <button onClick={() => setActiveTab('curl')} className={`px-4 py-3 text-sm font-medium ${activeTab === 'curl' ? 'text-indigo-400 border-b-2 border-indigo-400' : 'text-zinc-500 hover:text-zinc-300'}`}>cURL</button>
                <button onClick={() => setActiveTab('js')} className={`px-4 py-3 text-sm font-medium ${activeTab === 'js' ? 'text-indigo-400 border-b-2 border-indigo-400' : 'text-zinc-500 hover:text-zinc-300'}`}>Node.js</button>
                <button onClick={() => setActiveTab('py')} className={`px-4 py-3 text-sm font-medium ${activeTab === 'py' ? 'text-indigo-400 border-b-2 border-indigo-400' : 'text-zinc-500 hover:text-zinc-300'}`}>Python</button>
              </div>
              <div className="p-6 overflow-x-auto text-sm font-mono text-zinc-300">
                {activeTab === 'curl' && (
                  <pre>
curl -X POST https://api.assamsent.com/v1/analyze \<br/>
  -H "Content-Type: application/json" \<br/>
  -H "Authorization: Bearer YOUR_API_KEY" \<br/>
  -d '{`{"text": "অসম এখন বৰ ধুনীয়া ঠাই।", "model_name": "MuRIL"}`}'
                  </pre>
                )}
                {activeTab === 'js' && (
                  <pre>
{`const response = await fetch('https://api.assamsent.com/v1/analyze', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer YOUR_API_KEY'
  },
  body: JSON.stringify({
    text: "অসম এখন বৰ ধুনীয়া ঠাই।",
    model_name: "MuRIL"
  })
});
const data = await response.json();
console.log(data);`}
                  </pre>
                )}
                {activeTab === 'py' && (
                  <pre>
{`import requests

url = "https://api.assamsent.com/v1/analyze"
headers = {"Authorization": "Bearer YOUR_API_KEY"}
payload = {
    "text": "অসম এখন বৰ ধুনীয়া ঠাই।",
    "model_name": "MuRIL"
}

response = requests.post(url, json=payload, headers=headers)
print(response.json())`}
                  </pre>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── USE CASES ─── */}
      <section id="use-cases" className="py-24 bg-zinc-900/15 border-y border-zinc-800 relative z-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Unlock the power of regional NLP</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">From enterprise customer support to real-time social analytics, our API enables businesses to understand Assamese audiences at scale.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {USE_CASES.map((uc, i) => (
              <div key={i} className="p-8 rounded-2xl border border-zinc-800 bg-zinc-950 hover:border-indigo-500/50 transition-colors">
                <uc.icon className="h-8 w-8 text-indigo-400 mb-6" />
                <h3 className="text-xl font-bold mb-3">{uc.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{uc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PRICING ─── */}
      <section id="pricing" className="py-24 bg-zinc-950 relative z-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4">Simple, transparent pricing</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">Start building for free, then upgrade when you need production scale.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {PRICING.map((plan, i) => (
              <div key={i} className={`relative p-8 rounded-2xl border ${plan.popular ? 'border-indigo-500 shadow-2xl shadow-indigo-500/10 bg-zinc-900/80' : 'border-zinc-800 bg-zinc-950'} flex flex-col`}>
                {plan.popular && <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-full">MOST POPULAR</div>}
                <h3 className="text-xl font-semibold text-zinc-200 mb-2">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-4xl font-extrabold">{plan.price}</span>
                  {plan.period && <span className="text-zinc-500">{plan.period}</span>}
                </div>
                <p className="text-sm text-zinc-400 mb-8 flex-1">{plan.desc}</p>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-sm text-zinc-300">
                      <Check className="h-4 w-4 text-indigo-400 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-3 rounded-xl font-semibold transition-colors ${plan.popular ? 'bg-indigo-600 hover:bg-indigo-500 text-white' : 'bg-zinc-800 hover:bg-zinc-700 text-white'}`}>
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── BOTTOM CTA ─── */}
      <section className="py-24 relative overflow-hidden z-10">
        <div className="absolute inset-0 bg-indigo-600" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay" />
        <div className="mx-auto max-w-4xl px-5 sm:px-6 relative text-center">
          <h2 className="text-4xl font-extrabold text-white mb-6">Ready to scale your Assamese NLP?</h2>
          <p className="text-indigo-200 text-lg mb-10">Get your API key today and start analyzing sentiment in milliseconds.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="h-14 px-8 bg-white text-indigo-600 font-bold rounded-xl hover:bg-zinc-100 transition shadow-xl">Get Started for Free</button>
            <button className="h-14 px-8 bg-indigo-700 text-white font-bold rounded-xl hover:bg-indigo-800 transition border border-indigo-500/50">Read Documentation</button>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="bg-zinc-950 py-12 border-t border-zinc-800 relative z-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-zinc-500">
          <div>
            © 2026 AssamSent Project
            <span className="block mt-1 text-xs text-zinc-600">Built with Next.js and FastAPI. Open weights for research.</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-zinc-300 transition-colors"><Github className="h-5 w-5" /></a>
            <a href="#" className="hover:text-zinc-300 transition-colors"><Globe2 className="h-5 w-5" /></a>
          </div>
        </div>
      </footer>
    </div>
  )
}