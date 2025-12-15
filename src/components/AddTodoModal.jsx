import { useContext, useState } from "react";
import Button from "./Button";
import Modal from "./Modal";
import { TodoContext } from "../context/TodoContext";

const AddTodoModal = ({ isOpen, onClose }) => {
  const { addTodo } = useContext(TodoContext);
  const [newTodo, setNewTodo] = useState({ title: "", description: "" });

  // --------------- Submit Handler -----------------
  const handleSubmit = () => {
    if (!newTodo.title.trim()) return;
    addTodo(newTodo);
    setNewTodo({ title: "", description: "" });
    onClose();
  };

  const handleClose = () => {
    setNewTodo({ title: "", description: "" });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Add New Todo">
      <div className="mb-4">
        <label className="block mb-2 text-sm font-medium text-gray-700">
          Title
        </label>
        <input
          value={newTodo.title}
          onChange={(e) => setNewTodo({ ...newTodo, title: e.target.value })}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          type="text"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring focus:ring-blue-500"
          placeholder="Enter todo title"
        />
      </div>
      <div className="mb-6">
        <label className="block mb-2 text-sm font-medium text-gray-700">
          Description
        </label>
        <textarea
          value={newTodo.description}
          onChange={(e) =>
            setNewTodo({ ...newTodo, description: e.target.value })
          }
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring focus:ring-blue-500 resize-none"
          rows="3"
          placeholder="Enter todo description"
        />
      </div>
      <div className="flex gap-3 justify-end">
        <Button variant="secondary" onClick={handleClose}>
          Cancel
        </Button>
        <Button
          variant="primary"
          onClick={handleSubmit}
          disabled={!newTodo.title.trim()} // disable util user type any todo
        >
          Add Todo
        </Button>
      </div>
    </Modal>
  );
};

export default AddTodoModal;
