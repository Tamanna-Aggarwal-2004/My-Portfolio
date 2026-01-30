import React from 'react';

const Education = () => {
  const education = [
    {
      degree: "Bachelor of Technology in Computer Science",
      institution: "University Name",
      location: "City, State",
      period: "2022 - 2026",
      cgpa: "8.5 / 10",
      coursework: [
        "Data Structures & Algorithms",
        "Database Management Systems",
        "Operating Systems",
        "Computer Networks"
      ]
    }
  ];

  return (
    <section id="education" className="py-20 px-6" style={{ backgroundColor: '#0F0F0F' }}>
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center" style={{ color: '#F5F5F5' }}>
          Education
        </h2>
        
        <div className="space-y-6">
          {education.map((edu, index) => (
            <div
              key={index}
              className="p-8 rounded-lg border"
              style={{ backgroundColor: '#1C1C1C', borderColor: 'rgba(34, 211, 238, 0.2)' }}
            >
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold mb-2" style={{ color: '#F5F5F5' }}>
                    {edu.degree}
                  </h3>
                  <p className="font-semibold text-lg" style={{ color: '#22D3EE' }}>
                    {edu.institution}
                  </p>
                  <p className="text-sm opacity-60" style={{ color: '#F5F5F5' }}>
                    {edu.location}
                  </p>
                </div>
                <div className="text-right mt-4 md:mt-0">
                  <p className="font-medium" style={{ color: '#F5F5F5' }}>
                    {edu.period}
                  </p>
                  {edu.cgpa && (
                    <p className="text-lg font-semibold mt-1" style={{ color: '#22D3EE' }}>
                      CGPA: {edu.cgpa}
                    </p>
                  )}
                </div>
              </div>
              
              {edu.coursework && (
                <div className="mt-4">
                  <h4 className="font-semibold mb-2 text-sm opacity-80" style={{ color: '#F5F5F5' }}>
                    Relevant Coursework:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {edu.coursework.map((course, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-md text-sm border opacity-80"
                        style={{ 
                          backgroundColor: '#0F0F0F', 
                          color: '#F5F5F5',
                          borderColor: 'rgba(34, 211, 238, 0.2)'
                        }}
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;