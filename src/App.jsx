import { BrowserRouter, Routes, Route } from "react-router";
import ErrorBoundary from "./utils/ErrorBoundary";
import { TodoProvider } from "./context/TodoContext";
import TodoListPage from "./pages/TodoListPage";
import TodoDetailPage from "./pages/TodoDetailPage";
import ErrorPage404 from "./pages/ErrorPage404";

function App() {
  return (
    <>
      <ErrorBoundary>
        <BrowserRouter>
          <TodoProvider>
            <Routes>
              <Route path="/" element={<TodoListPage />} />
              <Route path="/todo/:id" element={<TodoDetailPage />} />
              <Route path="*" element={<ErrorPage404 />} />
            </Routes>
          </TodoProvider>
        </BrowserRouter>
      </ErrorBoundary>
    </>
  );
}

export default App;
