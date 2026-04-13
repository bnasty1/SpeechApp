import React, { useState } from 'react';
import { phonemes, type WordPosition } from '../data/phonemes';

interface TeacherDashboardProps {
  onStartPractice: (selectedPhonemeIds: string[], selectedPositions: WordPosition[]) => void;
}

const TeacherDashboard: React.FC<TeacherDashboardProps> = ({ onStartPractice }) => {
  const [selectedPhonemes, setSelectedPhonemes] = useState<string[]>([]);
  const [selectedPositions, setSelectedPositions] = useState<WordPosition[]>(['initial', 'medial', 'final']);

  const handlePhonemeToggle = (id: string) => {
    setSelectedPhonemes((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const handlePositionToggle = (position: WordPosition) => {
    setSelectedPositions((prev) =>
      prev.includes(position) ? prev.filter((p) => p !== position) : [...prev, position]
    );
  };

  const handleStart = () => {
    if (selectedPhonemes.length > 0 && selectedPositions.length > 0) {
      onStartPractice(selectedPhonemes, selectedPositions);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-lg mt-10 text-left text-gray-800">
      <h2 className="text-3xl font-bold mb-6 text-indigo-700 text-center">Teacher Dashboard</h2>

      <div className="mb-8">
        <h3 className="text-xl font-semibold mb-4 border-b pb-2">1. Select Phonemes to Practice</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {phonemes.map((phoneme) => (
            <button
              key={phoneme.id}
              onClick={() => handlePhonemeToggle(phoneme.id)}
              className={`p-4 rounded-lg border-2 transition-all duration-200 text-lg font-medium flex items-center justify-center ${
                selectedPhonemes.includes(phoneme.id)
                  ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                  : 'border-gray-200 hover:border-indigo-300 hover:bg-gray-50'
              }`}
            >
              {phoneme.name}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-xl font-semibold mb-4 border-b pb-2">2. Select Word Positions</h3>
        <div className="flex flex-wrap gap-4">
          {(['initial', 'medial', 'final'] as WordPosition[]).map((position) => (
            <button
              key={position}
              onClick={() => handlePositionToggle(position)}
              className={`px-6 py-3 rounded-full border-2 transition-all duration-200 capitalize font-medium ${
                selectedPositions.includes(position)
                  ? 'border-green-500 bg-green-50 text-green-700'
                  : 'border-gray-200 hover:border-green-300 hover:bg-gray-50'
              }`}
            >
              {position}
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-center mt-10">
        <button
          onClick={handleStart}
          disabled={selectedPhonemes.length === 0 || selectedPositions.length === 0}
          className={`px-8 py-4 rounded-lg text-xl font-bold text-white transition-all duration-200 shadow-md ${
            selectedPhonemes.length > 0 && selectedPositions.length > 0
              ? 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-lg transform hover:-translate-y-1'
              : 'bg-gray-400 cursor-not-allowed'
          }`}
        >
          Start Practice Session
        </button>
      </div>

      {selectedPhonemes.length === 0 && (
        <p className="text-center text-red-500 mt-4">Please select at least one phoneme to begin.</p>
      )}
      {selectedPositions.length === 0 && (
        <p className="text-center text-red-500 mt-2">Please select at least one word position.</p>
      )}
    </div>
  );
};

export default TeacherDashboard;
