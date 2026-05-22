import { useState, useEffect } from "react";
import { Link } from "react-router";
const Body = () =>
{
    const [recipes, setRecipes] = useState([]);
    useEffect(() =>
    {
        const getData = async () =>
        {
            const getUserData = await fetch('https://dummyjson.com/recipes');
            const jsonData = await getUserData.json();
            console.log(jsonData);
            setRecipes(jsonData.recipes);
        };
        getData();
    }, []);
    if (recipes.length === 0)
    {
        return (
            <div className="flex justify-center items-center min-h-[60vh]">
                <div className="animate-pulse text-xl font-semibold text-slate-500 flex items-center space-x-2">
                    <span className="text-2xl">🍳</span>
                    <span>Gathering fresh recipes...</span>
                </div>
            </div>
        );
    }
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 bg-slate-50 min-h-screen">
            {/* Header Section */}
            <div className="mb-10 text-center md:text-left">
                <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Explore Our Kitchen</h2>
                <p className="mt-2 text-sm text-slate-500">Discover handpicked delicious recipes powered by our real-time food engine.</p>
            </div>

            {/* Grid Container */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {recipes.map((recipe) => (
                    <Link to={`/recipeinfo/${recipe.id}`}>  <div
                        key={recipe.id}
                        className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group cursor-pointer"
                    >
                        {/* Image Header Block */}
                        <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                            <img
                                src={recipe.image}
                                alt={recipe.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                loading="lazy"
                            />
                            {/* Overlay Badges */}
                            <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                                <span className="bg-white/90 backdrop-blur-md text-slate-800 text-[11px] font-bold px-2.5 py-1 rounded-full shadow-sm uppercase tracking-wider">
                                    📍 {recipe.cuisine}
                                </span>
                                <span className={`w-fit text-[11px] font-bold px-2.5 py-1 rounded-full shadow-sm text-white ${recipe.difficulty === "Easy" ? "bg-emerald-500/90" : "bg-amber-500/90"
                                    }`}>
                                    ⭐ {recipe.difficulty}
                                </span>
                            </div>
                        </div>

                        {/* Card Content */}
                        <div className="p-5 flex flex-col flex-grow">
                            {/* Category & Ratings */}
                            <div className="flex items-center justify-between text-xs text-slate-400 mb-2 font-medium">
                                <span className="uppercase tracking-wider">{recipe.mealType?.[0] || 'Meal'}</span>
                                <div className="flex items-center space-x-1 text-amber-500 bg-amber-50 px-2 py-0.5 rounded-md">
                                    <span>★</span>
                                    <span className="font-bold text-slate-700">{recipe.rating}</span>
                                    <span className="text-slate-400 text-[10px]">({recipe.reviewCount})</span>
                                </div>
                            </div>

                            {/* Title */}
                            <h3 className="text-lg font-bold text-slate-800 line-clamp-1 group-hover:text-orange-500 transition-colors duration-200">
                                {recipe.name}
                            </h3>

                            {/* Short Ingredients Snapshot */}
                            <p className="mt-2 text-xs text-slate-500 line-clamp-2 leading-relaxed flex-grow">
                                <span className="font-semibold text-slate-600">Ingredients: </span>
                                {recipe.ingredients?.join(', ')}
                            </p>

                            {/* Horizontal Divider */}
                            <div className="my-4 border-t border-slate-100"></div>

                            {/* Quick Metric Specs */}
                            <div className="grid grid-cols-3 gap-2 text-center">
                                <div className="bg-slate-50 rounded-xl p-2 border border-slate-100/50">
                                    <span className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Prep</span>
                                    <span className="text-xs font-bold text-slate-700">{recipe.prepTimeMinutes}m</span>
                                </div>
                                <div className="bg-slate-50 rounded-xl p-2 border border-slate-100/50">
                                    <span className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Cook</span>
                                    <span className="text-xs font-bold text-slate-700">{recipe.cookTimeMinutes}m</span>
                                </div>
                                <div className="bg-slate-50 rounded-xl p-2 border border-slate-100/50">
                                    <span className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Calories</span>
                                    <span className="text-xs font-bold text-orange-600">{recipe.caloriesPerServing}</span>
                                </div>
                            </div>
                        </div>
                    </div></Link>
                ))}
            </div>
        </div>
    );
};

export default Body;