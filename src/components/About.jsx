import { ImNewTab } from "react-icons/im";

export default function About() {
    return (
        <section
            id="about"
            className="relative py-24 px-6 bg-gradient-to-b from-black to-slate-900 overflow-hidden"
        >
            {/* Glow Effect */}
            <div className="absolute w-80 h-80 bg-indigo-600 opacity-10 blur-3xl rounded-full -top-20 -left-20"></div>

            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">

                {/* Left Content */}
                <div>
                    <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
                        <span className="bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
                            About Me
                        </span>
                    </h2>

                    <p className="text-gray-400 leading-8 text-lg">
                        I'm a passionate <span className="text-white font-semibold">Full Stack Web Developer</span> who loves building
                        clean, scalable, and high-performance applications.
                        <br />
                        I specialize in <span className="text-indigo-400">ReactJS</span>,
                        <span className="text-indigo-400"> NodeJS & ExpressJS</span>,
                        <span className="text-indigo-400"> SQL Server & MySQL</span>, and modern UI design.
                        <br />
                        My focus is turning complex problems into simple, beautiful, and intuitive digital experiences.
                    </p>
                </div>

                {/* Right Side Card */}
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-10 shadow-xl hover:scale-105 transition duration-500">

                    <div className="space-y-6">

                        <div>
                            <h3 className="text-3xl font-bold text-indigo-400">2+</h3>
                            <p className="text-gray-400">Years of Experience</p>
                        </div>

                        <div>
                            <h3 className="text-3xl font-bold text-indigo-400">25+</h3>
                            <p className="text-gray-400">Projects Completed</p>
                        </div>

                        <div>
                            <h3 className="text-xl font-bold text-indigo-400">GitHub Profile</h3>
                            <p className="text-inline">
                                <a className="text-gray-400 flex items-center gap-2" target="_blank"
                                    rel="noopener noreferrer" href="https://github.com/kajalmia3490">Profile <ImNewTab className="text-gray-400 " /></a>
                            </p>
                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
}
