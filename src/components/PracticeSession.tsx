import React, { useState, useMemo } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import { phonemes, type WordPosition } from '../data/phonemes';

interface PracticeSessionProps {
  selectedPhonemeIds: string[];
  selectedPositions: WordPosition[];
  onEndPractice: () => void;
}

const PracticeSession: React.FC<PracticeSessionProps> = ({
  selectedPhonemeIds,
  selectedPositions,
  onEndPractice,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showWord, setShowWord] = useState(false);

  // Filter words based on selected phonemes and positions
  const practiceWords = useMemo(() => {
    const words: { word: string; position: WordPosition; phonemeName: string }[] = [];

    selectedPhonemeIds.forEach((id) => {
      const phonemeData = phonemes.find((p) => p.id === id);
      if (phonemeData) {
        phonemeData.words.forEach((wordObj) => {
          if (selectedPositions.includes(wordObj.position)) {
            words.push({
              ...wordObj,
              phonemeName: phonemeData.name,
            });
          }
        });
      }
    });

    return words;
  }, [selectedPhonemeIds, selectedPositions]);

  // Shuffle the words in a separate state, or shuffle once on mount
  // Alternatively, just use the raw list without shuffling to keep the component pure

  const handleNext = () => {
    if (currentIndex < practiceWords.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setShowWord(false);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      setShowWord(false);
    }
  };

  if (practiceWords.length === 0) {
    return (
      <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-lg mt-10 text-center">
        <h2 className="text-2xl font-bold text-red-600 mb-4">No words found</h2>
        <p className="mb-6 text-gray-600">Please adjust your selection in the dashboard.</p>
        <button
          onClick={onEndPractice}
          className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 flex items-center justify-center mx-auto"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Dashboard
        </button>
      </div>
    );
  }

  const currentWord = practiceWords[currentIndex];
  const isFinished = currentIndex === practiceWords.length - 1 && showWord;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-lg mt-10 min-h-[500px] flex flex-col relative text-gray-800">
      <button
        onClick={onEndPractice}
        className="absolute top-6 left-6 text-gray-500 hover:text-indigo-600 flex items-center transition-colors"
      >
        <ArrowLeft className="w-5 h-5 mr-1" />
        Exit
      </button>

      <div className="flex-1 flex flex-col items-center justify-center mt-12">
        <div className="mb-4 flex gap-3 text-sm font-medium text-gray-500">
          <span className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full">
            {currentWord.phonemeName}
          </span>
          <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full capitalize">
            {currentWord.position} position
          </span>
        </div>

        <div
          className="w-full max-w-lg aspect-video bg-gray-50 border-4 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all hover:bg-gray-100 hover:border-indigo-300 group"
          onClick={() => setShowWord(true)}
        >
          {showWord ? (
            <h1 className="text-6xl md:text-8xl font-bold text-indigo-900 tracking-tight transition-all">
              {currentWord.word}
            </h1>
          ) : (
            <div className="text-center">
              <span className="text-6xl block mb-4">👀</span>
              <p className="text-xl text-gray-500 group-hover:text-indigo-500 font-medium">Click to reveal word</p>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between w-full max-w-lg mt-12">
          <button
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            className={`p-4 rounded-full flex items-center justify-center transition-colors ${
              currentIndex === 0
                ? 'text-gray-300 cursor-not-allowed bg-gray-50'
                : 'text-indigo-600 bg-indigo-50 hover:bg-indigo-100'
            }`}
          >
            <ChevronLeft className="w-8 h-8" />
          </button>

          <div className="text-lg font-medium text-gray-500">
            {currentIndex + 1} / {practiceWords.length}
          </div>

          <button
            onClick={handleNext}
            disabled={currentIndex === practiceWords.length - 1}
            className={`p-4 rounded-full flex items-center justify-center transition-colors ${
              currentIndex === practiceWords.length - 1
                ? 'text-gray-300 cursor-not-allowed bg-gray-50'
                : 'text-indigo-600 bg-indigo-50 hover:bg-indigo-100'
            }`}
          >
            <ChevronRight className="w-8 h-8" />
          </button>
        </div>

        {isFinished && (
          <div className="mt-8 flex flex-col items-center animate-bounce">
            <CheckCircle2 className="w-12 h-12 text-green-500 mb-2" />
            <p className="text-xl font-bold text-green-600">Great Job! You finished the practice.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PracticeSession;
