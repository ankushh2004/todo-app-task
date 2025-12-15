const Button = ({
  variant = "primary",
  onClick,
  children,
  disabled,
  className = "",
  ...props
}) => {
  // ------------------ Default Style --------------------
  const defaultStyle =
    "px-4 py-2 rounded-lg font-medium active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed";

  // -------------- Button Style specs -------------------
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "border border-gray-300 text-gray-700 hover:bg-gray-50",
    danger: "bg-red-600 text-white hover:bg-red-700",
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${defaultStyle} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
export default Button;
