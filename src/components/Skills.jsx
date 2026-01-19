const skills = {
  Frontend: ["React", "Tailwind CSS", "Redux"],
  Backend: ["Node.js", "Express"],
  Database: ["MongoDB", "MySql"],
  Tools: ["Git", "GitHub", "Postman"],
  Extras: ["JWT", "REST APIs", "AI APIs"],
};

export default function Skills() {
  return (
    <section className="py-20 px-4 bg-gray-800">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-10">Skills</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {Object.entries(skills).map(([category, items]) => (
            <div
              key={category}
              className="bg-gray-900 p-6 rounded-lg border border-gray-700"
            >
              <h3 className="font-semibold mb-4 text-blue-400">
                {category}
              </h3>
              <ul className="text-gray-400 space-y-2">
                {items.map((skill) => (
                  <li key={skill}>• {skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
