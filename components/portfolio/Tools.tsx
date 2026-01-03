'use client';

import { motion } from 'framer-motion';

const tools = [
  { name: 'Postman', logo: 'https://www.vectorlogo.zone/logos/getpostman/getpostman-icon.svg' },
  { name: 'Cypress', logo: 'https://raw.githubusercontent.com/gilbarbara/logos/main/logos/cypress-icon.svg' },
  { name: 'Jira', logo: 'https://www.vectorlogo.zone/logos/atlassian_jira/atlassian_jira-icon.svg' },
  { name: 'Notion', logo: 'https://raw.githubusercontent.com/edent/SuperTinyIcons/master/images/svg/notion.svg' },
  { name: 'Google Workspace', logo: 'https://logos-world.net/wp-content/uploads/2023/12/Google-Workspace-Logo.png' },
  { name: 'JMeter', logo: 'https://images.seeklogo.com/logo-png/38/1/jmeter-logo-png_seeklogo-388141.png' },
  { name: 'TestRail', logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSk3Od3udlZ3OGQprOdBuJoc53vQ0iZvbSvtA&shttps://svg-viewer.fileformat.info/view.html?url=https%3A%2F%2Fupload.vectorlogo.zone%2Flogos%2Fgurock_testrail%2Fimages%2F911989c8-eabf-4d43-8bbd-bf28885a2aed.svg&backUrl=https%3A%2F%2Fupload.vectorlogo.zone%2Flogos%2Fgurock_testrail%2Fimages%2F911989c8-eabf-4d43-8bbd-bf28885a2aed.html' },
  { name: 'Zephyr', logo: 'https://images.seeklogo.com/logo-png/49/1/zephyr-logo-png_seeklogo-490081.png' },
];

export default function Tools() {
  return (
    <section id="tools" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold mb-4">Tools & Technologies</h2>
          <p className="text-muted-foreground">Tools and technologies I use to perform testing and ensure software quality.</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8 items-center">
          {tools.map((tool, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="flex flex-col items-center gap-4 group"
            >
              <div className="w-16 h-16 bg-background rounded-2xl flex items-center justify-center p-3 shadow-sm group-hover:shadow-md transition-shadow border border-border">
                <img
                  src={tool.logo} 
                  alt={tool.name} 
                  className="w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                />
              </div>
              <span className="text-xs font-semibold text-muted-foreground group-hover:text-foreground transition-colors uppercase tracking-wider">
                {tool.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
