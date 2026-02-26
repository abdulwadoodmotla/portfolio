'use client'

import React from 'react'

import { ExternalLink, Github, Eye } from 'lucide-react'

interface Project {
  title: string
  category: string
  description: string
  problem: string
  approach: string
  outcome: string
  technologies: string[]
  githubUrl?: string
  liveUrl?: string
  featured: boolean
  metrics?: {
    label: string
    value: string
  }[]
}

const Projects = () => {
  const projects: Project[] = [
    {
      title: 'Privacy-Preserving Network Intrusion Detection System',
      category: 'Cybersecurity / Machine Learning',
      description: 'AI-driven Intrusion Detection System using UNSW-NB15 dataset with GDPR-compliant, privacy-preserving detection capabilities.',
      problem: 'Need for network security monitoring that maintains privacy compliance while detecting malicious traffic patterns in encrypted environments.',
      approach: 'Implemented XGBoost classifier with SHAP explainability, processing 1.7M records while focusing exclusively on metadata-based features to ensure privacy.',
      outcome: 'Achieved 99% ROC-AUC and 95%+ F1-score with real-time classification capabilities through Flask web application and Firebase integration.',
      technologies: ['Python', 'XGBoost', 'SHAP', 'Flask', 'Firebase', 'Scikit-learn', 'Pandas'],
      githubUrl: 'https://github.com/abdulwadoodmotla',
      featured: true,
      metrics: [
        { label: 'ROC-AUC Score', value: '99%' },
        { label: 'F1 Score', value: '95%+' },
        { label: 'Dataset Size', value: '1.7M records' }
      ]
    },
    {
      title: 'Stock Price Prediction with Sentiment Analysis',
      category: 'Financial AI / Deep Learning',
      description: 'Comprehensive deep learning system integrating financial data and news sentiment for S&P 500 prediction using hybrid CNN-LSTM architecture.',
      problem: 'Traditional financial models fail to capture market sentiment impact, limiting prediction accuracy in volatile markets.',
      approach: 'Developed CNN-LSTM hybrid combining quantitative price data with NLP sentiment analysis from 200,000+ financial headlines using TensorFlow/Keras.',
      outcome: 'Achieved 99% predictive accuracy (R² = 0.99) with deployed Flask web application for real-time stock forecasting.',
      technologies: ['Python', 'TensorFlow', 'Keras', 'Flask', 'LSTM', 'CNN', 'NLP', 'TextBlob', 'VADER'],
      githubUrl: 'https://github.com/abdulwadoodmotla/LSTM-CNN-Stock-prediction',
      featured: true,
      metrics: [
        { label: 'Accuracy (R²)', value: '99%' },
        { label: 'Headlines Processed', value: '200k+' },
        { label: 'MAE Score', value: '≈26' }
      ]
    },
    {
      title: 'Distributed Whiteboard with Cloud Architecture',
      category: 'Cloud Computing / Distributed Systems',
      description: 'Fault-tolerant distributed whiteboard application with real-time collaboration, deployed on Azure VMs with Paxos consensus.',
      problem: 'Need for scalable, fault-tolerant collaboration platform that maintains consistency across distributed nodes.',
      approach: 'Implemented hybrid Star-Mesh topology with Paxos algorithm for consensus, WebSocket communication, and MongoDB Atlas for persistence.',
      outcome: 'Achieved real-time synchronization with <1 second latency and high availability through Azure Load Balancer integration.',
      technologies: ['Node.js', 'Socket.IO', 'MongoDB Atlas', 'Azure VMs', 'Paxos Algorithm', 'WebSocket'],
      githubUrl: 'https://github.com/abdulwadoodmotla/ICC',
      featured: true,
      metrics: [
        { label: 'Sync Latency', value: '<1 sec' },
        { label: 'Fault Tolerance', value: '99.9%' },
        { label: 'Concurrent Users', value: 'Unlimited' }
      ]
    },
    {
      title: 'Airline Customer Satisfaction Prediction',
      category: 'Machine Learning / Business Analytics',
      description: 'Comprehensive ML pipeline predicting passenger satisfaction using supervised learning algorithms on Invistico Airline dataset.',
      problem: 'Airlines struggle to identify key factors driving customer satisfaction and predict dissatisfaction before it occurs.',
      approach: 'Compared Logistic Regression, Decision Tree, and Random Forest with comprehensive EDA, feature engineering, and hyperparameter optimization.',
      outcome: 'Random Forest achieved 96% accuracy with actionable insights on satisfaction drivers including Wi-Fi service and flight distance.',
      technologies: ['Python', 'Scikit-learn', 'Pandas', 'Seaborn', 'GridSearchCV', 'Random Forest'],
      githubUrl: 'https://github.com/abdulwadoodmotla/Airline-business-machine-learning',
      featured: false,
      metrics: [
        { label: 'Best Accuracy', value: '96%' },
        { label: 'Cross-Val Score', value: '95.6%' },
        { label: 'Top Algorithm', value: 'Random Forest' }
      ]
    },
    {
      title: 'Neural Network Architecture Comparison for Image Classification',
      category: 'Deep Learning / Computer Vision',
      description: 'Advanced comparative study of neural architectures (MLP, CNN, ResNet) on CIFAR-10 dataset with custom optimization techniques.',
      problem: 'Understanding optimal neural architecture selection for small-scale image classification with limited computational resources.',
      approach: 'Implemented and compared 5 different architectures with batch normalization, dropout, k-fold validation, and custom ResNet design.',
      outcome: 'Custom CNN achieved best performance (81% accuracy, AUC=0.98) outperforming transfer learning approaches on small images.',
      technologies: ['Python', 'TensorFlow', 'Keras', 'CNN', 'ResNet', 'Computer Vision'],
      featured: false,
      metrics: [
        { label: 'Best Accuracy', value: '81%' },
        { label: 'ROC-AUC', value: '0.98' },
        { label: 'Architectures Tested', value: '5' }
      ]
    },
    {
      title: 'ICU Admission Prediction Using Big Data Techniques',
      category: 'Healthcare AI / Big Data',
      description: 'Predictive modeling pipeline for COVID-19 ICU admissions using PySpark and advanced ML techniques on imbalanced healthcare data.',
      problem: 'Healthcare systems need early prediction of ICU requirements to optimize resource allocation during pandemic conditions.',
      approach: 'Built robust pipeline using PySpark for big data processing with manual oversampling, feature engineering, and multiple classifier comparison.',
      outcome: 'Delivered clinically viable GBT model with optimized F1-score and identified high-risk patient clusters through unsupervised learning.',
      technologies: ['PySpark', 'Pandas', 'Gradient Boosted Trees', 'K-Means', 'PCA', 'Healthcare Analytics'],
      featured: false,
      metrics: [
        { label: 'Model Type', value: 'GBT' },
        { label: 'Data Processing', value: 'PySpark' },
        { label: 'Application', value: 'Healthcare' }
      ]
    }
  ]

  const featuredProjects = projects.filter(p => p.featured)
  const otherProjects = projects.filter(p => !p.featured)

  const ProjectCard = ({ project, featured = false }: { project: Project; featured?: boolean }) => (
    <div className={`card p-6 h-full flex flex-col ${featured ? 'ring-2 ring-primary-200' : ''}`}>
      {featured && (
        <div className="inline-flex items-center px-3 py-1 bg-primary-100 text-primary-800 text-sm font-medium rounded-full mb-4 self-start">
          Featured Project
        </div>
      )}
      
      <div className="flex-1">
        <div className="mb-4">
          <h3 className="text-xl font-bold text-secondary-900 mb-2">{project.title}</h3>
          <p className="text-primary-600 font-medium text-sm mb-3">{project.category}</p>
          <p className="text-secondary-600">{project.description}</p>
        </div>

        {featured && (
          <div className="space-y-4 mb-6">
            <div>
              <h4 className="font-semibold text-secondary-800 mb-2">Problem</h4>
              <p className="text-sm text-secondary-600">{project.problem}</p>
            </div>
            <div>
              <h4 className="font-semibold text-secondary-800 mb-2">Approach</h4>
              <p className="text-sm text-secondary-600">{project.approach}</p>
            </div>
            <div>
              <h4 className="font-semibold text-secondary-800 mb-2">Outcome</h4>
              <p className="text-sm text-secondary-600">{project.outcome}</p>
            </div>
          </div>
        )}

        {project.metrics && (
          <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-secondary-50 rounded-lg">
            {project.metrics.map((metric, index) => (
              <div key={index} className="text-center">
                <div className="text-lg font-bold text-primary-600">{metric.value}</div>
                <div className="text-xs text-secondary-600">{metric.label}</div>
              </div>
            ))}
          </div>
        )}

        <div className="mb-6">
          <h4 className="font-semibold text-secondary-800 mb-3">Technologies</h4>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, index) => (
              <span key={index} className="tech-badge">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-4 pt-4 border-t border-secondary-100">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-secondary-600 hover:text-primary-600 transition-colors duration-200"
          >
            <Github size={18} />
            <span>Code</span>
          </a>
        )}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 text-secondary-600 hover:text-primary-600 transition-colors duration-200"
          >
            <ExternalLink size={18} />
            <span>Live Demo</span>
          </a>
        )}
      </div>
    </div>
  )

  return (
    <section id="projects" className="py-20 section-padding bg-white">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle mx-auto">
            Real-world applications showcasing expertise in AI, machine learning, and enterprise data solutions
          </p>
        </div>

        {/* Featured Projects */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-16">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={index} project={project} featured={true} />
          ))}
        </div>

        {/* Other Projects */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-secondary-900 mb-8 text-center">Additional Projects</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherProjects.map((project, index) => (
              <ProjectCard key={index} project={project} />
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <div className="card p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-secondary-900 mb-4">Interested in Collaboration?</h3>
            <p className="text-secondary-600 mb-6">
              I'm always open to discussing new projects and opportunities where my AI and data expertise can add value
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://github.com/abdulwadoodmotla"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary flex items-center justify-center space-x-2"
              >
                <Github size={18} />
                <span>View All Projects</span>
              </a>
              <button
                onClick={() => {
                  const element = document.querySelector('#contact')
                  if (element) element.scrollIntoView({ behavior: 'smooth' })
                }}
                className="btn-primary"
              >
                Start a Conversation
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects
