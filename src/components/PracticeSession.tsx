import React, { useState, useMemo } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, CheckCircle2, Volume2 } from 'lucide-react';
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
  type ScoreType = 'correct' | 'approximate' | 'incorrect' | null;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [showWord, setShowWord] = useState(false);
  const [scores, setScores] = useState<Record<number, ScoreType>>({});

  // Filter words based on selected phonemes and positions
  const practiceWords = useMemo(() => {
    const words: { word: string; position: WordPosition; phonemeName: string; emoji?: string }[] = [];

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

  const handleScore = (score: ScoreType) => {
    setScores((prev) => ({ ...prev, [currentIndex]: score }));

    // Automatically go to next word if scored, unless it's the last word
    if (currentIndex < practiceWords.length - 1) {
      // Use standard navigation without delay to avoid rapid click issues
      setCurrentIndex((prev) => prev + 1);
      setShowWord(false);
    }
  };

  const handleSpeak = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent the card from toggling text visibility
    const word = practiceWords[currentIndex].word;
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(word);
      window.speechSynthesis.speak(utterance);
    } else {
      alert("Text-to-Speech is not supported in this browser.");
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
            <div className="flex flex-col items-center">
              {currentWord.emoji && (
                <span className="text-6xl md:text-8xl mb-4">{currentWord.emoji}</span>
              )}
              <h1 className="text-6xl md:text-8xl font-bold text-indigo-900 tracking-tight transition-all">
                {currentWord.word}
              </h1>
              <button
                onClick={handleSpeak}
                className="mt-6 p-4 rounded-full bg-indigo-100 text-indigo-600 hover:bg-indigo-200 transition-colors flex items-center justify-center shadow-sm"
                title="Listen to pronunciation"
              >
                <Volume2 className="w-8 h-8" />
              </button>
            </div>
          ) : (
            <div className="text-center">
              <span className="text-6xl block mb-4">👀</span>
              <p className="text-xl text-gray-500 group-hover:text-indigo-500 font-medium">Click to reveal word</p>
            </div>
          )}
        </div>

        <div className="w-full max-w-lg mt-8">
          {showWord && (
            <div className="flex justify-center gap-4 mb-8">
               <button
                  onClick={(e) => { e.stopPropagation(); handleScore('incorrect'); }}
                  className={`px-6 py-3 rounded-xl border-2 font-bold flex flex-col items-center transition-all ${
                    scores[currentIndex] === 'incorrect'
                      ? 'bg-red-100 border-red-500 text-red-700'
                      : 'bg-white border-gray-200 text-gray-500 hover:border-red-300 hover:bg-red-50'
                  }`}
                >
                  <span className="text-2xl mb-1">❌</span>
                  <span>Incorrect</span>
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); handleScore('approximate'); }}
                  className={`px-6 py-3 rounded-xl border-2 font-bold flex flex-col items-center transition-all ${
                    scores[currentIndex] === 'approximate'
                      ? 'bg-yellow-100 border-yellow-500 text-yellow-700'
                      : 'bg-white border-gray-200 text-gray-500 hover:border-yellow-300 hover:bg-yellow-50'
                  }`}
                >
                  <span className="text-2xl mb-1">🟡</span>
                  <span>Approximate</span>
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); handleScore('correct'); }}
                  className={`px-6 py-3 rounded-xl border-2 font-bold flex flex-col items-center transition-all ${
                    scores[currentIndex] === 'correct'
                      ? 'bg-green-100 border-green-500 text-green-700'
                      : 'bg-white border-gray-200 text-gray-500 hover:border-green-300 hover:bg-green-50'
                  }`}
                >
                  <span className="text-2xl mb-1">✅</span>
                  <span>Correct</span>
                </button>
            </div>
          )}

          <div className="flex items-center justify-between w-full">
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
              onClick={() => {
                if (currentIndex < practiceWords.length - 1) {
                  setCurrentIndex((prev) => prev + 1);
                  setShowWord(false);
                }
              }}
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
        </div>

        {isFinished && Object.keys(scores).length === practiceWords.length ? (
          <div className="mt-8 flex flex-col items-center w-full max-w-lg bg-gray-50 p-6 rounded-2xl border-2 border-gray-100 shadow-inner">
            <CheckCircle2 className="w-12 h-12 text-green-500 mb-2 animate-bounce" />
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Session Complete!</h2>

            <div className="flex gap-6 mb-6 w-full justify-center">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-1">
                  {Object.values(scores).filter(s => s === 'correct').length}
                </div>
                <div className="text-sm font-medium text-gray-500">Correct</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-600 mb-1">
                  {Object.values(scores).filter(s => s === 'approximate').length}
                </div>
                <div className="text-sm font-medium text-gray-500">Approx.</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-red-600 mb-1">
                  {Object.values(scores).filter(s => s === 'incorrect').length}
                </div>
                <div className="text-sm font-medium text-gray-500">Incorrect</div>
              </div>
            </div>

            <button
              onClick={onEndPractice}
              className="px-8 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-bold transition-all transform hover:-translate-y-1 shadow-md w-full max-w-xs"
            >
              Finish & Return
            </button>
          </div>
        ) : null}

      </div>
    </div>
  );
};

export default PracticeSession;
