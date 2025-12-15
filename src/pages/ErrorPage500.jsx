import Button from "../components/Button";

const ErrorPage500 = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-8xl font-bold text-red-600 mb-4">500</h1>
        <h2 className="text-2xl font-semibold text-gray-700 mb-3">
          Something went wrong!
        </h2>
        <p className="text-gray-500 mb-8 max-w-md mx-auto">
          We're sorry, but something went wrong. Please try refreshing the page
        </p>
        <Button variant="primary" onClick={() => window.location.reload()}>
          Refresh
        </Button>
      </div>
    </div>
  );
};

export default ErrorPage500;
