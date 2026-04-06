import { createContext, useContext, useState, useEffect } from 'react';

const TodoContext = createContext();

export const useTodos = () => useContext(TodoContext);

export const TodoProvider = ({ children }) => {
  const [todos, setTodos] = useState(() => {
    // Load initial todos from localStorage, or start empty
    const savedTodos = localStorage.getItem('my_todos');
    if (savedTodos) {
      try {
        return JSON.parse(savedTodos);
      } catch (e) {
        console.error('Failed to parse todos from localStorage', e);
      }
    }
    return [];
  });
  
  const [loading] = useState(false);

  // Save to localStorage whenever todos change
  useEffect(() => {
    localStorage.setItem('my_todos', JSON.stringify(todos));
  }, [todos]);

  const addTodoItem = async (newTodoData) => {
    // Generate a unique ID since we're entirely local now
    const newTodo = { 
      ...newTodoData, 
      id: Date.now() 
    };
    
    setTodos((prev) => [newTodo, ...prev]);
    return newTodo;
  };

  const deleteTodoItem = async (id) => {
    const idStr = String(id);
    setTodos((prev) => prev.filter(todo => String(todo.id) !== idStr));
    return true;
  };

  const toggleTodoItem = (id) => {
    setTodos((prev) => prev.map(todo => 
      String(todo.id) === String(id) ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  return (
    <TodoContext.Provider value={{ todos, loading, addTodoItem, deleteTodoItem, toggleTodoItem }}>
      {children}
    </TodoContext.Provider>
  );
};
