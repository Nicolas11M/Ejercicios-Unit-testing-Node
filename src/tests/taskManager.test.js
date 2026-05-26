const TaskManager = require('../taskManager');

describe('TaskManager', () => {

  let manager;

  beforeEach(() => {
    manager = new TaskManager();
  });

  it('una tarea recién creada tiene completed false', () => {

    const task = manager.addTask('Estudiar Jest');

    expect(task.completed).toBe(false);
  });

  it('addTask aumenta el total de tareas', () => {

    manager.addTask('Tarea 1');

    expect(manager.getAll().length).toBe(1);
  });

  it('completeTask cambia el estado correctamente', () => {

    const task1 = manager.addTask('Tarea 1');
    const task2 = manager.addTask('Tarea 2');

    manager.completeTask(task1.id);

    expect(manager.getCompleted().length).toBe(1);
    expect(manager.getCompleted()[0].id).toBe(task1.id);

    expect(task2.completed).toBe(false);
  });

  it('removeTask disminuye el total de tareas', () => {

    const task = manager.addTask('Eliminar tarea');

    manager.removeTask(task.id);

    expect(manager.getAll().length).toBe(0);
  });

  it('getPending no incluye tareas completadas', () => {

    const task1 = manager.addTask('Pendiente');
    const task2 = manager.addTask('Completada');

    manager.completeTask(task2.id);

    const pending = manager.getPending();

    expect(pending.length).toBe(1);
    expect(pending[0].id).toBe(task1.id);
  });

  it('getCompleted no incluye tareas pendientes', () => {

    const task1 = manager.addTask('Pendiente');
    const task2 = manager.addTask('Completada');

    manager.completeTask(task2.id);

    const completed = manager.getCompleted();

    expect(completed.length).toBe(1);
    expect(completed[0].id).toBe(task2.id);
  });

  it('completeTask lanza error con id inválido', () => {

    expect(() => manager.completeTask(999))
      .toThrow(Error);
  });

  it('removeTask lanza error con id inválido', () => {

    expect(() => manager.removeTask(999))
      .toThrow(Error);
  });

  it('addTask lanza error si el título está vacío', () => {

    expect(() => manager.addTask(''))
      .toThrow(Error);
  });

});