export default function Experience() {
  const experiences = [
    {
      year: "2023 - Present",
      position: "Senior Developer",
      company: "Tech Company",
      description:
        "Led development of new features and mentored junior developers.",
    },
    {
      year: "2021 - 2023",
      position: "Full Stack Developer",
      company: "Startup Inc",
      description:
        "Built and maintained web applications using React and Node.js.",
    },
    {
      year: "2019 - 2021",
      position: "Junior Developer",
      company: "Web Agency",
      description:
        "Developed responsive websites and assisted with backend tasks.",
    },
  ];

  return (
    <div className="py-12 px-4">
      <div className="max-w-2xl">
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-3 top-0 bottom-0 w-px bg-gray-300"></div>

          {/* Timeline items */}
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div key={index} className="relative pl-12">
                {/* Content above dot */}
                <div className="mb-4">
                  <p className="text-sm text-gray-500">{exp.year}</p>
                  <h3 className="font-semibold mt-1">{exp.position}</h3>
                  <p className="text-sm text-gray-600">{exp.company}</p>
                  <p className="text-sm text-gray-700 mt-2">
                    {exp.description}
                  </p>
                </div>

                {/* Dot */}
                <div className="absolute left-1 top-1 w-4 h-4 bg-gray-800 rounded-full"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
