import React, { useState } from 'react';
import { Video, Plus, Minus, Clock } from 'lucide-react';

const VideoTimeTracker: React.FC = () => {
  const [videoTime, setVideoTime] = useState(0);
  const recommendedLimit = 120; // minutes

  const adjustTime = (amount: number) => {
    setVideoTime(prev => Math.max(0, prev + amount));
  };

  const isOverLimit = videoTime > recommendedLimit;
  const progressPercentage = (videoTime / recommendedLimit) * 100;

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-teal-100">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Video Time</h3>
        <Video className="h-6 w-6 text-teal-500" />
      </div>

      <div className="space-y-4">
        <div className="text-center">
          <div className={`text-3xl font-bold mb-1 ${isOverLimit ? 'text-red-500' : 'text-teal-600'}`}>
            {videoTime}
          </div>
          <div className="text-sm text-gray-600">minutes today</div>
        </div>

        <div className="flex items-center justify-center space-x-4">
          <button
            onClick={() => adjustTime(-10)}
            className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors duration-200"
          >
            <Minus className="h-4 w-4 text-gray-600" />
          </button>
          <button
            onClick={() => adjustTime(10)}
            className="p-2 rounded-full bg-teal-500 hover:bg-teal-600 transition-colors duration-200"
          >
            <Plus className="h-4 w-4 text-white" />
          </button>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm items-center">
            <span className="text-gray-600 flex items-center">
              <Clock className="h-3 w-3 mr-1" />
              Limit: {recommendedLimit}min
            </span>
            {isOverLimit && (
              <span className="text-red-500 font-medium text-xs">Over limit!</span>
            )}
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ease-out ${
                isOverLimit
                  ? 'bg-gradient-to-r from-red-400 to-red-500'
                  : 'bg-gradient-to-r from-teal-400 to-teal-500'
              }`}
              style={{ width: `${Math.min(progressPercentage, 100)}%` }}
            />
          </div>
        </div>

        {isOverLimit && (
          <div className="p-3 bg-red-50 rounded-lg text-center">
            <p className="text-sm text-red-700">Consider taking a break! 👀</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default VideoTimeTracker;