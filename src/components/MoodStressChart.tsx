import React from 'react';
import { TrendingUp, Heart, Brain } from 'lucide-react';

const MoodStressChart: React.FC = () => {
  const weeklyData = [
    { day: 'Mon', mood: 4, stress: 3 },
    { day: 'Tue', mood: 3, stress: 4 },
    { day: 'Wed', mood: 4, stress: 2 },
    { day: 'Thu', mood: 5, stress: 2 },
    { day: 'Fri', mood: 3, stress: 4 },
    { day: 'Sat', mood: 5, stress: 1 },
    { day: 'Sun', mood: 4, stress: 2 },
  ];

  const maxValue = 5;

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-teal-100">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-gray-900">Mood & Stress Tracking</h3>
        <TrendingUp className="h-6 w-6 text-teal-500" />
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-green-50 rounded-xl p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Heart className="h-5 w-5 text-green-600" />
            <span className="text-sm font-medium text-green-800">Avg Mood</span>
          </div>
          <div className="text-2xl font-bold text-green-700">
            {(weeklyData.reduce((sum, day) => sum + day.mood, 0) / weeklyData.length).toFixed(1)}
          </div>
          <div className="text-sm text-green-600">out of 5</div>
        </div>

        <div className="bg-blue-50 rounded-xl p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Brain className="h-5 w-5 text-blue-600" />
            <span className="text-sm font-medium text-blue-800">Avg Stress</span>
          </div>
          <div className="text-2xl font-bold text-blue-700">
            {(weeklyData.reduce((sum, day) => sum + day.stress, 0) / weeklyData.length).toFixed(1)}
          </div>
          <div className="text-sm text-blue-600">out of 5</div>
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="font-medium text-gray-900">Weekly Trends</h4>
        
        <div className="relative">
          {/* Chart Grid */}
          <div className="grid grid-cols-7 gap-2 mb-2">
            {weeklyData.map((day, index) => (
              <div key={day.day} className="text-center">
                <div className="text-xs font-medium text-gray-600 mb-2">{day.day}</div>
                
                {/* Mood Bar */}
                <div className="mb-2">
                  <div className="h-20 bg-gray-100 rounded-lg flex items-end p-1">
                    <div
                      className="w-full bg-gradient-to-t from-green-400 to-green-500 rounded transition-all duration-700 hover:scale-105"
                      style={{
                        height: `${(day.mood / maxValue) * 100}%`,
                        animationDelay: `${index * 100}ms`,
                      }}
                    />
                  </div>
                  <div className="text-xs text-green-600 font-medium">M: {day.mood}</div>
                </div>

                {/* Stress Bar */}
                <div>
                  <div className="h-20 bg-gray-100 rounded-lg flex items-end p-1">
                    <div
                      className="w-full bg-gradient-to-t from-blue-400 to-blue-500 rounded transition-all duration-700 hover:scale-105"
                      style={{
                        height: `${(day.stress / maxValue) * 100}%`,
                        animationDelay: `${index * 100 + 50}ms`,
                      }}
                    />
                  </div>
                  <div className="text-xs text-blue-600 font-medium">S: {day.stress}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="flex justify-center space-x-6 mt-4 pt-4 border-t border-gray-200">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-gradient-to-r from-green-400 to-green-500 rounded"></div>
              <span className="text-sm text-gray-600">Mood Level</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-gradient-to-r from-blue-400 to-blue-500 rounded"></div>
              <span className="text-sm text-gray-600">Stress Level</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 p-4 bg-gradient-to-r from-teal-50 to-teal-100 rounded-xl">
        <div className="text-sm text-teal-800">
          <strong>Insight:</strong> Your mood has been generally positive this week! Consider maintaining stress management techniques.
        </div>
      </div>
    </div>
  );
};

export default MoodStressChart;