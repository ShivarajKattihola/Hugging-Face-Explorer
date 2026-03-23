import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Smile, 
  Github, 
  Cpu, 
  Database, 
  Layout, 
  Terminal, 
  Search, 
  Zap, 
  ArrowRight,
  Code2,
  Rocket,
  ChevronRight,
  Play,
  MessageSquare,
  Image as ImageIcon,
  Languages,
  Mic,
  BarChart3,
  Globe,
  Share2,
  Copy,
  Twitter,
  Linkedin,
  X
} from 'lucide-react';
import { NavItem, FeatureCard, ModelTag, StepIndicator } from './components/UI';

const SECTIONS = [
  { id: 'intro', label: 'What is HF?', icon: Smile },
  { id: 'students', label: 'For Students', icon: Zap },
  { id: 'hub', label: 'Model Hub', icon: Search },
  { id: 'spaces', label: 'Spaces', icon: Layout },
  { id: 'api', label: 'APIs', icon: Terminal },
];

const MODELS = [
  { name: 'bert-base-uncased', task: 'Text Classification', tags: ['NLP', 'Transformers'] },
  { name: 'gpt2', task: 'Text Generation', tags: ['NLP', 'Generative'] },
  { name: 'stable-diffusion-v1-5', task: 'Image Generation', tags: ['CV', 'Diffusion'] },
  { name: 'whisper-large-v3', task: 'Speech Recognition', tags: ['Audio', 'ASR'] },
  { name: 't5-base', task: 'Translation', tags: ['NLP', 'Seq2Seq'] },
];

export default function App() {
  const [activeSection, setActiveSection] = useState('intro');
  const [scrolled, setScrolled] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [apiCopySuccess, setApiCopySuccess] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  const copyApiCode = () => {
    const code = `import requests
API_URL = "https://api-inference.huggingface.co/models/bert-base"
headers = {"Authorization": f"Bearer {API_TOKEN}"}

def query(payload):
    response = requests.post(API_URL, headers=headers, json=payload)
    return response.json()

output = query({"inputs": "I love learning AI!"})`;
    navigator.clipboard.writeText(code);
    setApiCopySuccess(true);
    setTimeout(() => setApiCopySuccess(false), 2000);
  };

  const filteredModels = MODELS.filter(model => 
    model.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    model.task.toLowerCase().includes(searchQuery.toLowerCase()) ||
    model.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const renderContent = () => {
    switch (activeSection) {
      case 'intro':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-12"
          >
            <div className="max-w-3xl">
              <h1 className="text-5xl font-bold tracking-tight mb-6 bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                Understanding Hugging Face
              </h1>
              <p className="text-xl text-neutral-600 leading-relaxed">
                Hugging Face is the central platform where the world builds, shares, and collaborates on AI. It's the "GitHub for AI Models."
              </p>
              <div className="mt-8">
                <motion.button
                  onClick={() => setActiveSection('students')}
                  whileHover={{ x: 5 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 text-amber-600 font-bold group"
                >
                  Get Started
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-center bg-amber-50 p-8 rounded-3xl border border-amber-100">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-white rounded-xl shadow-sm">
                    <Github className="text-neutral-800" size={32} />
                  </div>
                  <ArrowRight className="text-neutral-400" />
                  <div className="p-3 bg-white rounded-xl shadow-sm">
                    <Smile className="text-amber-500" size={32} />
                  </div>
                </div>
                <h2 className="text-3xl font-bold">GitHub → Hugging Face</h2>
                <p className="text-lg text-neutral-700">
                  Just as GitHub is used for sharing code, Hugging Face is used for sharing AI models, datasets, and tools.
                </p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-amber-100">
                <ul className="space-y-4">
                  {[
                    "Find existing models",
                    "Download and use instantly",
                    "Fine-tune with your data",
                    "Deploy to the cloud"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-neutral-700">
                      <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 text-xs font-bold">
                        {i + 1}
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <FeatureCard icon={Cpu} title="Models" description="Thousands of pre-trained AI models for every task." />
              <FeatureCard icon={Database} title="Datasets" description="Massive collections of data for training AI." />
              <FeatureCard icon={Code2} title="Tools" description="Libraries like Transformers and Diffusers." />
              <FeatureCard icon={Rocket} title="Spaces" description="Host and run AI applications easily." />
            </div>
          </motion.div>
        );

      case 'students':
        return (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-12"
          >
            <h2 className="section-title">Why it's useful for Students</h2>
            <p className="body-text max-w-2xl">
              Hugging Face removes the barriers of expensive hardware and huge datasets, allowing you to experiment with real AI models immediately.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                { 
                  title: "Explore Ready-made Models", 
                  desc: "Test models for text generation, sentiment analysis, and image recognition without writing complex code.",
                  icon: Search
                },
                { 
                  title: "Understand Real AI", 
                  desc: "Load a model, give it input, and observe the output to see how AI behaves in real-world scenarios.",
                  icon: Play
                },
                { 
                  title: "No Scratch-Building", 
                  desc: "Skip the weeks of training time and expensive GPUs. Use pre-trained models that are already optimized.",
                  icon: Zap
                },
                { 
                  title: "Easy Deployment", 
                  desc: "Share your AI experiments online through Spaces so others can interact with them in a browser.",
                  icon: Globe
                }
              ].map((item, i) => (
                <div key={i} className="flex gap-6 p-6 rounded-2xl bg-neutral-50 border border-neutral-100">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-white flex items-center justify-center text-amber-600 shadow-sm">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-neutral-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        );

      case 'hub':
        return (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-8"
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <h2 className="section-title">The Model Hub</h2>
                <p className="body-text">
                  A massive library of AI models uploaded by researchers, companies, and open-source communities.
                </p>
              </div>
              <div className="flex-shrink-0">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 group-focus-within:text-amber-500 transition-colors" size={18} />
                  <input 
                    type="text" 
                    placeholder="Search 500k+ models..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 rounded-full bg-white border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 w-64 transition-all"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-neutral-200 overflow-hidden shadow-sm">
              <div className="p-4 bg-neutral-50 border-b border-neutral-200 flex items-center gap-4">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-amber-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="text-sm font-mono text-neutral-500">huggingface.co/models</div>
              </div>
              <div className="divide-y divide-neutral-100">
                {filteredModels.length > 0 ? filteredModels.map((model, i) => (
                  <div key={i} className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-neutral-50 transition-colors group cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center text-amber-600">
                        {model.task.includes('Text') ? <MessageSquare size={20} /> : 
                         model.task.includes('Image') ? <ImageIcon size={20} /> : 
                         model.task.includes('Speech') ? <Mic size={20} /> : <Languages size={20} />}
                      </div>
                      <div>
                        <h4 className="font-mono font-medium text-neutral-900 group-hover:text-amber-600 transition-colors">{model.name}</h4>
                        <p className="text-sm text-neutral-500">{model.task}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {model.tags.map(tag => <ModelTag key={tag} label={tag} />)}
                    </div>
                  </div>
                )) : (
                  <div className="p-12 text-center">
                    <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-4 text-neutral-400">
                      <Search size={32} />
                    </div>
                    <h4 className="text-lg font-bold text-neutral-900">No models found</h4>
                    <p className="text-neutral-500">Try searching for something else like "NLP" or "Image".</p>
                  </div>
                )}
              </div>
            </div>
            
            <div className="p-6 rounded-2xl bg-blue-50 border border-blue-100 flex items-start gap-4">
              <div className="p-2 bg-blue-500 text-white rounded-lg">
                <BarChart3 size={20} />
              </div>
              <div>
                <h4 className="font-semibold text-blue-900">What's inside a model page?</h4>
                <p className="text-blue-800/80 text-sm mt-1">
                  Description, task details, example usage, code snippets, API access, and downloadable files.
                </p>
              </div>
            </div>
          </motion.div>
        );

      case 'spaces':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-12"
          >
            <div className="max-w-3xl">
              <h2 className="section-title">What is a Hugging Face Space?</h2>
              <p className="body-text">
                A Space is a small web application that hosts and runs an AI model. It turns complex code into a usable interface for anyone with a browser.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                <div className="bg-neutral-900 rounded-3xl p-8 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-8 opacity-10">
                    <Layout size={200} />
                  </div>
                  <div className="relative z-10 space-y-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500 text-black text-xs font-bold uppercase tracking-wider">
                      Interactive Demo
                    </div>
                    <h3 className="text-3xl font-bold">The Space Workflow</h3>
                    <div className="flex items-center gap-4 text-neutral-400">
                      <div className="px-4 py-2 rounded-lg bg-white/10 border border-white/10">User Input</div>
                      <ArrowRight size={20} />
                      <div className="px-4 py-2 rounded-lg bg-amber-500/20 border border-amber-500/30 text-amber-400">AI Model</div>
                      <ArrowRight size={20} />
                      <div className="px-4 py-2 rounded-lg bg-white/10 border border-white/10">Output</div>
                    </div>
                    <p className="text-neutral-400 max-w-md">
                      Spaces use tools like <strong>Gradio</strong> or <strong>Streamlit</strong> to create simple web interfaces for machine learning models.
                    </p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-6 rounded-2xl border border-neutral-200 space-y-3">
                    <h4 className="font-bold text-lg">Gradio</h4>
                    <p className="text-neutral-600 text-sm">Best for quick ML demos with standard inputs like text, images, and audio.</p>
                  </div>
                  <div className="p-6 rounded-2xl border border-neutral-200 space-y-3">
                    <h4 className="font-bold text-lg">Streamlit</h4>
                    <p className="text-neutral-600 text-sm">Powerful for data-rich applications and complex interactive dashboards.</p>
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <h3 className="text-xl font-bold">How to Deploy</h3>
                <div className="space-y-8">
                  <StepIndicator number="1" title="Create Account" description="Sign up on huggingface.co to upload models and create spaces." />
                  <StepIndicator number="2" title="New Space" description="Choose a name, SDK (Gradio/Streamlit), and visibility." />
                  <StepIndicator number="3" title="Add Code" description="Push your application code to the generated repository." />
                </div>
                <div className="pt-4 flex flex-col sm:flex-row gap-3">
                  <motion.a 
                    href="https://huggingface.co/new-space" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    whileHover={{ 
                      scale: [1.02, 1.05, 1.02],
                      transition: { duration: 1.2, repeat: Infinity, ease: "easeInOut" }
                    }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-amber-500 text-white font-bold hover:bg-amber-600 transition-all shadow-lg hover:shadow-xl shadow-amber-500/20 hover:shadow-amber-500/30 group"
                  >
                    Deploy to Hugging Face
                    <Rocket size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </motion.a>
                  
                  <motion.button
                    onClick={() => setIsShareModalOpen(true)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-white border border-neutral-200 text-neutral-900 font-bold hover:bg-neutral-50 transition-all shadow-sm group"
                  >
                    <Share2 size={20} className="text-neutral-500 group-hover:text-amber-500 transition-colors" />
                    Share
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        );

      case 'api':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-12"
          >
            <div className="max-w-3xl">
              <h2 className="section-title">Accessing via API</h2>
              <p className="body-text">
                APIs allow you to integrate Hugging Face models directly into your own websites, mobile apps, or chatbots without a custom interface.
              </p>
            </div>

            <div className="bg-neutral-900 rounded-3xl overflow-hidden border border-neutral-800">
              <div className="p-4 bg-neutral-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Terminal size={16} className="text-neutral-400" />
                  <span className="text-xs font-mono text-neutral-300">inference_api.py</span>
                </div>
                <div className="flex items-center gap-3">
                  <button 
                    onClick={copyApiCode}
                    className={`flex items-center gap-2 px-3 py-1 rounded-lg text-[10px] font-bold transition-all ${
                      apiCopySuccess 
                        ? 'bg-emerald-500 text-white' 
                        : 'bg-neutral-700 text-neutral-300 hover:bg-neutral-600'
                    }`}
                  >
                    {apiCopySuccess ? 'Copied!' : <><Copy size={12} /> Copy Code</>}
                  </button>
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-neutral-700" />
                    <div className="w-2.5 h-2.5 rounded-full bg-neutral-700" />
                  </div>
                </div>
              </div>
              <div className="p-8 font-mono text-sm leading-relaxed">
                <div className="text-neutral-500"># Example: Text Classification API</div>
                <div className="mt-4">
                  <span className="text-purple-400">import</span> requests
                </div>
                <div className="mt-2">
                  API_URL = <span className="text-green-400">"https://api-inference.huggingface.co/models/bert-base"</span>
                </div>
                <div className="mt-2">
                  headers = &#123;<span className="text-green-400">"Authorization"</span>: <span className="text-green-400">f"Bearer &#123;API_TOKEN&#125;"</span>&#125;
                </div>
                <div className="mt-6">
                  <span className="text-blue-400">def</span> <span className="text-yellow-400">query</span>(payload):
                </div>
                <div className="ml-4">
                  response = requests.post(API_URL, headers=headers, json=payload)
                </div>
                <div className="ml-4">
                  <span className="text-purple-400">return</span> response.json()
                </div>
                <div className="mt-6">
                  output = query(&#123;<span className="text-green-400">"inputs"</span>: <span className="text-green-400">"I love learning AI!"</span>&#125;)
                </div>
                <div className="mt-2 text-neutral-500"># Returns: [&#123;"label": "POSITIVE", "score": 0.99&#125;]</div>
              </div>
            </div>

            <div className="flex justify-center">
              <motion.a
                href="https://huggingface.co/docs/api-inference/index"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-neutral-900 text-white font-bold hover:bg-neutral-800 transition-all shadow-lg group"
              >
                View API Documentation
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </motion.a>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: "Websites", desc: "Add AI features like translation or summarization to any web page." },
                { title: "Mobile Apps", desc: "Power your Android or iOS apps with cloud-based AI models." },
                { title: "Chatbots", desc: "Connect LLMs to your messaging platforms easily." }
              ].map((item, i) => (
                <div key={i} className="p-6 rounded-2xl bg-white border border-neutral-200">
                  <h4 className="font-bold mb-2">{item.title}</h4>
                  <p className="text-neutral-600 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/80 backdrop-blur-md border-b border-neutral-200 py-3' : 'bg-transparent py-6'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveSection('intro')}>
            <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center text-white shadow-lg shadow-amber-500/20">
              <Smile size={24} />
            </div>
            <span className="font-bold text-xl tracking-tight hidden sm:block">Hugging Face Explorer</span>
          </div>
          
          <div className="flex items-center gap-1 bg-neutral-100/50 p-1 rounded-xl border border-neutral-200/50">
            {SECTIONS.map((section) => (
              <NavItem 
                key={section.id}
                icon={section.icon}
                label={section.label}
                active={activeSection === section.id}
                onClick={() => setActiveSection(section.id)}
              />
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <a 
              href="https://huggingface.co" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg bg-neutral-900 text-white text-sm font-medium hover:bg-neutral-800 transition-colors flex items-center gap-2"
            >
              Visit HF <ChevronRight size={16} />
            </a>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            {renderContent()}
          </AnimatePresence>
        </div>
      </main>

      {/* Share Modal */}
      <AnimatePresence>
        {isShareModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsShareModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-white rounded-3xl p-8 shadow-2xl border border-neutral-200"
            >
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold text-neutral-900">Share this page</h3>
                <button 
                  onClick={() => setIsShareModalOpen(false)}
                  className="p-2 hover:bg-neutral-100 rounded-full transition-colors"
                >
                  <X size={24} className="text-neutral-500" />
                </button>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-neutral-400 uppercase tracking-wider">Page URL</label>
                  <div className="flex gap-2 p-2 bg-neutral-50 rounded-xl border border-neutral-200">
                    <input 
                      type="text" 
                      readOnly 
                      value={window.location.href}
                      className="flex-1 bg-transparent text-sm text-neutral-600 px-2 focus:outline-none"
                    />
                    <button 
                      onClick={copyToClipboard}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-xs transition-all ${
                        copySuccess 
                          ? 'bg-emerald-500 text-white' 
                          : 'bg-neutral-900 text-white hover:bg-neutral-800'
                      }`}
                    >
                      {copySuccess ? 'Copied!' : <><Copy size={14} /> Copy</>}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <a 
                    href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent('Check out this guide to Hugging Face!')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 p-4 rounded-2xl bg-[#1DA1F2]/10 text-[#1DA1F2] font-bold hover:bg-[#1DA1F2]/20 transition-all border border-[#1DA1F2]/20"
                  >
                    <Twitter size={20} />
                    Twitter
                  </a>
                  <a 
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 p-4 rounded-2xl bg-[#0077B5]/10 text-[#0077B5] font-bold hover:bg-[#0077B5]/20 transition-all border border-[#0077B5]/20"
                  >
                    <Linkedin size={20} />
                    LinkedIn
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="border-t border-neutral-200 py-12 px-6 bg-neutral-50">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Smile className="text-amber-500" size={24} />
              <span className="font-bold text-lg">Hugging Face Explorer</span>
            </div>
            <p className="text-neutral-500 max-w-md">
              An educational project designed to help students understand the most important platform in modern AI development.
            </p>
          </div>
          <div className="flex flex-col md:items-end gap-4">
            <div className="flex gap-6 text-sm font-medium text-neutral-600">
              <button onClick={() => setActiveSection('intro')} className="hover:text-amber-600">Intro</button>
              <button onClick={() => setActiveSection('hub')} className="hover:text-amber-600">Model Hub</button>
              <button onClick={() => setActiveSection('spaces')} className="hover:text-amber-600">Spaces</button>
              <button onClick={() => setActiveSection('api')} className="hover:text-amber-600">API</button>
            </div>
            <p className="text-neutral-400 text-xs">
              © 2026 AI Student Guide. Built with React & Tailwind.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
