const Todo = require('../lib/todo');
const TodoList = require('../lib/todolist');

describe('TodoList', () => {
  let todo1;
  let todo2;
  let todo3;
  let list;

  beforeEach(() => {
    todo1 = new Todo('Buy milk');
    todo2 = new Todo('Clean room');
    todo3 = new Todo('Go to the gym');

    list = new TodoList("Today's Todos");
    list.add(todo1);
    list.add(todo2);
    list.add(todo3);
  });

  test('todolist has a size of 3', () => {
    expect(list.size()).toEqual(3);
  });

  test('calling toArray returns the list in array form', () => {
    expect(list.toArray()).toEqual(list.todos);
    expect(list.toArray()).not.toBe(list.todos);
  });
  
  test('valling first returns first Todo on our list', () => {
    expect(list.first()).toEqual(todo1);
  });

  test('calling last returns last Todo on our list', () => {
    expect(list.last()).toEqual(todo3);
  });

  test('calling shift removes and returns the first todo item', () => {
    let todo = list.shift();
    expect(todo).toEqual(todo1);
    expect(list.toArray()).toEqual([todo2, todo3]);
  });

  test('calling pop removes and returns the last todo item', () => {
    let todo = list.pop();
    expect(todo).toEqual(todo3);
    expect(list.toArray()).toEqual([todo1, todo2]);
  });

  test('calling isDone returns false unless all todo items are done', () => {
    list.markDone('Buy milk');
    expect(list.isDone()).toBeFalsy();
    list.markAllDone();
    expect(list.isDone()).toBeTruthy();
  });

  test('calling add adds a todo item to our todo list', () => {
    let todo4 = new Todo('Buy more milk');
    let todo5 = { name: 'vanilla' };
    list.add(todo4);
    expect(list.toArray()).toEqual([todo1, todo2, todo3, todo4]);
    expect(() => list.add(todo5)).toThrow(TypeError);
    expect(() => list.add(1)).toThrow(TypeError);
    expect(() => list.add('hello')).toThrow(TypeError);
  });

  test('calling itemAt returns the item at given index', () => {
    expect(list.itemAt(1)).toEqual(todo2);
    expect(list.itemAt(2)).toEqual(todo3);
    expect(() => list.itemAt(3)).toThrow(ReferenceError);
  });

  test('calling markDoneAt marks the todo item as done', () => {
    list.markDoneAt(1);
    expect(todo2.isDone()).toBeTruthy();
    expect(todo1.isDone()).toBeFalsy();
    expect(() => list.markDoneAt(3)).toThrow(ReferenceError);
  });

  test('calling markUndoneAt removes marker from todo item', () => {
    list.markAllDone();
    list.markUndoneAt(1);
    expect(todo2.isDone()).toBeFalsy();
    expect(todo1.isDone()).toBeTruthy();
    expect(() => list.markUndoneAt(3)).toThrow(ReferenceError);
  });

  test('calling removeAt removes todo item at given index', () => {
    expect(() => list.removeAt(3)).toThrow(ReferenceError);
    expect(list.removeAt(1)).toEqual([todo2]);
    expect(list.toArray()).toEqual([todo1, todo3]);
  });

  test('toString returns string representation of the list', () => {
    let string = `---- Today's Todos ----
[ ] Buy milk
[ ] Clean room
[ ] Go to the gym`;
    expect(list.toString()).toEqual(string);
    list.markDoneAt(0);
    let oneString = `---- Today's Todos ----
[X] Buy milk
[ ] Clean room
[ ] Go to the gym`;
    expect(list.toString()).toEqual(oneString);
    list.markAllDone();
    let allString = `---- Today's Todos ----
[X] Buy milk
[X] Clean room
[X] Go to the gym`;
    expect(list.toString()).toEqual(allString);
  });

  test('forEach iterates over each todo item', () => {
    let testArr = [];
    list.forEach(todo => testArr.push(1))
    expect(testArr).toEqual([1, 1, 1]);
  });

  test('filter returns a new TodoList object', () => {
    todo1.markDone();
    let newList = new TodoList(list.title);
    newList.add(todo1);

    let doneTodos = list.filter(todo => todo.isDone());
    expect(doneTodos.toString()).toEqual(newList.toString());
  })
  // your tests go here
});