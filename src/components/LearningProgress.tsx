import React from 'react';
import { BookOpen, Award, Target, CheckCircle } from 'lucide-react';

const LearningProgress: React.FC = () => {
  const resources = [
    { name: 'Mindfulness Basics', progress: 100, category: 'Meditation', completed: true },
    { name: 'Stress Management', progress: 85, category: 'Mental Health', completed: false },
    { name: 'Exercise Science', progress: 60, category: 'Fitness', completed: false },
    { name: 'Sleep Hygiene', progress: 45, category: 'Health', completed: false },
    { name: 'Nutrition Guide', progress: 30, category: 'Wellness', completed: false },
    { name: 'Emotional Intelligence', progress: 15, category: 'Mental Health', completed: false },
  ];

  const totalProgress = resources.reduce((sum, resource) => sum + resource.progress, 0) / resources.length;
  const completedResources = resources.filter(r => r.completed).length;

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-teal-100">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-gray-900">Learning Progress</h3>
        <BookOpen className="h-6 w-6 text-teal-500" />
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-purple-50 rounded-xl p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Target className="h-5 w-5 text-purple-600" />
            <span className="text-sm font-medium text-purple-800">Overall Progress</span>
          </div>
          <div className="text-2xl font-bold text-purple-700">{Math.round(totalProgress)}%</div>
          <div className="text-sm text-purple-600">average completion</div>
        </div>

        <div className="bg-indigo-50 rounded-xl p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Award className="h-5 w-5 text-indigo-600" />
            <span className="text-sm font-medium text-indigo-800">Completed</span>
          </div>
          <div className="text-2xl font-bold text-indigo-700">{completedResources}</div>
          <div className="text-sm text-indigo-600">out of {resources.length}</div>
        </div>
      </div>

      <div className="space-y-3">
        <h4 className="font-medium text-gray-900">Resource Progress</h4>
        <div className="space-y-3 max-h-80 overflow-y-auto">
          {resources.map((resource, index) => (
            <div
              key={resource.name}
              className="p-4 rounded-xl border hover:shadow-md transition-all duration-200"
              style={{
                animationDelay: `${index * 100}ms`,
                animation: 'slideInFromRight 0.5s ease-out'
              }}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  {resource.completed ? (
                    <CheckCircle className="h-5 w-5 text-green-500" />
                  ) : (
                    <div className="h-5 w-5 border-2 border-gray-300 rounded-full" />
                  )}
                  <div>
                    <div className="font-medium text-gray-900">{resource.name}</div>
                    <div className="text-sm text-gray-500">{resource.category}</div>
                  </div>
                </div>
                <div className={`text-sm font-bold ${resource.completed ? 'text-green-600' : 'text-teal-600'}`}>
                  {resource.progress}%
                </div>
              </div>
              
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-700 ease-out ${
                    resource.completed
                      ? 'bg-gradient-to-r from-green-400 to-green-500'
                      : 'bg-gradient-to-r from-teal-400 to-teal-500'
                  }`}
                  style={{
                    width: `${resource.progress}%`,
                    animationDelay: `${index * 150 + 300}ms`
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl">
        <div className="text-sm text-indigo-800">
          <strong>Next Goal:</strong> Complete "Stress Management" to unlock advanced techniques! 🎯
        </div>
      </div>
    </div>
  );
};

export default LearningProgress;