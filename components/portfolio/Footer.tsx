'use client'

import { Mail, Github, Linkedin, MessageSquare } from 'lucide-react'

export default function Footer() {
  const socialLinks = [
    { icon: <Linkedin className="w-5 h-5" />, href: 'https://www.linkedin.com/in/andikasantoso/', label: 'LinkedIn' },
    { icon: <Github className="w-5 h-5" />, href: 'https://github.com/Andikasantoss', label: 'GitHub' },
    { icon: <MessageSquare className="w-5 h-5" />, href: 'https://wa.me/6282231186191', label: 'WhatsApp' },
    { icon: <Mail className="w-5 h-5" />, href: 'mailto:andikasantoso2305@gmail.com', label: 'Email' }
  ]

  return (
    <footer className="py-16 bg-white border-t border-zinc-100">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div className="col-span-1">
            <div className="text-2xl font-black text-zinc-900 mb-6">
              QA<span className="text-zinc-400">ENGINEER.</span>
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed max-w-xs">
              Building a stable application foundation through careful testing and the right methodologies, with quality as the top priority
            </p>
          </div>
          
          <div className="col-span-1">
            <h4 className="font-bold text-zinc-900 mb-6">Navigation</h4>
            <ul className="space-y-4 text-sm text-zinc-500">
              <li><a href="#about" className="hover:text-zinc-900 transition-colors">About Me</a></li>
              <li><a href="#experience" className="hover:text-zinc-900 transition-colors">Experiences</a></li>
              <li><a href="#projects" className="hover:text-zinc-900 transition-colors">Projects</a></li>
              <li><a href="#contact" className="hover:text-zinc-900 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div className="col-span-1">
            <h4 className="font-bold text-zinc-900 mb-6">Follow Me</h4>
            <div className="flex gap-4">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="w-10 h-10 rounded-full bg-zinc-50 flex items-center justify-center text-zinc-400 hover:bg-zinc-900 hover:text-white transition-all duration-300"
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-zinc-50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-zinc-400 font-medium">
            &copy; {new Date().getFullYear()} Andika Santoso. Crafted with precision for Quality Assurance.
          </p>
          <div className="flex gap-6 text-[10px] font-bold uppercase tracking-widest text-zinc-300">
            <span>Security First</span>
            <span>Stable Code</span>
            <span>Happy Users</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
