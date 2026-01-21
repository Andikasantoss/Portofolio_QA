'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { ExternalLink, X } from 'lucide-react';

const projects = [
  {
    title: 'Cards',
    desc: 'Cards is a multifunctional digital card used by students, teachers, and staff in schools, boarding schools, and other organizations as both an identity credential and a digital payment tool.',
    img: '/images/cards.png',
  },
  {
    title: 'CazPos',
    desc: 'Automated 150+ regression test cases for payment gateway.',
    img: '/images/cazhpos.png',
  },
  {
    title: 'Cards Edu',
    desc: 'Quality assurance for complex data visualization tools.',
    img: '/images/cardsedu.png',
  },
  {
    title: 'Website Aspira',
    desc: 'Website Aspira is a website for Aspira, a company that provides IT solutions for schools, universities, and other educational institutions.Aspira is an automotive spare parts brand for motorcycles and cars that is widely distributed in Indonesia through official networks and online channels, and is part of Astra Otoparts.',
    img: '/images/website-aspira.png',
  },
  {
    title: 'B2B Fintech Portal',
    desc: 'Cross-browser testing for multi-tenant fintech platforms.',
    img: 'https://images.unsplash.com/photo-1610466896927-699424f3c86d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
  },
  {
    title: 'Mobile Banking App',
    desc: 'User acceptance testing for latest banking features.',
    img: 'https://images.unsplash.com/photo-1621036579842-9080c7119f67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
  },
  {
    title: 'QA Workflow Automation',
    desc: 'Streamlining CI/CD integration for automated test runs.',
    img: 'https://images.unsplash.com/photo-1565687981296-535f09db714e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
  },
  {
    title: 'Performance Monitoring',
    desc: 'Setting up real-time quality metrics for microservices.',
    img: 'https://images.unsplash.com/photo-1572202485378-d934798763cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
  },
  {
    title: 'User Access Validation',
    desc: 'Security testing and permission audit for enterprise app.',
    img: 'https://images.unsplash.com/photo-1763568258696-32147bb44379?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
  },
  {
    title: 'Legacy System Migration',
    desc: 'Regression testing during major infrastructure upgrade.',
    img: 'https://images.unsplash.com/photo-1591439657848-9f4b9ce436b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
  },
  {
    title: 'E-Commerce Checkout',
    desc: 'Functional testing for complex discount & shipping logic.',
    img: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
  },

];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  return (
    <section id="projects" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Featured Projects</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Kumpulan proyek pilihan yang menunjukkan keahlian saya dalam memastikan kualitas dan kestabilan perangkat lunak.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setSelectedProject(project)}
            >
              <Card className="group overflow-hidden border-none shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer h-full">
                <CardContent className="p-0">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={project.img}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <ExternalLink className="text-white w-8 h-8" />
                    </div>
                  </div>
                  <div className="p-6 space-y-2">
                    <h3 className="font-bold text-lg group-hover:text-primary transition-colors">{project.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                      {project.desc}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full max-h-[90vh] bg-background/5 rounded-2xl overflow-hidden border border-white/10 shadow-2xl flex flex-col"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-50 p-2 rounded-full bg-black/50 text-white/70 hover:text-white hover:bg-black/70 transition-all"
              >
                <X size={24} />
              </button>

              <div className="flex-1 overflow-hidden flex items-center justify-center bg-black/20">
                <img
                  src={selectedProject.img}
                  alt={selectedProject.title}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="p-6 bg-background border-t">
                <h3 className="text-2xl font-bold mb-2">{selectedProject.title}</h3>
                <p className="text-muted-foreground">{selectedProject.desc}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
