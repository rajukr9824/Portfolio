const projects = [
  {
    title: "InterviewCrack",
    desc: "A platform for interview preparation with quizzes, mock practice, and AI-powered question generation.",
    tech: ["React", "Node.js", "Express", "MongoDB", "AI APIs", "JWT", "Tailwind CSS"],
    live: "https://interview-crack-five.vercel.app",
    github: "https://github.com/rajukr9824/InterviewCrack",
  },
  {
    title: "SaathiAI",
    desc: "A human-like conversational AI assistant",
    tech: ["React", "Node.js", "Express", "MongoDB", "AI APIs", "JWT", "Tailwind CSS"],
    live: "https://saathi-ai-five.vercel.app",
    github: "https://github.com/rajukr9824/SaathiAI",
  },
  {
    title: "FindMyHome",
    desc: "A real estate web app with authentication, listings, filters, and user profiles.",
    tech: ["MERN Stack", "Redux", "JWT", "Tailwind CSS"],
    live: "https://findmyhome-1-xsd3.onrender.com",
    github: "https://github.com/rajukr9824/FindMyHome",
  },
  {
    title: "Expense Tracker",
    desc: "A project that helps manage and track personal finances efficiently.",
    tech: ["React", "Node.js", "Express", "MongoDB", ],
    live: "https://expensetracker-hrd8.onrender.com",
    github: "https://github.com/rajukr9824/ExpenseTracker",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-4 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-10">Projects</h2>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <div
            key={project.title}
            className="bg-gray-800 p-6 rounded-lg border border-gray-700 hover:border-blue-500 transition"
          >
            <h3 className="text-xl font-semibold mb-2">
              {project.title}
            </h3>

            <p className="text-gray-400 mb-4">
              {project.desc}
            </p>

            <div className="flex flex-wrap gap-2 mb-4">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="text-sm bg-gray-700 px-3 py-1 rounded-full"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex gap-4">
              <a
                href={project.live}
                className="text-blue-400 hover:underline"
                target="_blank"
              >
                Live
              </a>
              <a
                href={project.github}
                className="text-blue-400 hover:underline"
                target="_blank"
              >
                GitHub
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
