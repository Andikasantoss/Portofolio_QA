'use client'

import { motion } from 'framer-motion'
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react'

const experiences = [
  {
    company: 'Hana Bank',
    role: 'Quality Assurance Engineer',
    period: 'Juni 2025 – Sekarang',
    description: [
      'Designed and executed manual test cases, averaging 100 test cases per release, based on detailed business and functional requirements for regulated banking applications.',
      'Performed functional and regression testing, including basic API validation using Swagger, to verify data accuracy and system behavior.',
      'Collaborated with Business Analysts and Developers to clarify requirements, discuss testing results, and validate defect fixes.',
      'Documented test cases, test results, and defect reports to support audit readiness and release approval processes.',
    ],
    isCurrent: true
  },
  {
    company: 'Cazh Teknologi Inovasi',
    role: 'Quality Assurance Engineer',
    period: 'Oktober 2023 – Mei 2025',
    description: [
      'Designed and executed manual and basic API test cases, averaging 100 test cases per release, for core fintech features using Jira and Zephyr Scale.',
      'Defined and maintained a risk based test coverage approach, focusing on critical business flows and high risk areas (85 – 90% coverage).',
      'Supported User Acceptance Testing (UAT) by coordinating test execution with Product Managers and validating release readiness.',
      'Collaborated with Product Managers and UI/UX Designers to analyze user feedback, identify key pain points, review UX decisions, and improve overall product usability.',
      'Assisted in bug triage and validation, ensuring reported issues were reproducible and fixes were properly verified.',
      'Tooked ownership of QA execution for features identified as complex or high-risk, based on product priorities defined by Product Managers.',
      'Contributed to release go/no-go discussions with Product Managers by communicating testing completion status, identified risks, and overall release readiness from a QA perspective.',
      'Reviewed test cases and provided mentoring and quality review support for junior QA members to improve coverage and documentation quality.'
    ],
    isCurrent: false
  },
  {
    company: 'cmlabs',
    role: 'Quality Assurance Engineer',
    period: 'September 2022 – Agustus 2023',
    description: [
      'Designed and executed manual test cases and test scenarios for web and mobile applications.',
      'Performed functional and regression testing to ensure system flow accuracy, UI consistency, and usability.',
      'Collaborated with Developers and Product teams in an Agile environment to validate requirements and resolve issues early.',
      'Reported, tracked, and verified defects using Jira, ensuring clear reproduction steps and proper documentation.'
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
                className={`relative flex items-center justify-between md:justify-normal group ${index % 2 === 0 ? 'md:flex-row-reverse' : ''
                  }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-[-9px] md:left-1/2 md:-ml-2.5 w-5 h-5 rounded-full border-4 border-white bg-zinc-900 shadow-sm z-10 group-hover:scale-125 transition-transform" />

                {/* Content Card */}
                <div className={`w-[calc(100%-30px)] md:w-[45%] p-6 rounded-2xl border border-zinc-100 bg-white shadow-sm hover:shadow-md transition-all duration-300 ${index % 2 === 0 ? 'md:ml-auto' : ''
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
