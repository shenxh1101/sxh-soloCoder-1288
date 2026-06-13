import type { Records, RecordEntry, Difficulty } from '@/types';

const STORAGE_KEY = 'typing-battle-records';

const getInitialRecords = (): Records => ({
  easy: null,
  medium: null,
  hard: null,
  custom: null,
});

export const loadRecords = (): Records => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getInitialRecords();
    const parsed = JSON.parse(raw);
    return { ...getInitialRecords(), ...parsed };
  } catch {
    return getInitialRecords();
  }
};

export const saveRecords = (records: Records): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch {
    console.warn('Failed to save records to localStorage');
  }
};

export const checkAndUpdateRecord = (
  records: Records,
  difficulty: Difficulty,
  wpm: number,
  accuracy: number
): { updated: boolean; newRecords: Records } => {
  const current = records[difficulty];
  const entry: RecordEntry = {
    wpm,
    accuracy,
    date: new Date().toISOString().split('T')[0],
  };

  if (!current || wpm > current.wpm) {
    const newRecords = { ...records, [difficulty]: entry };
    saveRecords(newRecords);
    return { updated: true, newRecords };
  }

  return { updated: false, newRecords: records };
};
