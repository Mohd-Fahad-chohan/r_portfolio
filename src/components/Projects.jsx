export default function Projects() {
  const projects = [
    {
      title: "Inventory Blocker",
      description:
        "Shopify app that prevents inventory restocking during refunds.",
      tech: "React, Remix, Shopify APIs",
    },
    {
      title: "QuickCart",
      description:
        "Full-stack e-commerce application with Razorpay integration.",
      tech: "Java, Spring Boot, MySQL",
    },
  ];

  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-10 text-cyan-400">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-slate-800 p-6 rounded-xl"
            >
              <h3 className="text-2xl font-bold mb-4">
                {project.title}
              </h3>

              <p className="text-slate-300 mb-4">
                {project.description}
              </p>

              <span className="text-cyan-400">
                {project.tech}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}