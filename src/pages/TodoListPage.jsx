import { CheckCircle, Circle, Clock } from "lucide-react";
import { useContext } from "react";
import NavBar from "../components/Navbar";
import { TodoContext } from "../context/TodoContext";
import TodoItem from "../components/TodoItem";

const TodoListPage = () => {
  const {
    filteredTodos,
    filterStatus,
    setFilterStatus,
    counts,
    todos,
    searchQuery,
  } = useContext(TodoContext);

  const filterButtons = [
    {
      status: "all",
      label: "All Todos",
      count: todos.length,
      icon: null,
      activeColor: "bg-gray-600",
      inactiveColor: "border-gray-200 text-gray-700",
    },
    {
      status: "todo",
      label: "Todo",
      count: counts.todo,
      icon: <Circle className="w-4 h-4" />,
      activeColor: "bg-gray-600",
      inactiveColor: "border-gray-200 text-gray-700",
    },
    {
      status: "progress",
      label: "In Progress",
      count: counts.progress,
      icon: <Clock className="w-4 h-4" />,
      activeColor: "bg-gray-600",
      inactiveColor: "border-gray-200 text-gray-700",
    },
    {
      status: "done",
      label: "Done",
      count: counts.done,
      icon: <CheckCircle className="w-4 h-4" />,
      activeColor: "bg-gray-600",
      inactiveColor: "border-gray-200 text-gray-700",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <NavBar />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-6 flex flex-wrap gap-2 overflow-x-auto pb-2">
          {filterButtons.map((filter, index) => (
            <button
              key={filter.status + index}
              onClick={() => setFilterStatus(filter.status)}
              className={`px-6 py-3 rounded-lg transition-all text-nowrap font-medium flex items-center gap-2 ${
                filterStatus === filter.status
                  ? `${filter.activeColor} text-white shadow-md`
                  : `bg-white ${filter.inactiveColor} border`
              }`}
            >
              {filter.icon}
              {filter.label}
              <span className="font-semibold">({filter.count})</span>
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {filteredTodos.length === 0 ? (
            <div className="bg-white rounded-lg shadow-md p-12 text-center">
              <p className="text-gray-500 text-lg">
                {searchQuery
                  ? "No todos found matching your search"
                  : "No todos yet. Click the + button to add one!"}
              </p>
            </div>
          ) : (
            filteredTodos.map((todo) => <TodoItem key={todo.id} todo={todo} />)
          )}
        </div>
      </div>
    </div>
  );
};
export default TodoListPage;
