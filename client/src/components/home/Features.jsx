import { Zap, FileText, BarChart3, Brain, Sparkles } from 'lucide-react';
import React from 'react';
import Title from './Title';

const Features = () => {

  const features = [
    {
      icon: <FileText className="text-blue-500" />,
      title: "Smart Resume Builder",
      desc: "Create professional resumes with modern templates and clean layouts in minutes."
    },
    {
      icon: <BarChart3 className="text-blue-500" />,
      title: "Resume Score Analyzer",
      desc: "Get instant scoring with actionable insights to improve your resume quality."
    },
    {
      icon: <Brain className="text-blue-500" />,
      title: "Skill Gap Detection",
      desc: "Identify missing skills and get suggestions based on industry trends."
    },
    {
      icon: <Sparkles className="text-blue-500" />,
      title: "AI-Powered Suggestions",
      desc: "Receive intelligent recommendations to enhance your resume impact."
    }
  ];

  return (
    <div id='features' className='flex flex-col items-center my-20 px-6 scroll-mt-12'>

      {/* Tag */}
      <div className="flex items-center gap-2 text-sm text-blue-500 bg-blue-500/10 rounded-full px-6 py-2 mb-6">
        <Zap width={14}/>
        <span>Powerful Features</span>
      </div>

      {/* Title */}
      <Title 
        title='Build a Resume That Gets You Hired'
        description='Everything you need to create, analyze, and improve your resume with modern tools and smart insights.'
      />

      {/* Features Grid */}
      <div className="grid md:grid-cols-2 gap-8 mt-16 max-w-5xl w-full">

        {features.map((item, index) => (
          <div 
            key={index}
            className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 hover:border-blue-500 transition duration-300 hover:shadow-lg hover:shadow-blue-500/20 group"
          >
            <div className="mb-4 text-3xl group-hover:scale-110 transition">
              {item.icon}
            </div>

            <h3 className="text-lg font-semibold text-white mb-2">
              {item.title}
            </h3>

            <p className="text-slate-400 text-sm">
              {item.desc}
            </p>
          </div>
        ))}

      </div>

    </div>
  )
}

export default Features
