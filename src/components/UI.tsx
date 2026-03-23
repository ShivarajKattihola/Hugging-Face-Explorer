import React from 'react';
import { 
  Box, 
  Cpu, 
  Database, 
  Globe, 
  Layout, 
  Search, 
  Terminal, 
  Zap,
  ArrowRight,
  Github,
  Smile,
  Code2,
  Rocket
} from 'lucide-react';

export const NavItem = ({ icon: Icon, label, active, onClick }: { icon: any, label: string, active: boolean, onClick: () => void, key?: any }) => (
  <div className="relative group">
    <button 
      onClick={onClick}
      className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-all duration-200 ${
        active 
          ? 'bg-amber-100 text-amber-900 font-medium' 
          : 'text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900'
      }`}
    >
      <Icon size={18} />
      <span className="text-sm">{label}</span>
    </button>
    
    {/* Tooltip */}
    <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-neutral-900 text-white text-[10px] font-bold rounded opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none whitespace-nowrap z-50 translate-y-1 group-hover:translate-y-0 shadow-lg border border-white/10">
      {label}
      <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-neutral-900 rotate-45 border-t border-l border-white/10" />
    </div>
  </div>
);

export const FeatureCard = ({ icon: Icon, title, description }: { icon: any, title: string, description: string }) => (
  <div className="p-6 rounded-2xl bg-white border border-neutral-100 shadow-sm hover:shadow-md transition-shadow">
    <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 mb-4">
      <Icon size={24} />
    </div>
    <h3 className="text-xl font-semibold mb-2">{title}</h3>
    <p className="text-neutral-600 leading-relaxed">{description}</p>
  </div>
);

export const ModelTag = ({ label }: { label: string, key?: any }) => (
  <span className="px-2 py-1 rounded-md bg-neutral-100 text-neutral-600 text-xs font-medium border border-neutral-200">
    {label}
  </span>
);

export const StepIndicator = ({ number, title, description }: { number: string, title: string, description: string }) => (
  <div className="flex gap-4">
    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-amber-500 text-white flex items-center justify-center font-bold">
      {number}
    </div>
    <div>
      <h4 className="font-semibold text-lg mb-1">{title}</h4>
      <p className="text-neutral-600">{description}</p>
    </div>
  </div>
);
