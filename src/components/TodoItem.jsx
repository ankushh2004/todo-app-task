import { memo, useContext, useState } from "react";
import Button from "./Button";
import { CheckCircle, Circle, Clock, Trash2 } from "lucide-react";
import DeleteDialog from "./DeleteDialog";
import { useNavigate } from "react-router";
import { TodoContext } from "../context/TodoContext";

const TodoItem = memo(({ todo }) => {
  const navigate = useNavigate();
  const { updateTodo, deleteTodo } = useContext(TodoContext);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  // ---------------- Defining configs callback for todo ---------------
  const getStatusConfig = {
    todo: {
      icon: <Circle className="w-4 h-4" />,
      color: "bg-gray-100 text-gray-700 border-gray-300",
      label: "Todo",
    },
    progress: {
      icon: <Clock className="w-4 h-4" />,
      color: "bg-blue-100 text-blue-700 border-blue-300",
      label: "Progress",
    },
    done: {
      icon: <CheckCircle className="w-4 h-4" />,
      color: "bg-green-100 text-green-700 border-green-300",
      label: "Done",
    },
  };

  const statusConfig = getStatusConfig[todo.status];

  // ---------------- Delete Handler -------------------
  const handleDelete = () => {
    deleteTodo(todo.id);
    setShowDeleteDialog(false);
  };

  // ---------------- Change Todo Status ---------------
  const handleStatusChange = (e) => {
    updateTodo(todo.id, { status: e.target.value });
  };

  return (
    <>
      <div
        onClick={() => navigate(`/todo/${todo.id}`)}
        className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer"
      >
        <div className="flex items-start justify-between mb-3">
          {/* ------------------------------------------------------- */}
          <div className="flex items-center gap-3 flex-1">
            <span
              className={`px-3 py-1.5 rounded-full text-sm font-medium border ${statusConfig.color} flex items-center gap-2`}
            >
              {statusConfig.icon}
              {statusConfig.label}
            </span>
            <h3 className="text-xl font-semibold text-gray-800">
              {todo.title}
            </h3>
          </div>
          {/* ------------------------------------------------------- */}
          <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
            <select
              value={todo.status}
              onChange={handleStatusChange}
              className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 bg-white cursor-pointer hover:border-gray-400 transition-colors"
            >
              <option value="todo">Todo</option>
              <option value="progress">Progress</option>
              <option value="done">Done</option>
            </select>
            <Button
              variant="bin"
              onClick={() => setShowDeleteDialog(true)}
              className="p-2 text-red-600 hover:bg-red-50"
            >
              <Trash2 className="w-5 h-5" />
            </Button>
          </div>
        </div>
        <p className="text-gray-600 mb-3">{todo.description}</p>
        <p className="text-sm text-gray-400">
          Created: {new Date(todo.createdAt).toLocaleString()}
        </p>
      </div>

      {showDeleteDialog && (
        <DeleteDialog
          isOpen={showDeleteDialog}
          onClose={() => setShowDeleteDialog(false)}
          onConfirm={handleDelete}
          message="Are you sure you want to delete todo?"
        />
      )}
    </>
  );
});
export default TodoItem;
