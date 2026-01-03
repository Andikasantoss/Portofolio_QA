'use client'
  
import { motion } from 'framer-motion'
import { Mail, MessageSquare, Phone, ExternalLink, Send } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function Contact() {
  const whatsappNumber = '6282231186191'
  const emailAddress = 'andikasantoso2305@gmail.com'

  const contactMethods = [
    {
      icon: <MessageSquare className="w-6 h-6 text-green-600" />,
      label: 'WhatsApp',
      value: '0822-3118-6191',
      subValue: 'Fast Response',
      link: `https://wa.me/6282231186191`,
      bgColor: 'bg-green-50',
      hoverBorder: 'group-hover:border-green-200',
      tag: 'Lets be partner!'
    },
    {
      icon: <Mail className="w-6 h-6 text-blue-600" />,
      label: 'Email',
      value: 'andikasantoso2305@gmail.com',
      subValue: 'Professional Inquiry',
      link: `mailto:${emailAddress}`,
      bgColor: 'bg-blue-50',
      hoverBorder: 'group-hover:border-blue-200',
      tag: 'Lets be partner!'
    }
  ]

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 mb-6 tracking-tight">
              Get In Touch
            </h2>
            <p className="text-zinc-500 max-w-2xl mx-auto text-lg leading-relaxed">
              Got a question or want to talk about Quality Assurance?
              I’m always ready for new challenges and great collaborations
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 items-stretch">
            {contactMethods.map((method, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <a href={method.link} target="_blank" rel="noopener noreferrer" className="block h-full">
                  <Card className={`h-full border-zinc-100 shadow-sm transition-all duration-500 group-hover:shadow-xl group-hover:-translate-y-2 ${method.hoverBorder} overflow-hidden bg-white/50 backdrop-blur-sm`}>
                    <CardContent className="p-8">
                      <div className="flex items-start gap-6">
                        <div className={`w-14 h-14 rounded-2xl ${method.bgColor} flex items-center justify-center shrink-0 transition-transform duration-500 group-hover:rotate-[360deg]`}>
                          {method.icon}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                              {method.label}
                            </span>
                            <span className="text-[10px] font-bold py-1 px-2 rounded-full bg-zinc-100 text-zinc-600">
                              {method.tag}
                            </span>
                          </div>
                          <h3 className="text-xl font-bold text-zinc-900 mb-1 break-all">
                            {method.value}
                          </h3>
                          <p className="text-sm text-zinc-500 mb-6">{method.subValue}</p>
                          <div className="flex items-center text-sm font-bold text-zinc-900 group-hover:gap-3 transition-all">
                            Open it!
                            <ExternalLink className="w-4 h-4 ml-2 text-zinc-400 group-hover:text-zinc-900" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </a>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-12 p-8 rounded-3xl bg-zinc-900 text-white flex flex-col md:flex-row items-center justify-between gap-6"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                <Send className="w-5 h-5 text-white" />
              </div>
              <div className="text-center md:text-left">
                <h4 className="font-bold text-lg italic">"Testing is the process of evaluating a product by learning about it through experimentation"</h4>
                <p className="text-zinc-400 text-sm italic">- James Bach (Tester Expert)</p>
              </div>
            </div>
            <a href={`https://wa.me/6282231186191`} target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-white text-zinc-900 hover:bg-zinc-200 rounded-full px-8 font-bold">
                WhatsApp Me
              </Button>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
