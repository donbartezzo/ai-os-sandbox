export const PRIORITIES = ['low', 'normal', 'high'] as const;
export type Priority = (typeof PRIORITIES)[number];

export interface Task {
  id: number;
  title: string;
  priority: Priority;
  /** Data w formacie RRRR-MM-DD albo null, gdy zadanie nie ma terminu. */
  dueDate: string | null;
  done: boolean;
  /** Zarchiwizowane zadania są domyślnie ukryte; można archiwizować tylko zakończone. */
  archived: boolean;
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

/** Otwarte przed zakończonymi, potem według terminu. */
export function sortTasks(tasks: readonly Task[]): Task[] {
  return [...tasks].sort(
    (a, b) =>
      Number(a.done) - Number(b.done) ||
      (a.dueDate ?? '').localeCompare(b.dueDate ?? '') ||
      a.id - b.id,
  );
}

/** Archiwizować można tylko zakończone, jeszcze niezarchiwizowane zadanie. */
export function canArchive(task: Pick<Task, 'done' | 'archived'>): boolean {
  return task.done && !task.archived;
}

/** Status zadania zarchiwizowanego zmienia się dopiero po jego przywróceniu. */
export function canToggle(task: Pick<Task, 'archived'>): boolean {
  return !task.archived;
}

/** Bez archiwum, chyba że `includeArchived` jest prawdziwe. */
export function visibleTasks(
  tasks: readonly Task[],
  includeArchived: boolean,
): Task[] {
  return tasks.filter((t) => includeArchived || !t.archived);
}
