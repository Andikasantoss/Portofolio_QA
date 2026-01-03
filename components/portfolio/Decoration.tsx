'use client'

import { motion } from 'framer-motion'

export default function Decoration() {
  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden bg-white">
      {/* Soft gradient blob 1 */}
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, 50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute -top-[10%] -left-[10%] w-[70%] h-[70%] bg-zinc-100/40 rounded-full blur-[120px]"
      />
      
      {/* Soft gradient blob 2 */}
      <motion.div
        animate={{
          x: [0, -80, 0],
          y: [0, 100, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute top-[40%] -right-[10%] w-[50%] h-[50%] bg-zinc-50/60 rounded-full blur-[100px]"
      />

      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.02] contrast-125" />
    </div>
  )
}

export function QAPattern() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden opacity-[0.03] pointer-events-none">
      <svg className="absolute w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.1"/>
          </pattern>
        </defs>
        <rect width="100" height="100" fill="url(#grid)" />
      </svg>
    </div>
  )
}
