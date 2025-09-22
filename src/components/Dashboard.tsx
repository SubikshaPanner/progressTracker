import React, { useState, useEffect } from 'react';
import MoodTracker from './MoodTracker';
import ExerciseTracker from './ExerciseTracker';
import MindfulnessTracker from './MindfulnessTracker';
import VideoTimeTracker from './VideoTimeTracker';
import ExerciseProgress from './ExerciseProgress';
import TaskProgress from './TaskProgress';
import { Calendar, Clock } from 'lucide-react';

const Dashboard: React.FC = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-teal-500 to-teal-600 rounded-2xl p-8 text-white shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-2">Good day! 👋</h2>
            <p className="text-teal-100 text-lg">How are you feeling today?</p>
          </div>
          <div className="mt-4 md:mt-0 text-right">
            <div className="flex items-center justify-end space-x-2 text-teal-100 mb-1">
              <Calendar className="h-5 w-5" />
              <span className="text-lg">{formatDate(currentTime)}</span>
            </div>
            <div className="flex items-center justify-end space-x-2">
              <Clock className="h-5 w-5" />
              <span className="text-2xl font-mono">{formatTime(currentTime)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Daily Trackers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MoodTracker />
        <ExerciseTracker />
        <MindfulnessTracker />
        <VideoTimeTracker />
      </div>

      {/* Progress Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <ExerciseProgress />
        <TaskProgress />
      </div>
    </div>
  );
};

export default Dashboard;