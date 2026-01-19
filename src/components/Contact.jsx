import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 px-4 bg-gray-800"
    >
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4">
          Let’s Work Together
        </h2>

        <p className="text-gray-400 max-w-xl mx-auto mb-8">
          Have a project in mind or looking for a MERN Stack Developer?
          Feel free to reach out. I’d love to discuss your idea.
        </p>

        <a
          href="mailto:yourname@gmail.com"
          className="inline-block px-8 py-4 bg-blue-600 rounded-lg hover:bg-blue-700"
        >
          Contact Me
        </a>

            <div className="flex justify-center gap-8 mt-8 text-gray-400">
            <a
                href="https://github.com/rajukr9824"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white transition"
            >
                <FaGithub size={22} />
                <span>GitHub</span>
            </a>

            <a
                href="https://www.linkedin.com/in/raju-kumar-577255257/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-blue-400 transition"
            >
                <FaLinkedin size={22} />
                <span>LinkedIn</span>
            </a>
            </div>

      </div>
    </section>
  );
}
