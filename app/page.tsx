"use client"

import React, { useState } from "react"
import {
  Search,
  Terminal,
  Github,
  ArrowRight,
  CheckCircle2,
  BarChart2,
  BookOpen,
  Menu,
  X,
  ChevronDown,
  ExternalLink,
  Play,
  RefreshCw,
  Zap,
} from "lucide-react"

// ─── CONFIG ───────────────────────────────────────────────────────────────
const MODELS = [
  { id: "fusion-v2", name: "Fusion v2 (Ensemble)", type: "Hybrid", latency: "~45ms" },
  { id: "indicbert", name: "indicBERT", type: "Transformer", latency: "~120ms" },
  { id: "xlmr", name: "XLM-RoBERTa", type: "Transformer", latency: "~140ms" },
  { id: "cnn_bilstm", name: "CNN-BiLSTM", type: "Hybrid DL", latency: "~18ms" },
  { id: "svm", name: "SVM (TF-IDF)", type: "Classical", latency: "~6ms" },
]

const LEADERBOARD_DATA = [
  { rank: 1, name: "Fusion v2", type: "Ensemble", params: "—", acc: "94.1%", f1: "0.938", date: "Updated today" },
  { rank: 2, name: "indicBERT", type: "Transformer", params: "110M", acc: "91.2%", f1: "0.907", date: "1 week ago" },
  { rank: 3, name: "XLM-RoBERTa", type: "Transformer", params: "270M", acc: "90.5%", f1: "0.899", date: "2 weeks ago" },
  { rank: 4, name: "CNN-BiLSTM", type: "Hybrid DL", params: "≈8M", acc: "87.8%", f1: "0.865", date: "1 month ago" },
  { rank: 5, name: "SVM", type: "Classical", params: "N/A", acc: "82.4%", f1: "0.810", date: "2 months ago" },
]

export default function LandingPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Playground state
  const [selectedModel, setSelectedModel] = useState(MODELS[0])
  const [inputText, setInputText] = useState(
    "অসম এখন বৰ ধুনীয়া ঠাই। মই "
  )
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<null | { label: string; score: number; time: string }>(null)

  const handleAnalyze = () => {
    if (!inputText.trim()) return

    setIsAnalyzing(true)
    setResult(null)

    // Simulate different latencies + realistic-ish sentiment
    const baseDelay = parseInt(selectedModel.latency.replace(/\D/g, "")) * 6 + 400

    setTimeout(() => {
      const lower = inputText.toLowerCase()
      const positiveWords = ["ভাল", "ধুনীয়া", "আনন্দ", "সুন্দৰ", "ভালপোৱা", "খুজি", "শান্তি"]
      const negativeWords = ["খৰাং", "দুখ", "বেয়া", "অসন্তোষ", "নাই", "বন্ধ"]

      const posCount = positiveWords.filter(w => lower.includes(w)).length
      const negCount = negativeWords.filter(w => lower.includes(w)).length

      const isPositive = posCount > negCount || (posCount === negCount && Math.random() > 0.3)

      setResult({
        label: isPositive ? "POSITIVE" : "NEGATIVE",
        score: isPositive ? 0.93 + Math.random() * 0.06 : 0.78 + Math.random() * 0.12,
        time: selectedModel.latency,
      })
      setIsAnalyzing(false)
    }, baseDelay)
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans antialiased">
      {/* NAV */}
      <nav className="sticky top-0 z-50 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-6">
          <div className="flex items-center gap-7">
            <a href="#" className="flex items-center gap-2.5 font-bold tracking-tight">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-cyan-600 shadow-lg shadow-indigo-500/20">
                <Zap className="h-5 w-5 text-white" fill="currentColor" />
              </div>
              <span className="text-xl">AssamSent</span>
            </a>

            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-400">
              <a href="#playground" className="hover:text-white transition-colors">Playground</a>
              <a href="#leaderboard" className="hover:text-white transition-colors">Leaderboard</a>
              <a href="#" className="hover:text-white transition-colors">Docs</a>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="#"
              className="hidden md:flex items-center gap-2 text-sm font-medium text-zinc-300 hover:text-white transition-colors"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <button
              className="rounded-full bg-zinc-800 p-2.5 text-zinc-400 hover:text-white md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative pt-16 pb-20 md:pt-28 md:pb-28 lg:pt-32">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-950/30 via-zinc-950 to-zinc-950 pointer-events-none" />

        <div className="mx-auto max-w-7xl px-5 sm:px-6 relative">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left – Text */}
            <div>
              <div className="inline-flex items-center rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-medium text-indigo-400 mb-6">
                <span className="relative flex h-2.5 w-2.5 mr-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-70" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-indigo-500" />
                </span>
                v2.0 – Fusion Ensemble Released
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight leading-[1.05] mb-7">
                Assamese Sentiment{" "}
                <span className="bg-gradient-to-r from-indigo-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent">
                  Analysis
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-zinc-300 mb-10 leading-relaxed max-w-2xl">
                Fast, production-ready models optimized for Assamese — compare IndicBERT, XLM-R, lightweight CNN-BiLSTM, and our new ensemble in real time.
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href="#playground"
                  className="inline-flex h-12 items-center gap-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 px-7 font-semibold text-white shadow-lg shadow-indigo-500/20 hover:brightness-110 transition"
                >
                  Try Playground <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#"
                  className="inline-flex h-12 items-center gap-2.5 rounded-xl border border-zinc-700 bg-zinc-900/60 px-7 font-medium text-zinc-200 hover:bg-zinc-800/80 backdrop-blur-sm transition"
                >
                  View on Hugging Face <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Right – Code Preview */}
            <div className="relative rounded-2xl border border-zinc-800 bg-zinc-900/60 shadow-2xl backdrop-blur-sm overflow-hidden">
              <div className="flex items-center gap-2 border-b border-zinc-800 bg-zinc-950/70 px-4 py-3">
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-red-500/80" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
                  <div className="h-3 w-3 rounded-full bg-green-500/80" />
                </div>
                <span className="ml-2 text-xs font-mono text-zinc-500">quickstart.py</span>
              </div>
              <div className="p-5 sm:p-6 overflow-x-auto">
                <pre className="text-sm font-mono leading-relaxed text-zinc-300">
                  <span className="text-violet-400">from</span> transformers <span className="text-violet-400">import</span> pipeline{"\n\n"}
                  <span className="text-zinc-500"># Best Assamese sentiment model (2026)</span>{"\n"}
                  classifier = pipeline( {"\n"}
                  {"  "}<span className="text-emerald-400">"sentiment-analysis"</span>,{"\n"}
                  {"  "}model=<span className="text-amber-300">"assam-sent/fusion-v2"</span>{"\n"}
                  ){'\n\n'}
                  result = classifier(<span className="text-amber-300">"অসম এখন বৰ ধুনীয়া ঠাই। মই ইয়াত থাকি ভাল পাওঁ।"</span>){'\n'}
                  <span className="text-blue-400">print</span>(result){"\n"}
                 
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PLAYGROUND */}
      <section id="playground" className="py-20 md:py-28 border-y border-zinc-800 bg-zinc-900/15">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="mb-12 text-center md:text-left">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">Interactive Playground</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto md:mx-0">
              Experiment with different models directly in your browser. See how architecture choices affect speed and confidence.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-6 lg:gap-8">
            {/* Input + controls */}
            <div className="lg:col-span-3 space-y-5">
              <div className="rounded-2xl border border-zinc-800 bg-zinc-950 shadow-xl overflow-hidden focus-within:ring-2 focus-within:ring-indigo-500/40 transition-all duration-200">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 bg-zinc-900/70 px-4 py-3 sm:px-5">
                  <div className="flex items-center gap-3 flex-1 min-w-[180px]">
                    <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wide">Model</span>
                    <div className="relative flex-1 max-w-xs">
                      <select
                        value={selectedModel.id}
                        onChange={e => setSelectedModel(MODELS.find(m => m.id === e.target.value)!)}
                        className="w-full bg-zinc-950 border border-zinc-700 rounded-lg py-1.5 pl-3 pr-9 text-sm text-zinc-200 focus:outline-none focus:border-indigo-500/60 appearance-none cursor-pointer"
                      >
                        {MODELS.map(m => (
                          <option key={m.id} value={m.id}>
                            {m.name}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500 pointer-events-none" />
                    </div>
                  </div>

                  <div className="text-xs font-mono text-zinc-500">
                    {inputText.length} chars
                  </div>
                </div>

                <textarea
                  value={inputText}
                  onChange={e => setInputText(e.target.value)}
                  placeholder="Enter Assamese text here..."
                  spellCheck={false}
                  className="w-full h-64 sm:h-72 bg-transparent px-5 py-6 text-base sm:text-lg text-zinc-100 placeholder:text-zinc-600 resize-none outline-none"
                />

                <div className="flex items-center justify-between border-t border-zinc-800 bg-zinc-900/40 px-4 py-3 sm:px-5">
                  <button
                    onClick={() => setInputText("")}
                    className="text-sm text-zinc-500 hover:text-zinc-300 transition"
                  >
                    Clear
                  </button>

                  <button
                    onClick={handleAnalyze}
                    disabled={isAnalyzing || !inputText.trim()}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 px-6 py-2.5 font-semibold text-white shadow-md shadow-indigo-900/30 hover:brightness-110 disabled:opacity-50 disabled:pointer-events-none transition-all"
                  >
                    {isAnalyzing ? (
                      <>
                        <RefreshCw className="h-4 w-4 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4 fill-current" />
                        Analyze
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Result panel */}
            <div className="lg:col-span-2">
              <div className="h-full rounded-2xl border border-zinc-800 bg-zinc-950 p-6 flex flex-col shadow-xl">
                <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wide mb-6">Result</h3>

                {!result ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-center opacity-60">
                    <BarChart2 className="h-12 w-12 text-zinc-700 mb-4" />
                    <p className="text-sm text-zinc-500 max-w-xs">
                      Select a model and press Analyze to see sentiment & confidence.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-7 animate-in fade-in duration-500 slide-in-from-bottom-3">
                    <div className="text-center pb-7 border-b border-zinc-800">
                      <div className="text-xs text-zinc-500 mb-1.5">Sentiment</div>
                      <div
                        className={`text-5xl font-extrabold ${
                          result.label === "POSITIVE" ? "text-emerald-400" : "text-rose-400"
                        }`}
                      >
                        {result.label}
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-sm mb-2.5">
                        <span className="text-zinc-400">Confidence</span>
                        <span className="font-mono font-semibold">{(result.score * 100).toFixed(1)}%</span>
                      </div>
                      <div className="h-2.5 bg-zinc-900 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-1000 ease-out ${
                            result.label === "POSITIVE" ? "bg-emerald-500" : "bg-rose-500"
                          }`}
                          style={{ width: `${result.score * 100}%` }}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="rounded-lg bg-zinc-900/60 p-3.5 border border-zinc-800">
                        <div className="text-xs text-zinc-500 mb-1">Latency</div>
                        <div className="font-mono text-indigo-300">{result.time}</div>
                      </div>
                      <div className="rounded-lg bg-zinc-900/60 p-3.5 border border-zinc-800">
                        <div className="text-xs text-zinc-500 mb-1">Model</div>
                        <div className="font-mono text-zinc-200 truncate">{selectedModel.name}</div>
                      </div>
                    </div>

                    <div>
                      <div className="text-xs font-mono text-zinc-600 mb-2">Raw JSON</div>
                      <pre className="text-xs bg-zinc-900/80 p-3.5 rounded-lg border border-zinc-800 text-zinc-300 overflow-x-auto">
                        {JSON.stringify(
                          {
                            label: result.label,
                            score: result.score.toFixed(4),
                            model: selectedModel.id,
                            version: "v2.0",
                          },
                          null,
                          2
                        )}
                      </pre>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LEADERBOARD */}
      <section id="leaderboard" className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">Leaderboard</h2>
              <p className="text-zinc-400">Assamese Sentiment Analysis — held-out test set (2026 benchmarks)</p>
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 overflow-hidden shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-zinc-800 bg-zinc-900/60 text-zinc-400">
                    <th className="h-12 px-5 sm:px-6 font-medium">Rank</th>
                    <th className="h-12 px-5 sm:px-6 font-medium">Model</th>
                    <th className="h-12 px-5 sm:px-6 font-medium">Type</th>
                    <th className="h-12 px-5 sm:px-6 font-medium text-right">Params</th>
                    <th className="h-12 px-5 sm:px-6 font-medium text-right">Accuracy</th>
                    <th className="h-12 px-5 sm:px-6 font-medium text-right">Macro F₁</th>
                    <th className="h-12 px-5 sm:px-6 font-medium text-right">Updated</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/60">
                  {LEADERBOARD_DATA.map(row => (
                    <tr
                      key={row.name}
                      className="hover:bg-zinc-800/30 transition-colors group"
                    >
                      <td className="px-5 sm:px-6 py-5 font-mono text-zinc-500">#{row.rank}</td>
                      <td className="px-5 sm:px-6 py-5 font-medium text-zinc-100 flex items-center gap-2.5">
                        {row.name}
                        {row.rank === 1 && (
                          <span className="inline-flex items-center rounded-full bg-indigo-500/10 px-2.5 py-0.5 text-xs font-medium text-indigo-400 border border-indigo-500/20">
                            SOTA
                          </span>
                        )}
                      </td>
                      <td className="px-5 sm:px-6 py-5 text-zinc-400">{row.type}</td>
                      <td className="px-5 sm:px-6 py-5 text-right text-zinc-500 font-mono">{row.params}</td>
                      <td className="px-5 sm:px-6 py-5 text-right font-semibold text-zinc-100">{row.acc}</td>
                      <td className="px-5 sm:px-6 py-5 text-right font-semibold text-zinc-100">{row.f1}</td>
                      <td className="px-5 sm:px-6 py-5 text-right text-zinc-500">{row.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-zinc-800 bg-zinc-950 py-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-zinc-500">
          <div>
            © 2026 AssamSent Project
            <span className="block mt-1 text-xs text-zinc-600">Open weights for research & non-commercial use.</span>
          </div>

          <div className="flex gap-6">
            <a href="#" className="hover:text-zinc-300 transition-colors">
              <Github className="h-5 w-5" />
            </a>
            <a href="#" className="hover:text-zinc-300 transition-colors">
              <Terminal className="h-5 w-5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}