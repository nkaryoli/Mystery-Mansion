export type GapKey = 'g1' | 'g2' | 'g3'
export type GapMarker = '[g1]' | '[g2]' | '[g3]'

export type RoomNumber = 1 | 2 | 3
export type Room2Route = 'stealth' | 'risk'
export type EndingKey = 'clean' | 'narrow' | 'edge'

export type PuzzleSymbol = 'moon' | 'key' | 'raven' | 'skull'

export type GapOptions = Record<GapKey, readonly string[]>
export type GapSelections = Record<GapKey, string | null>
export type GapErrors = Record<GapKey, boolean>
export type SolutionMap = Record<GapKey, number>

export interface DragItemPayload {
  text: string
  sourceGap: GapKey
}

export interface Room1Data {
  title: string
  image: string
  clue: string
  puzzleCode: string
  baseText: string
  options: GapOptions
}

export interface Room2Data {
  title: string
  stealthImage: string
  riskImage: string
  stealthText: string
  riskText: string
  clue: string
  puzzleSolution: readonly PuzzleSymbol[]
  options: GapOptions
}

export interface Room3Data {
  title: string
  image: string
  clue: string
  puzzleCode: string
  baseText: string
  options: GapOptions
}

export interface EndingData {
  title: string
  image: string
  text: string
}

export interface StoryData {
  room1: Room1Data
  room2: Room2Data
  room3: Room3Data
  endings: Record<EndingKey, EndingData>
}

export interface EscapeGameState {
  currentRoom: RoomNumber
  room2Route: Room2Route
  selections: GapSelections
  gapErrors: GapErrors
  gapsConfirmed: boolean
  isPuzzleSolved: boolean
  selectedEnding: EndingKey | null
}

export type GapStatus = 'idle' | 'correct' | 'partial' | 'error';

export type RoomPuzzleConfig =
  | { kind: 'code'; puzzleText: string; code: string; hint: string }
  | { kind: 'symbols'; puzzleText: string; symbols: readonly PuzzleSymbol[]; hint: string }
  | { kind: 'word'; puzzleText: string; word: string; hint: string };

export type PuzzleSubmission =
  | { kind: 'code'; value: string }
  | { kind: 'symbols'; value: readonly PuzzleSymbol[] }
  | { kind: 'word'; value: string };
