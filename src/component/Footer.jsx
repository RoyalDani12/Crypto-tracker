import React from 'react'
import { Github, Twitter, Linkedin, Mail, ExternalLink, Cpu, Globe, ShieldCheck } from 'lucide-react'

const Footer = () => {
  const socialLinks = [
    { name: 'GitHub', icon: <Github size={20} />, url: 'https://github.com/RoyalDani12', color: 'hover:text-blue-400' },
    { name: 'LinkedIn', icon: <Linkedin size={20} />, url: '#', color: 'hover:text-blue-500' },
    { name: 'Twitter', icon: <Twitter size={20} />, url: '#', color: 'hover:text-sky-400' },
    { name: 'Email', icon: <Mail size={20} />, url: 'danielabraraw20@.com', color: 'hover:text-rose-400' },
  ]

  return (
    <footer className="bg-[#0f172a] text-slate-300">
      {/* Top Border Glow */}
      <div className="h-px w-full bg-linear-to-r from-transparent via-blue-500/50 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          
          {/* Brand Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
                ✈️
              </div>
              <h2 className="text-2xl font-black tracking-tighter text-white">CryptoTracker</h2>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Advanced market intelligence platform for tracking real-time digital asset performance and global blockchain trends.
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  className={`p-2 rounded-lg bg-slate-800/50 border border-slate-700 transition-all duration-300 ${link.color} hover:border-slate-500 hover:-translate-y-1`}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Info / Student Dev Info */}
          <div className="space-y-6">
            <h3 className="text-white font-black uppercase text-[10px] tracking-[0.3em]">Developer Node</h3>
            <div className="bg-slate-800/30 border border-slate-700/50 p-6 rounded-3xl">
              <p className="text-blue-400 font-bold text-sm mb-1">Dani Royal</p>
              <p className="text-slate-400 text-xs mb-4">CS Student & Full-Stack Enthusiast</p>
              <div className="flex items-center gap-2 text-[10px] font-black uppercase text-slate-500">
                <ShieldCheck size={12} /> Verified Portfolio 2026
              </div>
            </div>
          </div>

          {/* Contact/CTA */}
          <div className="space-y-6">
            <h3 className="text-white font-black uppercase text-[10px] tracking-[0.3em]">System Status</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                <span className="text-xs font-bold">API Mainnet: Online</span>
              </div>
              <div className="flex items-center gap-3 text-slate-400">
                <Globe size={14} />
                <span className="text-xs font-medium">Global Node: Gondar, ET</span>
              </div>
              <button className="w-full py-3 bg-blue-500 text-[#0f172a] font-black text-[10px] uppercase tracking-widest rounded-xl hover:bg-blue-600 hover:text-white transition-all">
                Hire Developer
              </button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
            © 2026 <span className="text-slate-300">Dani Royal</span> — Engineered for Clarity
          </div>
          <div className="flex gap-6 text-[10px] font-black uppercase tracking-widest text-slate-500">
            <a href="#" className="hover:text-blue-500 transition-colors">Privacy</a>
            <a href="#" className="hover:text-blue-500 transition-colors">Terms</a>
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-blue-500 hover:text-blue-400"
            >
              Top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer