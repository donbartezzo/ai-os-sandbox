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
    toggle: jest.fn(() => of(task)),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    api.list.mockReturnValue(of([task]));
  });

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

  it('pokazuje liczbę otwartych zadań i aktualizuje ją po zmianie', async () => {
    api.list.mockReturnValue(of([task]));
    const el = await render();
    const counter = () =>
      el.querySelector('[data-testid=open-count]')?.textContent?.trim();
    expect(counter()).toBe('Otwarte: 1');

    api.list.mockReturnValue(of([{ ...task, done: true }]));
    (el.querySelector('input[type=checkbox]') as HTMLInputElement).click();
    await TestBed.tick();
    expect(counter()).toBe('Otwarte: 0');

    api.list.mockReturnValue(
      of([
        { ...task, done: true },
        { ...task, id: 2 },
      ]),
    );
    const input = el.querySelector('input[name=title]') as HTMLInputElement;
    input.value = 'Nowe';
    input.dispatchEvent(new Event('input'));
    await TestBed.tick();
    el.querySelector('form')?.dispatchEvent(new Event('submit'));
    await TestBed.tick();
    expect(counter()).toBe('Otwarte: 1');
  });

  it('nie wysyła zadania bez tytułu', async () => {
    const el = await render();
    el.querySelector('form')?.dispatchEvent(new Event('submit'));
    await TestBed.tick();
    expect(el.querySelector('[role=alert]')?.textContent).toContain('wymagany');
    expect(api.create).not.toHaveBeenCalled();
  });
});
