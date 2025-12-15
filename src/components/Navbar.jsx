import { useContext, useEffect, useState } from "react";
import Button from "./Button";
import AddTodoModal from "./AddTodoModal";
import { Plus, Search } from "lucide-react";
import { TodoContext } from "../context/TodoContext";

const NavBar = () => {
  const { searchQuery, setSearchQuery } = useContext(TodoContext);
  const [showAddModal, setShowAddModal] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchQuery);

  // ---------------- Debouncing search implementation ----------------


  return (
    <>
      <nav className="bg-white shadow-xl sticky top-0 z-  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setSearchQuery(localSearch);
    }, 300);
    return () => clearTimeout(timeoutId);
  }, [localSearch, setSearchQuery]);10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16 gap-4">
            <h1
              to="/"
              className="text-lg md:text-2xl font-bold text-gray-800 text-nowrap"
            >
              AS Todo's
            </h1>

            <div className="flex-1 max-w-2xl relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search todos here..."
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring focus:ring-blue-500 "
              />
            </div>

            <Button
              variant="primary"
              onClick={() => setShowAddModal(true)}
              className="text-nowrap flex items-center"
            >
              <Plus className="w-5 h-5 inline mr-2" />
              Add Todo
            </Button>
          </div>
        </div>
      </nav>
      {showAddModal && (
        <AddTodoModal
          isOpen={showAddModal}
          onClose={() => setShowAddModal(false)}
        />
      )}
    </>
  );
};
export default NavBar;
