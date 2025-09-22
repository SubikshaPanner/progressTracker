import React from 'react';
import MoodStressChart from './MoodStressChart';
import LearningProgress from './LearningProgress';
import CounselorReport from './CounselorReport';
import WeeklyOverview from './WeeklyOverview';

const ProgressTracker: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-teal-500 to-teal-600 rounded-2xl p-8 text-white shadow-xl">
        <h2 className="text-3xl font-bold mb-2">Progress Tracker 📊</h2>
        <p className="text-teal-100 text-lg">Your wellness journey insights and analytics</p>
      </div>

      <WeeklyOverview />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <MoodStressChart />
        <LearningProgress />
      </div>

      <CounselorReport />
    </div>
  );
};

export default ProgressTracker;