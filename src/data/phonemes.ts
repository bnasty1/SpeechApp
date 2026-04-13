export type WordPosition = 'initial' | 'medial' | 'final';

export interface PhonemeWord {
  word: string;
  position: WordPosition;
  imageUrl?: string; // Optional image URL for flashcards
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
      { word: 'Rabbit', position: 'initial' },
      { word: 'Red', position: 'initial' },
      { word: 'Rain', position: 'initial' },
      { word: 'Carrot', position: 'medial' },
      { word: 'Bird', position: 'medial' },
      { word: 'Spider', position: 'medial' },
      { word: 'Car', position: 'final' },
      { word: 'Star', position: 'final' },
      { word: 'Bear', position: 'final' },
    ],
  },
  {
    id: 's',
    name: '/s/',
    words: [
      { word: 'Sun', position: 'initial' },
      { word: 'Snake', position: 'initial' },
      { word: 'Soap', position: 'initial' },
      { word: 'Glasses', position: 'medial' },
      { word: 'Pencil', position: 'medial' },
      { word: 'Bus', position: 'final' },
      { word: 'House', position: 'final' },
      { word: 'Mouse', position: 'final' },
    ],
  },
  {
    id: 'l',
    name: '/l/',
    words: [
      { word: 'Lion', position: 'initial' },
      { word: 'Leaf', position: 'initial' },
      { word: 'Lemon', position: 'initial' },
      { word: 'Balloon', position: 'medial' },
      { word: 'Umbrella', position: 'medial' },
      { word: 'Ball', position: 'final' },
      { word: 'Owl', position: 'final' },
      { word: 'Apple', position: 'final' },
    ],
  },
  {
    id: 'th-voiced',
    name: 'Voiced /th/ (ð)',
    words: [
      { word: 'This', position: 'initial' },
      { word: 'That', position: 'initial' },
      { word: 'Mother', position: 'medial' },
      { word: 'Brother', position: 'medial' },
      { word: 'Bathe', position: 'final' },
      { word: 'Smooth', position: 'final' },
    ],
  },
  {
    id: 'th-voiceless',
    name: 'Voiceless /th/ (θ)',
    words: [
      { word: 'Thumb', position: 'initial' },
      { word: 'Three', position: 'initial' },
      { word: 'Toothbrush', position: 'medial' },
      { word: 'Panther', position: 'medial' },
      { word: 'Teeth', position: 'final' },
      { word: 'Math', position: 'final' },
    ],
  },
];
