'use client'

import { motion } from 'framer-motion'
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react'

const experiences = [
  {
    company: 'Hana Bank',
    role: 'Quality Assurance Engineer',
    period: 'Juni 2025 – Sekarang',
    description: [
      'Designed, prepared, and maintained comprehensive test scenarios to ensure full test coverage across system functionalities',
      'Performed functional testing on new and existing features to validate product quality and system performance',
      'Logged and tracked bugs in Jira, clearly identifying steps to reproduce and severity level for efficient resolution',
      'Collaborated closely with stakeholders and Business Analysts to align testing objectives with business andtechnical requirements',
      'Reviewed and analyzed Functional Specification Documents (FSD) to design accurate and effective test cases',
      'Conducted API testing using Postman and Swagger to verify endpoint functionality and data accuracy',
      'Worked collaboratively with Developers, Product Managers, and Business Analysts to ensure high-quality product delivery'
    ],
    isCurrent: true
  },
  {
    company: 'Cazh Teknologi Inovasi',
    role: 'Quality Assurance Engineer',
    period: 'Oktober 2023 – Mei 2025',
    description: [
      'Collaborated with Product Managers to research and plan future product features, ensuring alignment with business goals',
      'Designed, developed, and executed test cases and scenarios for web, mobile, and API testing using Zephyr Scale (Jira)',
      'Performed manual testing of client and company applications, focusing on system functionality, UI consistency, and usability',
      'Assigned QA team members to reproduce and validate reported bugs using Notion and Jira',
      'Created and maintained detailed testing reports and documentation shared with Product Managers via spreadsheets',
      'Participated in the User Acceptance Testing (UAT) process with Product Managers and clients to validate release readiness with 90% test coverage',
      'Reviewed and approved test cases created by the QA team to ensure accuracy, coverage, and quality standards',
      'Mentored QA team members on testing strategies, process improvements, and best practices',
      'Conducted user experience (UX) testing with end-users to ensure optimal usability and satisfaction'
    ],
    isCurrent: false
  },
  {
    company: 'cmlabs',
    role: 'Quality Assurance Engineer',
    period: 'September 2022 – Agustus 2023',
    description: [
      'Collaborated with the front-end and UI/UX teams to identify and resolve usability issues on web and mobile interfaces using Notion',
      'Worked with back-end and system analysis teams to perform functional and regression testing for website systems',
      'Designed and maintained detailed test cases and test scenarios for web application development using Excel, improving test coverage and defect traceability',
      'Designed comprehensive test designs to ensure full feature coverage across web, mobile, and API functionalities'
    ],
    isCurrent: false
  }
]

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-zinc-50/50">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-4">Work Experience</h2>
          <p className="text-zinc-500 max-w-2xl mx-auto">
            My professional journey focused on building stable and high quality systems.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-px top-0 h-full w-0.5 border-l-2 border-dashed border-zinc-200" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative flex items-center justify-between md:justify-normal group ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-[-9px] md:left-1/2 md:-ml-2.5 w-5 h-5 rounded-full border-4 border-white bg-zinc-900 shadow-sm z-10 group-hover:scale-125 transition-transform" />

                {/* Content Card */}
                <div className={`w-[calc(100%-30px)] md:w-[45%] p-6 rounded-2xl border border-zinc-100 bg-white shadow-sm hover:shadow-md transition-all duration-300 ${
                  index % 2 === 0 ? 'md:ml-auto' : ''
                }`}>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-zinc-100 text-zinc-800">
                      <Calendar className="w-3 h-3 mr-1.5" />
                      {exp.period}
                    </span>
                    {exp.isCurrent && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-50 text-green-700 border border-green-100">
                        Current Role
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-zinc-900 mb-1">{exp.role}</h3>
                  <p className="text-zinc-600 font-medium mb-4 flex items-center">
                    <Briefcase className="w-4 h-4 mr-2 text-zinc-400" />
                    {exp.company}
                  </p>

                  <ul className="space-y-3">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex items-start text-sm text-zinc-500 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 mr-2 mt-0.5 text-zinc-300 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
