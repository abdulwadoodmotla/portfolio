'use client'

import React from 'react'

import { Calendar, MapPin, ExternalLink } from 'lucide-react'

interface ExperienceItem {
  title: string
  company: string
  location: string
  duration: string
  type: 'current' | 'past'
  description: string
  achievements: string[]
  technologies: string[]
  companyUrl?: string
}

const Experience = () => {
  const experiences: ExperienceItem[] = [
    {
      title: 'Data Analyst',
      company: 'Mencap',
      location: 'London, UK (Hybrid)',
      duration: 'Feb 2026 – Present',
      type: 'current',
      description: 'Leading advanced analytics and reporting solutions that transform complex Quality and QMS datasets into actionable insights for senior leadership decision-making and operational performance improvement.',
      achievements: [
        'Designed organization-wide Power BI dashboards with DAX and Power Query, standardizing KPI reporting and enabling real-time performance monitoring',
        'Developed automated analytics pipelines using Python, reducing manual reporting processes while strengthening data validation and auditability',
        'Applied Natural Language Processing and Azure OpenAI services to analyze qualitative inspection reports and feedback data',
        'Built optimized data extraction workflows using SQL and Databricks, integrating enterprise systems and SharePoint repositories',
        'Delivered forecasting and regression analysis to support strategic planning and compliance monitoring initiatives'
      ],
      technologies: ['Power BI', 'Python', 'SQL', 'Azure OpenAI', 'Databricks', 'DAX', 'Power Query', 'R', 'SharePoint']
    },
    {
      title: 'Data Scientist',
      company: 'JPMorgan Chase (Data for Good)',
      location: 'London, UK',
      duration: 'October 2024',
      type: 'past',
      description: 'Collaborated with multidisciplinary team to design data-driven solutions for AfriKids, a non-profit focused on child rights and poverty alleviation in northern Ghana.',
      achievements: [
        'Leveraged Jupyter Notebooks and SQL for data analysis and visualization, processing large datasets to uncover insights on student success and socio-economic conditions',
        'Built predictive models and delivered actionable recommendations on education, child protection, and health outcomes',
        'Won the hackathon through effective data analysis, trend identification, and compelling presentation of findings',
        'Utilized GitHub for version control ensuring seamless collaboration and project transparency'
      ],
      technologies: ['Python', 'SQL', 'Jupyter', 'GitHub', 'Data Visualization', 'Predictive Modeling'],
      companyUrl: 'https://www.jpmorganchase.com'
    },
    {
      title: 'Software Developer',
      company: 'Scottish Power',
      location: 'Glasgow, UK',
      duration: 'Jan 2023 – Sep 2023',
      type: 'past',
      description: 'Developed enterprise applications and provided technical support across IT and Renewables departments during 9-month placement at Scottish Power UK headquarters.',
      achievements: [
        'Built Python applications with Power Automate integration for automated email and Teams messaging using HTML design',
        'Developed web applications using JavaScript and Python Flask for internal business processes',
        'Created comprehensive technical documentation (8,000+ words) and handover materials',
        'Provided IT support across multiple business departments for mobile and web applications',
        'Demonstrated strong problem-solving skills in database connectivity and system integration challenges'
      ],
      technologies: ['Python', 'Flask', 'JavaScript', 'Power Automate', 'HTML', 'CSS', 'SQL'],
      companyUrl: 'https://www.scottishpower.com'
    },
    {
      title: 'Database Developer',
      company: 'Scottish Power Renewables',
      location: 'Glasgow, UK',
      duration: 'Sep 2022 – Jan 2023',
      type: 'past',
      description: 'Digitalized the Renewables department by developing a comprehensive data lake solution to improve automation, data security, decision-making, and operational efficiency.',
      achievements: [
        'Developed data pipelines using SQL and Access databases from multiple electricity production sites including wind farms, batteries, and solar installations',
        'Created SharePoint Lists for data management including data creation, modification, and cleaning processes',
        'Built Power BI dashboards and reports using Power Query Editor for data transformation and analysis',
        'Implemented DAX (Data Analysis Expressions) to create custom measures for advanced data visualizations',
        'Developed strategic business insights that enriched data reporting and analysis capabilities'
      ],
      technologies: ['SQL', 'Power BI', 'SharePoint', 'Power Query', 'DAX', 'Access', 'Data Analytics'],
      companyUrl: 'https://www.scottishpower.com'
    }
  ]

  return (
    <section id="experience" className="py-20 section-padding bg-secondary-50">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="section-title">Professional Experience</h2>
          <p className="section-subtitle mx-auto">
            Real-world experience driving data transformation across enterprise organizations
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-px h-full w-0.5 bg-primary-200"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div key={index} className={`relative flex items-center ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}>
                {/* Timeline Dot */}
                <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary-600 rounded-full border-4 border-white shadow-lg"></div>

                {/* Content Card */}
                <div className={`ml-16 md:ml-0 ${
                  index % 2 === 0 ? 'md:mr-8 md:ml-0' : 'md:ml-8 md:mr-0'
                } md:w-1/2`}>
                  <div className={`card p-6 ${exp.type === 'current' ? 'ring-2 ring-primary-200' : ''}`}>
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h3 className="text-xl font-bold text-secondary-900">{exp.title}</h3>
                          {exp.type === 'current' && (
                            <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                              Current
                            </span>
                          )}
                        </div>
                        <div className="flex items-center space-x-4 text-secondary-600 mb-2">
                          <div className="flex items-center space-x-1">
                            <span className="font-semibold text-primary-600">{exp.company}</span>
                            {exp.companyUrl && (
                              <a
                                href={exp.companyUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary-600 hover:text-primary-700"
                              >
                                <ExternalLink size={16} />
                              </a>
                            )}
                          </div>
                        </div>
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm text-secondary-500">
                          <div className="flex items-center space-x-1">
                            <Calendar size={14} />
                            <span>{exp.duration}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <MapPin size={14} />
                            <span>{exp.location}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-secondary-600 mb-4">{exp.description}</p>

                    {/* Key Achievements */}
                    <div className="mb-4">
                      <h4 className="font-semibold text-secondary-800 mb-2">Key Achievements:</h4>
                      <ul className="space-y-2">
                        {exp.achievements.slice(0, 3).map((achievement, achIndex) => (
                          <li key={achIndex} className="flex items-start space-x-2">
                            <div className="w-1.5 h-1.5 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-sm text-secondary-600">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div>
                      <h4 className="font-semibold text-secondary-800 mb-2">Technologies Used:</h4>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech, techIndex) => (
                          <span key={techIndex} className="tech-badge">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="card p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-secondary-900 mb-4">Ready to Drive Your Data Strategy?</h3>
            <p className="text-secondary-600 mb-6">
              Let's discuss how my enterprise experience can help transform your organization's data capabilities
            </p>
            <button
              onClick={() => {
                const element = document.querySelector('#contact')
                if (element) element.scrollIntoView({ behavior: 'smooth' })
              }}
              className="btn-primary"
            >
              Get In Touch
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
