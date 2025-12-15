import { useContext, useState } from "react";
import { useNavigate, useParams } from "react-router";
import NavBar from "../components/Navbar";
import { ArrowLeft, CheckCircle, Circle, Clock, Trash2 } from "lucide-react";
import Button from "../components/Button";
import DeleteDialog from "../components/DeleteDialog";
import { TodoContext } from "../context/TodoContext";

const TodoDetailPage = () => {
  const { todos, updateTodo, deleteTodo } = useContext(TodoContext);
  const { id } = useParams();
  const navigate = useNavigate();
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const todo = todos.find((t) => t.id === parseInt(id));

  if (!todo) {
    return <ErrorPage404 />;
  }

  const getStatusConfig = (status) => {
    const configs = {
      todo: {
        icon: <Circle className="w-5 h-5" />,
        color: "bg-gray-100 text-gray-700 border-gray-300",
      },
      progress: {
        icon: <Clock className="w-5 h-5" />,
        color: "bg-blue-100 text-blue-700 border-blue-300",
      },
      done: {
        icon: <CheckCircle className="w-5 h-5" />,
        color: "bg-green-100 text-green-700 border-green-300",
      },
    };
    return configs[status];
  };

  const statusConfig = getStatusConfig(todo.status);

  const handleDelete = () => {
    deleteTodo(todo.id);
    navigate("/");
  };

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        <NavBar />
        <div className="max-w-4xl mx-auto px-4 py-8">
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </Button>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="flex items-start justify-between mb-6">
              <div className="flex-1">
                <span
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border ${statusConfig.color} mb-4`}
                >
                  {statusConfig.icon}
                  {todo.status.charAt(0).toUpperCase() + todo.status.slice(1)}
                </span>
                <h1 className="text-3xl font-bold text-gray-800 mb-4">
                  {todo.title}
                </h1>
              </div>
              <Button
                variant="ghost"
                onClick={() => setShowDeleteDialog(true)}
                className="p-2 text-red-600 hover:bg-red-50"
              >
                <Trash2 className="w-6 h-6" />
              </Button>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">
                  Description
                </h3>
                <p className="text-gray-700 text-lg">{todo.description}</p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">
                  Status
                </h3>
                <select
                  value={todo.status}
                  onChange={(e) =>
                    updateTodo(todo.id, { status: e.target.value })
                  }
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  <option value="todo">Todo</option>
                  <option value="progress">In Progress</option>
                  <option value="done">Done</option>
                </select>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">
                  Created At
                </h3>
                <p className="text-gray-700">
                  {new Date(todo.createdAt).toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showDeleteDialog && (
        <DeleteDialog
          isOpen={showDeleteDialog}
          onClose={() => setShowDeleteDialog(false)}
          onConfirm={handleDelete}
          message="Are you sure you want to delete this todo? This action cannot be undone."
        />
      )}
    </>
  );
};
export default TodoDetailPage;
