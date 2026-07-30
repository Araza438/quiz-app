const Option = ({ option, onClick, selected }) => {
  return (
    <div
      onClick={onClick}
      className={`mt-4 p-5 rounded-xl shadow cursor-pointer

      ${
        selected
          ? "bg-blue-500 text-white"
          : "bg-white hover:bg-gray-100"
      }
      `}
    >
      {option}
    </div>
  );
};

export default Option;