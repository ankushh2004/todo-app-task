import { createContext, useEffect, useMemo, useState } from "react";

export const TodoContext = createContext();

export const TodoProvider = ({ children }) => {
  // ---------------- States ------------------------
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  // Save to localStorage whenever todos updating
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // ----------- CRUD operations of todo --------------
  const addTodo = (todo) => {
    // prev => [...prev , {} ]
    setTodos([
      ...todos,
      {
        ...todo,
        id: Date.now(),
        status: "todo",
        createdAt: new Date().toISOString(),
      },
    ]);
  };

  const updateTodo = (id, changes) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, ...changes } : t)));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  // ----------- Filtering Todos --------------------------
  const filteredTodos = useMemo(() => {
    return todos.filter((todo) => {
      // Search filter Logic
      const matchesSearch =
        todo.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        todo.description.toLowerCase().includes(searchQuery.toLowerCase());

      // Status Filter Logic
      const matchesFilter =
        filterStatus === "all" || todo.status === filterStatus;
      return matchesSearch && matchesFilter;
    });
  }, [todos, searchQuery, filterStatus]);

  // ------------ Todo Counts Logic ----------------------
  const counts = useMemo(() => {
    return {
      todo: todos.filter((t) => t.status === "todo").length,
      progress: todos.filter((t) => t.status === "progress").length,
      done: todos.filter((t) => t.status === "done").length,
    };
  }, [todos]);

  // ----------- Context Value object -------------------
  const value = {
    todos,
    filteredTodos,
    counts,
    searchQuery,
    setSearchQuery,
    filterStatus,
    setFilterStatus,
    addTodo,
    updateTodo,
    deleteTodo,
  };

  return <TodoContext value={value}>{children}</TodoContext>;
};
export default TodoProvider;
