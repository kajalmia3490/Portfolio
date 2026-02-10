import { DiMsqlServer } from "react-icons/di";
import {
    FaReact,
    FaNodeJs,
    FaGitAlt,
    FaCloud
} from "react-icons/fa";
import {
    SiTailwindcss,
    SiDjango,
    SiJavascript,
    SiMysql,
} from "react-icons/si";

const skills = [
    { name: "React JS", icon: <FaReact /> },
    { name: "Bootstrap & Tailwind", icon: <SiTailwindcss /> },
    { name: "JavaScript (ES6+)", icon: <SiJavascript /> },
    { name: "NodeJS & ExpressJS", icon: <FaNodeJs /> },
    { name: "Python & Django", icon: <SiDjango /> },
    { name: "MySQL", icon: <SiMysql /> },
    { name: "SQL Server", icon: <DiMsqlServer /> },
    { name: "Git & GitHub", icon: <FaGitAlt /> },
    { name: "Cloud Management", icon: <FaCloud /> },
    { name: "API Integration", icon: <FaCloud /> },
];

export default function Skills() {
    return (
        <section
            id="skills"
            className="relative py-24 px-6 bg-gradient-to-b from-slate-900 to-black"
        >
            <div className="max-w-6xl mx-auto text-center">

                {/* Heading */}
                <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
                    <span className="bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
                        My Tech Stack
                    </span>
                </h2>

                <p className="text-gray-400 mb-14">
                    Technologies I use to craft scalable and modern applications.
                </p>

                {/* Skills Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
                    {skills.map((skill, index) => (
                        <div
                            key={index}
                            className="group relative p-[1px] rounded-2xl bg-gradient-to-br from-indigo-500/30 to-purple-500/30 hover:from-indigo-500 hover:to-purple-500 transition duration-500"
                        >
                            <div className="bg-slate-900 rounded-2xl p-8 h-full flex flex-col items-center justify-center backdrop-blur-xl">

                                <div className="text-4xl text-indigo-400 group-hover:scale-110 transition duration-300 mb-4">
                                    {skill.icon}
                                </div>

                                <h3 className="text-lg font-semibold text-gray-300 group-hover:text-white transition">
                                    {skill.name}
                                </h3>

                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
