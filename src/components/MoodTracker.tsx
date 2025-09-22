import React, { useState } from 'react';
import { Heart, Smile, Meh, Frown, Angry } from 'lucide-react';

const MoodTracker: React.FC = () => {
  const [selectedMood, setSelectedMood] = useState<number | null>(null);

  const moods = [
    { id: 1, emoji: '😢', icon: Frown, label: 'Sad', color: 'text-red-500' },
    { id: 2, emoji: '😐', icon: Meh, label: 'Okay', color: 'text-yellow-500' },
    { id: 3, emoji: '🙂', icon: Smile, label: 'Good', color: 'text-green-500' },
    { id: 4, emoji: '😊', icon: Heart, label: 'Great', color: 'text-teal-500' },
    { id: 5, emoji: '🤩', icon: Heart, label: 'Amazing', color: 'text-purple-500' },
  ];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-teal-100">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Today's Mood</h3>
        <Heart className="h-6 w-6 text-teal-500" />
      </div>
      
      <div className="space-y-4">
        <p className="text-sm text-gray-600">How are you feeling right now?</p>
        
        <div className="grid grid-cols-5 gap-2">
          {moods.map((mood) => (
            <button
              key={mood.id}
              onClick={() => setSelectedMood(mood.id)}
              className={`flex flex-col items-center p-3 rounded-xl transition-all duration-200 hover:scale-105 ${
                selectedMood === mood.id
                  ? 'bg-teal-100 border-2 border-teal-500 shadow-md'
                  : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
              }`}
            >
              <span className="text-2xl mb-1">{mood.emoji}</span>
              <span className={`text-xs font-medium ${selectedMood === mood.id ? 'text-teal-600' : 'text-gray-600'}`}>
                {mood.label}
              </span>
            </button>
          ))}
        </div>

        {selectedMood && (
          <div className="mt-4 p-3 bg-teal-50 rounded-lg animate-pulse">
            <p className="text-sm text-teal-700 font-medium">
              Mood logged for today! 🌟
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MoodTracker;