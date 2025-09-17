import React, { useState, useEffect } from 'react';
import type { RecipeResult } from '../types';

interface ResultDisplayProps {
  result: RecipeResult;
  imageUrl: string;
  onSave: () => void;
}

const NutritionCard: React.FC<{ label: string; value: string | number; unit: string; icon: JSX.Element; }> = ({ label, value, unit, icon }) => (
    <div className="flex flex-col items-center justify-center bg-slate-800 p-4 rounded-lg text-center">
        <div className="text-emerald-400 mb-2">{icon}</div>
        <span className="text-xl font-bold text-white">{value}</span>
        <span className="text-xs text-slate-400">{label} ({unit})</span>
    </div>
);

const ResultDisplay: React.FC<ResultDisplayProps> = ({ result, imageUrl, onSave }) => {
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    setIsSaved(false);
  }, [result]);

  const handleSave = () => {
    onSave();
    setIsSaved(true);
  };
  
  return (
    <div className="w-full bg-slate-800 rounded-xl shadow-2xl border border-slate-700 overflow-hidden animate-fade-in">
        <img src={imageUrl} alt={result.recipeName} className="w-full h-64 object-cover"/>
        <div className="p-6 sm:p-8">
            <div className="flex justify-between items-start mb-4">
                <h2 className="text-3xl font-bold text-white mr-4">{result.recipeName}</h2>
                <button
                  onClick={handleSave}
                  disabled={isSaved}
                  className="px-4 py-2 text-sm font-semibold rounded-md transition-colors disabled:cursor-not-allowed bg-emerald-600 text-white hover:bg-emerald-700 disabled:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-emerald-500 flex-shrink-0"
                >
                  {isSaved ? 'Saved!' : 'Save Recipe'}
                </button>
            </div>

            <div className="mb-6">
                <h3 className="text-xl font-semibold text-emerald-400 mb-3">Nutrition Facts</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <NutritionCard label="Calories" value={result.nutrition.calories} unit="kcal" icon={<CalorieIcon />} />
                    <NutritionCard label="Protein" value={result.nutrition.protein} unit="g" icon={<ProteinIcon />} />
                    <NutritionCard label="Carbs" value={result.nutrition.carbs} unit="g" icon={<CarbsIcon />} />
                    <NutritionCard label="Fats" value={result.nutrition.fats} unit="g" icon={<FatsIcon />} />
                </div>
            </div>

            <div className="mb-8">
                <h3 className="text-xl font-semibold text-emerald-400 mb-3">Ingredients</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-slate-300 list-disc list-inside">
                    {result.ingredients.map((ingredient, index) => (
                        <li key={index}>
                           {ingredient.name} - <span className="text-slate-400">{ingredient.quantity} {ingredient.unit}</span>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <h3 className="text-xl font-semibold text-emerald-400 mb-3">Recipe Steps</h3>
                    <ol className="list-decimal list-inside space-y-3 text-slate-300">
                        {result.steps.map((step, index) => (
                            <li key={index}>{step}</li>
                        ))}
                    </ol>
                </div>
                <div>
                    <h3 className="text-xl font-semibold text-emerald-400 mb-3">Chef's Tip</h3>
                    <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700">
                        <p className="text-slate-300">{result.tip}</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};

const CalorieIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);
const ProteinIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
);
const CarbsIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7.014A8.003 8.003 0 0112 3c1.398 0 2.743.57 3.714 1.543C18.5 6.5 19 9 19 10c2-1 2.657-1.343 2.657-1.343a8 8 0 01-4.001 10.001z" />
    </svg>
);
const FatsIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);


export default ResultDisplay;