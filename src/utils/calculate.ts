export const calculateWPM = (
  correctChars: number,
  startTime: number | null,
  currentTime: number
): number => {
  if (!startTime) return 0;
  const msElapsed = currentTime - startTime;
  const minutesElapsed = msElapsed / 60000;
  if (minutesElapsed <= 0.0001) return 0;
  const words = correctChars / 5;
  return Math.round(words / minutesElapsed);
};

export const calculateAccuracy = (
  correctChars: number,
  totalKeystrokes: number
): number => {
  if (totalKeystrokes === 0) return 100;
  return Math.round((correctChars / totalKeystrokes) * 100);
};

export const calculateProgress = (
  correctChars: number,
  totalChars: number
): number => {
  if (totalChars === 0) return 0;
  return Math.round((correctChars / totalChars) * 100);
};

export const calculateTime = (
  startTime: number | null,
  endTime: number | null,
  currentTime: number
): number => {
  if (!startTime) return 0;
  const end = endTime ?? currentTime;
  return Math.max(0, Math.round((end - startTime) / 1000));
};

export const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

export interface TypingValidation {
  correctChars: number;
  incorrectChars: number;
  isFinished: boolean;
}

export const validateInput = (
  input: string,
  target: string
): TypingValidation => {
  let correct = 0;
  let incorrect = 0;

  for (let i = 0; i < input.length; i++) {
    if (i >= target.length) break;
    if (input[i] === target[i]) {
      correct++;
    } else {
      incorrect++;
    }
  }

  const isFinished = correct === target.length && target.length > 0;

  return {
    correctChars: correct,
    incorrectChars: incorrect,
    isFinished,
  };
};
