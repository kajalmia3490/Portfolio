import dp from "../img/dp-web.jpg"
export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden bg-gradient-to-br from-indigo-900 via-slate-900 to-black">

            {/* Background Glow Effects */}
            <div className="absolute w-72 h-72 bg-primary opacity-20 blur-3xl rounded-full top-20 left-10 animate-pulse"></div>
            <div className="absolute w-72 h-72 bg-purple-500 opacity-20 blur-3xl rounded-full bottom-20 right-10 animate-pulse"></div>

            <div className="relative z-10 max-w-6xl mx-auto flex flex-col-reverse md:flex-row items-center gap-10 text-center md:text-left">

                {/* Left Content */}
                <div className="flex-1">
                    <span className="inline-block mb-4 px-4 py-1 text-sm bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-gray-300">
                        <span class="inline-block w-3 h-3 bg-green-400 rounded-full animate-pulse mr-2"></span>
                        Available
                    </span>

                    <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-6">
                        Hi, I'm{" "}
                        <span className="bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
                            Kajal
                        </span>
                    </h2>

                    <p className="text-lg md:text-2xl text-gray-400 mb-8 max-w-xl">
                        I design & build modern, high-performance web applications
                        using React, Node & full-stack technologies.
                    </p>

                    <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4">
                        <a
                            href="#projects"
                            className="px-8 py-3 rounded-full bg-primary text-white font-medium shadow-lg hover:scale-105 hover:shadow-primary/50 transition duration-300"
                        >
                            View Projects
                        </a>

                        <a
                            href="#contact"
                            className="px-8 py-3 rounded-full border border-white/20 backdrop-blur-md bg-white/5 hover:bg-white/10 transition duration-300"
                        >
                            Contact Me
                        </a>
                    </div>
                </div>

                {/* Right Image */}
                <div className="flex-1 flex justify-center md:justify-end">
                    <img
                        src={dp} // replace with your image path
                        alt="Kajal Mia"
                        className="w-64 h-64 md:w-72 md:h-72 rounded-full border-4 border-indigo-500 shadow-xl object-cover"
                    />
                </div>

            </div>
        </section>
    );
}
