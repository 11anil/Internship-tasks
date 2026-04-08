import { useState } from 'react';
import { useTodos } from '../context/TodoContext';
import { CheckCircle2, Circle, ListTodo, Trash2, PlusCircle } from 'lucide-react';

const Todos = () => {
  const {todos, loading, deleteTodoItem, toggleTodoItem, addTodoItem } = useTodos();
  const [new_title, set_new_title] = useState('');
  const [is_adding, set_is_adding] = useState(false);

  const handle_delete = async (id, e) => {
    e.stopPropagation();
    try {
      await deleteTodoItem(id);
    } catch (error) {
      console.error('Failed to delete', error);
    }
  };

  const handle_add_submit = async (e) => {
    e.preventDefault();
    if (!new_title.trim()) return;
    
    set_is_adding(true);
    try {
      await addTodoItem({
        title: new_title,
        userId: 1, // Default user
        completed: false
      });
      set_new_title('');
    } catch (error) {
      console.error('Failed to add todo', error);
    } finally {
      set_is_adding(false);
    }
  };

  return (
    <section className="bg-transparent py-16 min-h-[calc(100vh-80px)] transition-colors duration-300">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="mb-10 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-text-primary flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-center">
            <ListTodo className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600 dark:text-blue-400 shrink-0" />
            <span>Todo Management</span>
          </h2>
          <p className="mt-4 text-lg text-text-secondary">
            View, add, and manage your tasks.
          </p>
        </div>

        {/* Add Todo Form */}
        <form onSubmit={handle_add_submit} className="mb-8 flex flex-col sm:flex-row gap-3 w-full">
          <input
            type="text"
            value={new_title}
            onChange={(e) => set_new_title(e.target.value)}
            placeholder="What needs to be done?"
            className="flex-1 w-full rounded-xl border border-border-primary px-4 sm:px-5 py-3 sm:py-3.5 text-sm sm:text-base text-text-primary bg-bg-card transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 dark:focus:ring-blue-900/20 placeholder:text-text-secondary/50"
            required
          />
          <button
            type="submit"
            disabled={is_adding || !new_title.trim()}
            className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 sm:py-3.5 text-sm sm:text-base font-semibold text-white shadow-sm transition-all hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-100 disabled:opacity-70 disabled:cursor-not-allowed w-full sm:w-auto shrink-0"
          >
            {is_adding ? (
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
            ) : (
              <>
                <PlusCircle size={20} />
                <span>Add Task</span>
              </>
            )}
          </button>
        </form>

        {/* Todo List */}
        {loading ? (
          <div className="flex justify-center py-10">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 dark:border-slate-800 border-t-blue-600 dark:border-t-blue-400"></div>
          </div>
        ) : todos.length === 0 ? (
          <div className="rounded-2xl border border-border-primary bg-bg-card p-12 text-center shadow-sm">
            <ListTodo className="mx-auto h-12 w-12 text-text-secondary/30" />
            <h3 className="mt-4 text-lg font-semibold text-text-primary">No tasks yet</h3>
            <p className="mt-2 text-text-secondary">Add a task above to get started!</p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-border-primary bg-bg-card shadow-sm transition-colors">
            <ul className="divide-y divide-border-primary">
              {todos.map((todo) => (
                <li 
                  key={todo.id} 
                  className="flex items-center justify-between p-5 hover:bg-bg-secondary transition-colors cursor-pointer"
                  onClick={() => toggleTodoItem(todo.id)}
                >
                  <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
                    <button 
                      className={`shrink-0 ${todo.completed ? 'text-green-500' : 'text-text-secondary/50 hover:text-blue-500 dark:hover:text-blue-400'}`}
                      aria-label="Toggle completion"
                    >
                      {todo.completed ? <CheckCircle2 className="h-5 w-5 sm:h-6 sm:w-6" /> : <Circle className="h-5 w-5 sm:h-6 sm:w-6" />}
                    </button>
                    <div className="flex flex-col flex-1 min-w-0">
                      <span className={`text-sm sm:text-base font-medium wrap-break-words ${todo.completed ? 'text-text-secondary line-through' : 'text-text-primary'}`}>
                        {todo.title}
                      </span>
                    </div>
                  </div>
                  
                  <button
                    onClick={(e) => handle_delete(todo.id, e)}
                    className="ml-4 shrink-0 p-2 text-text-secondary hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 dark:hover:text-red-400 rounded-lg transition-colors"
                    aria-label="Delete todo"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
};

export default Todos;
