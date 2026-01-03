'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { ExternalLink } from 'lucide-react';
import { img } from 'framer-motion/client';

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
    title: 'Inventory API Testing',
    desc: 'Load and stress testing using JMeter for high-traffic API.',
    img: 'https://images.unsplash.com/photo-1669023414166-a4cc7c0fe1f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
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
  {
    title: 'Smart City Platform',
    desc: 'UI/UX testing for government public service application.',
    img: 'https://images.unsplash.com/photo-1551288049-bbbda5366392?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080',
  },
];

export default function Projects() {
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
            >
              <Card className="group overflow-hidden border-none shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer">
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
    </section>
  );
}
