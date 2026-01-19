export default function Resume() {
  return (
    <section className="py-20 px-4 bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-center">
          Resume
        </h2>

        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-10">
          Download my resume to know more about my education,
          skills, and project experience.
        </p>

        <div className="flex justify-center">
          <a
            href="https://drive.google.com/file/d/1xqyevUt7iTefjo3WapSAHKzJCh6Fns6r/view?usp=drive_link"
            download
            className="px-8 py-4 bg-blue-600 rounded-lg text-white font-medium hover:bg-blue-700 transition"
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}
