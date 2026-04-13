import { useState } from 'react'
import TeacherDashboard from './components/TeacherDashboard'
import PracticeSession from './components/PracticeSession'
import type { WordPosition } from './data/phonemes'

function App() {
  const [isPracticing, setIsPracticing] = useState(false);
  const [selectedPhonemeIds, setSelectedPhonemeIds] = useState<string[]>([]);
  const [selectedPositions, setSelectedPositions] = useState<WordPosition[]>([]);

  const handleStartPractice = (phonemes: string[], positions: WordPosition[]) => {
    setSelectedPhonemeIds(phonemes);
    setSelectedPositions(positions);
    setIsPracticing(true);
  };

  const handleEndPractice = () => {
    setIsPracticing(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 font-sans text-gray-900">
      <header className="max-w-4xl mx-auto mb-8 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-indigo-900 mb-2">
          Speech<span className="text-indigo-500">Path</span>
        </h1>
        <p className="text-lg text-gray-600 font-medium">Articulation Practice App</p>
      </header>

      <main>
        {isPracticing ? (
          <PracticeSession
            selectedPhonemeIds={selectedPhonemeIds}
            selectedPositions={selectedPositions}
            onEndPractice={handleEndPractice}
          />
        ) : (
          <TeacherDashboard onStartPractice={handleStartPractice} />
        )}
      </main>
    </div>
  )
}

export default App
