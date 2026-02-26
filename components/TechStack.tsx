'use client'

import React from 'react'
import { 
  Database, 
  Brain, 
  Cloud, 
  Code, 
  BarChart3, 
  Settings,
  Cpu,
  Shield
} from 'lucide-react'

interface SkillCategory {
  title: string
  icon: React.ReactNode
  color: string
  skills: {
    name: string
    level: 'Expert' | 'Advanced' | 'Intermediate'
    experience: string
  }[]
}

const TechStack = () => {
  const skillCategories: SkillCategory[] = [
    {
      title: 'Data & Analytics',
      icon: <Database size={24} />,
      color: 'bg-blue-500',
      skills: [
        { name: 'Python', level: 'Expert', experience: '4+ years' },
        { name: 'SQL', level: 'Expert', experience: '3+ years' },
        { name: 'Power BI', level: 'Expert', experience: '3+ years' },
        { name: 'R', level: 'Advanced', experience: '2+ years' },
        { name: 'Pandas', level: 'Expert', experience: '3+ years' },
        { name: 'NumPy', level: 'Expert', experience: '3+ years' }
      ]
    },
    {
      title: 'Machine Learning & AI',
      icon: <Brain size={24} />,
      color: 'bg-purple-500',
      skills: [
        { name: 'TensorFlow', level: 'Advanced', experience: '2+ years' },
        { name: 'Keras', level: 'Advanced', experience: '2+ years' },
        { name: 'PyTorch', level: 'Advanced', experience: '2+ years' },
        { name: 'Scikit-learn', level: 'Expert', experience: '3+ years' },
        { name: 'NLP', level: 'Advanced', experience: '2+ years' },
        { name: 'Computer Vision', level: 'Intermediate', experience: '1+ years' }
      ]
    },
    {
      title: 'Cloud & Infrastructure',
      icon: <Cloud size={24} />,
      color: 'bg-green-500',
      skills: [
        { name: 'Microsoft Azure', level: 'Advanced', experience: '2+ years' },
        { name: 'Azure OpenAI', level: 'Advanced', experience: '1+ years' },
        { name: 'Databricks', level: 'Advanced', experience: '1+ years' },
        { name: 'Docker', level: 'Intermediate', experience: '1+ years' },
        { name: 'MongoDB Atlas', level: 'Advanced', experience: '2+ years' },
        { name: 'Firebase', level: 'Intermediate', experience: '1+ years' }
      ]
    },
    {
      title: 'Programming Languages',
      icon: <Code size={24} />,
      color: 'bg-orange-500',
      skills: [
        { name: 'Python', level: 'Expert', experience: '4+ years' },
        { name: 'JavaScript', level: 'Advanced', experience: '3+ years' },
        { name: 'Java', level: 'Intermediate', experience: '1 year' },
        { name: 'C++', level: 'Intermediate', experience: '2+ years' },
        { name: 'TypeScript', level: 'Advanced', experience: '2+ years' },
        { name: 'R', level: 'Advanced', experience: '2+ years' }
      ]
    },
    {
      title: 'Data Visualization',
      icon: <BarChart3 size={24} />,
      color: 'bg-pink-500',
      skills: [
        { name: 'Power BI', level: 'Expert', experience: '3+ years' },
        { name: 'DAX', level: 'Expert', experience: '2+ years' },
        { name: 'Matplotlib', level: 'Advanced', experience: '3+ years' },
        { name: 'Seaborn', level: 'Advanced', experience: '3+ years' },
        { name: 'Plotly', level: 'Advanced', experience: '2+ years' },
        { name: 'Tableau', level: 'Intermediate', experience: '1+ years' }
      ]
    },
    {
      title: 'Development Tools',
      icon: <Settings size={24} />,
      color: 'bg-gray-500',
      skills: [
        { name: 'Git/GitHub', level: 'Expert', experience: '4+ years' },
        { name: 'Jupyter', level: 'Expert', experience: '4+ years' },
        { name: 'VS Code', level: 'Expert', experience: '4+ years' },
        { name: 'Docker', level: 'Intermediate', experience: '1+ years' },
        { name: 'Flask', level: 'Advanced', experience: '2+ years' },
        { name: 'React', level: 'Advanced', experience: '2+ years' }
      ]
    }
  ]

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Expert':
        return 'bg-green-100 text-green-800 border-green-200'
      case 'Advanced':
        return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'Intermediate':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  return (
    <section id="skills" className="py-20 section-padding bg-secondary-50">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="section-title">Technical Expertise</h2>
          <p className="section-subtitle mx-auto">
            Comprehensive skill set spanning data analytics, machine learning, and enterprise cloud solutions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="card p-6">
              {/* Category Header */}
              <div className="flex items-center space-x-3 mb-6">
                <div className={`p-3 rounded-lg text-white ${category.color}`}>
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-secondary-900">
                  {category.title}
                </h3>
              </div>

              {/* Skills List */}
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium text-secondary-800">
                          {skill.name}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getLevelColor(skill.level)}`}>
                          {skill.level}
                        </span>
                      </div>
                      <p className="text-sm text-secondary-500">
                        {skill.experience}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications & Additional Skills */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-16">
          {/* Certifications */}
          <div className="card p-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-3 rounded-lg text-white bg-indigo-500">
                <Shield size={24} />
              </div>
              <h3 className="text-xl font-bold text-secondary-900">Certifications & Training</h3>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-secondary-800">JPMorgan Chase Software Engineering</h4>
                  <p className="text-sm text-secondary-600">Virtual Experience Program - Forage</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-secondary-800">Platinum Industrial Cadet Award</h4>
                  <p className="text-sm text-secondary-600">STEM Leadership Recognition</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-secondary-800">Microsoft & IBM Hackathon Winner</h4>
                  <p className="text-sm text-secondary-600">Mobile Application Development</p>
                </div>
              </div>
            </div>
          </div>

          {/* Specializations */}
          <div className="card p-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-3 rounded-lg text-white bg-red-500">
                <Cpu size={24} />
              </div>
              <h3 className="text-xl font-bold text-secondary-900">Specializations</h3>
            </div>
            
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-secondary-800 mb-2">Enterprise Analytics</h4>
                <p className="text-sm text-secondary-600 mb-3">
                  Designing scalable data pipelines and automated reporting solutions for large organizations
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="tech-badge">Power BI</span>
                  <span className="tech-badge">Azure</span>
                  <span className="tech-badge">SQL Server</span>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-secondary-800 mb-2">AI-Driven Insights</h4>
                <p className="text-sm text-secondary-600 mb-3">
                  Implementing machine learning and NLP for automated analysis and prediction
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="tech-badge">Azure OpenAI</span>
                  <span className="tech-badge">SHAP</span>
                  <span className="tech-badge">Deep Learning</span>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-secondary-800 mb-2">Cloud Architecture</h4>
                <p className="text-sm text-secondary-600 mb-3">
                  Building distributed systems and fault-tolerant applications in cloud environments
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="tech-badge">Azure VMs</span>
                  <span className="tech-badge">Distributed Systems</span>
                  <span className="tech-badge">Microservices</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TechStack
