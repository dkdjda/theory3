const Head = ({ contents }) => {
  const colorObj = {
    white: "text-white",
    blue: "text-blue-500",
  };
  return <span className="text-white text-2xl font-semibold">{contents}</span>;
};

export default Head;
