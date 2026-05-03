import React from 'react'
import { useNavigate } from 'react-router-dom'
import Banner from '../components/home/Banner'
import Hero from '../components/home/Hero'
import Features from '../components/home/Features'
import Testimonial from '../components/home/Testimonial'
import CallToAction from '../components/home/CallToAction'
import Footer from '../components/home/Footer'

const Home = () => {

  const navigate = useNavigate()

  const handleSelect = (type) => {
    navigate(`/app?type=${type}`)
  }

  return (
    <div>
      <Banner />
      <Hero />

      {/* Resume Type Section */}
      <div className="py-12 bg-gradient-to-br from-gray-100 via-blue-50 to-gray-200 text-center relative overflow-hidden">

        {/* Background glow */}
        <div className="absolute w-[300px] h-[300px] bg-blue-400/20 blur-3xl rounded-full top-[-80px] left-[-80px] animate-pulse"></div>
        <div className="absolute w-[250px] h-[250px] bg-indigo-400/20 blur-3xl rounded-full bottom-[-80px] right-[-80px] animate-pulse"></div>

        <div className="relative z-10">

          <h2 className="text-3xl md:text-4xl font-extrabold mb-3 text-gray-800">
            Choose Your{" "}
            <span className="bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent">
              Resume Type
            </span>
          </h2>

          <p className="text-gray-600 mb-8 text-sm md:text-base">
            Select a category and get a tailored resume experience.
          </p>

          <div className="flex flex-wrap justify-center gap-4">

            {[
              { label: "School Resume", type: "school" },
              { label: "College Resume", type: "college" },
              { label: "Tech Resume", type: "tech" },
              { label: "Non-Tech Resume", type: "non-tech" },
            ].map((item, i) => (
              <button
                key={i}
                onClick={() => handleSelect(item.type)}
                className="px-6 py-3 bg-blue-500 text-white rounded-lg shadow-md 
                hover:bg-black hover:scale-105 transition-all duration-300"
              >
                {item.label}
              </button>
            ))}

          </div>
        </div>
      </div>

      <Features />
      <Testimonial />
      <CallToAction />
      <Footer />
    </div>
  )
}

export default Home