import React from 'react'
import { Github, Twitter, Linkedin, Mail, ExternalLink } from 'lucide-react'

const Footer = () => {
  const socialLinks = [
    { name: 'GitHub', icon: <Github size={18} />, url: 'https://github.com/yourusername', color: 'hover:text-slate-900' },
    { name: 'LinkedIn', icon: <Linkedin size={18} />, url: 'https://linkedin.com/in/yourusername', color: 'hover:text-blue-600' },
    { name: 'Twitter', icon: <Twitter size={18} />, url: 'https://twitter.com/yourusername', color: 'hover:text-sky-500' },
    { name: 'Email', icon: <Mail size={18} />, url: 'mailto:your@email.com', color: 'hover:text-rose-500' },
  ]

  return (
    <footer className="mt-20 border-t border-slate-100 bg-white/50 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          
          {/* Brand/Dev Section */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
              <span className="text-xl font-black tracking-tighter text-slate-900">Dani Royal</span>
              <span className="bg-blue-100 text-blue-600 text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-tighter">
                Student Developer
              </span>
            </div>
            <p className="text-slate-400 text-xs font-medium max-w-xs">
              Building the future of decentralized finance tools, one block at a time.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-6">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`text-slate-400 transition-all duration-300 transform hover:scale-110 ${link.color}`}
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-300 text-[10px] font-black uppercase tracking-[0.3em]">
            © {new Date().getFullYear()} Dani Royal Studio
          </p>
          
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-[10px] font-black uppercase tracking-widest text-blue-600 hover:underline flex items-center gap-1"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer