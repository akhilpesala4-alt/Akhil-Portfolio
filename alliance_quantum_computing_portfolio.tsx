import React, { useState, useEffect, useRef } from 'react';
import { 
  Atom, 
  Cpu, 
  Dna, 
  Layers, 
  Sparkles, 
  BookOpen, 
  Github, 
  ExternalLink, 
  Sliders, 
  RotateCcw, 
  Info, 
  Code, 
  UploadCloud, 
  CheckCircle, 
  ChevronRight,
  Menu,
  X,
  Activity,
  Copy,
  Check,
  FileCode
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [isDeployModalOpen, setIsDeployModalOpen] = useState(false);
  const [isFilesModalOpen, setIsFilesModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [copiedFile, setCopiedFile] = useState(null);
  
  // Particle Canvas State
  const canvasRef = useRef(null);
  const [quantumMode, setQuantumMode] = useState('entanglement');

  // Bloch Sphere State
  const [theta, setTheta] = useState(Math.PI / 4);
  const [phi, setPhi] = useState(Math.PI / 3);
  const [qubitState, setQubitState] = useState({ alpha: '0.92', beta: '0.38' });

  // Source code templates for GitHub & Vercel
  const fileTemplates = {
    'package.json': `{
  "name": "quantum-portfolio",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "lucide-react": "^1.16.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.3.1",
    "autoprefixer": "^10.4.19",
    "postcss": "^8.4.38",
    "tailwindcss": "^3.4.3",
    "vite": "^5.3.1"
  }
}`,
    'vite.config.js': `import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})`,
    'index.html': `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Alliance University - Quantum Portfolio</title>
  </head>
  <body class="bg-slate-950 text-slate-100">
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>`,
    'src/main.jsx': `import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)`
  };

  const copyToClipboard = (fileName, content) => {
    navigator.clipboard.writeText(content);
    setCopiedFile(fileName);
    setTimeout(() => setCopiedFile(null), 2000);
  };

  useEffect(() => {
    const handleError = () => setHasError(true);
    window.addEventListener('error', handleError);
    return () => window.removeEventListener('error', handleError);
  }, []);

  useEffect(() => {
    try {
      const alphaVal = Math.cos(theta / 2).toFixed(2);
      const betaVal = Math.sin(theta / 2).toFixed(2);
      setQubitState({ alpha: alphaVal, beta: betaVal });
    } catch (e) {
      console.error(e);
    }
  }, [theta, phi]);

  const applyGate = (gate) => {
    if (gate === 'H') {
      setTheta(Math.PI / 2);
      setPhi(0);
    } else if (gate === 'X') {
      setTheta(Math.PI - theta);
      setPhi((phi + Math.PI) % (2 * Math.PI));
    } else if (gate === 'Z') {
      setPhi((phi + Math.PI) % (2 * Math.PI));
    } else if (gate === 'RESET') {
      setTheta(0);
      setPhi(0);
    }
  };

  // Canvas Quantum Simulation Effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let animationFrameId;

    let width = (canvas.width = canvas.parentElement ? canvas.parentElement.offsetWidth : 300);
    let height = (canvas.height = canvas.parentElement ? canvas.parentElement.offsetHeight : 200);

    const handleResize = () => {
      if (canvas && canvas.parentElement) {
        width = canvas.width = canvas.parentElement.offsetWidth;
        height = canvas.height = canvas.parentElement.offsetHeight;
      }
    };
    window.addEventListener('resize', handleResize);

    const numParticles = Math.min(Math.floor(width / 15), 50);
    const particles = [];
    for (let i = 0; i < numParticles; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 1.0,
        vy: (Math.random() - 0.5) * 1.0,
        radius: Math.random() * 2 + 1,
        color: i % 2 === 0 ? '#38bdf8' : '#c084fc'
      });
    }

    let waveTime = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (quantumMode === 'entanglement' || quantumMode === 'wave') {
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 120) {
              ctx.beginPath();
              ctx.moveTo(particles[i].x, particles[i].y);
              ctx.lineTo(particles[j].x, particles[j].y);
              const opacity = (1 - dist / 120) * 0.2;
              ctx.strokeStyle = i % 2 === 0 ? `rgba(56, 189, 248, ${opacity})` : `rgba(192, 132, 252, ${opacity})`;
              ctx.lineWidth = 1;
              ctx.stroke();
            }
          }
        }

        particles.forEach((p) => {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();
        });
      }

      if (quantumMode === 'wave') {
        waveTime += 0.03;
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(236, 72, 153, 0.3)';
        ctx.lineWidth = 2;
        for (let x = 0; x < width; x += 5) {
          const y = height / 2 + Math.sin(x * 0.01 + waveTime) * 30;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [quantumMode]);

  if (hasError) {
    return (
      <div className="min-h-screen bg-slate-950 text-white p-8 flex flex-col items-center justify-center text-center">
        <h1 className="text-2xl font-bold text-red-400 mb-2">Display Error Detected</h1>
        <button onClick={() => window.location.reload()} className="px-4 py-2 bg-cyan-500 text-black rounded font-bold">
          Reload App
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col relative selection:bg-cyan-500 selection:text-slate-950">
      
      {/* NAVIGATION BAR */}
      <nav className="sticky top-0 z-40 backdrop-blur-md bg-slate-950/80 border-b border-slate-800/80 px-4 sm:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-gradient-to-tr from-cyan-500 to-purple-600 text-white shadow-lg">
              <Atom className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <span className="font-bold text-lg tracking-wider bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                QUANTUM LABS
              </span>
              <p className="text-[10px] text-cyan-400/80 tracking-widest font-mono uppercase">
                Alliance University • B.Tech
              </p>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-1 bg-slate-900/90 p-1.5 rounded-full border border-slate-800">
            {['overview', 'curriculum', 'bloch-simulator', 'projects'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium capitalize transition-all ${
                  activeTab === tab
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                {tab.replace('-', ' ')}
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-3">
            <button
              onClick={() => setIsFilesModalOpen(true)}
              className="flex items-center space-x-2 px-3.5 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 text-xs font-semibold transition"
            >
              <FileCode className="w-4 h-4" />
              <span>Get Vite Code</span>
            </button>
            <button
              onClick={() => setIsDeployModalOpen(true)}
              className="flex items-center space-x-2 px-3.5 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 text-xs font-semibold transition"
            >
              <UploadCloud className="w-4 h-4" />
              <span>Deploy to Vercel</span>
            </button>
          </div>

          <div className="md:hidden flex items-center space-x-2">
            <button onClick={() => setIsFilesModalOpen(true)} className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 text-xs border border-cyan-500/30">
              <FileCode className="w-4 h-4" />
            </button>
            <button onClick={() => setIsDeployModalOpen(true)} className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 text-xs border border-emerald-500/30">
              <UploadCloud className="w-4 h-4" />
            </button>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 rounded-lg bg-slate-900 text-slate-300">
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden mt-3 pt-3 border-t border-slate-800 flex flex-col space-y-2">
            {['overview', 'curriculum', 'bloch-simulator', 'projects'].map((tab) => (
              <button
                key={tab}
                onClick={() => { setActiveTab(tab); setMobileMenuOpen(false); }}
                className={`px-4 py-2 rounded-lg text-left text-sm font-medium capitalize ${
                  activeTab === tab ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'text-slate-400'
                }`}
              >
                {tab.replace('-', ' ')}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* MAIN CONTENT */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-8 space-y-12">

        {activeTab === 'overview' && (
          <div className="space-y-10">
            <div className="relative rounded-3xl bg-slate-900/70 border border-slate-800/80 overflow-hidden shadow-2xl backdrop-blur-xl">
              <div className="absolute inset-0 z-0 opacity-60 pointer-events-none">
                <canvas ref={canvasRef} className="w-full h-full" />
              </div>

              <div className="absolute top-4 right-4 z-10 flex items-center space-x-2 bg-slate-950/80 p-1.5 rounded-xl border border-slate-800 text-xs">
                <button onClick={() => setQuantumMode('entanglement')} className={`px-2.5 py-1 rounded-lg ${quantumMode === 'entanglement' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400'}`}>Entangle</button>
                <button onClick={() => setQuantumMode('wave')} className={`px-2.5 py-1 rounded-lg ${quantumMode === 'wave' ? 'bg-purple-500 text-white font-bold' : 'text-slate-400'}`}>Wave</button>
              </div>

              <div className="relative z-10 p-6 sm:p-12 max-w-3xl space-y-6">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Alliance University • School of Advanced Computing</span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                  Quantum Information & Hardware Portfolio
                </h1>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  B.Tech Quantum Computing student exploring mathematics, quantum mechanics, quantum biology, and industrial electronics (IIE).
                </p>

                <div className="flex flex-wrap gap-4 pt-2">
                  <button onClick={() => setActiveTab('bloch-simulator')} className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-sm shadow-lg">
                    Try Bloch Simulator
                  </button>
                  <button onClick={() => setIsFilesModalOpen(true)} className="px-5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-sm">
                    Get Vite Files
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
                <Atom className="w-6 h-6 text-cyan-400" />
                <h3 className="font-bold text-slate-200">Quantum Physics</h3>
                <p className="text-xs text-slate-400">Superposition & Entanglement.</p>
              </div>
              <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
                <Layers className="w-6 h-6 text-purple-400" />
                <h3 className="font-bold text-slate-200">Mathematics</h3>
                <p className="text-xs text-slate-400">Hilbert Spaces & Linear Algebra.</p>
              </div>
              <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
                <Dna className="w-6 h-6 text-emerald-400" />
                <h3 className="font-bold text-slate-200">Quantum Biology</h3>
                <p className="text-xs text-slate-400">Photosynthesis & Enzyme Tunnelling.</p>
              </div>
              <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
                <Cpu className="w-6 h-6 text-amber-400" />
                <h3 className="font-bold text-slate-200">IIE Electronics</h3>
                <p className="text-xs text-slate-400">SMPS, Sonar & Hardware.</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'curriculum' && (
          <div className="space-y-8">
            <h2 className="text-2xl font-bold text-white flex items-center space-x-3">
              <BookOpen className="w-6 h-6 text-cyan-400" />
              <span>Core Subjects Breakdown</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-3">
                <h3 className="font-bold text-lg text-cyan-300">1. Mathematics</h3>
                <p className="text-xs text-slate-300 leading-relaxed">Linear transformations, unitary matrices, eigenvalues, and inner product spaces fundamental to quantum algorithms.</p>
              </div>
              <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-3">
                <h3 className="font-bold text-lg text-purple-300">2. Physics</h3>
                <p className="text-xs text-slate-300 leading-relaxed">Quantum mechanics, wavefunction collapse, decoherence, and superconducting transmon qubits.</p>
              </div>
              <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-3">
                <h3 className="font-bold text-lg text-emerald-300">3. Quantum Biology</h3>
                <p className="text-xs text-slate-300 leading-relaxed">Non-classical energy transfer in biological complexes and radical pair magnetoreception.</p>
              </div>
              <div className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-3">
                <h3 className="font-bold text-lg text-amber-300">4. IIE (Interior Electronics)</h3>
                <p className="text-xs text-slate-300 leading-relaxed">SMPS power supplies, T-Con timing controller boards, and active/passive/imaging sonar acoustic systems.</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'bloch-simulator' && (
          <div className="space-y-8">
            <h2 className="text-2xl font-bold text-white flex items-center space-x-3">
              <Sliders className="w-6 h-6 text-cyan-400" />
              <span>Interactive Qubit State Visualizer</span>
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 flex flex-col items-center justify-center min-h-[350px]">
                <div className="relative w-64 h-64 my-4">
                  <svg className="w-full h-full overflow-visible" viewBox="-120 -120 240 240">
                    <circle cx="0" cy="0" r="90" fill="none" stroke="#334155" strokeWidth="1.5" strokeDasharray="3 3" />
                    <ellipse cx="0" cy="0" rx="90" ry="25" fill="none" stroke="#475569" strokeWidth="1" />
                    <line x1="0" y1="-105" x2="0" y2="105" stroke="#64748b" strokeWidth="1.5" />
                    <line x1="-105" y1="0" x2="105" y2="0" stroke="#64748b" strokeWidth="1.5" />
                    <text x="0" y="-112" fill="#38bdf8" textAnchor="middle" fontSize="12" fontWeight="bold">|0⟩</text>
                    <text x="0" y="122" fill="#c084fc" textAnchor="middle" fontSize="12" fontWeight="bold">|1⟩</text>
                    {(() => {
                      const r = 90;
                      const vx = r * Math.sin(theta) * Math.cos(phi);
                      const vy = -r * Math.cos(theta) + r * Math.sin(theta) * Math.sin(phi) * 0.25;
                      return (
                        <g>
                          <line x1="0" y1="0" x2={vx} y2={vy} stroke="#38bdf8" strokeWidth="3" />
                          <circle cx={vx} cy={vy} r="6" fill="#38bdf8" />
                        </g>
                      );
                    })()}
                  </svg>
                </div>
                <div className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-center font-mono text-xs text-cyan-400">
                  |ψ⟩ = {qubitState.alpha}|0⟩ + {qubitState.beta}|1⟩
                </div>
              </div>

              <div className="lg:col-span-5 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-mono text-slate-300">
                    <span>Theta (θ):</span>
                    <span className="text-cyan-400">{(theta * (180 / Math.PI)).toFixed(0)}°</span>
                  </div>
                  <input type="range" min="0" max={Math.PI} step="0.01" value={theta} onChange={(e) => setTheta(parseFloat(e.target.value))} className="w-full accent-cyan-400" />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-mono text-slate-300">
                    <span>Phi (φ):</span>
                    <span className="text-purple-400">{(phi * (180 / Math.PI)).toFixed(0)}°</span>
                  </div>
                  <input type="range" min="0" max={2 * Math.PI} step="0.01" value={phi} onChange={(e) => setPhi(parseFloat(e.target.value))} className="w-full accent-purple-400" />
                </div>

                <div className="grid grid-cols-4 gap-2 pt-2">
                  <button onClick={() => applyGate('H')} className="py-2 rounded bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs">H</button>
                  <button onClick={() => applyGate('X')} className="py-2 rounded bg-purple-500/10 border border-purple-500/30 text-purple-400 text-xs">X</button>
                  <button onClick={() => applyGate('Z')} className="py-2 rounded bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs">Z</button>
                  <button onClick={() => applyGate('RESET')} className="py-2 rounded bg-slate-800 text-slate-300 text-xs"><RotateCcw className="w-3.5 h-3.5 mx-auto" /></button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'projects' && (
          <div className="space-y-8">
            <h2 className="text-2xl font-bold text-white">Student Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                <span className="text-cyan-400 text-xs font-mono">Qiskit</span>
                <h3 className="font-bold text-slate-100">BB84 QKD Simulation</h3>
                <p className="text-xs text-slate-400">Simulating quantum key distribution and eavesdropping detection.</p>
              </div>
              <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                <span className="text-purple-400 text-xs font-mono">Acoustics</span>
                <h3 className="font-bold text-slate-100">Sonar Array Reflection</h3>
                <p className="text-xs text-slate-400">Fan-beam high-frequency acoustic range and bearing calculations.</p>
              </div>
              <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                <span className="text-emerald-400 text-xs font-mono">Bio-Quantum</span>
                <h3 className="font-bold text-slate-100">Photosynthetic Coherence</h3>
                <p className="text-xs text-slate-400">Exciton energy transfer efficiency computational study.</p>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer className="mt-auto border-t border-slate-800 bg-slate-950 px-4 sm:px-8 py-6 text-center text-xs text-slate-500">
        <p>© 2026 Alliance University • B.Tech Quantum Computing</p>
      </footer>

      {/* FILES MODAL */}
      {isFilesModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-3xl rounded-2xl p-6 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button onClick={() => setIsFilesModalOpen(false)} className="absolute top-4 right-4 p-1 rounded bg-slate-800 text-slate-300">
              <X className="w-4 h-4" />
            </button>
            <h3 className="text-xl font-bold text-white">Vite React Source Code Files</h3>
            <div className="space-y-6">
              {Object.entries(fileTemplates).map(([fileName, codeContent]) => (
                <div key={fileName} className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                  <div className="bg-slate-900 px-4 py-2 flex items-center justify-between border-b border-slate-800">
                    <span className="font-mono text-xs text-cyan-400 font-bold">{fileName}</span>
                    <button onClick={() => copyToClipboard(fileName, codeContent)} className="px-3 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs flex items-center space-x-1">
                      {copiedFile === fileName ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedFile === fileName ? 'Copied!' : 'Copy'}</span>
                    </button>
                  </div>
                  <pre className="p-4 text-xs font-mono text-slate-300 overflow-x-auto max-h-40">
                    {codeContent}
                  </pre>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* DEPLOY MODAL */}
      {isDeployModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-lg rounded-2xl p-6 space-y-6 shadow-2xl relative">
            <button onClick={() => setIsDeployModalOpen(false)} className="absolute top-4 right-4 p-1 rounded bg-slate-800 text-slate-300">
              <X className="w-4 h-4" />
            </button>
            <h3 className="text-xl font-bold text-white">Deploy to Vercel via GitHub</h3>
            <ol className="list-decimal list-inside text-xs text-slate-300 space-y-3 leading-relaxed">
              <li>Click <strong>Get Vite Code</strong> and copy the files into your local project.</li>
              <li>Push your code repository to <a href="https://github.com" target="_blank" rel="noreferrer" className="text-cyan-400 underline">GitHub</a>.</li>
              <li>Go to <a href="https://vercel.com" target="_blank" rel="noreferrer" className="text-emerald-400 underline">Vercel.com</a>, click <strong>Add New Project</strong>, select your repo, and click <strong>Deploy</strong>!</li>
            </ol>
            <div className="pt-2 flex justify-end">
              <button onClick={() => setIsDeployModalOpen(false)} className="px-4 py-2 rounded bg-emerald-500 text-slate-950 font-bold text-xs">Got it!</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}