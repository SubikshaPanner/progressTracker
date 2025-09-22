import React, { useState } from 'react';
import { Activity, Plus, Minus } from 'lucide-react';

const ExerciseTracker: React.FC = () => {
  const [exerciseTime, setExerciseTime] = useState(0);
  const dailyGoal = 60; // minutes

  const adjustTime = (amount: number) => {
    setExerciseTime(prev => Math.max(0, prev + amount));
  };

  const progressPercentage = Math.min((exerciseTime / dailyGoal) * 100, 100);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-teal-100">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Exercise Time</h3>
        <Activity className="h-6 w-6 text-teal-500" />
      </div>

      <div className="space-y-4">
        <div className="text-center">
          <div className="text-3xl font-bold text-teal-600 mb-1">{exerciseTime}</div>
          <div className="text-sm text-gray-600">minutes today</div>
        </div>

        <div className="flex items-center justify-center space-x-4">
          <button
            onClick={() => adjustTime(-5)}
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors duration-200"
          >
            <Minus className="h-4 w-4 text-gray-600" />
          </button>
          <button
            onClick={() => adjustTime(5)}
            className="p-2 rounded-full bg-teal-500 hover:bg-teal-600 transition-colors duration-200"
          >
            <Plus className="h-4 w-4 text-white" />
          </button>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Goal: {dailyGoal}min</span>
            <span className="text-teal-600 font-medium">{Math.round(progressPercentage)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-teal-400 to-teal-500 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExerciseTracker;