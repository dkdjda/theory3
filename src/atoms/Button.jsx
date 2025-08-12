const Button = ({ children }) => {
  return (
    <button className="bg-blue-500 text-white p-4 w-fit rounded-md">
      {children}
    </button>
  );
};

export default Button;
