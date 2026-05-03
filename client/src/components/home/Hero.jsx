import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import logo from "../../assets/logo.svg";

const BrandLogo = ({ name }) => (
  <div className="grayscale opacity-50 hover:opacity-100 transition-all duration-300 font-bold text-xl tracking-tighter text-slate-400 cursor-default">
    {name}
  </div>
);

const Hero = () => {
  const { user } = useSelector(state => state.auth);
  const [menuOpen, setMenuOpen] = React.useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="relative min-h-[80vh] bg-white overflow-hidden">

      {/* Background */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-50 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-[10%] left-[-5%] w-[400px] h-[400px] bg-indigo-50 rounded-full blur-[100px] -z-10" />

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-[60] flex items-center justify-between py-5 px-6 md:px-16 lg:px-40 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="Resuvy Logo" className="h-10 w-auto" />
        </Link>

        <div className="hidden md:flex items-center gap-10 text-slate-600 font-medium">
          {['Home', 'Features'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-blue-600 transition-colors">
              {item}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {!user ? (
            <>
              <Link to='/app?state=login' className="hidden sm:block text-slate-700 font-medium hover:text-blue-600 transition">Login</Link>
              <Link to='/app?state=register' className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold shadow-lg shadow-blue-200 transition-all active:scale-95">
                Get Started
              </Link>
            </>
          ) : (
            <Link to='/app' className="px-6 py-2.5 bg-slate-900 hover:bg-black text-white rounded-full font-semibold transition-all">
              Dashboard
            </Link>
          )}
          <button onClick={() => setMenuOpen(true)} className="md:hidden text-2xl text-slate-800">☰</button>
        </div>
      </nav>

      {/* Hero Content */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="pt-28 pb-10 px-4 md:px-16 lg:px-40 flex flex-col items-center text-center"
      >

        <motion.h1 variants={itemVariants} className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-6">
          The <span className="text-blue-600 italic">smart</span> way to <br />
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">land your dream job.</span>
        </motion.h1>

        <motion.p variants={itemVariants} className="max-w-2xl text-lg md:text-xl text-slate-500 leading-relaxed mb-8">
          Resuvy uses intelligent templates and real-time guidance to help you craft a 
          professional resume in minutes. No design skills required.
        </motion.p>

        {/* Trusted */}
        <motion.div variants={itemVariants} className="mt-10 w-full">
          <p className="text-sm font-semibold text-slate-400 uppercase tracking-[0.2em] mb-6">
            Trusted by professionals at
          </p>
          <div className="flex flex-wrap justify-center gap-6 md:gap-12">
            <BrandLogo name="AETERNA" />
            <BrandLogo name="QUANTUM" />
            <BrandLogo name="NEURAL" />
            <BrandLogo name="SOLARIS" />
            <BrandLogo name="COSMIC" />
          </div>
        </motion.div>
      </motion.div>

      {/* Mobile Menu */}
      {menuOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[100] bg-slate-900/90 backdrop-blur-xl flex flex-col items-center justify-center p-6"
        >
          <button onClick={() => setMenuOpen(false)} className="absolute top-8 right-8 text-white text-4xl">×</button>
          <div className="flex flex-col gap-8 text-center">
            {['Home', 'Templates', 'Pricing', 'Features'].map(item => (
              <a key={item} href="#" className="text-3xl font-bold text-white hover:text-blue-400 transition">{item}</a>
            ))}
            <Link to="/app" className="mt-4 px-10 py-4 bg-blue-600 text-white rounded-full text-xl font-bold">Get Started</Link>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Hero;
