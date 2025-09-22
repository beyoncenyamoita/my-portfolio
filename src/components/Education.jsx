const Education = () => {
  return (
    <section id="education" className="py-20 bg-blue-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Education</h2>
        
        <div className="relative">
          {/* Timeline */}
          <div className="border-l-2 border-primary absolute h-full top-0 left-4 md:left-1/2"></div>
          
          {/* Education Item 1 */}
          <div className="mb-8 flex justify-between items-center w-full">
            <div className="order-1 w-5/12"></div>
            <div className="order-1 w-8 h-8 bg-primary rounded-full z-10"></div>
            <div className="order-1 bg-white rounded-lg shadow-lg w-5/12 px-6 py-4">
              <h3 className="text-lg font-bold text-primary">2024 - Present</h3>
              <h4 className="text-xl font-semibold mb-2">Diploma in Information Technology</h4>
              <p className="text-gray-600">Mount Kenya University</p>
              <p className="text-gray-500 text-sm">Expected Completion: July 2026</p>
            </div>
          </div>

          {/* Education Item 2 */}
          <div className="mb-8 flex justify-between items-center w-full">
            <div className="order-1 bg-white rounded-lg shadow-lg w-5/12 px-6 py-4">
              <h3 className="text-lg font-bold text-primary">2021</h3>
              <h4 className="text-xl font-semibold mb-2">KCSE - B+</h4>
              <p className="text-gray-600">Moi Girls High-school, Eldoret</p>
            </div>
            <div className="order-1 w-8 h-8 bg-primary rounded-full z-10"></div>
            <div className="order-1 w-5/12"></div>
          </div>

          {/* Education Item 3 */}
          <div className="mb-8 flex justify-between items-center w-full">
            <div className="order-1 w-5/12"></div>
            <div className="order-1 w-8 h-8 bg-primary rounded-full z-10"></div>
            <div className="order-1 bg-white rounded-lg shadow-lg w-5/12 px-6 py-4">
              <h3 className="text-lg font-bold text-primary">2016</h3>
              <h4 className="text-xl font-semibold mb-2">KCPE - 395 marks</h4>
              <p className="text-gray-600">Sparki Primary School, Mombasa</p>
            </div>
          </div>
        </div>

        <div className="mt-12 bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-semibold text-primary mb-4">Relevant Courses</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center">
              <svg className="w-5 h-5 text-primary mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
              </svg>
              <span>Computer Networking</span>
            </div>
            <div className="flex items-center">
              <svg className="w-5 h-5 text-primary mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
              </svg>
              <span>Programming Fundamentals</span>
            </div>
            <div className="flex items-center">
              <svg className="w-5 h-5 text-primary mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"></path>
              </svg>
              <span>Database Management</span>
            </div>
            <div className="flex items-center">
              <svg className="w-5 h-5 text-primary mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
              </svg>
              <span>PC Maintenance and IT Support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education