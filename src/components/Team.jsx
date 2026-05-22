const Team = () =>
{
    const team = [
        {
            name: "Prince Patel",
            role: "Full Stack Developer",
            avatar: "PP",
            avatarBg: "bg-gradient-to-br from-green-400 to-emerald-600",
            bio: "Passionate React developer who loves building clean, user-friendly web applications. Currently open to full-time opportunities and freelance projects.",
            skills: ["React", "JavaScript", "Tailwind CSS", "Node.js", "REST APIs", "Git"],
            links: [
                {
                    label: "LinkedIn",
                    href: "https://www.linkedin.com/in/princecode/",
                    icon: "💼",
                    color: "bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100",
                },
                {
                    label: "GitHub",
                    href: "https://github.com/princewritescode",
                    icon: "🐙",
                    color: "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100",
                },
                {
                    label: "princepateldevs@gmail.com",
                    href: "mailto:princepateldevs@gmail.com",
                    icon: "✉️",
                    color: "bg-red-50 text-red-700 border-red-200 hover:bg-red-100",
                },
            ],
            highlights: [
                { icon: "🚀", text: "Built full-stack apps with React & Node.js" },
                { icon: "🎨", text: "Eye for clean UI/UX and responsive design" },
                { icon: "🔗", text: "Experience consuming REST APIs" },
                { icon: "📦", text: "Open source contributor on GitHub" },
            ],
        },
    ];

    return (
        <div className="max-w-3xl mx-auto px-4 py-10">

            {/* Header */}
            <div className="text-center mb-10">
                <p className="text-3xl mb-3">👨‍💻</p>
                <h1 className="text-4xl font-bold text-gray-800 mb-2">Meet the Team</h1>
                <p className="text-gray-400 text-sm max-w-md mx-auto">
                    The developer behind this project — passionate about building great web experiences.
                </p>
            </div>

            {team.map((member, i) => (
                <div
                    key={i}
                    className="bg-white border border-gray-100 rounded-3xl shadow-sm overflow-hidden"
                >
                    {/* Top banner */}
                    <div className="h-24 bg-gradient-to-r from-green-400 via-emerald-500 to-teal-500" />

                    {/* Avatar + name */}
                    <div className="px-6 pb-6">
                        <div className="flex items-end gap-4 -mt-10 mb-4">
                            <div
                                className={`w-20 h-20 rounded-2xl ${member.avatarBg} flex items-center justify-center text-white text-2xl font-bold border-4 border-white shadow-md flex-shrink-0`}
                            >
                                {member.avatar}
                            </div>
                            <div className="pb-1">
                                <h2 className="text-xl font-bold text-gray-800">{member.name}</h2>
                                <span className="inline-block text-xs font-medium bg-green-100 text-green-700 px-3 py-1 rounded-full">
                                    {member.role}
                                </span>
                            </div>
                        </div>

                        {/* Bio */}
                        <p className="text-sm text-gray-500 leading-relaxed mb-5">{member.bio}</p>

                        {/* Highlights */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                            {member.highlights.map((h, j) => (
                                <div
                                    key={j}
                                    className="flex items-center gap-3 bg-gray-50 border border-gray-100 rounded-xl px-4 py-3"
                                >
                                    <span className="text-lg flex-shrink-0">{h.icon}</span>
                                    <p className="text-xs text-gray-600 leading-snug">{h.text}</p>
                                </div>
                            ))}
                        </div>

                        {/* Skills */}
                        <div className="mb-6">
                            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
                                Skills & Technologies
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {member.skills.map((skill, k) => (
                                    <span
                                        key={k}
                                        className="text-xs font-medium px-3 py-1.5 bg-white border border-gray-200 text-gray-600 rounded-full"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Links */}
                        <div className="mb-6">
                            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
                                Connect with me
                            </h3>
                            <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                                {member.links.map((link, l) => (
                                    <a
                                        key={l}
                                        href={link.href}
                                        target="_blank"
                                        rel="noreferrer"
                                        className={`inline-flex items-center gap-2 text-xs font-medium px-4 py-2.5 rounded-xl border transition ${link.color}`}
                                    >
                                        <span>{link.icon}</span>
                                        {link.label}
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* CTA */}
                        <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-100 rounded-2xl px-5 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                            <div>
                                <p className="text-sm font-semibold text-green-800">
                                    🟢 Available for opportunities
                                </p>
                                <p className="text-xs text-green-600 mt-0.5">
                                    Open to full-time roles, internships & freelance projects.
                                </p>
                            </div>

                            <a
                                href="mailto:princepateldevs@gmail.com"
                                className="flex-shrink-0 bg-green-500 hover:bg-green-600 text-white text-xs font-semibold px-5 py-2.5 rounded-xl transition"
                            >
                                Hire Me →
                            </a>
                        </div>
                    </div>
                </div >
            ))}

            {/* Footer note */}
            <p className="text-center text-xs text-gray-300 mt-8">
                Built with React · Powered by DummyJSON API
            </p>
        </div >
    );
};

export default Team;