
import React, { useState } from 'react';
import { DIETARY_GOALS } from '../constants';
import { DietaryGoal } from '../types';

interface InputFormProps {
  onSubmit: (ingredients: string, goal: DietaryGoal) => void;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading }) => {
  const [ingredients, setIngredients] = useState('chicken breast, broccoli, quinoa, lemon, garlic');
  const [goal, setGoal] = useState<DietaryGoal>(DietaryGoal.NONE);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (ingredients.trim()) {
      onSubmit(ingredients, goal);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full bg-slate-800 p-6 sm:p-8 rounded-xl shadow-2xl border border-slate-700">
      <div className="space-y-6">
        <div>
          <label htmlFor="ingredients" className="block text-sm font-medium text-slate-300 mb-2">
            What ingredients do you have?
          </label>
          <textarea
            id="ingredients"
            name="ingredients"
            rows={4}
            className="w-full bg-slate-900 border border-slate-600 rounded-md p-3 text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
            placeholder="e.g., salmon, asparagus, sweet potato, olive oil"
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
            required
          />
          <p className="text-xs text-slate-500 mt-2">Separate ingredients with commas for best results.</p>
        </div>
        <div>
          <label htmlFor="goal" className="block text-sm font-medium text-slate-300 mb-2">
            What is your dietary goal? (Optional)
          </label>
          <select
            id="goal"
            name="goal"
            className="w-full bg-slate-900 border border-slate-600 rounded-md p-3 text-slate-100 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition"
            value={goal}
            onChange={(e) => setGoal(e.target.value as DietaryGoal)}
          >
            {DIETARY_GOALS.map((g) => (
              <option key={g.value} value={g.value}>{g.label}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="mt-8">
        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex justify-center items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-emerald-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? 'Generating...' : 'Visualize Meal'}
        </button>
      </div>
    </form>
  );
};

export default InputForm;
