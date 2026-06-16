const skills = [
  "Java",
  "Spring Boot",
  "React",
  "JavaScript",
  "Shopify",
  "MySQL",
  "Git",
  "Hibernate",
  "REST APIs",
  "Postman",
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-cyan-400 mb-8">
          Skills
        </h2>

        <div className="flex flex-wrap gap-4">
          {skills.map((skill) => (
            <div
              key={skill}
              className="px-6 py-3 rounded-full bg-slate-800 hover:bg-cyan-500 transition"
            >
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}