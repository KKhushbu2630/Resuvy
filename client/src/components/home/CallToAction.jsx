import React from 'react'

const CallToAction = () => {
  return (
    <div id='cta' className='relative w-full max-w-5xl mx-auto mt-32 px-6 sm:px-16'>

      {/* Glow Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-black/40 blur-3xl opacity-40 -z-10"></div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-10 px-8 md:px-14 py-16 rounded-2xl bg-gradient-to-r from-black via-slate-900 to-blue-900 text-white shadow-xl">

        {/* TEXT */}
        <div className="text-center md:text-left space-y-4">
          <h2 className="text-2xl md:text-3xl font-semibold leading-snug">
            Your dream job starts with a powerful resume.
          </h2>
          <p className="text-gray-300 max-w-md">
            Create stunning, professional resumes that stand out and get you hired faster.
          </p>
        </div>

        {/* BUTTON */}
        <a 
  href="/resume-checker" 
  className="flex items-center gap-2 px-8 py-3 rounded-full bg-blue-600 hover:bg-blue-700 transition-all duration-300 shadow-lg hover:shadow-blue-500/50 hover:scale-105"
>
  <span className="font-medium">Check Your Resume Score</span>

  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4">
    <path d="M5 12h14"/>
    <path d="m12 5 7 7-7 7"/>
  </svg>
</a>

      </div>
    </div>
  )
}

export default CallToAction
