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
    (typeof input.dueDate !== 'string' ||
      !/^\d{4}-\d{2}-\d{2}$/.test(input.dueDate))
  ) {
    errors.push('Nieprawidłowy termin');
  }
  return errors;
}

export const MAX_IMPORT_ITEMS = 100;

export interface ImportError {
  /** Numer pozycji w tablicy, liczony od 1. */
  index: number;
  errors: string[];
}

export interface ImportResult {
  imported: Task[];
  rejected: ImportError[];
}

/** Sprawdza pojedynczą pozycję importu (także gdy nie jest obiektem). */
export function validateImportItem(item: unknown): string[] {
  if (typeof item !== 'object' || item === null || Array.isArray(item)) {
    return ['Pozycja musi być obiektem'];
  }
  return validateNewTask(item as Partial<NewTask>);
}

/** Otwarte przed zakończonymi, potem według terminu. */
export function sortTasks(tasks: readonly Task[]): Task[] {
  return [...tasks].sort(
    (a, b) =>
      Number(a.done) - Number(b.done) ||
      (a.dueDate ?? '').localeCompare(b.dueDate ?? '') ||
      a.id - b.id,
  );
}
