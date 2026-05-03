import React from 'react'
import logo from "../../assets/logo.svg";

const Footer = () => {
  return (
    <>

<footer className="relative flex flex-wrap justify-between gap-12 py-16 px-6 md:px-16 lg:px-24 xl:px-32 text-sm text-gray-500 mt-40 bg-gradient-to-br from-blue-50 via-blue-100/40 to-white overflow-hidden">

  {/* Glow Background */}
  <div className="absolute inset-0 bg-blue-400/10 blur-3xl opacity-40 pointer-events-none"></div>

  {/* LEFT SECTION */}
  <div className="flex flex-wrap items-start gap-12 z-10 animate-fadeInUp">
    
    <a href="#" className="hover:scale-105 transition duration-300">
      <img src={logo} alt="logo" className="h-11 w-auto"/>
    </a>

    {/* Product */}
    <div>
      <p className="text-blue-900 font-semibold text-base">Product</p>
      <ul className="mt-3 space-y-2">
        {["Home", "Templates", "Resume Builder", "Pricing"].map((item) => (
          <li key={item}>
            <a href="/" className="hover:text-blue-600 transition duration-300 hover:translate-x-1 inline-block">
              {item}
            </a>
          </li>
        ))}
      </ul>
    </div>

    {/* Resources */}
    <div>
      <p className="text-blue-900 font-semibold text-base">Resources</p>
      <ul className="mt-3 space-y-2">
        {["Blog", "Guides", "Community"].map((item) => (
          <li key={item}>
            <a href="/" className="hover:text-blue-600 transition duration-300 hover:translate-x-1 inline-block">
              {item}
            </a>
          </li>
        ))}
      </ul>
    </div>

    {/* Legal */}
    <div>
      <p className="text-blue-900 font-semibold text-base">Legal</p>
      <ul className="mt-3 space-y-2">
        {["Privacy Policy", "Terms & Conditions"].map((item) => (
          <li key={item}>
            <a href="/" className="hover:text-blue-600 transition duration-300 hover:translate-x-1 inline-block">
              {item}
            </a>
          </li>
        ))}
      </ul>
    </div>
  </div>

  {/* RIGHT SECTION */}
  <div className="flex flex-col items-end max-md:items-center max-md:text-center gap-4 z-10 animate-fadeInUp delay-200">

    <p className="max-w-xs text-gray-600 leading-relaxed">
      Craft stunning, job-winning resumes with ease. Resuvy helps you stand out and get hired faster.
    </p>

    {/* Social Icons */}
    <div className="flex items-center gap-5 mt-3">
      {["🌐", "💼", "🐦", "▶️"].map((icon, i) => (
        <span
          key={i}
          className="text-lg cursor-pointer transition duration-300 hover:text-blue-500 hover:scale-125"
        >
          {icon}
        </span>
      ))}
    </div>

    <p className="mt-4 text-xs text-gray-400">
      © 2026 Resuvy. All rights reserved.
    </p>
  </div>

  {/* ANIMATIONS */}
  <style>{`
    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .animate-fadeInUp {
      animation: fadeInUp 0.8s ease forwards;
    }

    .delay-200 {
      animation-delay: 0.2s;
    }
  `}</style>
</footer>

       <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');
    
        * {
            font-family: 'Poppins', sans-serif;
        }
    `}</style>
    </>
  )
}

export default Footer
