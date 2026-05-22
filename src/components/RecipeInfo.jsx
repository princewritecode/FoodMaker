import { useParams } from "react-router";
import { useState, useEffect } from "react";

const RecipeInfo = () =>
{
    const [recipeInfo, setRecipeInfo] = useState(null);
    const [loading, setLoading] = useState(true);
    const { recipeId } = useParams();

    useEffect(() =>
    {
        const recipeData = async () =>
        {
            try
            {
                const res = await fetch(`https://dummyjson.com/recipes/${recipeId}`);
                const json = await res.json();
                setRecipeInfo(json);
            } catch (err)
            {
                console.error("Failed to fetch recipe:", err);
            } finally
            {
                setLoading(false);
            }
        };
        recipeData();
    }, [recipeId]);

    if (loading)
    {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <p className="text-gray-500 text-lg">Loading recipe...</p>
            </div>
        );
    }

    if (!recipeInfo)
    {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <p className="text-red-500 text-lg">Recipe not found.</p>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto px-4 py-8">

            {/* Hero Image */}
            <div className="rounded-2xl overflow-hidden mb-6 shadow-md">
                <img
                    src={recipeInfo.image}
                    alt={recipeInfo.name}
                    className="w-full h-72 object-cover"
                />
            </div>

            {/* Title & Rating */}
            <div className="mb-4">
                <h1 className="text-3xl font-bold text-gray-800 mb-1">{recipeInfo.name}</h1>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                    <span className="text-yellow-400 text-base">
                        {"★".repeat(Math.round(recipeInfo.rating))}
                        {"☆".repeat(5 - Math.round(recipeInfo.rating))}
                    </span>
                    <span className="font-medium text-gray-700">{recipeInfo.rating}</span>
                    <span>· {recipeInfo.reviewCount} reviews</span>
                </div>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-2 mb-6">
                <span className="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full">
                    🍽 {recipeInfo.cuisine}
                </span>
                <span className="bg-yellow-100 text-yellow-700 text-xs px-3 py-1 rounded-full">
                    👤 {recipeInfo.servings} servings
                </span>
                <span className="bg-red-100 text-red-700 text-xs px-3 py-1 rounded-full">
                    🔥 {recipeInfo.caloriesPerServing} cal/serving
                </span>
                <span className="bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded-full">
                    👨‍🍳 {recipeInfo.difficulty}
                </span>
                <span className="bg-purple-100 text-purple-700 text-xs px-3 py-1 rounded-full">
                    🥗 {recipeInfo.mealType?.join(", ")}
                </span>
            </div>

            {/* Time Stats */}
            <div className="grid grid-cols-3 gap-4 mb-6">
                {[
                    { label: "Prep Time", value: recipeInfo.prepTimeMinutes, unit: "min" },
                    { label: "Cook Time", value: recipeInfo.cookTimeMinutes, unit: "min" },
                    {
                        label: "Total Time",
                        value: recipeInfo.prepTimeMinutes + recipeInfo.cookTimeMinutes,
                        unit: "min",
                    },
                ].map((stat) => (
                    <div
                        key={stat.label}
                        className="bg-gray-50 rounded-xl p-4 text-center border border-gray-100"
                    >
                        <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">
                            {stat.label}
                        </p>
                        <p className="text-xl font-semibold text-gray-800">
                            {stat.value}
                            <span className="text-sm font-normal text-gray-400 ml-1">{stat.unit}</span>
                        </p>
                    </div>
                ))}
            </div>

            {/* Ingredients */}
            <div className="bg-white border border-gray-100 rounded-2xl p-5 mb-4 shadow-sm">
                <h2 className="text-lg font-semibold text-gray-700 mb-3">🧂 Ingredients</h2>
                <ul className="space-y-2">
                    {recipeInfo.ingredients?.map((item, index) => (
                        <li key={index} className="flex items-center gap-3 text-sm text-gray-600">
                            <span className="w-2 h-2 rounded-full bg-green-400 flex-shrink-0" />
                            {item}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Instructions */}
            <div className="bg-white border border-gray-100 rounded-2xl p-5 mb-4 shadow-sm">
                <h2 className="text-lg font-semibold text-gray-700 mb-3">📋 Instructions</h2>
                <ol className="space-y-3">
                    {recipeInfo.instructions?.map((step, index) => (
                        <li key={index} className="flex gap-3 text-sm text-gray-600">
                            <span className="bg-gray-100 text-gray-700 rounded-full w-7 h-7 flex items-center justify-center font-medium flex-shrink-0">
                                {index + 1}
                            </span>
                            <span className="leading-relaxed pt-0.5">{step}</span>
                        </li>
                    ))}
                </ol>
            </div>

            {/* Nutrition */}
            <div className="bg-white border border-gray-100 rounded-2xl p-5 mb-4 shadow-sm">
                <h2 className="text-lg font-semibold text-gray-700 mb-3">❤️ Nutrition (per serving)</h2>
                <div className="grid grid-cols-2 gap-x-6">
                    {recipeInfo.nutritionInfo &&
                        Object.entries(recipeInfo.nutritionInfo).map(([key, value]) => (
                            <div
                                key={key}
                                className="flex justify-between text-sm py-2 border-b border-gray-50 last:border-0"
                            >
                                <span className="text-gray-400 capitalize">{key}</span>
                                <span className="text-gray-700 font-medium">{value}</span>
                            </div>
                        ))}
                </div>
            </div>

            {/* Tags */}
            {recipeInfo.tags?.length > 0 && (
                <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
                    <h2 className="text-lg font-semibold text-gray-700 mb-3">🏷 Tags</h2>
                    <div className="flex flex-wrap gap-2">
                        {recipeInfo.tags.map((tag, index) => (
                            <span
                                key={index}
                                className="text-xs px-3 py-1 rounded-full border border-gray-200 text-gray-500"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            )}

        </div>
    );
};

export default RecipeInfo;