export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-4">
      <h1 className="text-4xl md:text-6xl font-bold">
        Hi, I’m <span className="text-blue-500">Raju Kumar</span> 👋
      </h1>

      <p className="mt-4 text-xl text-gray-400">
        MERN Stack Developer
      </p>

      <p className="mt-4 max-w-xl text-gray-400">
        I build fast, scalable, and user-friendly web applications
        using modern technologies.
      </p>

      <div className="mt-6 flex gap-4">
        <a
          href="#projects"
          className="px-6 py-3 bg-blue-600 rounded-lg hover:bg-blue-700"
        >
          View Projects
        </a>

        <a
          href="#contact"
          className="px-6 py-3 border border-gray-600 rounded-lg hover:bg-gray-800"
        >
          Hire Me
        </a>
      </div>
    </section>
  );
}
