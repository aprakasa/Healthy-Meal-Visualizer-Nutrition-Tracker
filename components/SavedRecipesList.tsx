import React, { useState } from 'react';
import type { SavedRecipe } from '../types';

// NutritionCard and icons are self-contained here to avoid complex imports
const NutritionCard: React.FC<{ label: string; value: string | number; unit: string; icon: JSX.Element; }> = ({ label, value, unit, icon }) => (
    <div className="flex flex-col items-center justify-center bg-slate-800 p-3 rounded-lg text-center">
        <div className="text-emerald-400 mb-1 h-6 w-6">{icon}</div>
        <span className="text-lg font-bold text-white">{value}</span>
        <span className="text-xs text-slate-400">{label} ({unit})</span>
    </div>
);
const CalorieIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);
const ProteinIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
);
const CarbsIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7.014A8.003 8.003 0 0112 3c1.398 0 2.743.57 3.714 1.543C18.5 6.5 19 9 19 10c2-1 2.657-1.343 2.657-1.343a8 8 0 01-4.001 10.001z" />
    </svg>
);
const FatsIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);
const ChevronIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
);


interface SavedRecipesListProps {
  recipes: SavedRecipe[];
  onClear: () => void;
}

const SavedRecipesList: React.FC<SavedRecipesListProps> = ({ recipes, onClear }) => {
  const [expandedRecipeId, setExpandedRecipeId] = useState<string | null>(null);

  const handleToggleExpand = (recipeId: string) => {
    setExpandedRecipeId(prevId => (prevId === recipeId ? null : recipeId));
  };

  if (recipes.length === 0) {
    return (
      <div className="text-center p-8 bg-slate-800/50 rounded-lg animate-fade-in">
        <h3 className="text-xl font-semibold text-slate-200">No Saved Recipes Yet</h3>
        <p className="text-slate-400 mt-2">Generate a meal and click "Save Recipe" to see it here.</p>
      </div>
    );
  }

  return (
    <div className="w-full bg-slate-800 p-6 sm:p-8 rounded-xl shadow-2xl border border-slate-700 animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white">Saved Recipes</h2>
        {recipes.length > 0 && (
            <button 
            onClick={onClear}
            className="px-4 py-2 text-sm font-medium rounded-md transition-colors bg-red-800 text-red-100 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-red-500"
            >
            Clear All
            </button>
        )}
      </div>
      <div className="space-y-6">
        {recipes.map((recipe) => {
          const isExpanded = expandedRecipeId === recipe.id;
          return (
            <div key={recipe.id} className="bg-slate-900/50 p-4 rounded-lg border border-slate-700 transition-all duration-300">
              <div className="cursor-pointer" onClick={() => handleToggleExpand(recipe.id)} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && handleToggleExpand(recipe.id)}>
                <div className="flex justify-between items-start">
                    <div className="flex-1">
                        <h3 className="text-xl font-semibold text-emerald-400 mb-2">{recipe.recipeName}</h3>
                        <p className="text-xs text-slate-500 mb-3">
                            <span className="font-medium text-slate-400">Based on:</span> {recipe.userInputIngredients}
                        </p>
                    </div>
                    <div className={`text-slate-400 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}>
                      <ChevronIcon />
                    </div>
                </div>
                <div className="mb-4">
                    <p className="text-sm font-medium text-slate-300 mb-2">Recipe Ingredients:</p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-sm text-slate-400 list-disc list-inside">
                        {recipe.ingredients.map((ing, index) => (
                            <li key={index}>{ing.quantity} {ing.unit} {ing.name}</li>
                        ))}
                    </ul>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <NutritionCard label="Calories" value={recipe.nutrition.calories} unit="kcal" icon={<CalorieIcon />} />
                <NutritionCard label="Protein" value={recipe.nutrition.protein} unit="g" icon={<ProteinIcon />} />
                <NutritionCard label="Carbs" value={recipe.nutrition.carbs} unit="g" icon={<CarbsIcon />} />
                <NutritionCard label="Fats" value={recipe.nutrition.fats} unit="g" icon={<FatsIcon />} />
                </div>
              </div>
              
              <div className={`transition-all duration-500 ease-in-out overflow-hidden ${isExpanded ? 'max-h-[1000px] opacity-100 mt-4 pt-4 border-t border-slate-700' : 'max-h-0 opacity-0'}`}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <h3 className="text-lg font-semibold text-emerald-400 mb-3">Recipe Steps</h3>
                        <ol className="list-decimal list-inside space-y-3 text-slate-300">
                            {recipe.steps.map((step, index) => (
                                <li key={index}>{step}</li>
                            ))}
                        </ol>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-emerald-400 mb-3">Chef's Tip</h3>
                        <div className="bg-slate-900 p-4 rounded-lg border border-slate-600">
                            <p className="text-slate-300">{recipe.tip}</p>
                        </div>
                    </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SavedRecipesList;