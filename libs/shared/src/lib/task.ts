export const PRIORITIES = ['low', 'normal', 'high'] as const;
export type Priority = (typeof PRIORITIES)[number];

export interface Task {
  id: number;
  title: string;
  priority: Priority;
  /** Data w formacie RRRR-MM-DD albo null, gdy zadanie nie ma terminu. */
  dueDate: string | null;
  done: boolean;
}

export type NewTask = Pick<Task, 'title' | 'priority' | 'dueDate'>;

export const MAX_TITLE_LENGTH = 80;

/** Zwraca listę błędów; pusta lista oznacza poprawne dane. */
export function validateNewTask(input: Partial<NewTask>): string[] {
  const errors: string[] = [];
  if (typeof input.title !== 'string' || input.title.length === 0) {
    errors.push('Tytuł jest wymagany');
  } else if (input.title.length > MAX_TITLE_LENGTH) {
    errors.push(`Tytuł może mieć najwyżej ${MAX_TITLE_LENGTH} znaków`);
  }
  if (!PRIORITIES.includes(input.priority as Priority)) {
    errors.push('Nieprawidłowy priorytet');
  }
  if (
    input.dueDate !== null &&
    !/^\d{4}-\d{2}-\d{2}$/.test(String(input.dueDate))
  ) {
    errors.push('Nieprawidłowy termin');
  }
  return errors;
}

function compareDueDates(a: string | null, b: string | null): number {
  if (a === b) return 0;
  if (a === null) return 1;
  if (b === null) return -1;
  return a.localeCompare(b);
}

/** Otwarte przed zakończonymi, potem według terminu (bez terminu na końcu). */
export function sortTasks(tasks: readonly Task[]): Task[] {
  return [...tasks].sort(
    (a, b) =>
      Number(a.done) - Number(b.done) ||
      compareDueDates(a.dueDate, b.dueDate) ||
      a.id - b.id,
  );
}
