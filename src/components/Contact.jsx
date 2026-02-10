import { FaEnvelope, FaWhatsapp, FaMapMarkerAlt } from "react-icons/fa";

export default function Contact() {
    return (
        <section
            id="contact"
            className="relative py-24 px-6 bg-gradient-to-b from-black to-slate-900 text-center"
        >
            {/* Background Glow */}
            <div className="absolute w-80 h-80 bg-indigo-600 opacity-10 blur-3xl rounded-full -top-20 -left-20"></div>

            <div className="relative z-10 max-w-5xl mx-auto">

                {/* Heading */}
                <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
                    <span className="bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
                        Get In Touch
                    </span>
                </h2>
                <p className="text-gray-400 mb-14">
                    I’m always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
                </p>

                {/* Contact Cards */}
                <div className="grid md:grid-cols-3 gap-8 mb-12">

                    {/* Email */}
                    <div className="group bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-xl hover:scale-105 transition duration-500 flex flex-col items-center">
                        <FaEnvelope className="text-indigo-400 text-4xl mb-4 group-hover:scale-110 transition" />
                        <h3 className="text-lg font-semibold mb-2 text-gray-300">Email</h3>
                        <a className="text-gray-400 text-sm hover" href="mailto:kajalmia3490@gmail.com" >kajalmia3490@gmail.com</a>
                    </div>

                    {/* WhatsApp */}
                    <div className="group bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-xl hover:scale-105 transition duration-500 flex flex-col items-center">
                        <FaWhatsapp className="text-green-400 text-4xl mb-4 group-hover:scale-110 transition" />
                        <h3 className="text-lg font-semibold mb-2 text-gray-300">WhatsApp</h3>
                        <a className="text-gray-400 text-sm hover" href="https://wa.me/8801949146285">+8801949146285</a>
                    </div>

                    {/* Address */}
                    <div className="group bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-xl hover:scale-105 transition duration-500 flex flex-col items-center">
                        <FaMapMarkerAlt className="text-red-400 text-4xl mb-4 group-hover:scale-110 transition" />
                        <h3 className="text-lg font-semibold mb-2 text-gray-300">Location</h3>
                        <p className="text-gray-400 text-sm">Mirpur, Dhaka, Bangladesh</p>
                    </div>

                </div>

                {/* Call to Action Button */}
                <a
                    href="mailto:kajalmia3490@gmail.com"
                    className="inline-block px-10 py-4 bg-indigo-500 rounded-full text-white font-medium text-lg shadow-lg hover:scale-105 hover:shadow-indigo-500/50 transition duration-300"
                >
                    Say Hello
                </a>

            </div>
        </section>
    );
}
