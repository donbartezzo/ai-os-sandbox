import { TestBed } from '@angular/core/testing';
import { Task } from '@sandbox/shared';
import { of } from 'rxjs';
import { App } from './app';
import { TasksApi } from './tasks.api';

describe('App', () => {
  const task: Task = {
    id: 1,
    title: 'Pierwsze',
    priority: 'high',
    dueDate: null,
    done: false,
  };
  const api = {
    list: jest.fn(() => of([task])),
    create: jest.fn(() => of(task)),
    deleteCompleted: jest.fn(() => of({ deleted: 1 })),
    toggle: jest.fn(() => of(task)),
  };

  async function render(): Promise<HTMLElement> {
    TestBed.configureTestingModule({
      imports: [App],
      providers: [{ provide: TasksApi, useValue: api }],
    });
    const fixture = TestBed.createComponent(App);
    fixture.autoDetectChanges();
    await fixture.whenStable();
    return fixture.nativeElement;
  }

  it('wyświetla zadania', async () => {
    const el = await render();
    expect(el.querySelector('li')?.textContent).toContain('Pierwsze');
    expect(el.querySelector('li')?.textContent).toContain('wysoki');
  });

  it('nie wysyła zadania bez tytułu', async () => {
    const el = await render();
    el.querySelector('form')?.dispatchEvent(new Event('submit'));
    await TestBed.tick();
    expect(el.querySelector('[role=alert]')?.textContent).toContain('wymagany');
    expect(api.create).not.toHaveBeenCalled();
  });

  it('prosi o potwierdzenie i usuwa wskazane zakończone zadania', async () => {
    api.list.mockReturnValue(
      of([
        { ...task, done: true },
        { ...task, id: 2 },
      ]),
    );
    const el = await render();
    const buttons = () =>
      Array.from(el.querySelectorAll('button')).map((b) => b.textContent);
    expect(buttons().join()).toContain('Usuń zakończone (1)');
    (el.querySelectorAll('button')[1] as HTMLButtonElement).click();
    await TestBed.tick();
    expect(api.deleteCompleted).not.toHaveBeenCalled();
    expect(el.querySelector('[role=alertdialog]')?.textContent).toContain('1');
    (
      el.querySelector('[role=alertdialog] button') as HTMLButtonElement
    ).click();
    expect(api.deleteCompleted).toHaveBeenCalledWith([1]);
  });
});
