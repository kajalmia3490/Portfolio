import { Link } from "react-router-dom";

const projects = [
    {
        title: "Restaurant POS System",
        desc: "Full stack restaurant management system with role-based dashboard, real-time order flow and SQL integration.",
        tech: ["Python"],
        github: "https://github.com/kajalmia3490/Restaurant-POS",
    },
    {
        title: "Coffee Maker",
        desc: "Coffe maker management system | Virtual Machine",
        tech: ["Python"],
        github: "https://github.com/kajalmia3490/Coffee-Maker",
    },
    {
        title: "Connect Four Game",
        desc: "Game | Connect four game",
        tech: ["React"],
        github: "https://github.com/kajalmia3490/Connect-Four-Game",
    },
    {
        title: "Task Management System",
        desc: "Project & task manager with search, filtering, tagging and document attachments.",
        tech: ["React", "Express", "MongoDB"],
        github: "",
    },
    {
        title: "Hotel Online Reservation System",
        desc: "Dynamic reservation form with collapsible room sections and automatic calculations.",
        tech: ["React", "Node", "API"],
        github: "",
    },
    {
        title: "Todo Application",
        desc: "Task add | edit | update | delete",
        tech: ["React"],
        github: "https://github.com/kajalmia3490/todo-app",
    },
    {
        title: "Quiz Application",
        desc: "Question Arise | Answer | Calculate Points",
        tech: ["React"],
        github: "https://github.com/kajalmia3490/quiz-app",
    },
];

export default function Projects() {
    return (
        <section
            id="projects"
            className="py-24 px-6 bg-gradient-to-b from-slate-900 to-black"
        >
            <div className="max-w-6xl mx-auto text-center">

                {/* Heading */}
                <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
                    <span className="bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
                        Featured Projects
                    </span>
                </h2>

                <p className="text-gray-400 mb-14">
                    A selection of projects I’ve built with modern technologies.
                </p>

                {/* Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="group relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-xl hover:-translate-y-3 hover:shadow-indigo-500/20 transition duration-500"
                        >

                            {/* Fake Image / Preview Box */}
                            <div className="h-40 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 mb-6 flex items-center justify-center text-gray-400 text-sm">
                                Project Preview
                            </div>

                            <h3 className="text-xl font-semibold mb-3 group-hover:text-indigo-400 transition">
                                {project.title}
                            </h3>

                            <p className="text-gray-400 text-sm mb-4">
                                {project.desc}
                            </p>

                            {/* Tech Stack */}
                            <div className="flex flex-wrap gap-2 mb-6">
                                {project.tech.map((tech, i) => (
                                    <span
                                        key={i}
                                        className="text-xs px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-400"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            {/* Buttons */}
                            <div className="flex gap-4">
                                <button className="text-sm px-4 py-2 bg-indigo-500 rounded-full hover:bg-indigo-600 transition">
                                    Live Demo
                                </button>

                                <button className="text-sm px-4 py-2 border border-white/20 rounded-full hover:bg-white/10 transition">
                                    <a href={project.github} target="_blank" rel="noopener noreferer">GitHub</a>
                                </button>
                            </div>

                        </div>
                    ))}

                </div>
            </div>
        </section>
    );
}
