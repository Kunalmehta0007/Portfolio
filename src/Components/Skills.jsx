const skills = ["HTML","CSS","Tailwind","JavaScript","React","Python","SQL","Github Copilot", "Node.js"];

export default function Skills() {
  return (
    <section id="skills" className="py-20 text-center">
      <h2 className="text-4xl font-bold">Skills</h2>
      <div className="flex flex-wrap justify-center gap-4 mt-8">
        {skills.map(skill => (
          <span key={skill} className="px-5 py-2 bg-gray-800 rounded-full hover:bg-gray-700">
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}
