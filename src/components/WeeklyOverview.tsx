import React from 'react';
import { Calendar, TrendingUp, Target, Award } from 'lucide-react';

const WeeklyOverview: React.FC = () => {
  const weeklyStats = {
    exerciseMinutes: 320,
    meditationSessions: 5,
    moodAverage: 4.2,
    completedTasks: 24,
    totalTasks: 28,
    screenTimeHours: 18,
  };

  const achievements = [
    { name: 'Mindful Week', description: '7 days of meditation', earned: true },
    { name: 'Exercise Streak', description: '5+ workouts this week', earned: true },
    { name: 'Mood Master', description: 'Stable mood tracking', earned: false },
    { name: 'Task Champion', description: '90% task completion', earned: true },
  ];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-teal-100">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-gray-900">Weekly Overview</h3>
        <Calendar className="h-6 w-6 text-teal-500" />
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-teal-50 rounded-xl p-4 text-center">
          <TrendingUp className="h-6 w-6 text-teal-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-teal-700">{weeklyStats.exerciseMinutes}</div>
          <div className="text-sm text-teal-600">Exercise Minutes</div>
        </div>

        <div className="bg-purple-50 rounded-xl p-4 text-center">
          <Target className="h-6 w-6 text-purple-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-purple-700">{weeklyStats.meditationSessions}</div>
          <div className="text-sm text-purple-600">Meditation Sessions</div>
        </div>

        <div className="bg-green-50 rounded-xl p-4 text-center">
          <Award className="h-6 w-6 text-green-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-green-700">{weeklyStats.moodAverage}</div>
          <div className="text-sm text-green-600">Avg Mood Score</div>
        </div>

        <div className="bg-blue-50 rounded-xl p-4 text-center">
          <Calendar className="h-6 w-6 text-blue-600 mx-auto mb-2" />
          <div className="text-2xl font-bold text-blue-700">
            {Math.round((weeklyStats.completedTasks / weeklyStats.totalTasks) * 100)}%
          </div>
          <div className="text-sm text-blue-600">Task Completion</div>
        </div>
      </div>

      {/* Achievements */}
      <div className="space-y-4">
        <h4 className="font-medium text-gray-900 flex items-center">
          <Award className="h-5 w-5 mr-2 text-teal-500" />
          Weekly Achievements
        </h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {achievements.map((achievement, index) => (
            <div
              key={achievement.name}
              className={`p-4 rounded-xl border transition-all duration-300 hover:scale-105 ${
                achievement.earned
                  ? 'bg-gradient-to-r from-teal-50 to-teal-100 border-teal-200'
                  : 'bg-gray-50 border-gray-200'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    achievement.earned
                      ? 'bg-teal-500'
                      : 'bg-gray-300'
                  }`}
                >
                  <Award className={`h-4 w-4 ${achievement.earned ? 'text-white' : 'text-gray-500'}`} />
                </div>
                <div>
                  <div className={`font-medium ${achievement.earned ? 'text-teal-700' : 'text-gray-600'}`}>
                    {achievement.name}
                  </div>
                  <div className={`text-sm ${achievement.earned ? 'text-teal-600' : 'text-gray-500'}`}>
                    {achievement.description}
                  </div>
                </div>
                {achievement.earned && (
                  <div className="ml-auto text-teal-500 animate-pulse">✨</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WeeklyOverview;