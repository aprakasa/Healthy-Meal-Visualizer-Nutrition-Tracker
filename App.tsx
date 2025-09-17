import React, { useState, useCallback, useEffect } from 'react';
import InputForm from './components/InputForm';
import ResultDisplay from './components/ResultDisplay';
import Loader from './components/Loader';
import SavedRecipesList from './components/SavedRecipesList';
import { generateMealPlan, generateFoodImage } from './services/geminiService';
import type { DietaryGoal, RecipeResult, SavedRecipe } from './types';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [recipeResult, setRecipeResult] = useState<RecipeResult | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [lastIngredients, setLastIngredients] = useState<string>('');
  
  const [savedRecipes, setSavedRecipes] = useState<SavedRecipe[]>([]);
  const [view, setView] = useState<'generator' | 'saved'>('generator');

  useEffect(() => {
    try {
      const storedRecipes = localStorage.getItem('savedRecipes');
      if (storedRecipes) {
        setSavedRecipes(JSON.parse(storedRecipes));
      }
    } catch (e) {
      console.error("Failed to parse saved recipes from localStorage", e);
      setSavedRecipes([]);
    }
  }, []);

  const handleGenerate = useCallback(async (ingredients: string, goal: DietaryGoal) => {
    setIsLoading(true);
    setError(null);
    setRecipeResult(null);
    setGeneratedImage(null);
    setLastIngredients(ingredients);

    try {
      setLoadingStep('Crafting your recipe...');
      const mealPlan = await generateMealPlan(ingredients, goal);
      setRecipeResult(mealPlan);

      setLoadingStep('Visualizing your meal...');
      const imageUrl = await generateFoodImage(mealPlan.imagePrompt);
      setGeneratedImage(imageUrl);

    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred.");
      }
    } finally {
      setIsLoading(false);
      setLoadingStep('');
    }
  }, []);
  
  const handleSaveRecipe = useCallback(() => {
    if (!recipeResult || !lastIngredients) return;

    const isAlreadySaved = savedRecipes.some(
      (r) => r.recipeName === recipeResult.recipeName && r.userInputIngredients === lastIngredients
    );
    if (isAlreadySaved) return;

    const newSavedRecipe: SavedRecipe = {
      id: Date.now().toString(),
      recipeName: recipeResult.recipeName,
      ingredients: recipeResult.ingredients,
      userInputIngredients: lastIngredients,
      nutrition: recipeResult.nutrition,
      steps: recipeResult.steps,
      tip: recipeResult.tip,
    };
    const updatedRecipes = [...savedRecipes, newSavedRecipe];
    setSavedRecipes(updatedRecipes);
    localStorage.setItem('savedRecipes', JSON.stringify(updatedRecipes));
  }, [recipeResult, lastIngredients, savedRecipes]);
  
  const handleClearRecipes = useCallback(() => {
    setSavedRecipes([]);
    localStorage.removeItem('savedRecipes');
  }, []);

  const renderContent = () => {
    if (isLoading) {
      return <Loader message={loadingStep} />;
    }
    if (error) {
      return (
        <div className="text-center p-8 bg-red-900/20 border border-red-500 rounded-lg animate-fade-in">
          <h3 className="text-xl font-semibold text-red-400">An Error Occurred</h3>
          <p className="text-red-300 mt-2">{error}</p>
        </div>
      );
    }
    if (recipeResult && generatedImage) {
      return <ResultDisplay result={recipeResult} imageUrl={generatedImage} onSave={handleSaveRecipe} />;
    }
    return (
        <div className="text-center p-8 bg-slate-800/50 rounded-lg">
          <h3 className="text-xl font-semibold text-slate-200">Welcome!</h3>
          <p className="text-slate-400 mt-2">Enter your ingredients above to get started.</p>
        </div>
    );
  };

  return (
    <main className="min-h-screen bg-slate-900 text-slate-100 font-sans p-4 sm:p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="text-center">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-500">
                Healthy Meal Visualizer
            </h1>
            <p className="mt-2 text-lg text-slate-400">
                Turn your ingredients into a delicious, healthy meal plan.
            </p>
             <nav className="mt-6">
              <button 
                onClick={() => setView(view === 'generator' ? 'saved' : 'generator')}
                className="px-5 py-2 text-sm font-semibold rounded-md transition-colors bg-slate-700 text-slate-200 hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-slate-500"
              >
                {view === 'generator' ? `View Saved Recipes (${savedRecipes.length})` : '← Back to Generator'}
              </button>
            </nav>
        </header>

        {view === 'generator' ? (
          <>
            <InputForm onSubmit={handleGenerate} isLoading={isLoading} />
            <div className="mt-8">
              {renderContent()}
            </div>
          </>
        ) : (
          <SavedRecipesList recipes={savedRecipes} onClear={handleClearRecipes} />
        )}
      </div>
    </main>
  );
};

export default App;