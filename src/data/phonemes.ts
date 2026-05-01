export type WordPosition = 'initial' | 'medial' | 'final';

export interface PhonemeWord {
  word: string;
  position: WordPosition;
  imageUrl?: string; // Optional image URL for flashcards
  emoji?: string; // Emoji visual cue
}

export interface PhonemeData {
  id: string;
  name: string; // E.g., "/r/", "/s/"
  words: PhonemeWord[];
}

export const phonemes: PhonemeData[] = [
  {
    id: 'r',
    name: '/r/',
    words: [
      { word: 'Rabbit', position: 'initial', emoji: '🐰' },
      { word: 'Red', position: 'initial', emoji: '🔴' },
      { word: 'Rain', position: 'initial', emoji: '🌧️' },
      { word: 'Carrot', position: 'medial', emoji: '🥕' },
      { word: 'Bird', position: 'medial', emoji: '🐦' },
      { word: 'Spider', position: 'medial', emoji: '🕷️' },
      { word: 'Car', position: 'final', emoji: '🚗' },
      { word: 'Star', position: 'final', emoji: '⭐' },
      { word: 'Bear', position: 'final', emoji: '🐻' },
    ],
  },
  {
    id: 's',
    name: '/s/',
    words: [
      { word: 'Sun', position: 'initial', emoji: '☀️' },
      { word: 'Snake', position: 'initial', emoji: '🐍' },
      { word: 'Soap', position: 'initial', emoji: '🧼' },
      { word: 'Glasses', position: 'medial', emoji: '👓' },
      { word: 'Pencil', position: 'medial', emoji: '✏️' },
      { word: 'Bus', position: 'final', emoji: '🚌' },
      { word: 'House', position: 'final', emoji: '🏠' },
      { word: 'Mouse', position: 'final', emoji: '🐭' },
    ],
  },
  {
    id: 'l',
    name: '/l/',
    words: [
      { word: 'Lion', position: 'initial', emoji: '🦁' },
      { word: 'Leaf', position: 'initial', emoji: '🍃' },
      { word: 'Lemon', position: 'initial', emoji: '🍋' },
      { word: 'Balloon', position: 'medial', emoji: '🎈' },
      { word: 'Umbrella', position: 'medial', emoji: '☂️' },
      { word: 'Ball', position: 'final', emoji: '⚽' },
      { word: 'Owl', position: 'final', emoji: '🦉' },
      { word: 'Apple', position: 'final', emoji: '🍎' },
    ],
  },
  {
    id: 'th-voiced',
    name: 'Voiced /th/ (ð)',
    words: [
      { word: 'This', position: 'initial', emoji: '👉' },
      { word: 'That', position: 'initial', emoji: '👈' },
      { word: 'Mother', position: 'medial', emoji: '👩' },
      { word: 'Brother', position: 'medial', emoji: '👦' },
      { word: 'Bathe', position: 'final', emoji: '🛁' },
      { word: 'Smooth', position: 'final', emoji: '🧈' },
    ],
  },
  {
    id: 'th-voiceless',
    name: 'Voiceless /th/ (θ)',
    words: [
      { word: 'Thumb', position: 'initial', emoji: '👍' },
      { word: 'Three', position: 'initial', emoji: '3️⃣' },
      { word: 'Toothbrush', position: 'medial', emoji: '🪥' },
      { word: 'Panther', position: 'medial', emoji: '🐆' },
      { word: 'Teeth', position: 'final', emoji: '🦷' },
      { word: 'Math', position: 'final', emoji: '➕' },
    ],
  },
];
