const Skills = () => {
  const technicalSkills = [
    { name: 'Microsoft Office', level: 85 },
    { name: 'HTML/CSS', level: 80 },
    { name: 'JavaScript', level: 65 },
    { name: 'C++', level: 70 },
    { name: 'Java', level: 65 },
    { name: 'Computer Networking', level: 75 },
    { name: 'MySQL', level: 70 },
    { name: 'Canva', level: 80 }
  ]

  const professionalSkills = [
    'Strong Communication',
    'Organizational Abilities',
    'Fast Learner',
    'Adaptable',
    'Creative Problem Solver',
    'Team Oriented'
  ]

  const interests = [
    'Technology Innovation',
    'Basketball',
    'Social Media & Content Creation',
    'Cybersecurity Basics',
    'Art & Design',
    'Traveling & Learning New Cultures'
  ]

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Skills</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Technical Skills */}
          <div>
            <h3 className="text-2xl font-semibold text-primary mb-6">Technical Skills</h3>
            <div className="space-y-4">
              {technicalSkills.map((skill, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-700">{skill.name}</span>
                    <span className="text-gray-600">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div 
                      className="bg-primary h-2.5 rounded-full" 
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Professional Skills & Interests */}
          <div>
            <div className="mb-8">
              <h3 className="text-2xl font-semibold text-primary mb-4">Professional Skills</h3>
              <div className="flex flex-wrap gap-2">
                {professionalSkills.map((skill, index) => (
                  <span key={index} className="bg-blue-100 text-primary px-3 py-1 rounded-full text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-primary mb-4">Interests</h3>
              <div className="flex flex-wrap gap-2">
                {interests.map((interest, index) => (
                  <span key={index} className="bg-blue-100 text-primary px-3 py-1 rounded-full text-sm">
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills