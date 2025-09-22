import React from 'react';
import { TrendingUp, Target, Calendar, Award } from 'lucide-react';

const ExerciseProgress: React.FC = () => {
  const weeklyData = [
    { day: 'Mon', minutes: 45, completed: true },
    { day: 'Tue', minutes: 60, completed: true },
    { day: 'Wed', minutes: 30, completed: true },
    { day: 'Thu', minutes: 75, completed: true },
    { day: 'Fri', minutes: 20, completed: false },
    { day: 'Sat', minutes: 90, completed: true },
    { day: 'Sun', minutes: 0, completed: false },
  ];

  const weeklyGoal = 300; // minutes
  const totalMinutes = weeklyData.reduce((sum, day) => sum + day.minutes, 0);
  const completedDays = weeklyData.filter(day => day.completed).length;

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-teal-100">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-gray-900">Exercise Progress</h3>
        <TrendingUp className="h-6 w-6 text-teal-500" />
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-teal-50 rounded-xl p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Target className="h-5 w-5 text-teal-600" />
            <span className="text-sm font-medium text-teal-800">Weekly Goal</span>
          </div>
          <div className="text-2xl font-bold text-teal-700">{totalMinutes}min</div>
          <div className="text-sm text-teal-600">of {weeklyGoal}min</div>
        </div>

        <div className="bg-green-50 rounded-xl p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Calendar className="h-5 w-5 text-green-600" />
            <span className="text-sm font-medium text-green-800">Days Active</span>
          </div>
          <div className="text-2xl font-bold text-green-700">{completedDays}</div>
          <div className="text-sm text-green-600">out of 7 days</div>
        </div>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium text-gray-900 flex items-center">
          <Award className="h-4 w-4 mr-2 text-teal-500" />
          Weekly Activity
        </h4>
        <div className="grid grid-cols-7 gap-2">
          {weeklyData.map((day, index) => (
            <div key={day.day} className="text-center">
              <div className="text-xs font-medium text-gray-600 mb-2">{day.day}</div>
              <div
                className={`h-16 rounded-lg flex items-end justify-center transition-all duration-300 hover:scale-105 ${
                  day.completed ? 'bg-gradient-to-t from-teal-500 to-teal-400' : 'bg-gray-200'
                }`}
              >
                <div
                  className="w-full bg-white bg-opacity-20 rounded-t-lg transition-all duration-500"
                  style={{
                    height: `${Math.max((day.minutes / 90) * 100, 10)}%`,
                  }}
                />
              </div>
              <div className="text-xs mt-2 font-medium text-gray-700">{day.minutes}m</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 p-4 bg-gradient-to-r from-teal-500 to-teal-600 rounded-xl text-white">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm opacity-90">Progress this week</div>
            <div className="text-2xl font-bold">{Math.round((totalMinutes / weeklyGoal) * 100)}%</div>
          </div>
          <Award className="h-8 w-8 opacity-80" />
        </div>
      </div>
    </div>
  );
};

export default ExerciseProgress;