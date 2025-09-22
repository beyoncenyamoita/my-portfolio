const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-50 to-indigo-100 pt-20">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">Hi, I'm <span className="text-primary">Beyonce Nyamoita</span></h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-8">Information Technology Student & Tech Enthusiast</p>
        <div className="flex justify-center space-x-4">
          <a href="#projects" className="bg-primary hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-full transition duration-300">
            View My Work
          </a>
          <a href="#contact" className="border-2 border-primary text-primary hover:bg-primary hover:text-white font-bold py-3 px-6 rounded-full transition duration-300">
            Contact Me
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero