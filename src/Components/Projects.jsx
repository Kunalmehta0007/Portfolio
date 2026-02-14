const projects = [
    { name: "Educational Website", tech: "•React   •Tailwind", link: "" },
    { name: "Language Translator", tech: "•JavaScript API", link: "https://kunalmehta0007.github.io/Language-Translator-by-kunal7/" },
    { name: "Job Portal", tech: "•React   •Tailwind  •Local Storage", comingSoon: true },
];

export default function Projects() {
    return (
        <section id="projects" className="py-20 text-center px-6">
            <h2 className="text-4xl font-bold">Projects</h2>
            <div className="grid md:grid-cols-3 gap-6 mt-10">
                {projects.map(p => (
                    p.link ? (
                        <a
                            key={p.name}
                            href={p.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-gray-800 p-6 rounded-xl hover:scale-105 transition block"
                        >
                            <h3 className="text-xl font-semibold">{p.name}</h3>
                            <p className="text-gray-400 mt-2">{p.tech}</p>
                            <p className="text-gray-600">Click to view</p>
                        </a>
                    ) : (
                        <div
                            key={p.name}
                            className="bg-gray-800 p-6 rounded-xl hover:scale-105 transition"
                        >
                            <h3 className="text-xl font-semibold">{p.name}</h3>
                            <p className="text-gray-400 mt-2">{p.tech}</p>
                            {p.comingSoon && <p className="text-gray-600">Coming Soon...</p>}
                        </div>
                    )
                ))}
            </div>
        </section>
    );
}
