import React from 'react';
import { CheckCircle, Circle, BarChart3, Clock } from 'lucide-react';

const TaskProgress: React.FC = () => {
  const tasks = [
    { id: 1, name: 'Morning meditation', completed: true, category: 'Mindfulness' },
    { id: 2, name: '30min workout', completed: true, category: 'Exercise' },
    { id: 3, name: 'Read wellness article', completed: true, category: 'Learning' },
    { id: 4, name: 'Mood check-in', completed: true, category: 'Mental Health' },
    { id: 5, name: 'Evening reflection', completed: false, category: 'Mindfulness' },
    { id: 6, name: 'Hydration tracking', completed: false, category: 'Health' },
    { id: 7, name: 'Sleep schedule', completed: false, category: 'Health' },
  ];

  const completedTasks = tasks.filter(task => task.completed).length;
  const pendingTasks = tasks.length - completedTasks;
  const completionRate = (completedTasks / tasks.length) * 100;

  const categories = [...new Set(tasks.map(task => task.category))];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-teal-100">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-gray-900">Daily Tasks</h3>
        <BarChart3 className="h-6 w-6 text-teal-500" />
      </div>

      {/* Progress Overview */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center">
          <div className="text-2xl font-bold text-teal-600">{completedTasks}</div>
          <div className="text-sm text-gray-600">Completed</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-orange-500">{pendingTasks}</div>
          <div className="text-sm text-gray-600">Pending</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-green-600">{Math.round(completionRate)}%</div>
          <div className="text-sm text-gray-600">Complete</div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-gray-600">Today's Progress</span>
          <span className="text-teal-600 font-medium">{completedTasks}/{tasks.length}</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-teal-400 to-teal-500 rounded-full transition-all duration-700 ease-out"
            style={{ width: `${completionRate}%` }}
          />
        </div>
      </div>

      {/* Task List */}
      <div className="space-y-3">
        <h4 className="font-medium text-gray-900 flex items-center">
          <Clock className="h-4 w-4 mr-2 text-teal-500" />
          Task Breakdown
        </h4>
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {tasks.map((task) => (
            <div
              key={task.id}
              className={`flex items-center space-x-3 p-3 rounded-lg transition-all duration-200 hover:shadow-md ${
                task.completed
                  ? 'bg-green-50 border border-green-200'
                  : 'bg-orange-50 border border-orange-200'
              }`}
            >
              {task.completed ? (
                <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
              ) : (
                <Circle className="h-5 w-5 text-orange-500 flex-shrink-0" />
              )}
              <div className="flex-1">
                <div className={`font-medium ${task.completed ? 'text-green-800 line-through' : 'text-orange-800'}`}>
                  {task.name}
                </div>
                <div className={`text-xs ${task.completed ? 'text-green-600' : 'text-orange-600'}`}>
                  {task.category}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div className="mt-6 p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl">
        <div className="text-sm text-gray-700">
          <strong>{completedTasks} tasks completed</strong> • {pendingTasks} remaining
        </div>
        {completionRate >= 80 && (
          <div className="text-sm text-teal-600 font-medium mt-1">
            🎉 Excellent progress today!
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskProgress;