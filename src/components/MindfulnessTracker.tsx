import React, { useState, useEffect } from 'react';
import { Brain, Play, Pause, RotateCcw } from 'lucide-react';

const MindfulnessTracker: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [time, setTime] = useState(0);

  useEffect(() => {
    let intervalId: NodeJS.Timeout;
    if (isActive) {
      intervalId = setInterval(() => setTime(time => time + 1), 1000);
    }
    return () => clearInterval(intervalId);
  }, [isActive]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const reset = () => {
    setTime(0);
    setIsActive(false);
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-teal-100">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Mindfulness</h3>
        <Brain className="h-6 w-6 text-teal-500" />
      </div>

      <div className="space-y-4">
        <div className="text-center">
          <div className="text-3xl font-mono font-bold text-teal-600 mb-1">
            {formatTime(time)}
          </div>
          <div className="text-sm text-gray-600">meditation time</div>
        </div>

        <div className="flex items-center justify-center space-x-3">
          <button
            onClick={() => setIsActive(!isActive)}
            className={`p-3 rounded-full transition-all duration-200 ${
              isActive
                ? 'bg-red-500 hover:bg-red-600'
                : 'bg-teal-500 hover:bg-teal-600'
            } shadow-lg hover:shadow-xl`}
          >
            {isActive ? (
              <Pause className="h-6 w-6 text-white" />
            ) : (
              <Play className="h-6 w-6 text-white" />
            )}
          </button>
          <button
            onClick={reset}
            className="p-3 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors duration-200"
          >
            <RotateCcw className="h-5 w-5 text-gray-600" />
          </button>
        </div>

        {time > 0 && (
          <div className="p-3 bg-teal-50 rounded-lg text-center">
            <p className="text-sm text-teal-700">
              Great mindfulness practice! 🧘‍♀️
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MindfulnessTracker;