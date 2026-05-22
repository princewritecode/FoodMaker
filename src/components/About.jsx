const About = () =>
{
    const features = [
        { icon: "🔍", title: "Browse Recipes", desc: "Explore a rich collection of recipes from multiple cuisines around the world." },
        { icon: "🧂", title: "Full Ingredients", desc: "Every recipe comes with a detailed ingredient list so you never miss a thing." },
        { icon: "📋", title: "Step-by-Step Instructions", desc: "Clear, numbered cooking steps that guide you from prep to plate." },
        { icon: "❤️", title: "Nutrition Info", desc: "Get calorie and nutrition details for every recipe to eat smart." },
        { icon: "⏱️", title: "Time & Servings", desc: "Know your prep time, cook time, and how many people the recipe serves." },
        { icon: "🌍", title: "Multiple Cuisines", desc: "From Italian to Asian, discover dishes from all corners of the globe." },
    ];

    const steps = [
        { step: "1", title: "Browse", desc: "Go to the home page and explore all available recipes." },
        { step: "2", title: "Pick", desc: "Click on any recipe card that catches your eye." },
        { step: "3", title: "Cook", desc: "Follow the ingredients and step-by-step instructions to cook." },
    ];

    return (
        <div className="max-w-3xl mx-auto px-4 py-10">

            {/* Hero */}
            <div className="text-center mb-12">
                <div className="text-6xl mb-4">🍽️</div>
                <h1 className="text-4xl font-bold text-gray-800 mb-3">About Recipe App</h1>
                <p className="text-gray-500 text-base leading-relaxed max-w-xl mx-auto">
                    A clean, minimal recipe browsing app built with React. Powered by the{" "}
                    <a
                        href="https://dummyjson.com/docs/recipes"
                        target="_blank"
                        rel="noreferrer"
                        className="text-green-600 font-medium underline underline-offset-2"
                    >
                        DummyJSON Recipes API
                    </a>
                    , it lets you explore detailed recipes including ingredients, instructions, nutrition
                    info, and more.
                </p>
            </div>

            {/* Features */}
            <div className="mb-12">
                <h2 className="text-xl font-semibold text-gray-700 mb-5 text-center">✨ Features</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {features.map((f, i) => (
                        <div key={i} className="flex gap-4 items-start bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
                            <span className="text-2xl flex-shrink-0">{f.icon}</span>
                            <div>
                                <h3 className="text-sm font-semibold text-gray-700 mb-1">{f.title}</h3>
                                <p className="text-xs text-gray-400 leading-relaxed">{f.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* How it works */}
            <div className="mb-12">
                <h2 className="text-xl font-semibold text-gray-700 mb-5 text-center">🚀 How It Works</h2>
                <div className="grid grid-cols-3 gap-4">
                    {steps.map((s) => (
                        <div key={s.step} className="bg-green-50 border border-green-100 rounded-2xl p-4 text-center">
                            <div className="w-9 h-9 rounded-full bg-green-500 text-white text-sm font-bold flex items-center justify-center mx-auto mb-3">
                                {s.step}
                            </div>
                            <h3 className="text-sm font-semibold text-green-800 mb-1">{s.title}</h3>
                            <p className="text-xs text-green-600 leading-relaxed">{s.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Tech stack */}
            <div className="mb-12">
                <h2 className="text-xl font-semibold text-gray-700 mb-5 text-center">🛠️ Built With</h2>
                <div className="flex flex-wrap justify-center gap-3">
                    {[
                        { name: "React", color: "bg-blue-50 text-blue-600 border-blue-100" },
                        { name: "React Router", color: "bg-purple-50 text-purple-600 border-purple-100" },
                        { name: "Tailwind CSS", color: "bg-cyan-50 text-cyan-600 border-cyan-100" },
                        { name: "DummyJSON API", color: "bg-green-50 text-green-600 border-green-100" },
                        { name: "Vite", color: "bg-yellow-50 text-yellow-600 border-yellow-100" },
                    ].map((tech) => (
                        <span key={tech.name} className={`text-xs font-medium px-4 py-2 rounded-full border ${tech.color}`}>
                            {tech.name}
                        </span>
                    ))}
                </div>
            </div>

            {/* API info */}
            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5 mb-10">
                <h2 className="text-sm font-semibold text-gray-700 mb-2">📡 Data Source</h2>
                <p className="text-xs text-gray-400 leading-relaxed mb-3">
                    All recipe data is fetched from the free{" "}
                    <span className="font-medium text-gray-600">DummyJSON Recipes API</span>. It provides
                    sample recipe data including names, ingredients, instructions, images, nutrition info,
                    ratings, and more — perfect for prototyping food and cooking apps.
                </p>
                <a
                    href="https://dummyjson.com/docs/recipes"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block text-xs text-green-600 font-medium border border-green-200 bg-green-50 px-4 py-2 rounded-full hover:bg-green-100 transition"
                >
                    View API Docs →
                </a>
            </div>

            {/* Footer note */}
            <p className="text-center text-xs text-gray-300">
                Built for learning & prototyping purposes · Powered by DummyJSON
            </p>

        </div>
    );
};

export default About;
