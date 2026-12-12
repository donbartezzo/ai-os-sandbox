import { TestBed } from '@angular/core/testing';
import { Task } from '@sandbox/shared';
import { Subject, of } from 'rxjs';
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

  beforeEach(() => jest.clearAllMocks());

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

  it('filtruje po priorytecie i zachowuje filtr po dodaniu', async () => {
    const el = await render();
    const select = el.querySelector<HTMLSelectElement>('select[name=filter]')!;
    select.value = 'high';
    select.dispatchEvent(new Event('change'));
    await TestBed.tick();
    expect(api.list).toHaveBeenLastCalledWith('high');
    const input = el.querySelector<HTMLInputElement>('input[name=title]')!;
    input.value = 'Nowe';
    input.dispatchEvent(new Event('input'));
    await TestBed.tick();
    el.querySelector('form')?.dispatchEvent(new Event('submit'));
    await TestBed.tick();
    expect(api.create).toHaveBeenCalled();
    expect(api.list).toHaveBeenLastCalledWith('high');
    expect(select.value).toBe('high');
  });

  it('ignoruje nieaktualną odpowiedź przy odwróconej kolejności', async () => {
    const low = new Subject<Task[]>();
    const high = new Subject<Task[]>();
    api.list
      .mockReturnValueOnce(of([]))
      .mockReturnValueOnce(low)
      .mockReturnValueOnce(high);
    const el = await render();
    const select = el.querySelector<HTMLSelectElement>('select[name=filter]')!;
    select.value = 'low';
    select.dispatchEvent(new Event('change'));
    select.value = 'high';
    select.dispatchEvent(new Event('change'));
    high.next([task]);
    low.next([{ ...task, id: 2, title: 'Niskie', priority: 'low' }]);
    await TestBed.tick();
    expect(el.textContent).toContain('Pierwsze');
    expect(el.textContent).not.toContain('Niskie');
  });

  it('nie wysyła zadania bez tytułu', async () => {
    const el = await render();
    el.querySelector('form')?.dispatchEvent(new Event('submit'));
    await TestBed.tick();
    expect(el.querySelector('[role=alert]')?.textContent).toContain('wymagany');
    expect(api.create).not.toHaveBeenCalled();
  });
});
