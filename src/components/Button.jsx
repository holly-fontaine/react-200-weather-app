const Button = ({ onClick, label, variant = "primary" }) => {
  const variants = {
    primary: "bg-gray-700 hover:bg-gray-600 text-white border border-gray-500",
    secondary: "bg-gray-500 hover:bg-gray-400 text-white",
  };

  return (
    <button
      onClick={onClick}
      className={`px-6 py-2 rounded-lg font-semibold transition ${variants[variant]}`}
    >
      {label}
    </button>
  );
};

export default Button;
