'use client';

import { motion } from 'framer-motion';
import { BadgeCheck, Bug, Zap, Workflow, ShieldCheck } from 'lucide-react';
import { QAPattern } from './Decoration';
import Image from 'next/image';

export default function About() {
  return (
    <section id="about" className="pt-32 pb-24 relative overflow-hidden">
      <QAPattern />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 space-y-10"
          >
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 border border-zinc-200 text-zinc-600 text-xs font-bold uppercase tracking-widest"
              >
                <ShieldCheck className="w-3 h-3" />
                Verified QA Engineer
              </motion.div>
              
              <h1 className="text-5xl md:text-7xl font-black tracking-tight text-zinc-900 leading-[1.1]">
                Andika Dwi <span className="text-zinc-400">Santoso.</span>
              </h1>
              <p className="text-xl text-zinc-500 leading-relaxed max-w-xl">
                I am a Quality Assurance Engineer with over 3 years of experience in manual testing for both web and mobile applications.
              </p>
              <p className='text-l text-zinc-400 text-justify leading-relaxed max-x-l'>
                have worked on projects across POS systems, educational platforms, banking applications, and internal dashboards, focusing on ensuring product quality, system stability, and a smooth user experience. I am comfortable working in cross-functional teams and have a strong interest in improving testing processes, exploring test automation, and supporting continuous improvement in software development.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: BadgeCheck, text: 'Manual & Automation', desc: 'Comprehensive testing strategies' },
                { icon: Zap, text: 'Fast Iterations', desc: 'Agile & Efficient workflows' },
                { icon: Bug, text: 'Deep Analyst', desc: 'Root cause analysis' },
                { icon: Workflow, text: 'CI/CD Ready', desc: 'Seamless integration' },
              ].map((item, i) => (
                <div key={i} className="group p-5 rounded-2xl bg-white/50 border border-zinc-100 hover:border-zinc-300 hover:shadow-xl hover:shadow-zinc-200/50 transition-all duration-500">
                  <div className="w-10 h-10 rounded-xl bg-zinc-50 flex items-center justify-center mb-4 group-hover:bg-zinc-900 group-hover:text-white transition-colors duration-500">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-zinc-900 mb-1">{item.text}</h3>
                  <p className="text-xs text-zinc-400 font-medium leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Image Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1 relative"
          >
            <div className="relative z-10 w-full max-w-lg mx-auto aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-[0_40px_80px_-15px_rgba(0,0,0,0.15)] group">
              <img 
                src="/images/andika.jpeg" 
                alt="Professional Portrait" 
                className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              />
              
              {/* Overlay Badge */}
              <div className="absolute bottom-8 left-8 right-8 p-6 rounded-2xl bg-white/90 backdrop-blur-md border border-white shadow-2xl">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Availability</p>
                    <p className="text-sm font-bold text-zinc-900 tracking-tight">Open for New Projects</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative Ornaments */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-zinc-100 rounded-full -z-10 blur-3xl opacity-60" />
            <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-zinc-50 rounded-full -z-10 blur-3xl opacity-80" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
